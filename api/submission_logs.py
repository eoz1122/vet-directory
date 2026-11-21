"""Locked, durable JSONL compatibility projections without partial append tails."""
import fcntl
import json
import os
from pathlib import Path

_write = os.write


def append_record(path: str | Path, record: dict, identity_fields: tuple[str, ...]) -> str:
    fd = os.open(path, os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
    with os.fdopen(fd, 'rb+', buffering=0) as stream:
        fcntl.flock(fd, fcntl.LOCK_EX)
        os.fchmod(fd, 0o600)
        original_size = os.fstat(fd).st_size
        if original_size:
            stream.seek(-1, os.SEEK_END)
            if stream.read(1) != b'\n':
                raise ValueError('Unterminated JSONL tail requires manual review')
        stream.seek(0)
        for line in stream:
            try:
                previous = json.loads(line)
            except (ValueError, UnicodeError):
                continue
            if not isinstance(previous, dict):
                continue
            if all(previous.get(field) == record.get(field) for field in identity_fields):
                # This also verifies a prior append whose sync result was uncertain.
                os.fsync(fd)
                if record.get('submission_id') and previous.get('submission_id') != record['submission_id']:
                    return 'legacy_duplicate'
                return 'duplicate'
        stream.seek(0, os.SEEK_END)
        data = (json.dumps(record, ensure_ascii=False) + '\n').encode('utf-8')
        try:
            offset = 0
            while offset < len(data):
                written = _write(fd, data[offset:])
                if written <= 0:
                    raise OSError('Incomplete JSONL write')
                offset += written
            os.fsync(fd)
        except BaseException:
            # Never leave this attempt's partial line mixed with the next append.
            os.ftruncate(fd, original_size)
            os.fsync(fd)
            raise
        return 'created'
