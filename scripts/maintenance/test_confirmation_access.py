"""Exercise the operator CLI and per-key SSH entry point using only synthetic queues."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys

import pytest

MAINTENANCE = Path(__file__).resolve().parent
API = MAINTENANCE.parents[1] / "api"
IMPORTER = MAINTENANCE / "sweep_confirmations.py"
sys.path.insert(0, str(MAINTENANCE))
import sweep_confirmations as sweep


def row(key):
    return json.dumps({"vetId": key, "date": "2025-01-02"}) + "\n"


def snapshot(directory):
    return {
        path.relative_to(directory): (path.read_bytes(), path.stat().st_mtime_ns)
        for path in directory.rglob("*") if path.is_file()
    }


def run_cli(argv, cwd, env, reply=""):
    return subprocess.run(argv, input=reply, capture_output=True, text=True,
                          cwd=cwd, env=env, timeout=10)


@pytest.fixture
def offline(tmp_path):
    store = tmp_path / "review"
    catalog = store / sweep.VETS_JSON
    catalog.parent.mkdir(parents=True)
    catalog.write_bytes(b'[{"id": "A"}]\r\n')
    catalog.with_suffix(".json.bak").write_bytes(b"earlier catalog")
    queue = store / "confirmations.jsonl"
    queue.write_text(row("A") + row("unknown") + row("A"))
    (store / "subscribers.jsonl").write_bytes(b"unrelated projection\n")
    (store / "submissions.sqlite3").write_bytes(b"synthetic canonical record sentinel")
    (store / "confirmations.jsonl.idx").write_bytes(b"existing index sentinel")
    ssh = tmp_path / "ssh"
    ssh.write_text('#!/bin/sh\necho invoked > "$SSH_MARKER"\nexit 90\n')
    ssh.chmod(0o700)
    marker = tmp_path / "ssh-called"
    env = dict(os.environ, PATH=str(tmp_path), SSH_MARKER=str(marker))
    return store, queue, marker, env


@pytest.mark.parametrize(("case", "success", "message"), [
    ("mixed", True, "1 new review entries"),
    ("empty", True, "log is empty"),
    ("missing", False, "missing"),
    ("truncated", False, "failed"),
    ("invalid", False, "invalid confirmation log line"),
    ("write", False, "--dry-run"),
])
def test_offline_cli_preserves_every_file(offline, case, success, message):
    store, queue, marker, env = offline
    if case == "missing":
        queue.unlink()
    elif case == "empty":
        queue.write_bytes(b"")
    elif case == "truncated":
        queue.write_text(row("A") + row("unknown").rstrip("\n"))
    elif case == "invalid":
        queue.write_text(row("A") + "{}\n")
    before = snapshot(store)
    args = [] if case == "write" else ["--dry-run"]
    result = run_cli([sys.executable, str(IMPORTER), *args, "--input", queue.name], store, env)
    assert not marker.exists(), "offline mode attempted SSH"
    assert snapshot(store) == before
    assert (result.returncode == 0) == success
    assert message in result.stdout + result.stderr
    assert "Acknowledged " not in result.stdout
    if case == "mixed":
        assert "Unknown practice IDs kept in the queue: unknown" in result.stdout


@pytest.mark.parametrize(("preview", "operation"), [(True, "inspect"), (False, "sweep")])
def test_ssh_uses_only_the_maintenance_identity(preview, operation):
    command = sweep.remote_command(preview)
    assert command[-2:] == ["englishspeaking@72.62.95.46", operation]
    assert command[:3] == ["ssh", "-F", "/dev/null"]
    for option in ("IdentitiesOnly=yes", "IdentityFile=~/.ssh/esv-confirmations",
                   "PreferredAuthentications=publickey", "StrictHostKeyChecking=yes",
                   "BatchMode=yes", "ClearAllForwardings=yes"):
        assert option in command


@pytest.mark.parametrize("operation", ["inspect", "sweep", "", "inspect other.jsonl",
                                        "--preview-file other.jsonl", "other", None])
def test_restricted_key_operates_only_on_confirmations(tmp_path, operation):
    for name in ("confirmation_sweep.py", "submission_logs.py", "submission_index.py"):
        shutil.copyfile(API / name, tmp_path / name)
    queue = tmp_path / "confirmations.jsonl"
    queue.write_text(row("A") + row("B"))
    other = tmp_path / "other.jsonl"
    other.write_text(row("other"))
    env = os.environ.copy()
    env.pop("SSH_ORIGINAL_COMMAND", None)
    if operation is not None:
        env["SSH_ORIGINAL_COMMAND"] = operation
    result = run_cli([sys.executable, "-E", "-S", "-B", "-u",
                      str(tmp_path / "confirmation_sweep.py"), "--ssh"], tmp_path, env, "[0]\n")
    assert other.read_text() == row("other")
    if operation in ("inspect", "sweep") and os.geteuid() != 0:
        assert result.returncode == 0, result.stderr
        frames = [json.loads(line) for line in result.stdout.splitlines()]
        assert frames[0] == [row("A").strip(), row("B").strip()]
        assert frames[1:] == ([{"acknowledged": 1}] if operation == "sweep" else [])
        assert queue.read_text() == (row("B") if operation == "sweep" else row("A") + row("B"))
    else:
        assert result.returncode != 0
        assert result.stdout == ""
        assert queue.read_text() == row("A") + row("B")
