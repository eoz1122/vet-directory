"""Exercise the actual sweep protocol with synthetic files and local pipes in place of SSH."""
import fcntl
import io
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Event

import pytest

API_DIR = Path(__file__).resolve().parents[2] / "api"
sys.path.insert(0, str(API_DIR))
sys.path.insert(0, str(Path(__file__).parent))
import confirmation_sweep as queue
import sweep_confirmations as sweep
from submission_logs import append_record


def record(key):
    return {"date": "2025-01-02", "vetId": key, "submission_id": "synthetic-" + key}


def append(path, key):
    return append_record(path, record(key), ("date", "vetId"))


def process_command(path, dry_run=False):
    code = (
        "import sys; from pathlib import Path; sys.path.insert(0, sys.argv[1]); "
        "from confirmation_sweep import serve; "
        "serve(Path(sys.argv[2]), sys.stdin, sys.stdout, dry_run=sys.argv[3]=='1')"
    )
    return [sys.executable, "-c", code, str(API_DIR), str(path), str(int(dry_run))]


def test_overlapping_operators_new_arrival_and_retry(monkeypatch, tmp_path):
    path = tmp_path / "confirmations.jsonl"
    catalog = tmp_path / "review" / "vets.json"
    catalog.parent.mkdir()
    vets = [{"id": key, "verification": {"status": "Unverified"}} for key in ("A", "B", "C")]
    catalog.write_text(json.dumps(vets))
    second_catalog = tmp_path / "other-review" / "vets.json"
    second_catalog.parent.mkdir()
    second_catalog.write_bytes(catalog.read_bytes())
    append(path, "A")
    monkeypatch.setattr(sweep, "VETS_JSON", str(catalog))
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: process_command(path, dry_run))
    original_write = sweep.write_vets_atomically
    busy_codes = []

    def overlap(destination, updated):
        append(path, "B")
        with monkeypatch.context() as second:
            second.setattr(sweep, "VETS_JSON", str(second_catalog))
            second.setattr(sweep, "write_vets_atomically", original_write)
            busy_codes.append(sweep.main([]))
        return original_write(destination, updated)

    monkeypatch.setattr(sweep, "write_vets_atomically", overlap)
    assert sweep.main([]) == 0
    assert busy_codes == [1]
    assert json.loads(second_catalog.read_bytes()) == vets
    assert [json.loads(line)["vetId"] for line in path.read_text().splitlines()] == ["B"]
    monkeypatch.setattr(sweep, "write_vets_atomically", original_write)
    assert sweep.main([]) == 0
    assert sweep.main([]) == 0
    result = json.loads(catalog.read_text())
    assert path.read_bytes() == b""
    for vet in result[:2]:
        assert vet["pending_community_confirmations"] == [{"date": "2025-01-02", "source": "site_button"}]
    assert "pending_community_confirmations" not in result[2]
    assert [vet["verification"] for vet in result] == [vet["verification"] for vet in vets]


def test_review_save_then_lost_ack_can_retry_with_mixed_legacy_rows(monkeypatch, tmp_path):
    path = tmp_path / "confirmations.jsonl"
    legacy = b'{"date":"2025-01-02","vetId":"A"}\r\n'
    unknown = b'{"vetId": "Unknown", "date": "2025-01-02"}\n'
    path.write_bytes(legacy + unknown)
    catalog = tmp_path / "review" / "vets.json"
    catalog.parent.mkdir()
    catalog.write_text('[{"id":"A"}]')
    monkeypatch.setattr(sweep, "VETS_JSON", str(catalog))
    broken = [sys.executable, "-c",
              "import sys,json; print(json.dumps(open(sys.argv[1]).read().splitlines()),flush=True); "
              "sys.stdin.readline(); sys.exit(1)", str(path)]
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: broken)
    assert sweep.main([]) == 1
    assert path.read_bytes() == legacy + unknown
    saved = catalog.read_bytes()
    assert len(json.loads(saved)[0]["pending_community_confirmations"]) == 1
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: process_command(path, dry_run))
    assert sweep.main([]) == 0
    assert path.read_bytes() == unknown
    assert catalog.read_bytes() == saved


def test_append_while_acknowledging_uses_writer_lock(monkeypatch, tmp_path):
    path = tmp_path / "confirmations.jsonl"
    append(path, "A")
    append(path, "B")
    inside_replace = Event()
    writer_started = Event()
    release = Event()
    real_replace = queue.os.replace

    def replace(source, dest):
        if Path(dest) == path:
            with Path(str(path) + ".lock").open("rb") as contender:
                with pytest.raises(BlockingIOError):
                    fcntl.flock(contender, fcntl.LOCK_EX | fcntl.LOCK_NB)
            inside_replace.set()
            assert release.wait(5)
        return real_replace(source, dest)

    def write():
        writer_started.set()
        return append(path, "C")

    monkeypatch.setattr(queue.os, "replace", replace)
    with ThreadPoolExecutor(max_workers=2) as pool:
        ack = pool.submit(queue.serve, path, io.StringIO("[0]\n"), io.StringIO())
        try:
            assert inside_replace.wait(5)
            writer = pool.submit(write)
            assert writer_started.wait(5)
            assert not writer.done()
        finally:
            release.set()
        ack.result(timeout=5)
        assert writer.result(timeout=5) == "created"
    assert [json.loads(line)["vetId"] for line in path.read_text().splitlines()] == ["B", "C"]
    assert append(path, "B") == "duplicate"


def test_dry_run_is_read_only_and_interrupted_session_keeps_snapshot(tmp_path):
    path = tmp_path / "confirmations.jsonl"
    raw = (json.dumps(record("A")) + "\n").encode()
    path.write_bytes(raw)
    before = set(tmp_path.iterdir())
    queue.serve(path, io.StringIO(), io.StringIO(), dry_run=True)
    assert set(tmp_path.iterdir()) == before
    with subprocess.Popen(process_command(path), stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, text=True) as operator:
        assert len(json.loads(operator.stdout.readline())) == 1
        operator.stdin.close()
        assert operator.wait(timeout=5) != 0
    assert path.read_bytes() == raw


@pytest.mark.parametrize("reply", ["[1]", "[-1]", "[true]", "[0,0]", "null"])
def test_invalid_ack_is_non_destructive(tmp_path, reply):
    path = tmp_path / "confirmations.jsonl"
    raw = (json.dumps(record("A")) + "\n").encode()
    path.write_bytes(raw)
    with pytest.raises(ValueError):
        queue.serve(path, io.StringIO(reply + "\n"), io.StringIO())
    assert path.read_bytes() == raw



@pytest.mark.parametrize("replace_file", [True, False])
def test_stale_snapshot_cannot_acknowledge_changed_queue(tmp_path, replace_file):
    path = tmp_path / "confirmations.jsonl"
    append(path, "A")
    with subprocess.Popen(process_command(path), stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, text=True) as operator:
        rows = json.loads(operator.stdout.readline())
        assert json.loads(rows[0])["vetId"] == "A"
        with queue.projection_lock(path):
            if replace_file:
                replacement = path.with_name("replacement")
                replacement.write_bytes(path.read_bytes())
                replacement.replace(path)
            else:
                path.write_text(json.dumps(record("B")) + "\n")
        expected = path.read_bytes()
        operator.communicate("[0]\n", timeout=5)
        assert operator.returncode != 0
    assert path.read_bytes() == expected


def test_lost_completion_reply_after_ack_is_idempotent(monkeypatch, tmp_path):
    path = tmp_path / "confirmations.jsonl"
    append(path, "A")
    catalog = tmp_path / "review" / "vets.json"
    catalog.parent.mkdir()
    catalog.write_text('[{"id":"A"}]')
    monkeypatch.setattr(sweep, "VETS_JSON", str(catalog))
    command = process_command(path)
    command[2] += "; sys.exit(1)"
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: command)
    assert sweep.main([]) == 1
    assert path.read_bytes() == b""
    saved = catalog.read_bytes()
    assert len(json.loads(saved)[0]["pending_community_confirmations"]) == 1
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: process_command(path, dry_run))
    assert sweep.main([]) == 0
    assert catalog.read_bytes() == saved


def test_no_success_without_a_durable_acknowledgement(monkeypatch, tmp_path):
    catalog = tmp_path / "vets.json"
    catalog.write_text('[{"id":"A"}]')
    monkeypatch.setattr(sweep, "VETS_JSON", str(catalog))
    command = [sys.executable, "-c",
               "import json,sys; print(json.dumps([sys.argv[1]]), flush=True); sys.stdin.readline()",
               json.dumps(record("A"))]
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: command)
    assert sweep.main([]) == 1
    assert len(json.loads(catalog.read_text())[0]["pending_community_confirmations"]) == 1

@pytest.mark.parametrize("dry_run", [False, True])
@pytest.mark.parametrize("contents", [b"", b"\n \t\r\n"])
def test_only_successful_zero_byte_read_reports_empty(monkeypatch, tmp_path, capsys, dry_run, contents):
    path = tmp_path / "confirmations.jsonl"
    path.write_bytes(contents)
    monkeypatch.setattr(sweep, "remote_command", lambda dry: process_command(path, dry))
    monkeypatch.setattr(sys, "argv", ["sweep"] + (["--dry-run"] if dry_run else []))

    assert sweep.main() == 0
    out, err = capsys.readouterr()
    assert ("confirmations log is empty" in out) == (contents == b"")
    if contents:
        assert "blank lines" in out
    assert err == ""
    assert list(tmp_path.iterdir()) == [path]
    assert path.read_bytes() == contents


@pytest.mark.parametrize("failure", ["missing", "denied", "after_first_line"])
def test_failed_file_read_never_publishes_a_partial_batch(monkeypatch, tmp_path, failure):
    path = tmp_path / "confirmations.jsonl"
    raw = (json.dumps(record("A")) + "\n" + json.dumps(record("B")) + "\n").encode()
    if failure != "missing":
        path.write_bytes(raw)
    if failure == "denied":
        real_open = queue.os.open

        def deny_queue(target, flags, *args):
            if target == path:
                raise PermissionError("synthetic access denial")
            return real_open(target, flags, *args)

        monkeypatch.setattr(queue.os, "open", deny_queue)
    elif failure == "after_first_line":
        real_fdopen = queue.os.fdopen

        def fail_second_read(fd, *args):
            stream = real_fdopen(fd, *args)
            read = stream.readline

            def readline(limit):
                if stream.tell():
                    raise OSError("synthetic read failure")
                return read(limit)

            stream.readline = readline
            return stream

        monkeypatch.setattr(queue.os, "fdopen", fail_second_read)

    incoming, outgoing = io.StringIO("[0]\n"), io.StringIO()
    with pytest.raises(OSError):
        queue.serve(path, incoming, outgoing)
    assert outgoing.getvalue() == ""
    assert incoming.tell() == 0
    if failure == "missing":
        assert not path.exists()
    else:
        assert path.read_bytes() == raw


def test_missing_queue_cli_reports_the_cause_and_never_starts_review(monkeypatch, tmp_path, capfd):
    helper = tmp_path / "confirmation_sweep.py"
    helper.write_bytes((API_DIR / helper.name).read_bytes())
    monkeypatch.setenv("PYTHONPATH", str(API_DIR))
    monkeypatch.setattr(sweep, "remote_command", lambda dry_run: [sys.executable, str(helper)])
    monkeypatch.setattr(sys, "argv", ["sweep"])
    monkeypatch.setattr(sweep, "review_batch", lambda *args: pytest.fail("unexpected review"))

    assert sweep.main() == 1
    out, err = capfd.readouterr()
    assert "missing" in err.lower()
    assert str(tmp_path) not in err
    assert out == ""
    assert not (tmp_path / "confirmations.jsonl").exists()
