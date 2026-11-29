"""Exercise deploy.sh without real providers, Git operations or service changes."""
import json
from pathlib import Path
import shutil
import subprocess
import sys

import pytest


REPOSITORY = Path(__file__).resolve().parents[1]
DEPLOYED_SHA = 'a' * 40
OLD_SHA = 'c' * 40

DISPATCHER = r'''
import json, os, pathlib, sys
root = pathlib.Path(os.environ['ESV_TEST_ROOT'])
command, args = pathlib.Path(sys.argv[0]).name, sys.argv[1:]
with (root / 'calls.jsonl').open('a') as log:
    log.write(json.dumps([command, args]) + '\n')
failure = os.environ.get('ESV_TEST_FAILURE', '')
def fail(stage):
    if failure == stage:
        raise SystemExit(17)
if command == 'flock':
    assert args == ['-w', '900', '9']
    fail('lock')
elif command == 'sudo':
    if args == ['-n', '/usr/local/sbin/esv-validate-public-root']:
        fail('root-guard')
    else:
        assert args == ['-n', 'systemctl', 'restart', 'vet-api']
        fail('restart')
elif command == 'git':
    if args == ['-C', str(root), 'rev-parse', 'HEAD']:
        print('a' * 40)
    elif args == ['rev-parse', 'origin/main']:
        print('a' * 40)
    else:
        assert args in [['fetch', 'origin', 'main'], ['fetch', 'origin', 'main', '-q'],
                        ['reset', '--hard', 'origin/main']]
elif command == 'npm':
    assert args in [['ci', '--silent'], ['run', 'test'], ['run', 'lint'], ['run', 'build']]
    fail({'ci': 'npm-install', 'test': 'frontend-tests', 'lint': 'lint', 'build': 'build'}[
        args[0] if args[0] == 'ci' else args[1]])
elif command == 'npx':
    assert args == ['puppeteer', 'browsers', 'install', 'chrome']
elif command == 'pip':
    assert args == ['install', '-r', 'requirements-dev.txt', '--quiet']
    fail('backend-install')
elif command == 'python':
    if args == ['deploy/publish-static.py']:
        fail('publish')
        (root / 'public-site/esv-release-id.txt').write_text('b' * 32 + '\n')
        (root / 'published').touch()
    else:
        assert args in [['-m', 'pytest', '-q', 'tests'], ['-m', 'pytest', '-q', '../deploy', '../scripts/maintenance']]
        fail('backend-tests' if args[-1] == 'tests' else 'operations-tests')
elif command == 'curl':
    url = args[-1]
    published = (root / 'published').exists()
    if '--head' in args:
        assert url in ['https://englishspeakinggermany.online' + p for p in
                       ['/.git/config', '/.env', '/web-app/vets-database-internal.csv', '/api/main.py']]
        stage = 'post-private' if published else 'initial-private'
        print('200' if failure == stage else '404', end='')
    elif url == 'https://englishspeakinggermany.online/esv-release-id.txt':
        stage = 'published-release' if published else 'initial-release'
        print('d' * 32 if failure == stage else
              (root / 'public-site/esv-release-id.txt').read_text().strip())
    else:
        assert url == 'https://englishspeakinggermany.online/'
        fail('health')
elif command == 'node':
    assert args == ['web-app/scripts/indexnow-submit.js']
    fail('indexnow')
else:
    raise AssertionError('Unexpected external command: ' + command)
'''


@pytest.fixture
def deploy_fixture(tmp_path):
    root = tmp_path / 'isolated-deploy'
    root.mkdir()
    mock_bin = root / 'bin'
    mock_bin.mkdir()
    for relative in ['web-app', 'api/venv/bin', 'deploy', 'public-site']:
        (root / relative).mkdir(parents=True, exist_ok=True)
    (root / 'api/venv/bin/activate').write_text('# Synthetic fixture, no environment changes.\n')
    (root / 'public-site/esv-release-id.txt').write_text('a' * 32 + '\n')
    marker = root / 'last-successful-deploy'
    marker.write_text(OLD_SHA + '\n')
    source = (REPOSITORY / 'deploy.sh').read_text()
    lock_line = 'exec 9>"${HOME}/.esv-deploy.lock"'
    assert source.count(lock_line) == 1
    # Only redirect the lock to the disposable fixture. All deploy logic is real.
    source = source.replace(lock_line, 'exec 9>"${ESV_TEST_ROOT}/deploy.lock"')
    (root / 'deploy.sh').write_text(source)
    shutil.copyfile(REPOSITORY / 'deploy/record-deploy-success.sh', root / 'deploy/record-deploy-success.sh')
    shutil.copyfile(REPOSITORY / 'deploy/vps-poll-deploy.sh', root / 'deploy/vps-poll-deploy.sh')
    dispatcher = mock_bin / 'dispatcher'
    dispatcher.write_text('#!' + str(Path(sys.executable).resolve()) + '\n' + DISPATCHER)
    dispatcher.chmod(0o700)
    for name in ['flock', 'sudo', 'git', 'npm', 'npx', 'pip', 'python', 'curl', 'node']:
        (mock_bin / name).symlink_to(dispatcher)
    # No host PATH fallback: unexpected commands fail rather than reach services.
    for name in ['dirname', 'mkdir', 'mktemp', 'chmod', 'mv', 'unlink', 'bash', 'tr']:
        executable = shutil.which(name)
        assert executable
        (mock_bin / name).symlink_to(executable)

    def run(*, opt_in=None, failure='', poller=False):
        env = {
            'PATH': str(mock_bin), 'PYTHONUTF8': '1',
            'ESV_TEST_ROOT': str(root), 'ESV_TEST_FAILURE': failure,
            'ESV_REPO_DIR': str(root), 'ESV_DEPLOY_MARKER': str(marker),
        }
        if opt_in is not None:
            env['ESV_SUBMIT_INDEXNOW'] = opt_in
        script = 'deploy/vps-poll-deploy.sh' if poller else 'deploy.sh'
        result = subprocess.run([str(mock_bin / 'bash'), script], cwd=root,
                                env=env, capture_output=True, text=True, timeout=15)
        calls_path = root / 'calls.jsonl'
        assert calls_path.exists(), result.stderr
        calls = [json.loads(line) for line in calls_path.read_text().splitlines()]
        return result, calls, marker.read_text().strip()

    try:
        yield run
    finally:
        shutil.rmtree(root)


@pytest.mark.parametrize('opt_in', [None, '', '0', 'false', 'true', 'yes', '01', '1;exit 9'])
def test_indexnow_is_skipped_unless_exactly_enabled(deploy_fixture, opt_in):
    result, calls, marker = deploy_fixture(opt_in=opt_in)
    assert result.returncode == 0, result.stderr
    assert not any(command == 'node' for command, _ in calls)
    assert 'IndexNow submission skipped' in result.stdout
    assert marker == DEPLOYED_SHA


def test_explicit_indexnow_runs_after_live_checks_before_success_marker(deploy_fixture):
    result, calls, marker = deploy_fixture(opt_in='1')
    assert result.returncode == 0, result.stderr
    publish = calls.index(['python', ['deploy/publish-static.py']])
    restart = calls.index(['sudo', ['-n', 'systemctl', 'restart', 'vet-api']])
    health = next(i for i, (cmd, args) in enumerate(calls)
                  if cmd == 'curl' and args[-1] == 'https://englishspeakinggermany.online/')
    indexing = calls.index(['node', ['web-app/scripts/indexnow-submit.js']])
    recording = next(i for i, (cmd, args) in enumerate(calls)
                     if cmd == 'git' and args[-2:] == ['rev-parse', 'HEAD'])
    assert publish < restart < health < indexing < recording
    assert sum(command == 'node' for command, _ in calls) == 1
    assert marker == DEPLOYED_SHA


def test_opted_in_indexnow_failure_is_nonfatal(deploy_fixture):
    result, calls, marker = deploy_fixture(opt_in='1', failure='indexnow')
    assert result.returncode == 0, result.stderr
    assert any(command == 'node' for command, _ in calls)
    assert 'IndexNow submission failed (non-fatal)' in result.stdout
    assert marker == DEPLOYED_SHA


def test_automatic_poller_defaults_to_no_indexing_and_skips_an_already_successful_release(deploy_fixture):
    first, calls, marker = deploy_fixture(poller=True)
    assert first.returncode == 0, first.stderr
    assert 'IndexNow submission skipped' in first.stdout
    assert not any(command == 'node' for command, _ in calls)
    assert marker == DEPLOYED_SHA
    second, calls, marker = deploy_fixture(poller=True)
    assert second.returncode == 0, second.stderr
    assert 'Up to date' in second.stdout
    assert calls.count(['python', ['deploy/publish-static.py']]) == 1
    assert not any(command == 'node' for command, _ in calls)
    assert marker == DEPLOYED_SHA


def test_automatic_poller_preserves_an_explicit_indexing_opt_in(deploy_fixture):
    result, calls, marker = deploy_fixture(poller=True, opt_in='1')
    assert result.returncode == 0, result.stderr
    assert calls.count(['node', ['web-app/scripts/indexnow-submit.js']]) == 1
    assert marker == DEPLOYED_SHA


@pytest.mark.parametrize('failure', [
    'lock', 'root-guard', 'initial-private', 'initial-release', 'npm-install',
    'frontend-tests', 'lint', 'build', 'backend-install', 'backend-tests',
    'operations-tests', 'publish', 'published-release', 'restart', 'post-private', 'health',
])
def test_failed_deployment_never_indexes_or_records_success(deploy_fixture, failure):
    result, calls, marker = deploy_fixture(opt_in='1', failure=failure)
    assert result.returncode != 0
    assert not any(command == 'node' for command, _ in calls)
    assert not any(cmd == 'git' and args[-2:] == ['rev-parse', 'HEAD'] for cmd, args in calls)
    assert marker == OLD_SHA
