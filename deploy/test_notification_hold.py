"""Validate the non-secret, operator-installed notification hold assets."""
import configparser
import builtins
from pathlib import Path
import re
import stat
from types import SimpleNamespace

import pytest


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


def test_persistent_confirmation_policy_is_required_after_the_temporary_hold():
    config = configparser.ConfigParser(interpolation=None)
    config.read_string((ROOT / 'esv-confirmation-disabled.conf').read_text())
    assert config.sections() == ['Service']
    assert dict(config['Service']) == {
        'environmentfile': '/etc/esv/confirmation-disabled.env',
    }
    lines = [line for line in (ROOT / 'esv-confirmation-disabled.env').read_text().splitlines()
             if line.strip() and not line.lstrip().startswith('#')]
    assert lines == ['CONFIRMATION_EMAILS_ENABLED=false']


def test_runbook_drains_old_retry_workers_before_staging_and_retains_confirmation_policy():
    guide = (ROOT / 'security-rollout.md').read_text()
    start = guide.index('## Approved cutover design')
    staging = guide.index('Prepare root-owned0700', start)
    assert guide.index('systemctl stop vet-notifications.timer', start) < staging
    assert guide.index('verify vet-notifications.service is inactive', start) < staging
    resume = guide[guide.index('### Resume delivery and rollback', start):]
    assert 'Do not remove the persistent confirmation-disabled policy' in resume
    assert 'post-resume effective confirmation policy is false' in resume


@pytest.mark.parametrize('condition', [
    'safe', 'policy_true', 'policy_missing', 'wrong_owner', 'symlink',
    'later_file', 'unset_confirmation', 'optional_policy',
])
def test_documented_resume_guard_fails_closed_without_reading_secrets(condition):
    guide = (ROOT / 'security-rollout.md').read_text()
    guard = guide.split("python3 - <<'PY'\n", 1)[1].split('\nPY\n', 1)[0]
    files = ('/home/englishspeaking/englishspeakinggermany.online/api/.env (ignore_errors=no) '
             '/etc/esv/confirmation-disabled.env (ignore_errors=no)')
    if condition == 'later_file':
        files += ' /etc/esv/unreviewed.env (ignore_errors=no)'
    if condition == 'optional_policy':
        files = files.replace('confirmation-disabled.env (ignore_errors=no)',
                              'confirmation-disabled.env (ignore_errors=yes)')

    def property_output(args, **kwargs):
        assert args[:2] == ['systemctl', 'show']
        assert args[2] in ['vet-api.service', 'vet-notifications.service']
        assert args[-1] == '--value'
        return {'--property=LoadState': 'loaded', '--property=EnvironmentFiles': files,
                '--property=UnsetEnvironment': 'CONFIRMATION_EMAILS_ENABLED' if
                condition == 'unset_confirmation' else ''}[args[3]]

    def metadata():
        if condition == 'policy_missing':
            raise FileNotFoundError('Synthetic missing policy')
        return SimpleNamespace(st_uid=1000 if condition == 'wrong_owner' else 0,
                               st_mode=0o100600)

    policy = SimpleNamespace(
        is_symlink=lambda: condition == 'symlink', stat=metadata,
        read_text=lambda: 'CONFIRMATION_EMAILS_ENABLED=' +
        ('true' if condition == 'policy_true' else 'false') + '\n')

    def policy_path(value):
        assert value == '/etc/esv/confirmation-disabled.env'
        return policy

    imports = {'pathlib': SimpleNamespace(Path=policy_path), 're': re, 'stat': stat,
               'subprocess': SimpleNamespace(check_output=property_output)}
    namespace = {'__builtins__': {**vars(builtins),
                 '__import__': lambda name, *args, **kwargs: imports[name]}}
    if condition == 'safe':
        exec(compile(guard, 'documented-resume-guard', 'exec'), namespace)
    else:
        with pytest.raises((AssertionError, FileNotFoundError)):
            exec(compile(guard, 'documented-resume-guard', 'exec'), namespace)
