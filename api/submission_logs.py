"""Locked, durable JSONL compatibility projections without partial append tails."""
import fcntl
from contextlib import contextmanager
import json
import logging
import os
from pathlib import Path
import sqlite3

from submission_index import ProjectionIndex, private_open, records, supports

_write = os.write
logger = logging.getLogger(__name__)


@contextmanager
def projection_lock(path: str | Path):
    """Maintenance and writers share this stable lock even when a log is replaced."""
    with os.fdopen(private_open(str(path) + '.lock'), 'rb+', buffering=0) as lock:
        fcntl.flock(lock.fileno(), fcntl.LOCK_EX)
        yield


def _sync(fd, path):
    os.fsync(fd)
    # Persist the directory entry too, including a retry after uncertain creation.
    directory = os.open(path.parent, os.O_RDONLY | os.O_DIRECTORY)
    try:
        os.fsync(directory)
    finally:
        os.close(directory)


def _matches(previous, record, fields):
    return isinstance(previous, dict) and all(previous.get(field) == record.get(field) for field in fields)


def _duplicate(previous, record):
    return 'legacy_duplicate' if record.get('submission_id') and previous.get('submission_id') != record['submission_id'] else 'duplicate'


def _cache_warning():
    # Never log paths, identities, hashes or payloads on a public submission path.
    logger.warning('Projection index unavailable; using locked JSONL scan')


def append_record(path: str | Path, record: dict, identity_fields: tuple[str, ...]) -> str:
    path = Path(path)
    with projection_lock(path), os.fdopen(private_open(path), 'rb+', buffering=0) as stream:
        fd = stream.fileno()
        fcntl.flock(fd, fcntl.LOCK_EX)
        original_size = os.fstat(fd).st_size
        if original_size:
            stream.seek(-1, os.SEEK_END)
            if stream.read(1) != b'\n':
                raise ValueError('Unterminated JSONL tail requires manual review')
        cache = None
        try:
            if supports(record, identity_fields):
                try:
                    cache = ProjectionIndex(path, stream, identity_fields)
                    entry = cache.find(record)
                    if entry:
                        stream.seek(entry[0])
                        previous = json.loads(stream.read(entry[1]))
                        if not _matches(previous, record, identity_fields):
                            raise ValueError('Index receipt does not match log')
                        _sync(fd, path)
                        return _duplicate(previous, record)
                except (OSError, sqlite3.Error, ValueError, UnicodeError):
                    if cache:
                        cache.close()
                    cache = None
                    _cache_warning()
            if cache is None:
                with records(stream) as history:
                    for _offset, _length, previous in history:
                        if _matches(previous, record, identity_fields):
                            _sync(fd, path)
                            return _duplicate(previous, record)
            stream.seek(0, os.SEEK_END)
            data = (json.dumps(record, ensure_ascii=False) + '\n').encode('utf-8')
            try:
                offset = 0
                while offset < len(data):
                    written = _write(fd, data[offset:])
                    if written <= 0:
                        raise OSError('Incomplete JSONL write')
                    offset += written
                _sync(fd, path)
            except BaseException:
                # Never leave this attempt's partial line mixed with the next append.
                os.ftruncate(fd, original_size)
                _sync(fd, path)
                raise
            if cache:
                try:
                    cache.remember(stream, record, original_size, len(data))
                except (OSError, sqlite3.Error, ValueError):
                    _cache_warning()
            return 'created'
        finally:
            if cache:
                cache.close()
