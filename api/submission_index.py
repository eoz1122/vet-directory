"""Rebuildable private receipts for JSONL lookups; the log remains the source."""
from contextlib import contextmanager
import hashlib
import json
import os
from pathlib import Path
import sqlite3
import stat

APPLICATION_ID = 0x4553474A
SCHEMA_VERSION = 1


def private_open(path):
    fd = os.open(path, os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
    try:
        metadata = os.fstat(fd)
        if not stat.S_ISREG(metadata.st_mode) or metadata.st_nlink != 1:
            raise OSError('Projection files must be single-link regular files')
        # chmod, even to the same mode, changes ctime and invalidates receipts.
        if stat.S_IMODE(metadata.st_mode) != 0o600:
            os.fchmod(fd, 0o600)
        return fd
    except BaseException:
        os.close(fd)
        raise


def fingerprint(stream):
    metadata = os.fstat(stream.fileno())
    return json.dumps([metadata.st_dev, metadata.st_ino, metadata.st_size,
                       metadata.st_mtime_ns, metadata.st_ctime_ns])


def _parsed_lines(reader):
    while True:
        offset = reader.tell()
        line = reader.readline()
        if not line:
            return
        try:
            previous = json.loads(line)
        except (ValueError, UnicodeError):
            continue
        if isinstance(previous, dict):
            yield offset, len(line), previous


@contextmanager
def records(stream):
    """Bound read buffering and close the duplicate descriptor on early return."""
    with os.fdopen(os.dup(stream.fileno()), 'rb', buffering=65536) as reader:
        reader.seek(0)
        yield _parsed_lines(reader)


def supports(record, fields):
    # Non-string identities retain Python's original equality via full scanning.
    return bool(fields) and all(isinstance(record.get(field), str) for field in fields)


def identity_key(record, fields):
    data = json.dumps([record.get(field) for field in fields], ensure_ascii=False).encode('utf-8')
    return hashlib.sha256(data).hexdigest()


class ProjectionIndex:
    def __init__(self, path, stream, fields):
        path = Path(str(path) + '.index.sqlite3')
        fd = private_open(path)
        empty = os.fstat(fd).st_size == 0
        os.close(fd)
        self.db = sqlite3.connect(path, timeout=0.2, isolation_level=None)
        self.fields = fields
        try:
            self.db.execute('PRAGMA synchronous = FULL')
            application = self.db.execute('PRAGMA application_id').fetchone()[0]
            version = self.db.execute('PRAGMA user_version').fetchone()[0]
            if not empty and (application != APPLICATION_ID or version != SCHEMA_VERSION):
                raise ValueError('Unknown projection index format')
            self.db.executescript('''
                CREATE TABLE IF NOT EXISTS entries (
                    identity_hash TEXT PRIMARY KEY, offset INTEGER NOT NULL, length INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS state (
                    singleton INTEGER PRIMARY KEY CHECK(singleton = 1), fields TEXT NOT NULL,
                    fingerprint TEXT NOT NULL
                );
            ''')
            self.db.execute(f'PRAGMA application_id = {APPLICATION_ID}')
            self.db.execute(f'PRAGMA user_version = {SCHEMA_VERSION}')
            saved = self.db.execute('SELECT fields, fingerprint FROM state WHERE singleton = 1').fetchone()
            if saved != (json.dumps(fields), fingerprint(stream)):
                self._rebuild(stream)
        except BaseException:
            self.db.close()
            raise

    def _save_state(self, stream):
        self.db.execute('INSERT OR REPLACE INTO state VALUES (1, ?, ?)',
                        (json.dumps(self.fields), fingerprint(stream)))

    def _rebuild(self, stream):
        before = fingerprint(stream)
        self.db.execute('BEGIN IMMEDIATE')
        with self.db:
            self.db.execute('DELETE FROM entries')
            with records(stream) as history:
                batch = []
                for offset, length, previous in history:
                    if supports(previous, self.fields):
                        batch.append((identity_key(previous, self.fields), offset, length))
                    if len(batch) >= 1000:
                        self.db.executemany('INSERT OR IGNORE INTO entries VALUES (?, ?, ?)', batch)
                        batch.clear()
                self.db.executemany('INSERT OR IGNORE INTO entries VALUES (?, ?, ?)', batch)
            if fingerprint(stream) != before:
                raise OSError('Projection changed during index rebuild')
            # A recovered full line must be durable before its receipt is saved.
            os.fsync(stream.fileno())
            self._save_state(stream)

    def find(self, record):
        return self.db.execute('SELECT offset, length FROM entries WHERE identity_hash = ?',
                               (identity_key(record, self.fields),)).fetchone()

    def remember(self, stream, record, offset, length):
        self.db.execute('BEGIN IMMEDIATE')
        with self.db:
            self.db.execute('INSERT OR IGNORE INTO entries VALUES (?, ?, ?)',
                            (identity_key(record, self.fields), offset, length))
            self._save_state(stream)

    def close(self):
        self.db.close()
