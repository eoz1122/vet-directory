"""M4 contracts use isolated storage and no real SMTP."""
import json
from pathlib import Path

import main
import pytest

BASE = {'name': 'Example Tester', 'email': 'preview@example.test', 'topic': 'general', 'message': 'A directory question.'}


@pytest.mark.parametrize('topic,field,extra', [
    ('submit_vet', 'vetName', {}), ('vet_owner', 'vetName', {}),
    ('submit_vet', 'vetCity', {'vetName': 'Example Practice'}),
    ('submit_vet', 'otherCity', {'vetName': 'Example Practice', 'vetCity': 'Other'}),
])
def test_topic_requirements_return_safe_field_codes_without_side_effects(monkeypatch, topic, field, extra):
    accepted = []
    def record_acceptance(*args):
        accepted.append(args)
        return main.jsonify(success=True)
    monkeypatch.setattr(main, 'accept_submission', record_acceptance)
    response = main.app.test_client().post('/api/contact', json={**BASE, 'topic': topic, **extra})
    assert response.status_code == 400
    assert response.json['field_errors'] == {field: 'required'}
    assert accepted == []


@pytest.mark.parametrize('field,limit', [('name', 100), ('email', 254), ('message', 5000), ('vetName', 200), ('vetCity', 200), ('otherCity', 200), ('vetAddress', 200), ('vetWebsite', 200)])
def test_limits_measure_trimmed_input_before_html_escaping(field, limit):
    if field == 'email':
        value = 'a' * 64 + '@' + 'b' * 63 + '.' + 'c' * 63 + '.' + 'd' * (limit - 198) + '.test'
    elif field == 'vetWebsite':
        value = 'https://example.test/' + 'x' * (limit - 21)
    else:
        value = '&' * limit
    payload = {**BASE, field: f'  {value}  '}
    _clean, error = main.validate_contact_payload(payload)
    assert error is None
    payload[field] = value + 'x'
    _clean, error = main.validate_contact_payload(payload)
    assert error is not None


@pytest.mark.parametrize('field', ['name', 'message', 'vetName', 'vetCity', 'otherCity', 'vetAddress', 'vetWebsite'])
def test_non_text_contact_fields_are_rejected(field):
    _clean, error = main.validate_contact_payload({**BASE, field: ['PRIVATE_VALUE']})
    assert error is not None


@pytest.mark.parametrize('website', ['javascript:alert(1)', 'https://', 'https://user:password@example.test', 'not-a-url', 'https://example.test/a b'])
def test_unsafe_or_invalid_practice_urls_are_rejected(website):
    _clean, error = main.validate_contact_payload({**BASE, 'topic': 'vet_owner', 'vetName': 'Practice', 'vetWebsite': website})
    assert error is not None


def test_owner_city_is_optional_and_other_city_is_required_only_when_selected():
    clean, error = main.validate_contact_payload({**BASE, 'topic': 'vet_owner', 'vetName': 'Practice'})
    assert error is None
    assert clean['vetCity'] == ''
    _clean, error = main.validate_contact_payload({**BASE, 'topic': 'vet_owner', 'vetName': 'Practice', 'vetCity': 'Other'})
    assert error is not None


def test_newsletter_validation_returns_safe_field_codes():
    response = main.app.test_client().post('/api/newsletter', json={'email': 'not-an-email', 'consent': True, 'source': 'site_footer'})
    assert response.status_code == 400
    assert response.json['field_errors'] == {'email': 'invalid_email'}
    assert 'not-an-email' not in response.get_data(as_text=True)


def test_frontend_limits_match_server_validation_contract():
    limits = json.loads((Path(__file__).resolve().parents[2] / 'web-app/src/config/formRules.json').read_text())['limits']
    assert limits == {'name': main.MAX_NAME_LEN, 'email': main.MAX_EMAIL_LEN, 'topic': main.MAX_TOPIC_LEN,
                      'message': main.MAX_MESSAGE_LEN, 'vetName': 200, 'vetCity': 200, 'otherCity': 200, 'vetAddress': 200, 'vetWebsite': 200}


def test_unicode_lengths_match_html_and_client_limits():
    clean, error = main.validate_contact_payload({**BASE, 'name': '🐾' * 50})
    assert error is None
    assert clean['name'] == '🐾' * 50
    _clean, error = main.validate_contact_payload({**BASE, 'name': '🐾' * 51})
    assert error is not None


@pytest.mark.parametrize('email', ['preview@example..test', 'preview@-example.test', 'preview@example-.test', 'preview@' + 'b' * 64 + '.test'])
def test_malformed_email_domain_labels_are_rejected_for_both_public_forms(email):
    _clean, error = main.validate_contact_payload({**BASE, 'email': email})
    assert error == 'Invalid email format.'
    _clean, error = main.validate_newsletter_payload({'email': email, 'consent': True, 'source': 'site_footer'})
    assert error == 'Invalid email format.'
