#!/usr/bin/env python3
"""Sweep community ConfirmEnglish submissions from the VPS into vets.json.

The API appends each confirmation as a JSONL line to
/home/englishspeaking/englishspeakinggermany.online/api/confirmations.jsonl
(see api/main.py append_confirmation). This script:

  1. opens a batch with the API-side confirmation_sweep.py helper over SSH,
  2. applies each record to web-app/src/data/vets.json (CRLF preserved):
     dated pending community evidence without changing verification state,
  3. acknowledges the saved entries within that same batch,
  4. prints a summary. Committing/pushing is left to the caller.

Run from the repo root. Use --dry-run to preview via the restricted SSH key,
or --dry-run --input FILE to preview a local confirmation file offline.
"""
import argparse
import fcntl
import json
import os
import stat
import subprocess
import sys
import tempfile
from contextlib import suppress
from datetime import date
from pathlib import Path

SWEEP_HOST = "englishspeaking@72.62.95.46"
LOCAL_HELPER = Path(__file__).resolve().parents[2] / "api" / "confirmation_sweep.py"
VETS_JSON = "web-app/src/data/vets.json"
MAX_BATCH_LINES = 1_000
MAX_LINE_BYTES = 4_096
MAX_VET_ID_LENGTH = 100


class ConfirmationLogError(ValueError):
    """Raised when an untrusted confirmation log record is unsafe to process."""


def parse_confirmation_lines(lines: list[str]) -> list[dict]:
    """Parse and validate all remote JSONL records or reject the whole batch."""
    records = []
    invalid_lines = []

    for line_number, line in enumerate(lines, start=1):
        if len(line.encode("utf-8")) > MAX_LINE_BYTES:
            invalid_lines.append(line_number)
            continue
        try:
            record = json.loads(line)
        except json.JSONDecodeError:
            invalid_lines.append(line_number)
            continue

        if not isinstance(record, dict):
            invalid_lines.append(line_number)
            continue

        vet_id = record.get("vetId")
        record_date = record.get("date")
        if not isinstance(vet_id, str) or not vet_id.strip() or len(vet_id) > MAX_VET_ID_LENGTH:
            invalid_lines.append(line_number)
            continue
        if not isinstance(record_date, str):
            invalid_lines.append(line_number)
            continue

        try:
            parsed_date = date.fromisoformat(record_date)
        except ValueError:
            invalid_lines.append(line_number)
            continue
        if parsed_date.isoformat() != record_date or parsed_date > date.today():
            invalid_lines.append(line_number)
            continue

        records.append(record)

    if invalid_lines:
        line_list = ", ".join(str(line_number) for line_number in invalid_lines)
        raise ConfirmationLogError(f"invalid confirmation log line(s): {line_list}")

    return records


def read_vets(path: str | Path) -> list:
    """Load UTF-8 JSON with standard LF or CRLF line endings."""
    target_path = Path(path)
    raw = target_path.read_bytes()
    non_crlf = raw.replace(b"\r\n", b"")
    if b"\r" in non_crlf:
        raise ValueError("vets.json contains a bare carriage return")

    vets = json.loads(raw.decode("utf-8"))
    if not isinstance(vets, list):
        raise ValueError("vets.json must contain a JSON array")
    return vets


def _stage_bytes(target_path: Path, content: bytes, mode: int) -> Path:
    descriptor, temporary_name = tempfile.mkstemp(
        dir=target_path.parent,
        prefix=f".{target_path.name}.",
        suffix=".tmp",
    )
    temporary_path = Path(temporary_name)
    try:
        with os.fdopen(descriptor, "wb") as temporary_file:
            temporary_file.write(content)
            temporary_file.flush()
            os.fsync(temporary_file.fileno())
        os.chmod(temporary_path, mode)
        return temporary_path
    except Exception:
        temporary_path.unlink(missing_ok=True)
        raise


def write_vets_atomically(path: str | Path, vets: list) -> Path:
    """Create a rotating backup, then atomically replace the canonical dataset."""
    target_path = Path(path)
    original = target_path.read_bytes()
    mode = stat.S_IMODE(target_path.stat().st_mode)
    output = (json.dumps(vets, indent=2, ensure_ascii=False).replace("\n", "\r\n") + "\r\n").encode("utf-8")
    backup_path = target_path.with_name(f"{target_path.name}.bak")
    staged_paths = []

    try:
        backup_temporary = _stage_bytes(target_path, original, mode)
        staged_paths.append(backup_temporary)
        output_temporary = _stage_bytes(target_path, output, mode)
        staged_paths.append(output_temporary)

        os.replace(backup_temporary, backup_path)
        staged_paths.remove(backup_temporary)
        os.replace(output_temporary, target_path)
        staged_paths.remove(output_temporary)

        directory_descriptor = os.open(target_path.parent, os.O_RDONLY)
        try:
            os.fsync(directory_descriptor)
        finally:
            os.close(directory_descriptor)
    finally:
        for staged_path in staged_paths:
            staged_path.unlink(missing_ok=True)

    return backup_path


def apply_confirmations(vets: list, records: list) -> tuple[list, list]:
    """Record confirmation submissions as pending evidence in place.

    Returns (applied_vet_ids, unknown_vet_ids). Idempotent: a signal for the
    same vet and date is added once; verification state remains unchanged.
    """
    by_id = {v["id"]: v for v in vets}
    applied, unknown = [], []
    for rec in records:
        vet = by_id.get(rec.get("vetId", ""))
        if vet is None:
            if rec.get("vetId") and rec["vetId"] not in unknown:
                unknown.append(rec["vetId"])
            continue
        date = rec.get("date", "")
        if not date:
            continue
        pending = vet.get("pending_community_confirmations")
        if pending is None:
            pending = []
        if not isinstance(pending, list) or any(
            not isinstance(item, dict)
            or set(item) != {"date", "source"}
            or not isinstance(item["date"], str)
            or item["source"] != "site_button"
            for item in pending
        ):
            raise ValueError(
                f"invalid pending_community_confirmations for vet {vet['id']}"
            )

        confirmation = {"date": date, "source": "site_button"}
        if confirmation not in pending:
            pending.append(confirmation)
            vet["pending_community_confirmations"] = pending
            applied.append(vet["id"])
    return applied, unknown


def remote_command(dry_run: bool) -> list[str]:
    return [
        "ssh", "-F", "/dev/null", "-T",
        "-o", "BatchMode=yes", "-o", "ConnectTimeout=10",
        "-o", "ServerAliveInterval=10", "-o", "ServerAliveCountMax=3",
        "-o", "IdentitiesOnly=yes", "-o", "IdentityFile=~/.ssh/esv-confirmations",
        "-o", "PreferredAuthentications=publickey", "-o", "StrictHostKeyChecking=yes",
        "-o", "ClearAllForwardings=yes", SWEEP_HOST, "inspect" if dry_run else "sweep",
    ]


def review_batch(lines: list[str], dry_run: bool) -> list[int]:
    if len(lines) > MAX_BATCH_LINES:
        raise ConfirmationLogError("Confirmation batch exceeds the record limit")
    positions = [i for i, line in enumerate(lines) if line.strip()]
    if not positions:
        return []
    records = parse_confirmation_lines([lines[i] for i in positions])
    catalog = Path(VETS_JSON)
    directory = os.open(catalog.parent, os.O_RDONLY | os.O_DIRECTORY)
    try:
        if not dry_run:
            # Also serialize local catalog writes if a remote session disconnects.
            fcntl.flock(directory, fcntl.LOCK_EX | fcntl.LOCK_NB)
        vets = read_vets(catalog)
        applied, unknown = apply_confirmations(vets, records)
        print(f"New pending review entries: {len(applied)} ({', '.join(applied) or 'none'}).")
        if unknown:
            print(f"Unknown practice IDs kept in the queue: {', '.join(unknown)}")
        if dry_run:
            print(f"Dry run: {len(applied)} new review entries. No changes written.")
            return []
        unknown_ids = set(unknown)
        processed = [pos for pos, record in zip(positions, records) if record["vetId"] not in unknown_ids]
        if applied:
            backup = write_vets_atomically(catalog, vets)
            print(f"Saved {len(applied)} new review entries. Previous catalog saved to {backup}.")
        elif processed:
            # A previous session may have installed the catalog and lost its
            # directory sync or acknowledgement. Confirm durability before retry.
            with catalog.open("rb") as existing:
                os.fsync(existing.fileno())
            os.fsync(directory)
        return processed
    finally:
        os.close(directory)


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Import or preview confirmation records.", allow_abbrev=False)
    parser.add_argument("--dry-run", action="store_true", help="preview without saving or acknowledging")
    parser.add_argument("--input", type=Path, metavar="FILE", help="use a local file offline (requires --dry-run)")
    args = parser.parse_args(argv)
    dry_run = args.dry_run
    if args.input is None:
        command = remote_command(dry_run)
    else:
        if not dry_run:
            parser.error("--input requires --dry-run")
        command = [sys.executable, "-E", "-S", "-B", "-u", str(LOCAL_HELPER), "--preview-file", str(args.input)]
    try:
        with subprocess.Popen(command, stdin=subprocess.PIPE,
                              stdout=subprocess.PIPE, text=True, encoding="utf-8") as helper:
            try:
                # JSON escaping can expand one input byte to six ASCII characters.
                limit = MAX_BATCH_LINES * (6 * (MAX_LINE_BYTES + 2) + 4) + 4
                frame = helper.stdout.readline(limit)
                if not frame.endswith("\n"):
                    raise ConfirmationLogError(
                        "Could not read a complete snapshot from the confirmation file. "
                        "No acknowledgement was sent."
                    )
                lines = json.loads(frame)
                if not isinstance(lines, list) or not all(isinstance(line, str) for line in lines):
                    raise ConfirmationLogError("Invalid snapshot received")
                processed = review_batch(lines, dry_run)
                if not dry_run:
                    helper.stdin.write(json.dumps(processed) + "\n")
                    helper.stdin.close()
                    receipt = helper.stdout.readline(128)
                    if not receipt.endswith("\n") or json.loads(receipt) != {"acknowledged": len(processed)}:
                        raise ConfirmationLogError("Missing or incorrect acknowledgement. Retry the sweep.")
            finally:
                with suppress(BrokenPipeError):
                    helper.stdin.close()
                helper.stdout.close()
            if helper.wait() != 0:
                raise ConfirmationLogError("The helper did not confirm completion. Retry the sweep.")
        if not lines:
            print("Nothing to sweep: confirmations log is empty.")
        elif not any(line.strip() for line in lines):
            print("The confirmation file contains only blank lines. No records to review.")
        elif processed:
            print(f"Acknowledged {len(processed)} confirmation records.")
        return 0
    except (OSError, ValueError, TypeError) as error:
        print(f"ERROR: confirmation sweep failed: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
