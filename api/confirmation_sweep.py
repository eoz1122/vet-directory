"""Serve one confirmation snapshot and acknowledge it after the operator saves it."""
import fcntl
import json
import os
import shutil
import stat
import sys
import tempfile
from contextlib import contextmanager
from pathlib import Path

from submission_logs import projection_lock


LOG = Path(__file__).with_name("confirmations.jsonl")
MAX_LINES = 1_000
MAX_LINE_BYTES = 4_096


@contextmanager
def open_log(path):
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    with os.fdopen(fd, "rb") as stream:
        metadata = os.fstat(fd)
        if not stat.S_ISREG(metadata.st_mode) or metadata.st_nlink != 1:
            raise ValueError("Unsafe confirmation queue")
        yield stream


def snapshot(stream):
    lines = []
    # The API locks the open log while appending. Release it before the operator
    # reads the catalog so new submissions can still be projected.
    fcntl.flock(stream, fcntl.LOCK_SH)
    try:
        while line := stream.readline(MAX_LINE_BYTES + 3):
            content = line.removesuffix(b"\n").removesuffix(b"\r")
            if not line.endswith(b"\n") or len(content) > MAX_LINE_BYTES or len(lines) == MAX_LINES:
                raise ValueError("Incomplete or oversized confirmation batch")
            lines.append(line)
    finally:
        fcntl.flock(stream, fcntl.LOCK_UN)
    return lines


def acknowledge(path, directory_fd, original, lines, selected):
    """Replace only the inspected prefix while holding the API writer's stable lock."""
    with projection_lock(path), open_log(path) as current:
        metadata = os.fstat(current.fileno())
        if not os.path.samestat(metadata, os.fstat(original.fileno())):
            raise ValueError("Confirmation queue was replaced")
        prefix = b"".join(lines)
        if current.read(len(prefix)) != prefix:
            raise ValueError("Confirmation snapshot changed")

        fd, temporary = tempfile.mkstemp(dir=path.parent, prefix=".confirmation-sweep-")
        try:
            with os.fdopen(fd, "wb") as output:
                output.writelines(line for index, line in enumerate(lines) if index not in selected)
                shutil.copyfileobj(current, output)
                output.flush()
                os.fsync(output.fileno())
            os.replace(temporary, path)
            os.fsync(directory_fd)
        finally:
            Path(temporary).unlink(missing_ok=True)


def serve(path, incoming, outgoing, *, dry_run=False):
    directory_fd = os.open(path.parent, os.O_RDONLY | os.O_DIRECTORY)
    try:
        if not dry_run:
            # A separate importer lock spans the whole handoff, including work
            # on independent operator checkouts. API writers use projection_lock.
            fcntl.flock(directory_fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        with open_log(path) as stream:
            lines = snapshot(stream)
            outgoing.write(json.dumps([line.rstrip(b"\r\n").decode("utf-8") for line in lines]) + "\n")
            outgoing.flush()
            if dry_run:
                return
            reply = incoming.readline(8 * MAX_LINES)
            if not reply.endswith("\n"):
                raise ValueError("No complete acknowledgement")
            selected = json.loads(reply)
            if (not isinstance(selected, list) or len(selected) > len(lines)
                    or any(type(i) is not int or not 0 <= i < len(lines) for i in selected)
                    or len(set(selected)) != len(selected)):
                raise ValueError("Invalid acknowledgement")
            if selected:
                acknowledge(path, directory_fd, stream, lines, set(selected))
            outgoing.write(json.dumps({"acknowledged": len(selected)}) + "\n")
            outgoing.flush()
    finally:
        os.close(directory_fd)


if __name__ == "__main__":
    args = sys.argv[1:]
    path = LOG
    if args == ["--ssh"]:
        operation = os.environ.get("SSH_ORIGINAL_COMMAND")
        if os.geteuid() == 0 or operation not in ("inspect", "sweep"):
            sys.exit("The confirmation key requires a non-root account and an inspect or sweep request.")
        dry_run = operation == "inspect"
    elif len(args) == 2 and args[0] == "--preview-file":
        path = Path(args[1])
        dry_run = True
    elif args in ([], ["--dry-run"]):
        dry_run = bool(args)
    else:
        sys.exit("Unexpected confirmation sweep arguments")
    try:
        serve(path, sys.stdin, sys.stdout, dry_run=dry_run)
    except BlockingIOError:
        sys.exit("Another confirmation sweep is in progress. Retry later.")
    except FileNotFoundError:
        sys.exit("A required confirmation file or directory is missing. Check the queue before retrying.")
    except PermissionError:
        sys.exit("Permission denied during the confirmation handoff. Check access before retrying.")
    except (OSError, ValueError):
        sys.exit("Confirmation queue handoff failed. Check the queue before retrying.")
