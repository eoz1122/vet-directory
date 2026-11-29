import sys
import json
from pathlib import Path
from unittest.mock import patch
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

# Import without local secrets or the user's uncommitted catalog changes.
_read_text = Path.read_text
_catalog = [
    {"id": "Berlin-1", "practice_name": "Berlin English Vet (Tierarztpraxis an den Allee-Arcaden)", "city": "Berlin"},
    {"id": "Internal-4", "practice_name": "Tierklinik Ismaning", "city": "Ismaning"},
]


def _test_catalog(path, *args, **kwargs):
    if path.name == "vets.json" and path.parent.name == "data":
        return json.dumps(_catalog)
    return _read_text(path, *args, **kwargs)


with patch("dotenv.load_dotenv"), patch.object(Path, "read_text", _test_catalog):
    import main


@pytest.fixture(autouse=True)
def isolated_notification_budget(monkeypatch, tmp_path):
    monkeypatch.setattr(main, 'SUBMISSION_DB', tmp_path / 'submissions.sqlite3', raising=False)
    monkeypatch.setattr(main, 'NEWSLETTER_LOG', str(tmp_path / 'subscribers.jsonl'))
    monkeypatch.setattr(main, 'CONFIRMATIONS_LOG', str(tmp_path / 'confirmations.jsonl'))
    append_confirmation = main.append_confirmation
    monkeypatch.setattr(main, 'append_confirmation', lambda data, path=None, **kwargs:
                        append_confirmation(data, path or tmp_path / 'confirmations.jsonl', **kwargs))
    monkeypatch.setattr(main, 'CONFIRMATION_EMAILS_ENABLED', True)
    monkeypatch.setattr(main, 'ACTIVE_VETS', {v['id']: v for v in _catalog})
    def no_real_email(*args, **kwargs):
        raise AssertionError('Tests must mock email delivery explicitly')
    monkeypatch.setattr(main.smtplib, 'SMTP', no_real_email)
    main.limiter.reset()


@pytest.fixture
def start_confirmation_api(monkeypatch):
    """Read the real startup flag while keeping the catalog and storage isolated."""
    def start(setting):
        if setting is None:
            monkeypatch.delenv('CONFIRMATION_EMAILS_ENABLED', raising=False)
        else:
            monkeypatch.setenv('CONFIRMATION_EMAILS_ENABLED', setting)
        monkeypatch.delitem(sys.modules, 'main')
        with patch('dotenv.load_dotenv'), patch.object(Path, 'read_text', _test_catalog):
            import main as configured
        configured.SUBMISSION_DB = main.SUBMISSION_DB
        configured.CONFIRMATIONS_LOG = main.CONFIRMATIONS_LOG
        configured.NEWSLETTER_LOG = main.NEWSLETTER_LOG
        return configured

    return start
