"""Bounded public form validation. Error messages/codes never contain input."""
from dataclasses import dataclass
from html import escape
import re
from urllib.parse import urlsplit

FORM_LIMITS = {'name': 100, 'email': 254, 'topic': 50, 'message': 5000,
               'vetName': 200, 'vetCity': 200, 'otherCity': 200, 'vetAddress': 200, 'vetWebsite': 200}
EMAIL_REGEX = re.compile(r"[a-zA-Z0-9._%+\-]+@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}")
TOPICS = {'general', 'submit_vet', 'report_issue', 'vet_owner'}
SOURCES = {'site_footer', 'dog_food_guide'}
LABELS = {'name': 'Name', 'email': 'Email', 'topic': 'Topic', 'message': 'Message', 'source': 'Source'}


@dataclass(frozen=True)
class FieldIssue:
    field: str | None
    code: str
    message: str

    def public_body(self):
        return {'error': self.message, 'code': 'invalid_request',
                'field_errors': {self.field: self.code} if self.field else {}}


def sanitize(value):
    if not isinstance(value, str):
        return ''
    return escape(re.sub(r'<[^>]+>', '', value)).strip()


def field_length(value):
    """Match HTML maxlength/JavaScript string lengths, including astral text."""
    return sum(2 if ord(char) > 0xFFFF else 1 for char in value)


def valid_website(value):
    try:
        parsed = urlsplit(value)
        return (parsed.scheme.lower() in {'http', 'https'} and bool(parsed.hostname)
                and not any(char.isspace() for char in parsed.netloc)
                and not any(ord(char) <= 32 for char in value)
                and parsed.username is None and parsed.password is None
                and (parsed.port is None or 0 < parsed.port <= 65535))
    except ValueError:
        return False


def contact_fields(data):
    if not data or not isinstance(data, dict):
        return None, FieldIssue(None, 'invalid_request', 'No data provided.')
    if data.get('company'):
        return None, FieldIssue(None, 'spam', 'Spam detected.')
    for field in ('email', 'topic'):
        if not isinstance(data.get(field, ''), str):
            return None, FieldIssue(field, 'invalid_type', 'Email and topic must be text.')
    values = {}
    for field, limit in FORM_LIMITS.items():
        raw = data.get(field, '')
        if not isinstance(raw, str):
            return None, FieldIssue(field, 'invalid_type', f'{LABELS.get(field, field)} must be text.')
        value = raw.strip()
        if field_length(value) > limit:
            return None, FieldIssue(field, 'too_long', f'{LABELS.get(field, field)} must be under {limit} characters.')
        values[field] = value
    for field in ('name', 'email', 'message'):
        if not values[field] or (field != 'email' and not sanitize(values[field])):
            return None, FieldIssue(field, 'required', f'{LABELS[field]} is required.')
    if not EMAIL_REGEX.fullmatch(values['email']):
        return None, FieldIssue('email', 'invalid_email', 'Invalid email format.')
    values['topic'] = values['topic'] or 'general'
    if values['topic'] not in TOPICS:
        return None, FieldIssue('topic', 'invalid_choice', 'Invalid topic.')
    if values['topic'] in {'submit_vet', 'vet_owner'}:
        required = ['vetName']
        if values['topic'] == 'submit_vet':
            required.append('vetCity')
        if values['vetCity'] == 'Other':
            required.append('otherCity')
        for field in required:
            if not sanitize(values[field]):
                return None, FieldIssue(field, 'required', f'{field} is required.')
    if values['vetWebsite'] and not valid_website(values['vetWebsite']):
        return None, FieldIssue('vetWebsite', 'invalid_url', 'Use an http:// or https:// practice website without login details.')
    return {field: value if field in {'email', 'topic'} else sanitize(value) for field, value in values.items()}, None


def newsletter_fields(data):
    if not data or not isinstance(data, dict):
        return None, FieldIssue(None, 'invalid_request', 'No data provided.')
    if data.get('company'):
        return None, FieldIssue(None, 'spam', 'Spam detected.')
    raw_email = data.get('email', '')
    if not isinstance(raw_email, str):
        return None, FieldIssue('email', 'invalid_type', 'Email must be text.')
    email = raw_email.strip().lower()
    if not email:
        return None, FieldIssue('email', 'required', 'Email is required.')
    if field_length(email) > FORM_LIMITS['email']:
        return None, FieldIssue('email', 'too_long', 'Email must be under 254 characters.')
    if not EMAIL_REGEX.fullmatch(email):
        return None, FieldIssue('email', 'invalid_email', 'Invalid email format.')
    if data.get('consent') is not True:
        return None, FieldIssue(None, 'invalid_request', 'Consent is required.')
    source = data.get('source', '')
    if not isinstance(source, str) or source.strip() not in SOURCES:
        return None, FieldIssue(None, 'invalid_request', 'Invalid source.')
    return {'email': email, 'source': source.strip()}, None


# Keep the existing two-value validator interface for callers and tests.
def validate_contact_payload(data):
    clean, issue = contact_fields(data)
    return clean, issue.message if issue else None


def validate_newsletter_payload(data):
    clean, issue = newsletter_fields(data)
    return clean, issue.message if issue else None
