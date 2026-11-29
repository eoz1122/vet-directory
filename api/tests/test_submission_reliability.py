"""Regression contracts for durable submission acceptance and retryable mail."""
import json
import sqlite3

import pytest
import main


OWNER = {
    'name': 'Practice representative', 'email': 'practice@example.test',
    'topic': 'vet_owner', 'message': 'We provide English-language appointments.',
    'vetName': 'Example Practice', 'vetCity': 'Example City',
    'otherCity': 'Nearby City', 'vetAddress': 'Example Street 12',
    'vetWebsite': 'https://practice.example.test',
}
NEWSLETTER = {'email': 'reader@example.test', 'source': 'site_footer', 'consent': True}
CONFIRMATION = {
    'vetId': 'Berlin-1', 'vetCity': 'Berlin',
    'vetName': 'Berlin English Vet (Tierarztpraxis an den Allee-Arcaden)',
}
ORIGIN = {'Origin': 'https://englishspeakinggermany.online'}


def fail_mail(*args, **kwargs):
    raise OSError('Mock SMTP outage')


def stored(main_module):
    with sqlite3.connect(main_module.SUBMISSION_DB) as db:
        db.row_factory = sqlite3.Row
        return [dict(row) for row in db.execute('SELECT * FROM submissions')]


def test_owner_details_are_stored_and_delivered(monkeypatch):
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append((a, kw)))
    response = main.app.test_client().post('/api/contact', json=OWNER)
    assert response.status_code == 200
    body = sent[0][0][1]
    for field in ('vetName', 'vetCity', 'otherCity', 'vetAddress', 'vetWebsite'):
        assert OWNER[field] in body
    assert json.loads(stored(main)[0]['payload'])['vetWebsite'] == OWNER['vetWebsite']


def test_newsletter_storage_failure_is_not_masked_by_email(monkeypatch):
    sent = []
    monkeypatch.setattr(main, 'append_newsletter_subscriber', lambda *a, **kw: 'error')
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    response = main.app.test_client().post('/api/newsletter', json=NEWSLETTER)
    assert response.status_code == 503
    assert response.get_json().get('success') is not True
    assert sent == []


@pytest.mark.parametrize('route,payload,headers', [
    ('/api/contact', OWNER, {}),
    ('/api/newsletter', NEWSLETTER, {}),
    ('/api/confirm-vet', CONFIRMATION, ORIGIN),
])
def test_saved_submission_survives_smtp_failure_and_can_be_retried(monkeypatch, route, payload, headers):
    monkeypatch.setattr(main, 'send_email', fail_mail)
    client = main.app.test_client()
    response = client.post(route, json=payload, headers=headers)
    assert response.status_code == 200
    rows = stored(main)
    assert len(rows) == 1
    assert rows[0]['status'] == 'pending'
    assert rows[0]['attempts'] == 1
    assert json.loads(rows[0]['payload'])

    # A browser retry must not duplicate either storage or immediate mail.
    assert client.post(route, json=payload, headers=headers).status_code == 200
    assert len(stored(main)) == 1
    assert stored(main)[0]['attempts'] == 1

    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    with sqlite3.connect(main.SUBMISSION_DB) as db:
        db.execute('UPDATE submissions SET next_attempt_at = 0')
    main.drain_notifications(limit=10)
    assert len(sent) == 1
    assert stored(main)[0]['status'] == 'sent'
    main.drain_notifications(limit=10)
    assert len(sent) == 1


def test_database_failure_fails_closed_before_email(monkeypatch, tmp_path):
    monkeypatch.setattr(main, 'SUBMISSION_DB', tmp_path / 'missing' / 'database.sqlite3')
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    response = main.app.test_client().post('/api/contact', json=OWNER)
    assert response.status_code == 503
    assert sent == []
    assert 'missing' not in response.get_json()['error']


def test_confirmation_kill_switch_also_blocks_retry_worker(monkeypatch):
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', False)
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    response = main.app.test_client().post('/api/confirm-vet', json=CONFIRMATION, headers=ORIGIN)
    assert response.status_code == 200
    main.drain_notifications(limit=10)
    assert sent == []
    assert stored(main)[0]['attempts'] == 0
    assert stored(main)[0]['status'] == 'suppressed'


@pytest.mark.parametrize('route,payload', [
    ('/api/contact', OWNER), ('/api/newsletter', NEWSLETTER),
])
def test_zero_public_budget_saves_forms_without_email_or_attempts(monkeypatch, route, payload):
    monkeypatch.setattr(main, 'MAX_PUBLIC_EMAILS_PER_HOUR', 0)
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', False)
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    response = main.app.test_client().post(route, json=payload)
    assert response.status_code == 200
    assert response.get_json()['success'] is True
    main.drain_notifications(limit=10)
    rows = stored(main)
    assert len(rows) == 1
    assert rows[0]['status'] == 'pending'
    assert rows[0]['attempts'] == 0
    assert rows[0]['projected'] == 1
    assert json.loads(rows[0]['payload'])['email'] == payload['email']
    assert sent == []
    with sqlite3.connect(main.SUBMISSION_DB) as db:
        assert db.execute('SELECT COUNT(*) FROM notification_attempts').fetchone()[0] == 0


def test_disabled_confirmations_do_not_block_other_forms_at_queue_capacity(monkeypatch):
    import submission_store
    monkeypatch.setattr(submission_store, 'MAX_PENDING_SUBMISSIONS', 2)
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', False)
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    client = main.app.test_client()
    for payload in (CONFIRMATION, {'vetId': 'Internal-4', 'vetName': 'Tierklinik Ismaning', 'vetCity': 'Ismaning'}):
        assert client.post('/api/confirm-vet', json=payload, headers=ORIGIN).status_code == 200
    assert client.post('/api/contact', json=OWNER).status_code == 200
    assert len(sent) == 1
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', True)
    main.drain_notifications(limit=10)
    assert len(sent) == 1  # Enabling mail must not replay switch-off evidence.


def test_switching_confirmation_mail_off_frees_an_existing_backlog(monkeypatch):
    import submission_store
    monkeypatch.setattr(submission_store, 'MAX_PENDING_SUBMISSIONS', 1)
    monkeypatch.setattr(main, 'send_email', fail_mail)
    client = main.app.test_client()
    assert client.post('/api/confirm-vet', json=CONFIRMATION, headers=ORIGIN).status_code == 200
    assert stored(main)[0]['status'] == 'pending'
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', False)
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: None)
    assert client.post('/api/contact', json=OWNER).status_code == 200
    assert next(row for row in stored(main) if row['kind'] == 'confirmation')['status'] == 'suppressed'


def test_disabled_confirmation_can_repair_its_projection_without_email(monkeypatch):
    append = main.append_confirmation
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', False)
    monkeypatch.setattr(main, 'append_confirmation', lambda *a, **kw: 'failed')
    assert main.app.test_client().post('/api/confirm-vet', json=CONFIRMATION, headers=ORIGIN).status_code == 503
    monkeypatch.setattr(main, 'append_confirmation', append)
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    main.drain_notifications(limit=10)
    assert stored(main)[0]['projected'] == 1
    assert stored(main)[0]['status'] == 'suppressed'
    assert sent == []


def test_broken_projection_cannot_starve_other_forms_notification_retries(monkeypatch):
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', False)
    monkeypatch.setattr(main, 'append_confirmation', lambda *a, **kw: 'failed')
    client = main.app.test_client()
    for payload in (CONFIRMATION, {'vetId': 'Internal-4', 'vetName': 'Tierklinik Ismaning', 'vetCity': 'Ismaning'}):
        assert client.post('/api/confirm-vet', json=payload, headers=ORIGIN).status_code == 503
    monkeypatch.setattr(main, 'send_email', fail_mail)
    assert client.post('/api/contact', json=OWNER).status_code == 200
    with sqlite3.connect(main.SUBMISSION_DB) as db:
        db.execute('UPDATE submissions SET next_attempt_at = 0')
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    main.drain_notifications(limit=2)
    main.drain_notifications(limit=2)
    assert len(sent) == 1
    assert next(row for row in stored(main) if row['kind'] == 'contact')['status'] == 'sent'


def test_cli_retry_is_bounded_and_does_not_print_private_payloads(monkeypatch):
    monkeypatch.setattr(main, 'send_email', fail_mail)
    main.app.test_client().post('/api/contact', json=OWNER)
    result = main.app.test_cli_runner().invoke(args=['retry-notifications', '--limit', '2'])
    assert result.exit_code == 0
    assert OWNER['email'] not in result.output
    assert OWNER['message'] not in result.output
    assert 'pending' in result.output
    invalid = main.app.test_cli_runner().invoke(args=['retry-notifications', '--limit', '1001'])
    assert invalid.exit_code != 0


def test_cli_dry_run_reports_counts_without_attempting_delivery(monkeypatch):
    monkeypatch.setattr(main, 'send_email', fail_mail)
    main.app.test_client().post('/api/contact', json=OWNER)
    with sqlite3.connect(main.SUBMISSION_DB) as db:
        db.execute('UPDATE submissions SET next_attempt_at = 0')
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    result = main.app.test_cli_runner().invoke(args=['retry-notifications', '--dry-run'])
    assert result.exit_code == 0
    assert json.loads(result.output) == {'pending': 1}
    assert sent == []
    assert stored(main)[0]['attempts'] == 1


@pytest.mark.parametrize('route,payload,headers', [
    ('/api/newsletter', NEWSLETTER, {}),
    ('/api/confirm-vet', CONFIRMATION, ORIGIN),
])
def test_projection_sync_failure_never_becomes_false_success_on_retry(monkeypatch, route, payload, headers):
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    def broken_sync(_fd):
        raise OSError('Mock disk sync failure')
    monkeypatch.setattr(main.os, 'fsync', broken_sync)
    client = main.app.test_client()
    for _ in range(2):
        response = client.post(route, json=payload, headers=headers)
        assert response.status_code == 503
    assert sent == []
    assert stored(main)[0]['projected'] == 0


def test_retry_repairs_projection_without_duplicate_records(monkeypatch):
    append = main.append_newsletter_subscriber
    monkeypatch.setattr(main, 'append_newsletter_subscriber', lambda *a, **kw: 'error')
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    assert main.app.test_client().post('/api/newsletter', json=NEWSLETTER).status_code == 503
    monkeypatch.setattr(main, 'append_newsletter_subscriber', append)
    main.drain_notifications(limit=10)
    main.drain_notifications(limit=10)
    assert len(sent) == 1
    assert len(stored(main)) == 1
    assert len(main.Path(main.NEWSLETTER_LOG).read_text().splitlines()) == 1


def test_crash_after_jsonl_append_does_not_lose_notification(monkeypatch):
    from submission_store import SubmissionStore
    original = SubmissionStore.mark_projected
    def crash(*args, **kwargs):
        raise OSError('Mock crash before projection receipt')
    monkeypatch.setattr(SubmissionStore, 'mark_projected', crash)
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    assert main.app.test_client().post('/api/newsletter', json=NEWSLETTER).status_code == 503
    monkeypatch.setattr(SubmissionStore, 'mark_projected', original)
    main.drain_notifications(limit=10)
    assert len(sent) == 1
    assert len(main.Path(main.NEWSLETTER_LOG).read_text().splitlines()) == 1


def test_legacy_subscriber_is_not_re_notified(monkeypatch):
    main.Path(main.NEWSLETTER_LOG).write_text(json.dumps({
        'date': '2026-01-01', 'email': NEWSLETTER['email'], 'source': 'site_footer', 'consent': True,
    }) + '\n')
    sent = []
    monkeypatch.setattr(main, 'send_email', lambda *a, **kw: sent.append(a))
    assert main.app.test_client().post('/api/newsletter', json=NEWSLETTER).status_code == 200
    main.drain_notifications(limit=10)
    assert sent == []
    assert stored(main)[0]['status'] == 'suppressed'


@pytest.mark.parametrize('close_fails', [False, True])
def test_quit_failure_after_smtp_acceptance_does_not_retry(monkeypatch, close_fails):
    class SMTP:
        def __init__(self, *args, **kwargs):
            pass
        def starttls(self):
            pass
        def login(self, *args):
            pass
        def send_message(self, message):
            pass
        def quit(self):
            raise OSError('Mock dropped connection after acceptance')
        def close(self):
            if close_fails:
                raise OSError('Mock close failure')
    monkeypatch.setattr(main.smtplib, 'SMTP', SMTP)
    monkeypatch.setattr(main, 'SMTP_USER', 'sender@example.test')
    monkeypatch.setattr(main, 'RECIPIENT_EMAIL', 'admin@example.test')
    response = main.app.test_client().post('/api/contact', json=OWNER)
    assert response.status_code == 200
    assert stored(main)[0]['status'] == 'sent'


@pytest.mark.parametrize('setting, expected_sends', [
    (None, 0), ('', 0), ('   ', 0), ('false', 0), ('off', 0), ('0', 0), ('unknown', 0),
    ('true', 1), ('  YeS  ', 1), ('1', 1), ('on', 1),
])
@pytest.mark.parametrize('entry', ['request', 'worker'])
def test_confirmation_mail_requires_explicit_opt_in(start_confirmation_api, monkeypatch,
                                                    setting, expected_sends, entry):
    api = start_confirmation_api(setting)
    sent = []
    monkeypatch.setattr(api, 'send_email', lambda subject, body: sent.append(subject))
    if entry == 'request':
        response = api.app.test_client().post('/api/confirm-vet', json=CONFIRMATION, headers=ORIGIN)
        assert response.status_code == 200
        assert response.get_json()['success'] is True
    else:
        store = api.SubmissionStore(api.SUBMISSION_DB)
        store.prepare('confirmation', 'test-retry', CONFIRMATION, 'Test confirmation', 'Test body', None)
        result = api.app.test_cli_runner().invoke(args=['retry-notifications', '--limit', '1'])
        assert result.exit_code == 0, result.output

    assert len(sent) == expected_sends
    row, = stored(api)
    assert row['status'] == ('sent' if expected_sends else 'suppressed')
    assert row['attempts'] == expected_sends
    assert row['projected'] == 1
