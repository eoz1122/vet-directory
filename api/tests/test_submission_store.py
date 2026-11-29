import json
import sqlite3
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import multiprocessing

import pytest


@pytest.fixture
def store(tmp_path):
    from submission_store import SubmissionStore
    return SubmissionStore(tmp_path / 'submissions.sqlite3')


def prepare(store, key='test', kind='contact'):
    return store.prepare(kind, key, {'message': 'Test message'}, 'Subject', 'Body', None)


def test_transactional_deduplication_across_workers(store):
    with ThreadPoolExecutor(max_workers=6) as pool:
        ids = list(pool.map(lambda _: prepare(store)['id'], range(12)))
    assert len(set(ids)) == 1
    assert store.counts() == {'pending': 1}
    assert json.loads(store.get(ids[0])['payload']) == {'message': 'Test message'}


def test_only_one_worker_can_lease_a_notification(store):
    item = prepare(store)
    with ThreadPoolExecutor(max_workers=6) as pool:
        claims = list(pool.map(lambda _: store.claim(item['id'], hourly_limit=10, now=100), range(12)))
    assert len([c for c in claims if c]) == 1
    assert store.get(item['id'])['attempts'] == 1


def test_failed_attempts_consume_budget_and_back_off(store):
    first = prepare(store, 'first')
    claim = store.claim(first['id'], hourly_limit=1, now=100)
    store.fail(first['id'], claim['lease_token'], now=100)
    assert store.claim(first['id'], hourly_limit=1, now=101) is None
    second = prepare(store, 'second')
    assert store.claim(second['id'], hourly_limit=1, now=161) is None
    assert store.claim(first['id'], hourly_limit=1, now=3701)


def test_zero_budget_defers_without_consuming_attempts_until_explicitly_resumed(store):
    item = prepare(store)
    assert store.claim(item['id'], hourly_limit=0, now=100) is None
    row = store.get(item['id'])
    assert row['status'] == 'pending'
    assert row['attempts'] == 0
    assert row['next_attempt_at'] == 3700
    assert store.claim(item['id'], hourly_limit=10, now=3699) is None
    assert store.claim(item['id'], hourly_limit=0, now=3700) is None
    assert store.get(item['id'])['next_attempt_at'] == 7300
    assert store.claim(item['id'], hourly_limit=10, now=7300)
    assert store.get(item['id'])['attempts'] == 1


def test_confirmation_budget_is_separate_and_shared_across_workers(store):
    first = prepare(store, 'first', 'confirmation')
    second = prepare(store, 'second', 'confirmation')
    store.mark_projected(first['id'])
    store.mark_projected(second['id'])
    assert store.claim(first['id'], hourly_limit=1, now=100)
    assert store.claim(second['id'], hourly_limit=1, now=100) is None
    assert store.claim(prepare(store, 'public')['id'], hourly_limit=1, now=100)


def test_lease_recovers_after_worker_crash_and_rejects_stale_completion(store):
    item = prepare(store)
    first = store.claim(item['id'], hourly_limit=10, lease_seconds=120, now=100)
    assert store.claim(item['id'], hourly_limit=10, now=219) is None
    second = store.claim(item['id'], hourly_limit=10, now=221)
    assert second['lease_token'] != first['lease_token']
    assert store.finish(item['id'], first['lease_token']) is False
    assert store.finish(item['id'], second['lease_token']) is True
    assert store.claim(item['id'], hourly_limit=10, now=500) is None


def test_failed_notifications_stop_after_bounded_attempts(store):
    item = prepare(store)
    for n in range(5):
        now = 100 + n * 4000
        claim = store.claim(item['id'], hourly_limit=10, now=now)
        assert claim
        store.fail(item['id'], claim['lease_token'], now=now)
    assert store.get(item['id'])['status'] == 'failed'
    assert store.claim(item['id'], hourly_limit=10, now=99999) is None


def test_projection_must_finish_before_email_can_be_claimed(store):
    item = prepare(store, kind='newsletter')
    assert store.claim(item['id'], hourly_limit=10) is None
    store.mark_projected(item['id'])
    assert store.claim(item['id'], hourly_limit=10)


def test_database_is_private_and_uses_full_sync(store):
    prepare(store)
    assert store.path.stat().st_mode & 0o777 == 0o600
    with store.connection() as db:
        assert db.execute('PRAGMA synchronous').fetchone()[0] == 2


def test_rollback_does_not_leave_half_a_submission(store):
    prepare(store, 'init')
    with sqlite3.connect(store.path) as db:
        db.execute("CREATE TRIGGER reject_insert BEFORE INSERT ON submissions BEGIN SELECT RAISE(ABORT, 'test'); END")
    with pytest.raises(sqlite3.DatabaseError):
        prepare(store, 'rejected')
    assert store.counts() == {'pending': 1}


def _process_prepare_and_claim(path):
    from submission_store import SubmissionStore
    store = SubmissionStore(path)
    row = prepare(store)
    claim = store.claim(row['id'], hourly_limit=1)
    return row['id'], bool(claim)


def test_independent_processes_share_dedupe_and_delivery_lease(store):
    with ProcessPoolExecutor(max_workers=3, mp_context=multiprocessing.get_context('spawn')) as pool:
        results = list(pool.map(_process_prepare_and_claim, [store.path] * 6))
    assert len({submission_id for submission_id, _ in results}) == 1
    assert sum(claimed for _, claimed in results) == 1


def test_exhausted_budget_defers_old_rows_so_other_categories_are_not_starved(store):
    first = prepare(store, 'first')
    store.claim(first['id'], hourly_limit=1, now=100)
    next_public = prepare(store, 'second')
    assert store.claim(next_public['id'], hourly_limit=1, now=101) is None
    confirmation = prepare(store, 'confirmation', 'confirmation')
    store.mark_projected(confirmation['id'])
    due = store.pending(10, now=102)
    assert [r['id'] for r in due] == [confirmation['id']]


def test_queue_capacity_is_bounded_but_existing_submissions_can_still_retry(store, monkeypatch):
    import submission_store
    monkeypatch.setattr(submission_store, 'MAX_PENDING_SUBMISSIONS', 2, raising=False)
    first = prepare(store, 'first')
    prepare(store, 'second')
    with pytest.raises(sqlite3.OperationalError, match='capacity'):
        prepare(store, 'overflow')
    assert prepare(store, 'first')['id'] == first['id']
    assert store.counts() == {'pending': 2}


def test_obsolete_attempt_receipts_are_pruned_without_resetting_current_budget(store):
    item = prepare(store)
    with store.connection() as db:
        db.executemany('INSERT INTO notification_attempts VALUES (?, ?, ?)', [
            ('old', 'public', 1), ('current', 'public', 89999),
        ])
    assert store.claim(item['id'], hourly_limit=1, now=90000) is None
    with store.connection() as db:
        assert [r['submission_id'] for r in db.execute('SELECT * FROM notification_attempts')] == ['current']


def test_attempt_retention_cleanup_is_bounded_per_claim(store):
    item = prepare(store)
    with store.connection() as db:
        db.executemany('INSERT INTO notification_attempts VALUES (?, ?, ?)',
                       [('old', 'public', 1)] * 1005)
    assert store.claim(item['id'], hourly_limit=1, now=90000)
    with store.connection() as db:
        assert db.execute('SELECT COUNT(*) FROM notification_attempts WHERE attempted_at = 1').fetchone()[0] == 5


def test_suppression_does_not_steal_an_active_lease_but_recovers_expired_leases(store):
    row = prepare(store, kind='confirmation')
    store.mark_projected(row['id'])
    store.claim(row['id'], hourly_limit=10, lease_seconds=120, now=100)
    store.suppress_confirmations(now=101)
    assert store.get(row['id'])['status'] == 'leased'
    store.suppress_confirmations(now=221)
    assert store.get(row['id'])['status'] == 'suppressed'
