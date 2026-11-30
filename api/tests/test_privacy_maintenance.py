"""Exercise the operator workflow using isolated, synthetic submissions."""

import hashlib
import json
import shutil
from datetime import datetime, timezone

import pytest

from submission_logs import append_record
from submission_store import SubmissionStore
from privacy_maintenance import (
    PrivacyJournal,
    apply_policy,
    expire_backups,
    plan_policy,
)


DAY = 86400
NOW = datetime(2026, 11, 30, 12, tzinfo=timezone.utc).timestamp()
TARGET = "one@example.invalid"
OTHER = "someone@example.invalid"


def email_key(email):
    return hashlib.sha256(email.lower().encode()).hexdigest()


@pytest.fixture
def files(tmp_path):
    data = tmp_path / "api"
    data.mkdir()
    journal = PrivacyJournal.initialize(tmp_path / "private" / "decisions.sqlite3")
    store = SubmissionStore(data / "submissions.sqlite3")
    return data, journal, store


def put(store, kind, payload, key, created):
    row = store.prepare(
        kind, key, payload, "synthetic subject", "synthetic body", payload.get("email")
    )
    with store.connection() as db:
        db.execute(
            "UPDATE submissions SET created_at = ? WHERE id = ?", (created, row["id"])
        )
    return row["id"]


def ids(store):
    with store.connection() as db:
        return {row["id"] for row in db.execute("SELECT id FROM submissions")}


def test_resolution_and_report_deadlines(files):
    data, journal, store = files
    closed = put(store, "contact", {"email": OTHER}, "closed", NOW - 180 * DAY)
    recent = put(store, "contact", {"email": OTHER}, "recent", NOW - 180 * DAY)
    open_case = put(store, "contact", {"email": OTHER}, "unresolved", NOW - 300 * DAY)
    old = put(store, "confirmation", {"vetId": "v1"}, "old", NOW - 90 * DAY)
    new = put(store, "confirmation", {"vetId": "v2"}, "new", NOW - 5 * DAY)
    reviewed = put(store, "confirmation", {"vetId": "v3"}, "reviewed", NOW - 8 * DAY)
    for record_id, delta in [(closed, 90), (recent, 89)]:
        journal.record("resolve", record_id, NOW - delta * DAY)
    journal.record("review", reviewed, NOW)
    log = data / "confirmations.jsonl"
    for record_id, vet, day in [
        (old, "v1", "2026-09-01"),
        (new, "v2", "2026-11-25"),
        (reviewed, "v3", "2026-11-22"),
    ]:
        append_record(
            log, dict(submission_id=record_id, vetId=vet, date=day), ("date", "vetId")
        )
    append_record(log, dict(vetId="old-legacy", date="2026-05-01"), ("date", "vetId"))
    assert plan_policy(data, journal, NOW)["submissions"] == 3
    assert len(ids(store)) == 6
    apply_policy(data, journal, NOW)
    assert ids(store) == {open_case, recent, new}
    assert [json.loads(line)["vetId"] for line in log.read_text().splitlines()] == [
        "v2"
    ]


def test_erasure_replays_after_restore_and_withdrawal_blocks_collection(
    files, tmp_path, monkeypatch
):
    import main

    data, journal, store = files
    for email in (TARGET, OTHER):
        put(store, "contact", {"email": email}, email, NOW - DAY)
        put(store, "newsletter", {"email": email}, email_key(email), NOW - DAY)
    log = data / "newsletter_subscribers.jsonl"
    for email in (TARGET.upper(), OTHER):
        append_record(
            log, {"email": email, "date": "2026-11-28", "consent": True}, ("email",)
        )
    backup = tmp_path / "quarantined-copy"
    shutil.copytree(data, backup)
    journal.record("erase", TARGET.upper(), NOW)
    assert TARGET.encode() not in journal.path.read_bytes()
    for dest in [data, backup]:
        apply_policy(dest, journal, NOW)
        assert len(ids(SubmissionStore(dest / "submissions.sqlite3"))) == 2
        assert [
            json.loads(line)["email"]
            for line in (dest / log.name).read_text().splitlines()
        ] == [OTHER]
        assert not (dest / (log.name + ".index.sqlite3")).exists()
        assert plan_policy(dest, journal, NOW)["submissions"] == 0
    monkeypatch.setattr(main, "SUBMISSION_DB", store.path)
    monkeypatch.setattr(main, "NEWSLETTER_LOG", str(log))
    response = main.app.test_client().post(
        "/api/newsletter",
        json={"email": TARGET, "source": "site_footer", "consent": True},
    )
    assert response.status_code == 200
    assert len(ids(store)) == 2
    assert [json.loads(line)["email"] for line in log.read_text().splitlines()] == [
        OTHER
    ]


def test_unsubscribe_preserves_contact_and_erasure_allows_new_contact(files):
    data, journal, store = files
    contact = put(store, "contact", {"email": TARGET}, "keep", NOW - DAY)
    put(store, "newsletter", {"email": TARGET}, email_key(TARGET), NOW - DAY)
    journal.record("unsubscribe", TARGET, NOW)
    apply_policy(data, journal, NOW)
    assert ids(store) == {contact}
    journal.record("erase", TARGET, NOW)
    fresh = put(store, "contact", {"email": TARGET}, "later", NOW + 1)
    apply_policy(data, journal, NOW + 2)
    assert ids(store) == {fresh}


def test_corrupt_projection_fails_before_erasure(files):
    data, journal, store = files
    original = put(store, "contact", {"email": TARGET}, "target", NOW)
    journal.record("erase", TARGET, NOW)
    bad = data / "confirmations.jsonl"
    bad.write_bytes(b'{"vetId":"broken"')
    with pytest.raises(ValueError):
        apply_policy(data, journal, NOW)
    assert ids(store) == {original} and bad.read_bytes() == b'{"vetId":"broken"'
    with pytest.raises((FileNotFoundError, ValueError)):
        PrivacyJournal(data / "absent.sqlite3")


def test_backup_expiry_is_scoped_and_boundary_is_exact(tmp_path):
    before = tmp_path / "esv-submissions-20261031T120000Z.tar.gz"
    retained = tmp_path / "esv-submissions-20261031T120001Z.tar.gz"
    unrelated = tmp_path / "project.tar.gz"
    for f in (before, retained, unrelated):
        f.write_bytes(b"synthetic")
    assert expire_backups(tmp_path, NOW, apply=False) == 1 and before.exists()
    assert expire_backups(tmp_path, NOW, apply=True) == 1
    assert not before.exists() and retained.exists() and unrelated.exists()


def test_projection_uses_full_receipt_time_and_permit_requires_new_signup(files):
    data, journal, store = files
    record = put(store, "confirmation", {"vetId": "v"}, "v", NOW - 90 * DAY + 60)
    log = data / "confirmations.jsonl"
    append_record(
        log,
        {"date": "2026-09-01", "vetId": "v", "submission_id": record},
        ("date", "vetId"),
    )
    put(store, "newsletter", {"email": TARGET}, email_key(TARGET), NOW - 300)
    journal.record("unsubscribe", TARGET, NOW - 120)
    journal.record("permit", TARGET, NOW - 60)
    apply_policy(data, journal, NOW)
    assert ids(store) == {record}
    assert record in log.read_text()
    put(store, "newsletter", {"email": TARGET}, email_key(TARGET), NOW + 1)
    apply_policy(data, journal, NOW + 2)
    assert len(ids(store)) == 2


def test_operator_commands_validate_kind_before_recording_and_replay(tmp_path):
    import subprocess
    import sys
    from pathlib import Path

    api = tmp_path / "api"
    api.mkdir()
    store = SubmissionStore(api / "submissions.sqlite3")
    person = put(store, "contact", {"email": TARGET}, "case", NOW - DAY)
    journal = tmp_path / "decisions" / "privacy.sqlite3"
    cli = [
        sys.executable,
        str(Path(__file__).resolve().parents[1] / "privacy_operator.py"),
        "--data",
        str(api),
        "--journal",
        str(journal),
    ]

    def run(*args):
        return subprocess.run([*cli, *args], capture_output=True, text=True)

    assert run("init").returncode == 0
    assert run("review", person).returncode != 0
    assert run("resolve", person).returncode == 0
    assert run("erase-id", person).returncode == 0
    assert ids(store) == set()
    assert run("apply").returncode == 0
    assert "0" in run("plan").stdout


def test_erasing_contact_only_does_not_create_a_permanent_mailing_optout(files):
    data, journal, store = files
    put(store, "contact", {"email": TARGET}, "case", NOW - DAY)
    journal.record("erase", TARGET, NOW)
    apply_policy(data, journal, NOW)
    assert store.prepare(
        "newsletter", email_key(TARGET), {"email": TARGET}, "subject", "body", None
    )


def test_projection_only_legacy_subscriber_erasure_survives_repeated_restore(
    files, tmp_path
):
    data, journal, store = files
    with store.connection():
        pass
    log = data / "newsletter_subscribers.jsonl"
    append_record(log, {"email": TARGET, "consent": True}, ("email",))
    snapshot = tmp_path / "older"
    shutil.copytree(data, snapshot)
    journal.record("erase", TARGET, NOW)
    apply_policy(data, journal, NOW)
    apply_policy(snapshot, journal, NOW + 2)
    for dst in (data, snapshot):
        assert (dst / log.name).read_text() == ""
        assert (
            SubmissionStore(dst / store.path.name).prepare(
                "newsletter",
                email_key(TARGET),
                {"email": TARGET},
                "subject",
                "body",
                None,
            )
            is None
        )


def test_interrupted_staging_files_are_removed_on_successful_offline_retry(files):
    data, journal, store = files
    put(store, "contact", {"email": TARGET}, "case", NOW - DAY)
    journal.record("erase", TARGET, NOW)
    stale = data / ".esv-privacy-stage-12345678"
    unrelated = data / ".esv-privacy-stage-owner-notes"
    stale.write_text(TARGET)
    unrelated.write_text("keep")
    plan_policy(data, journal, NOW)
    assert stale.exists()
    apply_policy(data, journal, NOW)
    assert not stale.exists() and unrelated.read_text() == "keep"


def test_failed_canonical_commit_preserves_logs_and_index(files, monkeypatch):
    from contextlib import contextmanager
    import sqlite3

    data, journal, store = files
    record = put(store, "newsletter", {"email": TARGET}, email_key(TARGET), NOW - DAY)
    log = data / "newsletter_subscribers.jsonl"
    append_record(
        log,
        {"email": TARGET, "date": "2026-11-29", "submission_id": record},
        ("email",),
    )
    index = data / (log.name + ".index.sqlite3")
    before = (log.read_bytes(), index.read_bytes())
    journal.record("unsubscribe", TARGET, NOW)
    original_connection = SubmissionStore.connection

    class FailCommit:
        def __init__(self, db):
            self.db = db

        def __getattr__(self, key):
            return getattr(self.db, key)

        def commit(self):
            raise sqlite3.OperationalError("injected disk failure")

    @contextmanager
    def broken(self):
        with original_connection(self) as db:
            yield FailCommit(db)

    with monkeypatch.context() as patch:
        patch.setattr(SubmissionStore, "connection", broken)
        with pytest.raises(sqlite3.OperationalError):
            apply_policy(data, journal, NOW)
    assert record in ids(store)
    assert (log.read_bytes(), index.read_bytes()) == before
    apply_policy(data, journal, NOW)
    assert not ids(store) and not log.read_bytes()


def test_interrupted_publication_replays_id_for_projection_without_address(
    files, monkeypatch
):
    import os

    data, journal, store = files
    record = put(store, "confirmation", {"vetId": "v", "email": TARGET}, "v", NOW - DAY)
    log = data / "confirmations.jsonl"
    append_record(
        log,
        {"date": "2026-11-29", "vetId": "v", "submission_id": record},
        ("date", "vetId"),
    )
    journal.record("erase", TARGET, NOW)

    def fail_replace(*args):
        raise OSError("injected replace failure")

    with monkeypatch.context() as patch:
        patch.setattr(os, "replace", fail_replace)
        with pytest.raises(RuntimeError, match="committed"):
            apply_policy(data, journal, NOW)
    assert record not in ids(store)
    assert record in log.read_text()
    assert plan_policy(data, journal, NOW)["pending_projection_ids"] == 1
    apply_policy(data, journal, NOW)
    assert (
        not log.read_text()
        and plan_policy(data, journal, NOW)["pending_projection_ids"] == 0
    )


def test_busy_wal_retains_recovery_receipt_and_can_finish(files):
    from contextlib import closing
    import sqlite3

    data, journal, store = files
    record = put(store, "contact", {"email": TARGET}, "c", NOW - DAY)
    journal.record("erase", TARGET, NOW)
    with closing(sqlite3.connect(store.path)) as reader:
        reader.execute("PRAGMA journal_mode=WAL")
        reader.execute("BEGIN")
        assert reader.execute("SELECT id FROM submissions").fetchone()[0] == record
        with pytest.raises(RuntimeError, match="committed"):
            apply_policy(data, journal, NOW)
    assert (
        not ids(store)
        and plan_policy(data, journal, NOW)["pending_projection_ids"] == 1
    )
    apply_policy(data, journal, NOW)
    assert plan_policy(data, journal, NOW)["pending_projection_ids"] == 0
