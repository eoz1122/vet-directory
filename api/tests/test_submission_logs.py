import json
from concurrent.futures import ThreadPoolExecutor

import pytest


def test_partial_write_is_rolled_back_before_retry(tmp_path, monkeypatch):
    import submission_logs as logs
    path = tmp_path / 'records.jsonl'
    write = logs._write
    calls = []
    def partial_then_fail(fd, data):
        calls.append(True)
        if len(calls) == 1:
            return write(fd, data[:3])
        raise OSError('Mock partial write')
    monkeypatch.setattr(logs, '_write', partial_then_fail)
    with pytest.raises(OSError):
        logs.append_record(path, {'email': 'reader@example.test'}, ('email',))
    assert path.read_bytes() == b''
    monkeypatch.setattr(logs, '_write', write)
    assert logs.append_record(path, {'email': 'reader@example.test'}, ('email',)) == 'created'
    assert len(path.read_text().splitlines()) == 1
    assert json.loads(path.read_text())['email'] == 'reader@example.test'


def test_concurrent_projection_is_complete_and_unique(tmp_path):
    from submission_logs import append_record
    path = tmp_path / 'records.jsonl'
    record = {'email': 'reader@example.test', 'submission_id': 'test'}
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda _: append_record(path, record, ('email',)), range(16)))
    assert results.count('created') == 1
    assert results.count('duplicate') == 15
    assert len(path.read_text().splitlines()) == 1


def test_legacy_duplicate_is_distinct_from_same_submission(tmp_path):
    from submission_logs import append_record
    path = tmp_path / 'records.jsonl'
    assert append_record(path, {'email': 'reader@example.test'}, ('email',)) == 'created'
    assert append_record(path, {'email': 'reader@example.test', 'submission_id': 'new'}, ('email',)) == 'legacy_duplicate'


def test_unterminated_legacy_file_fails_closed_without_modification(tmp_path):
    from submission_logs import append_record
    path = tmp_path / 'records.jsonl'
    original = b'{"email": "old@example.test"'
    path.write_bytes(original)
    with pytest.raises(ValueError, match='Unterminated'):
        append_record(path, {'email': 'reader@example.test'}, ('email',))
    assert path.read_bytes() == original
