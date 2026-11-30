"""Private, transactional submission records and bounded notification leases."""
from contextlib import contextmanager
import json
import os
from pathlib import Path
import sqlite3
import time
from uuid import uuid4


MAX_ATTEMPTS = 5
MAX_PENDING_SUBMISSIONS = 500


class SubmissionStore:
    def __init__(self, path: str | Path):
        self.path = Path(path)

    @contextmanager
    def connection(self):
        # Create privately before SQLite opens it; never truncate existing data.
        fd = os.open(self.path, os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
        try:
            os.fchmod(fd, 0o600)
        finally:
            os.close(fd)
        db = sqlite3.connect(self.path, timeout=2, isolation_level=None)
        db.row_factory = sqlite3.Row
        try:
            db.execute('PRAGMA synchronous = FULL')
            db.executescript('''
                CREATE TABLE IF NOT EXISTS submissions (
                    id TEXT PRIMARY KEY,
                    kind TEXT NOT NULL,
                    dedupe_key TEXT NOT NULL,
                    payload TEXT NOT NULL,
                    subject TEXT NOT NULL,
                    body TEXT NOT NULL,
                    reply_to TEXT,
                    created_at REAL NOT NULL,
                    projected INTEGER NOT NULL DEFAULT 0,
                    status TEXT NOT NULL DEFAULT 'pending',
                    attempts INTEGER NOT NULL DEFAULT 0,
                    next_attempt_at REAL NOT NULL DEFAULT 0,
                    lease_until REAL NOT NULL DEFAULT 0,
                    lease_token TEXT,
                    UNIQUE(kind, dedupe_key)
                );
                CREATE INDEX IF NOT EXISTS submissions_due
                    ON submissions(status, next_attempt_at, created_at);
                CREATE TABLE IF NOT EXISTS newsletter_optouts (email_key TEXT PRIMARY KEY);
                CREATE TABLE IF NOT EXISTS notification_attempts (
                    submission_id TEXT NOT NULL,
                    category TEXT NOT NULL,
                    attempted_at REAL NOT NULL
                );
                CREATE INDEX IF NOT EXISTS notification_budget
                    ON notification_attempts(category, attempted_at);
            ''')
            yield db
            if db.in_transaction:
                db.commit()
        except BaseException:
            if db.in_transaction:
                db.rollback()
            raise
        finally:
            db.close()

    def prepare(self, kind, key, payload, subject, body, reply_to, *, notification_enabled=True):
        """Commit the canonical payload and its pending notification together."""
        with self.connection() as db:
            db.execute('BEGIN IMMEDIATE')
            if kind == 'newsletter' and db.execute(
                'SELECT 1 FROM newsletter_optouts WHERE email_key = ?', (key,)
            ).fetchone():
                return None
            existing = db.execute('SELECT * FROM submissions WHERE kind = ? AND dedupe_key = ?',
                                  (kind, key)).fetchone()
            if existing:
                return dict(existing)
            pending_count = db.execute("SELECT COUNT(*) FROM submissions WHERE status IN ('pending', 'leased')").fetchone()[0]
            if pending_count >= MAX_PENDING_SUBMISSIONS:
                raise sqlite3.OperationalError('Submission queue capacity reached')
            db.execute('''INSERT INTO submissions
                (id, kind, dedupe_key, payload, subject, body, reply_to, created_at, projected, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(kind, dedupe_key) DO NOTHING''',
                (uuid4().hex, kind, key, json.dumps(payload, ensure_ascii=False),
                 subject, body, reply_to, time.time(), int(kind == 'contact'),
                 'pending' if notification_enabled else 'suppressed'))
            return dict(db.execute(
                'SELECT * FROM submissions WHERE kind = ? AND dedupe_key = ?',
                (kind, key)).fetchone())

    def get(self, submission_id):
        with self.connection() as db:
            return dict(db.execute('SELECT * FROM submissions WHERE id = ?',
                                   (submission_id,)).fetchone())

    def mark_projected(self, submission_id, *, legacy_duplicate=False):
        with self.connection() as db:
            db.execute('''UPDATE submissions SET projected = 1, next_attempt_at = 0,
                status = CASE WHEN ? AND status = 'pending' THEN 'suppressed' ELSE status END
                WHERE id = ?''', (legacy_duplicate, submission_id))

    def defer_projection(self, submission_id, *, now=None):
        now = time.time() if now is None else now
        with self.connection() as db:
            db.execute('''UPDATE submissions SET next_attempt_at = ?
                WHERE id = ? AND projected = 0''', (now + 600, submission_id))

    def suppress_confirmations(self, *, now=None):
        """Keep evidence, but never build or replay a switch-off mail backlog."""
        now = time.time() if now is None else now
        with self.connection() as db:
            db.execute('''UPDATE submissions SET status = 'suppressed',
                lease_token = NULL, lease_until = 0 WHERE kind = 'confirmation'
                AND (status = 'pending' OR (status = 'leased' AND lease_until <= ?))''', (now,))

    def pending(self, limit, *, confirmations_enabled=True, now=None):
        now = time.time() if now is None else now
        with self.connection() as db:
            return [dict(row) for row in db.execute('''SELECT * FROM submissions
                WHERE (projected = 0 OR status IN ('pending', 'leased')) AND next_attempt_at <= ?
                AND (status != 'leased' OR lease_until <= ?)
                AND (projected = 0 OR ? OR kind != 'confirmation')
                ORDER BY next_attempt_at, created_at, id LIMIT ?''',
                (now, now, confirmations_enabled, limit))]

    def claim(self, submission_id, *, hourly_limit, lease_seconds=120, now=None):
        """Reserve an attempt and budget before SMTP, without a lock during I/O."""
        now = time.time() if now is None else now
        with self.connection() as db:
            db.execute('BEGIN IMMEDIATE')
            # Only the last hour affects budgets. Keep a 24-hour safety margin,
            # and bound cleanup work so legacy history cannot stall a request.
            db.execute('''DELETE FROM notification_attempts WHERE rowid IN (
                SELECT rowid FROM notification_attempts WHERE attempted_at <= ?
                ORDER BY attempted_at LIMIT 1000)''', (now - 86400,))
            row = db.execute('SELECT * FROM submissions WHERE id = ?', (submission_id,)).fetchone()
            if (not row or not row['projected'] or row['status'] not in ('pending', 'leased')
                    or row['next_attempt_at'] > now
                    or (row['status'] == 'leased' and row['lease_until'] > now)):
                return None
            if row['attempts'] >= MAX_ATTEMPTS:
                db.execute("UPDATE submissions SET status = 'failed' WHERE id = ?", (submission_id,))
                return None
            category = 'confirmation' if row['kind'] == 'confirmation' else 'public'
            count = db.execute('''SELECT COUNT(*) FROM notification_attempts
                WHERE category = ? AND attempted_at > ?''', (category, now - 3600)).fetchone()[0]
            if count >= hourly_limit:
                oldest = db.execute('''SELECT MIN(attempted_at) FROM notification_attempts
                    WHERE category = ? AND attempted_at > ?''', (category, now - 3600)).fetchone()[0]
                db.execute('UPDATE submissions SET next_attempt_at = ? WHERE id = ?',
                           ((oldest + 3600) if oldest is not None else now + 3600, submission_id))
                return None
            token = uuid4().hex
            db.execute('''UPDATE submissions SET status = 'leased', attempts = attempts + 1,
                lease_until = ?, lease_token = ? WHERE id = ?''',
                (now + lease_seconds, token, submission_id))
            db.execute('INSERT INTO notification_attempts VALUES (?, ?, ?)',
                       (submission_id, category, now))
            return dict(db.execute('SELECT * FROM submissions WHERE id = ?', (submission_id,)).fetchone())

    def finish(self, submission_id, token):
        with self.connection() as db:
            return db.execute('''UPDATE submissions SET status = 'sent', lease_until = 0,
                lease_token = NULL WHERE id = ? AND status = 'leased' AND lease_token = ?''',
                (submission_id, token)).rowcount == 1

    def fail(self, submission_id, token, *, now=None):
        now = time.time() if now is None else now
        with self.connection() as db:
            db.execute('''UPDATE submissions SET
                status = CASE WHEN attempts >= ? THEN 'failed' ELSE 'pending' END,
                next_attempt_at = ? + MIN(3600, 60 * (1 << (attempts - 1))),
                lease_until = 0, lease_token = NULL
                WHERE id = ? AND status = 'leased' AND lease_token = ?''',
                (MAX_ATTEMPTS, now, submission_id, token))

    def counts(self):
        with self.connection() as db:
            return dict(db.execute('SELECT status, COUNT(*) FROM submissions GROUP BY status'))
