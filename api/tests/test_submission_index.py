import json
import multiprocessing
import os
from pathlib import Path
import sqlite3
import stat
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

import pytest

import submission_logs as logs


def record(i):
    return {'email': f'synthetic-{i}@example.test', 'submission_id': f'test-{i}'}


def seed(path, size):
    with path.open('w') as stream:
        for i in range(size):
            stream.write(json.dumps(record(i)) + '\n')


def test_warm_index_bounds_json_parsing_instead_of_rescanning_history(tmp_path, monkeypatch):
    path = tmp_path / 'records.jsonl'
    seed(path, 2000)
    assert logs.append_record(path, record(1999), ('email',)) == 'duplicate'
    original = logs.json.loads
    calls = []
    def counted(*args, **kwargs):
        calls.append(1)
        return original(*args, **kwargs)
    monkeypatch.setattr(logs.json, 'loads', counted)
    assert logs.append_record(path, record(2000), ('email',)) == 'created'
    assert len(calls) <= 1
    calls.clear()
    assert logs.append_record(path, record(1999), ('email',)) == 'duplicate'
    assert len(calls) <= 2


def test_cache_is_private_derived_and_does_not_store_plaintext_identity(tmp_path):
    path = tmp_path / 'records.jsonl'
    logs.append_record(path, record(1), ('email',))
    cache = Path(str(path) + '.index.sqlite3')
    lock = Path(str(path) + '.lock')
    assert cache.exists() and lock.exists()
    for file in (path, cache, lock):
        assert file.stat().st_mode & 0o777 == 0o600
    assert b'@example.test' not in cache.read_bytes()
    cache.unlink()
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert len(path.read_text().splitlines()) == 1


@pytest.mark.parametrize('mutation', ['append', 'truncate', 'replace', 'same_size_rewrite'])
def test_unexpected_file_changes_invalidate_the_index(tmp_path, mutation):
    path = tmp_path / 'records.jsonl'
    logs.append_record(path, record(1), ('email',))
    metadata = path.stat()
    replacement = json.dumps(record(2)) + '\n'
    if mutation == 'append':
        with path.open('a') as stream:
            stream.write(replacement)
    elif mutation == 'truncate':
        path.write_text('')
    elif mutation == 'replace':
        fresh = tmp_path / 'replacement'
        fresh.write_text(replacement)
        os.replace(fresh, path)
    else:
        assert len(replacement.encode()) == path.stat().st_size
        path.write_text(replacement)
        os.utime(path, ns=(metadata.st_atime_ns, metadata.st_mtime_ns))
    before = path.read_bytes()
    result = logs.append_record(path, record(2), ('email',))
    assert result == ('created' if mutation == 'truncate' else 'duplicate')
    if mutation != 'truncate':
        assert path.read_bytes() == before


def test_corrupt_or_unavailable_cache_falls_back_without_false_duplicates(tmp_path):
    path = tmp_path / 'records.jsonl'
    logs.append_record(path, record(1), ('email',))
    Path(str(path) + '.index.sqlite3').write_bytes(b'not a database')
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert logs.append_record(path, record(2), ('email',)) == 'created'
    assert len(path.read_text().splitlines()) == 2


def test_index_symlink_is_not_followed_or_chmodded(tmp_path):
    path = tmp_path / 'records.jsonl'
    target = tmp_path / 'untouched'
    target.write_bytes(b'private test sentinel')
    target.chmod(0o644)
    Path(str(path) + '.index.sqlite3').symlink_to(target)
    assert logs.append_record(path, record(1), ('email',)) == 'created'
    assert target.read_bytes() == b'private test sentinel'
    assert target.stat().st_mode & 0o777 == 0o644


def test_lock_symlink_fails_closed(tmp_path):
    path = tmp_path / 'records.jsonl'
    sentinel = tmp_path / 'untouched'
    sentinel.write_bytes(b'unchanged')
    Path(str(path) + '.lock').symlink_to(sentinel)
    with pytest.raises(OSError):
        logs.append_record(path, record(1), ('email',))
    assert not path.exists()
    assert sentinel.read_bytes() == b'unchanged'


def _append_in_process(arguments):
    path, i = arguments
    from submission_logs import append_record
    return append_record(path, record(i), ('email',))


def test_processes_share_index_and_never_interleave_records(tmp_path):
    path = tmp_path / 'records.jsonl'
    with ProcessPoolExecutor(max_workers=4, mp_context=multiprocessing.get_context('spawn')) as pool:
        results = list(pool.map(_append_in_process, [(path, i % 12) for i in range(36)]))
    assert results.count('created') == 12
    assert results.count('duplicate') == 24
    lines = [json.loads(line) for line in path.read_text().splitlines()]
    assert len(lines) == len({line['email'] for line in lines}) == 12


def _crash_after_durable_write(path, stage):
    import submission_index
    from submission_logs import append_record
    def crash(self, *args):
        if stage == 'during_cache':
            self.db.execute('BEGIN IMMEDIATE')
            self.db.execute('DELETE FROM entries')
        os._exit(73)
    submission_index.ProjectionIndex.remember = crash
    append_record(path, record(10), ('email',))


@pytest.mark.parametrize('stage', ['after_log', 'during_cache'])
def test_process_death_between_file_sync_and_cache_commit_is_retry_safe(tmp_path, stage):
    path = tmp_path / 'records.jsonl'
    process = multiprocessing.get_context('spawn').Process(target=_crash_after_durable_write, args=(path, stage))
    process.start(); process.join(timeout=15)
    if process.is_alive():
        process.kill(); process.join()
        pytest.fail('Synthetic worker did not finish')
    assert process.exitcode == 73
    assert logs.append_record(path, record(10), ('email',)) == 'duplicate'
    assert len(path.read_text().splitlines()) == 1


def test_coordinated_replacement_keeps_archive_and_retargets_queued_writer(tmp_path):
    from submission_logs import projection_lock
    path = tmp_path / 'records.jsonl'
    archive = tmp_path / 'archive.jsonl'
    logs.append_record(path, record(1), ('email',))
    with ThreadPoolExecutor(max_workers=1) as pool:
        with projection_lock(path):
            future = pool.submit(logs.append_record, path, record(3), ('email',))
            os.replace(path, archive)
            path.write_text(json.dumps(record(2)) + '\n')
        assert future.result(timeout=5) == 'created'
    assert [json.loads(line)['email'] for line in archive.read_text().splitlines()] == [record(1)['email']]
    assert [json.loads(line)['email'] for line in path.read_text().splitlines()] == [record(2)['email'], record(3)['email']]


def test_typed_fallback_and_changed_identity_fields_preserve_legacy_matching(tmp_path):
    path = tmp_path / 'records.jsonl'
    assert logs.append_record(path, {'value': True}, ('value',)) == 'created'
    assert logs.append_record(path, {'value': 1.0}, ('value',)) == 'duplicate'
    assert logs.append_record(path, {'email': 'a@example.test', 'date': 'day1'}, ('email',)) == 'created'
    assert logs.append_record(path, {'email': 'a@example.test', 'date': 'day2'}, ('date',)) == 'created'
    assert logs.append_record(path, {'email': 'a@example.test', 'date': 'day3'}, ('email',)) == 'duplicate'


def _crash_during_log_write(path):
    from submission_logs import append_record
    def partial_then_die(fd, data):
        os.write(fd, data[:3])
        os._exit(74)
    logs._write = partial_then_die
    append_record(path, record(1), ('email',))


def test_hard_death_mid_line_preserves_tail_for_manual_repair(tmp_path):
    path = tmp_path / 'records.jsonl'
    process = multiprocessing.get_context('spawn').Process(target=_crash_during_log_write, args=(path,))
    process.start()
    process.join(timeout=15)
    if process.is_alive():
        process.kill()
        process.join()
        pytest.fail('Synthetic worker did not finish')
    assert process.exitcode == 74
    before = path.read_bytes()
    assert before and not before.endswith(b'\n')
    with pytest.raises(ValueError, match='Unterminated'):
        logs.append_record(path, record(1), ('email',))
    assert path.read_bytes() == before


def test_zero_byte_write_rolls_back_and_can_retry(tmp_path, monkeypatch):
    path = tmp_path / 'records.jsonl'
    logs.append_record(path, record(1), ('email',))
    before = path.read_bytes()
    with monkeypatch.context() as patch:
        patch.setattr(logs, '_write', lambda *_: 0)
        with pytest.raises(OSError, match='Incomplete'):
            logs.append_record(path, record(2), ('email',))
    assert path.read_bytes() == before
    assert logs.append_record(path, record(2), ('email',)) == 'created'


@pytest.mark.parametrize('failure', ['file', 'directory'])
def test_sync_failure_rolls_back_and_does_not_save_a_false_receipt(tmp_path, monkeypatch, failure):
    path = tmp_path / 'records.jsonl'
    logs.append_record(path, record(1), ('email',))
    before = path.read_bytes()
    sync = os.fsync
    failed = []
    def fail_once(fd):
        directory = stat.S_ISDIR(os.fstat(fd).st_mode)
        if not failed and directory == (failure == 'directory'):
            failed.append(True)
            raise OSError('Synthetic sync failure')
        return sync(fd)
    with monkeypatch.context() as patch:
        patch.setattr(os, 'fsync', fail_once)
        with pytest.raises(OSError, match='Synthetic sync failure'):
            logs.append_record(path, record(2), ('email',))
    assert failed and path.read_bytes() == before
    assert logs.append_record(path, record(2), ('email',)) == 'created'
    assert logs.append_record(path, record(2), ('email',)) == 'duplicate'


def test_receipt_failure_after_durable_log_does_not_lose_or_repeat_submission(tmp_path, monkeypatch, caplog):
    from submission_index import ProjectionIndex
    path = tmp_path / 'records.jsonl'
    def unavailable(*_):
        raise sqlite3.OperationalError('Synthetic index outage')
    with monkeypatch.context() as patch:
        patch.setattr(ProjectionIndex, 'remember', unavailable)
        assert logs.append_record(path, record(1), ('email',)) == 'created'
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert len(path.read_text().splitlines()) == 1
    assert 'index unavailable' in caplog.text
    assert '@example.test' not in caplog.text
    assert str(path) not in caplog.text


def test_misdirected_hit_is_verified_against_real_log_before_acknowledging(tmp_path):
    from submission_index import identity_key
    path = tmp_path / 'records.jsonl'
    for i in (1, 2):
        logs.append_record(path, record(i), ('email',))
    cache = Path(str(path) + '.index.sqlite3')
    with sqlite3.connect(cache) as db:
        second = db.execute('SELECT offset, length FROM entries WHERE identity_hash = ?',
                            (identity_key(record(2), ('email',)),)).fetchone()
        db.execute('UPDATE entries SET offset = ?, length = ? WHERE identity_hash = ?',
                   (*second, identity_key(record(1), ('email',))))
    before = path.read_bytes()
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert path.read_bytes() == before


def test_unknown_sqlite_file_is_not_repurposed(tmp_path):
    path = tmp_path / 'records.jsonl'
    cache = Path(str(path) + '.index.sqlite3')
    with sqlite3.connect(cache) as db:
        db.execute('CREATE TABLE unrelated (value TEXT)')
        db.execute('INSERT INTO unrelated VALUES (?)', ('synthetic sentinel',))
    before = cache.read_bytes()
    assert logs.append_record(path, record(1), ('email',)) == 'created'
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert cache.read_bytes() == before


def test_malformed_legacy_history_and_first_match_preserve_notification_classification(tmp_path):
    path = tmp_path / 'records.jsonl'
    path.write_bytes(b'not json\n[]\n\xff\n' + (json.dumps(record(1)) + '\n' +
                     json.dumps({**record(1), 'submission_id': 'later'}) + '\n').encode())
    before = path.read_bytes()
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert logs.append_record(path, {**record(1), 'submission_id': 'later'}, ('email',)) == 'legacy_duplicate'
    assert path.read_bytes() == before


@pytest.mark.parametrize('suffix', ['', '.lock', '.index.sqlite3'])
def test_hardlinked_files_are_not_modified(tmp_path, suffix):
    path = tmp_path / 'records.jsonl'
    sentinel = tmp_path / 'untouched'
    sentinel.write_bytes(b'synthetic sentinel\n')
    sentinel.chmod(0o644)
    os.link(sentinel, str(path) + suffix)
    if suffix == '.index.sqlite3':
        assert logs.append_record(path, record(1), ('email',)) == 'created'
    else:
        with pytest.raises(OSError, match='single-link regular files'):
            logs.append_record(path, record(1), ('email',))
    assert sentinel.read_bytes() == b'synthetic sentinel\n'
    assert sentinel.stat().st_mode & 0o777 == 0o644


def test_unavailable_cache_preserves_deduplication(tmp_path, monkeypatch):
    def unavailable(*_):
        raise PermissionError('Synthetic index permission failure')
    path = tmp_path / 'records.jsonl'
    with monkeypatch.context() as patch:
        patch.setattr(logs, 'ProjectionIndex', unavailable)
        assert logs.append_record(path, record(1), ('email',)) == 'created'
        assert logs.append_record(path, record(1), ('email',)) == 'duplicate'
    assert logs.append_record(path, record(1), ('email',)) == 'duplicate'


def test_log_symlink_fails_closed_without_changing_target(tmp_path):
    path = tmp_path / 'records.jsonl'
    sentinel = tmp_path / 'untouched'
    sentinel.write_bytes(b'unchanged')
    sentinel.chmod(0o644)
    path.symlink_to(sentinel)
    with pytest.raises(OSError):
        logs.append_record(path, record(1), ('email',))
    assert sentinel.read_bytes() == b'unchanged'
    assert sentinel.stat().st_mode & 0o777 == 0o644


def test_interrupted_bootstrap_rolls_back_and_recovers_from_the_log(tmp_path, monkeypatch):
    from submission_index import ProjectionIndex
    path = tmp_path / 'records.jsonl'
    seed(path, 10)
    def unavailable(*_):
        raise sqlite3.OperationalError('Synthetic bootstrap transaction failure')
    with monkeypatch.context() as patch:
        patch.setattr(ProjectionIndex, '_save_state', unavailable)
        assert logs.append_record(path, record(9), ('email',)) == 'duplicate'
        assert logs.append_record(path, record(10), ('email',)) == 'created'
    assert logs.append_record(path, record(10), ('email',)) == 'duplicate'
    assert len(path.read_text().splitlines()) == 11


def test_journal_is_private_and_receipt_is_saved_only_after_file_and_directory_sync(tmp_path, monkeypatch):
    from submission_index import ProjectionIndex
    path = tmp_path / 'records.jsonl'
    original_sync, original_save = os.fsync, ProjectionIndex._save_state
    events = []
    def track_sync(fd):
        events.append('directory' if stat.S_ISDIR(os.fstat(fd).st_mode) else 'file')
        return original_sync(fd)
    def track_save(self, stream):
        original_save(self, stream)
        journal = Path(str(path) + '.index.sqlite3-journal')
        assert journal.stat().st_mode & 0o777 == 0o600
        events.append('receipt')
    monkeypatch.setattr(os, 'fsync', track_sync)
    monkeypatch.setattr(ProjectionIndex, '_save_state', track_save)
    assert logs.append_record(path, record(1), ('email',)) == 'created'
    assert events[-3:] == ['file', 'directory', 'receipt']


def test_fallback_read_descriptor_closes_on_early_duplicate_return(tmp_path, monkeypatch):
    path = tmp_path / 'records.jsonl'
    seed(path, 2)
    duplicate = os.dup
    opened = []
    def track_dup(fd):
        result = duplicate(fd)
        opened.append(result)
        return result
    def unavailable(*_):
        raise PermissionError('Synthetic cache outage')
    monkeypatch.setattr(os, 'dup', track_dup)
    monkeypatch.setattr(logs, 'ProjectionIndex', unavailable)
    assert logs.append_record(path, record(0), ('email',)) == 'duplicate'
    assert opened
    for fd in opened:
        with pytest.raises(OSError):
            os.fstat(fd)
