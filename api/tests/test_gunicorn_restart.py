"""Exercise Gunicorn's real worker lifecycle against a disposable copy of the API."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import ExitStack, closing
from http.client import HTTPConnection
from importlib.metadata import version
import json
import os
from pathlib import Path
import shutil
import signal
import socket
import sqlite3
import subprocess
import sys
import time

import pytest

API = Path(__file__).resolve().parents[1]

# Pause each accepted request just before its durable write. Gunicorn's TERM
# handler clears worker.alive while the request is still running.
HOOKS = """
from pathlib import Path
import time

def post_worker_init(worker):
    from main import SubmissionStore
    prepare = SubmissionStore.prepare
    def gated_prepare(self, *args, **kwargs):
        if Path("hold").exists():
            Path(f"active-{worker.pid}").touch()
            deadline = time.monotonic() + 15
            while worker.alive and time.monotonic() < deadline:
                time.sleep(0.01)
            if worker.alive:
                raise RuntimeError("Worker never received the graceful stop")
            Path(f"draining-{worker.pid}").touch()
        return prepare(self, *args, **kwargs)
    SubmissionStore.prepare = gated_prepare
    disabled = getattr(worker.cfg, "control_socket_disable", False)
    Path(f"ready-{worker.pid}").write_text("off" if disabled else "on")

def worker_exit(server, worker):
    Path(f"done-{worker.pid}").touch()
"""


def test_runtime_and_ci_pin_the_installed_server():
    pin = "gunicorn==" + version("gunicorn")
    for filename in ("requirements.txt", "requirements-dev.txt"):
        assert pin in (API / filename).read_text().splitlines()


def wait_for(condition):
    deadline = time.monotonic() + 15
    while not condition():
        if time.monotonic() >= deadline:
            pytest.fail("Timed out waiting for the Gunicorn worker lifecycle")
        time.sleep(0.02)


def start_server(stack, api, listener):
    env = {
        "HOME": str(api.parent), "TMPDIR": str(api.parent), "XDG_RUNTIME_DIR": str(api.parent),
        "PATH": os.defpath, "PYTHONDONTWRITEBYTECODE": "1", "PYTHON_DOTENV_DISABLED": "1",
        "MAX_PUBLIC_EMAILS_PER_HOUR": "0", "CONFIRMATION_EMAILS_ENABLED": "false",
    }
    process = subprocess.Popen(
        [sys.executable, "-m", "gunicorn", "--workers", "3", "--bind",
         f"fd://{listener.fileno()}", "main:app"],
        cwd=api, env=env, pass_fds=(listener.fileno(),), start_new_session=True,
    )

    def stop():
        if process.poll() is None:
            process.terminate()
            try:
                process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                os.killpg(process.pid, signal.SIGKILL)
                process.wait(timeout=5)
    stack.callback(stop)
    return process


def request(port, email=None):
    with closing(HTTPConnection("127.0.0.1", port, timeout=25)) as client:
        if email is None:
            client.request("GET", "/api/health")
        else:
            data = {"email": email, "source": "site_footer", "consent": True}
            client.request("POST", "/api/newsletter", json.dumps(data), {"Content-Type": "application/json"})
        response = client.getresponse()
        assert response.status == 200
        return json.load(response)


def saved_records(api, emails):
    with closing(sqlite3.connect(api / "submissions.sqlite3")) as db:
        rows = db.execute("SELECT id, payload, projected, status, attempts FROM submissions").fetchall()
        assert db.execute("SELECT count(*) FROM notification_attempts").fetchone() == (0,)
        assert db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
    assert sorted(json.loads(row[1])["email"] for row in rows) == emails
    assert all(row[2:] == (1, "pending", 0) for row in rows)
    projection = [json.loads(line) for line in (api / "newsletter_subscribers.jsonl").read_text().splitlines()]
    assert sorted(record["email"] for record in projection) == emails
    assert sorted(record["submission_id"] for record in projection) == sorted(row[0] for row in rows)
    return sorted(row[0] for row in rows)


@pytest.mark.parametrize("action", ["reload", "restart"])
def test_submissions_finish_once_across_worker_change(tmp_path, action):
    api = tmp_path / "api"
    api.mkdir()
    for name in ("main", "form_validation", "submission_store", "submission_logs", "submission_index"):
        shutil.copyfile(API / f"{name}.py", api / f"{name}.py")
    (api / "valid_vet_ids.json").write_text('["Fixture"]')
    catalog = tmp_path / "web-app/src/data/vets.json"
    catalog.parent.mkdir(parents=True)
    catalog.write_text('[{"id":"Fixture","practice_name":"Test practice","city":"Test city"}]')
    config = API / "gunicorn.conf.py"
    (api / config.name).write_text((config.read_text() if config.exists() else "") + "\n" + HOOKS)
    hold = api / "hold"
    emails = [f"worker-{i}@example.test" for i in range(3)]

    def pids(event):
        return {p.name.split("-")[1] for p in api.glob(f"{event}-*")}

    with socket.socket() as listener, ExitStack() as stack:
        listener.bind(("127.0.0.1", 0))
        listener.listen()
        port = listener.getsockname()[1]
        master = start_server(stack, api, listener)
        wait_for(lambda: len(pids("ready")) == 3)
        original = pids("ready")
        assert request(port)["status"] == "ok"
        hold.touch()
        with ThreadPoolExecutor(3) as clients:
            pending = [clients.submit(request, port, email) for email in emails]
            wait_for(lambda: pids("active") == original)
            if action == "reload":
                master.send_signal(signal.SIGHUP)
            else:
                # Model a service stop that signals the master and its workers.
                os.killpg(master.pid, signal.SIGTERM)
            assert all(future.result(timeout=25)["success"] for future in pending)
        assert pids("draining") == original
        hold.unlink()
        wait_for(lambda: pids("done") == original)
        if action == "restart":
            assert master.wait(timeout=10) == 0
            start_server(stack, api, listener)
        wait_for(lambda: len(pids("ready") - original) == 3)
        assert request(port)["status"] == "ok"
        before_retry = saved_records(api, emails)
        for email in emails:
            assert request(port, email)["success"]
        assert saved_records(api, emails) == before_retry
        assert all(p.read_text() == "off" for p in api.glob("ready-*"))
        assert not (tmp_path / "gunicorn.ctl").exists()
