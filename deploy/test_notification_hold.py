"""Validate the non-secret, operator-installed notification hold assets."""
import configparser
from pathlib import Path


ROOT = Path(__file__).resolve().parent


def test_hold_uses_a_mandatory_later_environment_file_without_clearing_secrets():
    config = configparser.ConfigParser(interpolation=None)
    config.read_string((ROOT / 'esv-notification-hold.conf').read_text())
    assert config.sections() == ['Service']
    assert dict(config['Service']) == {
        'environmentfile': '/etc/esv/notification-hold.env',
    }
    for name in ['vet-api.service', 'vet-notifications.service']:
        source = (ROOT.parent / 'api' / name).read_text()
        assert 'EnvironmentFile=/home/englishspeaking/englishspeakinggermany.online/api/.env' in source


def test_hold_disables_only_public_attempts_and_confirmation_notifications():
    assignments = {}
    for line in (ROOT / 'esv-notification-hold.env').read_text().splitlines():
        if line.strip() and not line.lstrip().startswith('#'):
            key, value = line.split('=', 1)
            assert key not in assignments
            assignments[key] = value
    assert assignments == {
        'MAX_PUBLIC_EMAILS_PER_HOUR': '0',
        'CONFIRMATION_EMAILS_ENABLED': 'false',
    }
