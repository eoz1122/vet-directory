"""Local operator actions for submission expiry, erasure and quarantined restores."""

from contextlib import ExitStack, closing, contextmanager
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import sqlite3
import stat
import tempfile

from form_validation import EMAIL_REGEX
from submission_logs import projection_lock
from submission_store import SubmissionStore

DAY = 86400
LOGS = {
    "newsletter_subscribers.jsonl": "newsletter",
    "confirmations.jsonl": "confirmation",
}
BACKUP_NAME = re.compile(r"esv-submissions-(\d{8}T\d{6}Z)\.tar\.gz")
ROW_ID = re.compile(r"[0-9a-f]{32}")
JOURNAL_ID = 0x45535650


def safe_file(path):
    metadata = path.lstat()
    if not stat.S_ISREG(metadata.st_mode) or metadata.st_nlink != 1:
        raise ValueError("Expected a single-link regular file in a private directory")


def sync_directory(directory):
    fd = os.open(directory, os.O_RDONLY | os.O_DIRECTORY)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def email_key(address):
    return hashlib.sha256(address.strip().lower().encode()).hexdigest()


class PrivacyJournal:
    """Separate, private decisions that survive restoring an older submission store."""

    def __init__(self, path):
        self.path = Path(path)
        safe_file(self.path)
        with closing(self.connect()) as db:
            if db.execute("PRAGMA application_id").fetchone()[0] != JOURNAL_ID:
                raise ValueError("Expected an initialized privacy journal")

    @classmethod
    def initialize(cls, path):
        path = Path(path)
        path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        os.close(fd)
        with closing(sqlite3.connect(path)) as db, db:
            db.execute(f"PRAGMA application_id={JOURNAL_ID}")
            db.execute(
                "CREATE TABLE decisions (action TEXT, reference TEXT, at REAL NOT NULL, PRIMARY KEY(action,reference))"
            )
        sync_directory(path.parent)
        return cls(path)

    def connect(self):
        return sqlite3.connect(self.path.absolute().as_uri() + "?mode=rw", uri=True)

    def record(self, action, reference, now):
        if action in {"erase", "unsubscribe", "permit"}:
            if (
                not EMAIL_REGEX.fullmatch(reference.strip())
                or len(reference.strip()) > 254
            ):
                raise ValueError("Expected a complete email address")
            reference = email_key(reference)
        elif action not in {"resolve", "review", "erase-id"} or not ROW_ID.fullmatch(
            reference
        ):
            raise ValueError("Expected an action and a valid submission ID")
        self._save(action, reference, now)

    def _save(self, action, reference, now):
        with closing(self.connect()) as db, db:
            # Re-running a completed closure must not postpone its expiry.
            combine = "min" if action in {"resolve", "review", "erase-id"} else "max"
            db.execute(
                f"""INSERT INTO decisions VALUES (?,?,?) ON CONFLICT(action,reference)
                DO UPDATE SET at={combine}(decisions.at,excluded.at)""",
                (action, reference, now),
            )

    def preserve_withdrawals(self, withdrawals):
        for ref, timestamp in withdrawals.items():
            self._save("unsubscribe", ref, timestamp)

    def rules(self):
        with closing(self.connect()) as db:
            return {
                (action, ref): at
                for action, ref, at in db.execute(
                    "SELECT action,reference,at FROM decisions"
                )
            }


def received(value):
    parsed = datetime.fromisoformat(value)
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.timestamp()


class Policy:
    def __init__(self, journal, now):
        self.rules = journal.rules()
        self.now = now
        self.withdrawals = {
            ref: at
            for (action, ref), at in self.rules.items()
            if action == "unsubscribe"
        }
        self.discovered_withdrawals = {}

    def suppressed(self, ref):
        return ref in self.withdrawals and self.withdrawals[ref] >= self.rules.get(
            ("permit", ref), 0
        )

    def remove(self, kind, row_id, address, created):
        if ("erase-id", row_id) in self.rules:
            return True
        if kind == "confirmation":
            if ("review", row_id) in self.rules or created <= self.now - 90 * DAY:
                return True
        if (
            kind == "contact"
            and self.rules.get(("resolve", row_id), float("inf")) <= self.now - 90 * DAY
        ):
            return True
        if address:
            ref = email_key(address)
            erasure = self.rules.get(("erase", ref))
            if kind == "newsletter" and erasure is not None and created <= erasure:
                if erasure > self.withdrawals.get(ref, 0):
                    self.discovered_withdrawals[ref] = self.withdrawals[ref] = erasure
            if kind == "newsletter" and ref in self.withdrawals:
                return self.suppressed(ref) or created <= self.withdrawals[ref]
            return created <= self.rules.get(("erase", ref), float("-inf"))
        return False


def read_rows(db, policy):
    result = set()
    confirmation_times = {}
    for row_id, kind, raw, reply, created in db.execute(
        "SELECT id,kind,payload,reply_to,created_at FROM submissions"
    ):
        payload = json.loads(raw)
        if kind == "confirmation":
            confirmation_times[row_id] = created
        if policy.remove(kind, row_id, payload.get("email") or reply, created):
            result.add(row_id)
    return result, confirmation_times


@contextmanager
def staged_log(path, kind, policy, deleted, confirmation_times, write):
    """Validate the whole stream. Publish replacements only after all logs validate."""
    if not path.exists() and not path.is_symlink():
        yield None, 0
        return
    safe_file(path)
    tmp = None
    count = 0
    try:
        with ExitStack() as stack:
            if write:
                out = stack.enter_context(
                    tempfile.NamedTemporaryFile(
                        dir=path.parent, prefix=".esv-privacy-stage-", delete=False
                    )
                )
                tmp = Path(out.name)
            with path.open("rb") as source:
                for line in source:
                    if not line.endswith(b"\n"):
                        raise ValueError("Incomplete projection line")
                    record = json.loads(line)
                    if not isinstance(record, dict):
                        raise ValueError("Invalid projection record")
                    row_id = record.get("submission_id")
                    address = record.get("email")
                    # Older newsletter rows can lack a timestamp. A withdrawal still applies.
                    created = received(record["date"]) if record.get("date") else None
                    if row_id in confirmation_times and kind == "confirmation":
                        created = confirmation_times[row_id]
                    if kind == "confirmation" and created is None:
                        raise ValueError("Confirmation receipt date missing")
                    if kind == "newsletter" and not isinstance(address, str):
                        raise ValueError("Newsletter address missing")
                    if row_id in deleted or policy.remove(
                        kind, row_id, address, created or 0
                    ):
                        count += 1
                    elif write:
                        out.write(line)
            if write:
                out.flush()
                os.fsync(out.fileno())
        yield tmp, count
    finally:
        if tmp:
            tmp.unlink(missing_ok=True)


class PrivacyRecoveryRequired(RuntimeError):
    """The canonical transaction committed and offline reconciliation must finish."""


def pending_projection_ids(db):
    table = db.execute(
        "SELECT 1 FROM sqlite_master WHERE type='table' AND name='privacy_pending_projection'"
    ).fetchone()
    if not table:
        return set()
    return {
        row[0]
        for row in db.execute("SELECT submission_id FROM privacy_pending_projection")
    }


def finish_projection_cleanup(db, directory, staged, derived):
    try:
        for path in derived:
            path.unlink()
        for replacement, destination in staged:
            os.replace(replacement, destination)
        sync_directory(directory)
        if db.execute("PRAGMA wal_checkpoint(TRUNCATE)").fetchone()[0]:
            raise RuntimeError("Offline checkpoint was busy")
        db.execute("DELETE FROM privacy_pending_projection")
        db.commit()
    except (OSError, RuntimeError, sqlite3.Error) as error:
        raise PrivacyRecoveryRequired(
            "Database changes committed. Keep writers and sending paused. "
            "Rerun apply to finish file cleanup and durability checks."
        ) from error


def run_policy(directory, journal, now, write):
    directory = Path(directory)
    path = directory / "submissions.sqlite3"
    safe_file(path)
    if journal.path.resolve().is_relative_to(directory.resolve()):
        raise ValueError(
            "Keep the privacy journal outside the submission restore directory"
        )
    policy = Policy(journal, now)
    result = {}
    # Operators quiesce all processes, including mail and import, before a write.
    # Stable log locks additionally prevent replacement racing an individual append.
    with ExitStack() as stack:
        if write:
            for name in sorted(LOGS):
                stack.enter_context(projection_lock(directory / name))
            db = stack.enter_context(SubmissionStore(path).connection())
            db.execute("PRAGMA secure_delete=ON")
            db.execute("BEGIN IMMEDIATE")
        else:
            db = stack.enter_context(
                closing(
                    sqlite3.connect(path.absolute().as_uri() + "?mode=ro", uri=True)
                )
            )
        stale_staging = [
            p
            for p in directory.glob(".esv-privacy-stage-*")
            if re.fullmatch(r"\.esv-privacy-stage-[a-z0-9_]{8}", p.name)
        ]
        for stale in stale_staging:
            safe_file(stale)
        deleted, confirmation_times = read_rows(db, policy)
        pending = pending_projection_ids(db)
        projection_ids = deleted | pending
        staged = []
        indexes = []
        for name, kind in LOGS.items():
            log = directory / name
            tmp, count = stack.enter_context(
                staged_log(log, kind, policy, projection_ids, confirmation_times, write)
            )
            result[kind + "_log"] = count
            if count:
                staged.append((tmp, log))
            # Receipts can be stale after an importer consumed a log. Invalidate
            # all derived indexes on an apply, even when the source log is empty.
            base = str(log) + ".index.sqlite3"
            for ending in ("", "-journal", "-shm", "-wal"):
                index = Path(base + ending)
                if index.exists() or index.is_symlink():
                    safe_file(index)
                    indexes.append(index)
        if write:
            journal.preserve_withdrawals(policy.discovered_withdrawals)
            # Persist exact IDs with the canonical deletion so a retry does not
            # need private fields that have already been erased from the database.
            db.execute(
                "CREATE TABLE IF NOT EXISTS privacy_pending_projection (submission_id TEXT PRIMARY KEY)"
            )
            db.executemany(
                "INSERT OR IGNORE INTO privacy_pending_projection VALUES (?)",
                [(key,) for key in deleted],
            )
            for ref in policy.withdrawals:
                if policy.suppressed(ref):
                    db.execute(
                        "INSERT OR IGNORE INTO newsletter_optouts VALUES (?)", (ref,)
                    )
                else:
                    db.execute(
                        "DELETE FROM newsletter_optouts WHERE email_key=?", (ref,)
                    )
            db.executemany(
                "DELETE FROM submissions WHERE id=?", [(key,) for key in deleted]
            )
            # Keep rate-limit receipts until ordinary expiry, without linking them to deleted people.
            db.executemany(
                "UPDATE notification_attempts SET submission_id='' WHERE submission_id=?",
                [(key,) for key in deleted],
            )
            db.commit()
            finish_projection_cleanup(db, directory, staged, stale_staging + indexes)
        result["pending_projection_ids"] = 0 if write else len(pending)
        result["submissions"] = len(deleted)
        return result


def plan_policy(directory, journal, now):
    return run_policy(directory, journal, now, False)


def apply_policy(directory, journal, now):
    return run_policy(directory, journal, now, True)


def expire_backups(directory, now, *, apply):
    directory = Path(directory)
    expired = []
    for path in directory.iterdir():
        match = BACKUP_NAME.fullmatch(path.name)
        if match:
            safe_file(path)
            stamp = (
                datetime.strptime(match[1], "%Y%m%dT%H%M%SZ")
                .replace(tzinfo=timezone.utc)
                .timestamp()
            )
            if stamp <= now - 30 * DAY:
                expired.append(path)
    if apply:
        for path in expired:
            path.unlink()
        sync_directory(directory)
    return len(expired)
