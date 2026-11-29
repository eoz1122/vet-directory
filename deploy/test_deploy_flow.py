"""Exercise deploy.sh without real providers, Git operations or service changes."""
import importlib.util
import json
from pathlib import Path
import shutil
import sqlite3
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
        source = (root / 'api/main.py').read_text()
        deps = (root / 'api/venv/package-version').read_text()
        catalog = (root / 'web-app/src/data/vets.json').read_text()
        assert source == deps == catalog, (source, deps, catalog)
        running = root / 'running-api'
        active_id = (root / 'public-site/esv-release-id.txt').read_text().strip()
        tag = root / 'api/.esv-release-id'
        if source == 'candidate' and failure in ('restart', 'recovery-restart', 'legacy-helper', 'conflicting-bundle'):
            assert active_id != 'a' * 32
            sys.path.insert(0, str(root / 'fixture-store'))
            from submission_store import SubmissionStore
            store = SubmissionStore(root / 'api/submissions.sqlite3')
            row = store.prepare('contact', 'newer', {'name': 'Newer'}, 'Test', 'Body', None)
            lease = store.claim(row['id'], hourly_limit=5)
            assert lease and lease['attempts'] == 1
            (root / 'expected-new-submission.json').write_text(json.dumps(lease))
            with (root / 'api/confirmations.jsonl').open('a') as log:
                log.write(json.dumps({'submission_id': 'newer'}) + '\n')
            # The old worker accepted the newer record before the restart stopped it.
            running.unlink()
            stale = root / 'api/__pycache__/main.cpython-312.pyc'
            stale.parent.mkdir(exist_ok=True)
            stale.write_bytes(b'synthetic candidate bytecode')
            if failure == 'legacy-helper':
                (root / '.esv-deploy-recovery/publish-static.py').write_text('# legacy publisher')
            if failure == 'conflicting-bundle':
                incoming = root / 'public-site/assets/entry-Previous.js'
                incoming.unlink()
                incoming.write_text('conflicting bytes')
            raise SystemExit(17)
        if source == 'previous' and failure == 'recovery-restart':
            raise SystemExit(18)
        identity = tag.read_text().strip() if tag.exists() else None
        running.write_text(json.dumps({'source': source, 'release_id': identity}))
elif command == 'git':
    if args[:1] == ['fetch']:
        fail('remote-unavailable')
    if args[-2:] == ['rev-parse', 'HEAD'] or args[-3:] == ['rev-parse', '--verify', 'HEAD']:
        print((root / 'head').read_text())
    elif args == ['rev-parse', 'origin/main']:
        print((root / 'remote').read_text())
    elif args[:2] == ['diff', '--quiet']:
        assert args[2] == 'c' * 40 or args[2] == 'a' * 40
    elif args[:1] == ['restore']:
        assert args[:5] == ['restore', '--source=' + 'c' * 40, '--staged', '--worktree', '--']
        assert set(args[5:]) == {':(top,glob)api/*.py','api/valid_vet_ids.json','api/requirements.txt',
                                 'api/requirements-dev.txt','web-app/src/data/vets.json'}
        (root / 'api/main.py').write_text('previous')
        (root / 'web-app/src/data/vets.json').write_text('previous')
    elif args == ['reset', '--hard', 'origin/main']:
        (root / 'head').write_text('a' * 40)
        (root / 'api/main.py').write_text('candidate')
        (root / 'web-app/src/data/vets.json').write_text('candidate')
    else:
        assert args in [['fetch', 'origin', 'main'], ['fetch', 'origin', 'main', '-q']]
elif command == 'npm':
    assert args in [['ci', '--silent'], ['run', 'test'], ['run', 'lint'], ['run', 'build']]
    fail({'ci': 'npm-install', 'test': 'frontend-tests', 'lint': 'lint', 'build': 'build'}[
        args[0] if args[0] == 'ci' else args[1]])
elif command == 'npx':
    assert args == ['puppeteer', 'browsers', 'install', 'chrome']
elif command == 'pip':
    assert args == ['install', '-r', 'requirements-dev.txt', '--quiet']
    (root / 'api/venv/package-version').write_text('candidate')
    fail('backend-install')
elif command == 'python':
    if args == ['deploy/publish-static.py']:
        fail('publish')
        (root / 'published').touch()
        os.execv(sys.executable, [sys.executable, str(root / 'deploy/publish-static.py')])
    else:
        assert args in [['-m', 'pytest', '-q', 'tests'], ['-m', 'pytest', '-q', '../deploy', '../scripts/maintenance']]
        fail('backend-tests' if args[-1] == 'tests' else 'operations-tests')
elif command == 'curl':
    url = args[-1]
    published = (root / 'public-site/esv-release-id.txt').read_text().strip() != 'a' * 32
    if url.endswith('/api/health'):
        worker = root / 'running-api'
        if not worker.exists():
            sys.exit(7)
        data = json.loads(worker.read_text())
        identity = data['release_id']
        if failure == 'stale-worker' and published:
            identity = 'a' * 32
        health = {'status': 'ok'}
        if identity:
            health['release_id'] = identity
        print(json.dumps(health))
        sys.exit(0)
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
        if published:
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
    for relative in ['web-app/dist', 'web-app/src/data', 'api/venv/bin', 'deploy', 'site-releases/previous']:
        (root / relative).mkdir(parents=True, exist_ok=True)
    (root / 'api/venv/bin/activate').write_text('# Synthetic fixture, no environment changes.\n')
    (root / 'public-site').symlink_to(root / 'site-releases/previous', target_is_directory=True)
    (root / 'head').write_text(OLD_SHA)
    (root / 'remote').write_text(DEPLOYED_SHA)
    for rel in ['api/main.py', 'api/venv/package-version', 'web-app/src/data/vets.json']:
        (root / rel).write_text('previous')
    (root / 'api/.esv-release-id').write_text('a' * 32 + '\n')
    (root / 'running-api').write_text(json.dumps({'source': 'previous', 'release_id': 'a' * 32}))
    (root / 'site-releases/previous/index.html').write_text('previous')
    (root / 'web-app/dist/index.html').write_text('candidate')
    for directory, name, content in (
        ('site-releases/previous/assets', 'entry-Previous.js', 'previous script'),
        ('web-app/dist/assets', 'entry-Next0002.js', 'candidate script'),
    ):
        (root / directory).mkdir()
        (root / directory / name).write_text(content)
    (root / 'api/confirmations.jsonl').write_text('{"submission_id":"earlier"}\n')
    # Load only the application's storage module. All database paths are synthetic.
    (root / 'fixture-store').mkdir()
    storage = root / 'fixture-store/submission_store.py'
    shutil.copyfile(REPOSITORY / 'api/submission_store.py', storage)
    spec = importlib.util.spec_from_file_location('fixture_storage', storage)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    store = module.SubmissionStore(root / 'api/submissions.sqlite3')
    prior = store.prepare('contact', 'earlier', {'name': 'Earlier'}, 'Test', 'Body', None)
    lease = store.claim(prior['id'], hourly_limit=5)
    store.finish(prior['id'], lease['lease_token'])
    shutil.copyfile(REPOSITORY / 'deploy/publish-static.py', root / 'deploy/publish-static.py')
    shutil.copyfile(REPOSITORY / 'deploy/release_recovery.py', root / 'deploy/release_recovery.py')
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
    (mock_bin / 'python3').symlink_to(Path(sys.executable).resolve())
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
        return result, calls, marker.read_text().strip() if marker.exists() else None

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


def test_restart_failure_restores_serving_pair_and_preserves_newer_submissions(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    prior = (root / 'public-site').resolve()
    result, calls, marker = deploy_fixture(failure='restart', poller=True)
    assert result.returncode != 0
    assert (root / 'published').exists()
    assert (root / 'public-site').resolve() == prior
    assert (root / 'public-site/index.html').read_text() == 'previous'
    assert (root / 'public-site/assets/entry-Previous.js').read_text() == 'previous script'
    assert (root / 'public-site/assets/entry-Next0002.js').read_text() == 'candidate script'
    assert json.loads((root / 'running-api').read_text()) == {'source': 'previous', 'release_id': 'a' * 32}
    assert (root / 'api/venv/package-version').read_text() == 'previous'
    assert (root / 'web-app/src/data/vets.json').read_text() == 'previous'
    assert marker == OLD_SHA
    with sqlite3.connect(root / 'api/submissions.sqlite3') as db:
        assert db.execute('SELECT dedupe_key, status, attempts FROM submissions ORDER BY dedupe_key').fetchall() == [
            ('earlier', 'sent', 1), ('newer', 'leased', 1)]
        assert db.execute('SELECT COUNT(*) FROM notification_attempts').fetchone() == (2,)
        db.row_factory = sqlite3.Row
        newer = db.execute("SELECT * FROM submissions WHERE dedupe_key = 'newer'").fetchone()
        assert dict(newer) == json.loads((root / 'expected-new-submission.json').read_text())
    log = (root / 'api/confirmations.jsonl').read_text().splitlines()
    assert [json.loads(line)['submission_id'] for line in log] == ['earlier', 'newer']
    assert not (root / 'api/__pycache__/main.cpython-312.pyc').exists()
    assert not any(cmd == 'node' for cmd, _ in calls)
    retry, _, marker = deploy_fixture(poller=True)
    assert retry.returncode == 0, retry.stderr
    assert marker == DEPLOYED_SHA
    assert json.loads((root / 'running-api').read_text())['release_id'] == (root / 'public-site/esv-release-id.txt').read_text().strip()


def test_healthy_but_stale_worker_cannot_commit(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    result, _, marker = deploy_fixture(failure='stale-worker')
    assert result.returncode != 0
    assert marker == OLD_SHA
    assert (root / 'public-site/index.html').read_text() == 'previous'
    assert json.loads((root / 'running-api').read_text())['source'] == 'previous'


def test_failed_recovery_can_resume_without_losing_new_submissions(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    failed, _, marker = deploy_fixture(failure='recovery-restart', poller=True)
    assert failed.returncode != 0
    assert marker == OLD_SHA
    assert (root / '.esv-deploy-recovery/state.json').is_file()
    assert not (root / 'running-api').exists()
    retry, _, marker = deploy_fixture(poller=True)
    assert retry.returncode == 0, retry.stderr
    assert marker == DEPLOYED_SHA
    assert not (root / '.esv-deploy-recovery').exists()
    with sqlite3.connect(root / 'api/submissions.sqlite3') as db:
        assert db.execute("SELECT status, attempts FROM submissions WHERE dedupe_key = 'newer'").fetchone() == ('leased', 1)


def test_legacy_worker_rolls_back_without_a_release_tag(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    (root / 'api/.esv-release-id').unlink()
    (root / 'running-api').write_text(json.dumps({'source': 'previous', 'release_id': None}))
    failed, _, marker = deploy_fixture(failure='restart')
    assert failed.returncode != 0
    assert marker == OLD_SHA
    assert json.loads((root / 'running-api').read_text()) == {'source': 'previous', 'release_id': None}
    assert not (root / 'api/.esv-release-id').exists()


def test_poller_recovers_when_remote_already_matches_the_success_marker(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    failed, _, marker = deploy_fixture(failure='recovery-restart', poller=True)
    assert failed.returncode != 0
    assert marker == OLD_SHA
    # Upstream reselected the previous release while the local service was down.
    (root / 'remote').write_text(OLD_SHA)
    retried, calls, marker = deploy_fixture(poller=True)
    assert retried.returncode == 0, retried.stderr
    assert marker == OLD_SHA
    assert json.loads((root / 'running-api').read_text())['source'] == 'previous'
    assert not (root / '.esv-deploy-recovery').exists()
    assert calls.count(['python', ['deploy/publish-static.py']]) == 1


def test_missing_success_marker_cannot_claim_an_unknown_baseline(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    (root / 'last-successful-deploy').unlink()
    result, calls, marker = deploy_fixture()
    assert result.returncode != 0
    assert marker is None
    assert not (root / 'published').exists()
    assert not any(cmd == 'git' and args[:1] == ['reset'] for cmd, args in calls)


def test_checkpoint_recovers_before_an_unavailable_remote_is_contacted(deploy_fixture, tmp_path):
    root = tmp_path / 'isolated-deploy'
    failed, _, marker = deploy_fixture(failure='recovery-restart', poller=True)
    assert failed.returncode != 0
    assert marker == OLD_SHA
    retried, _, marker = deploy_fixture(failure='remote-unavailable', poller=True)
    assert retried.returncode != 0
    assert marker == OLD_SHA
    assert not (root / '.esv-deploy-recovery').exists()
    assert json.loads((root / 'running-api').read_text())['source'] == 'previous'



@pytest.mark.parametrize('failure', ['legacy-helper', 'conflicting-bundle'])
def test_asset_retention_problem_still_restores_the_working_pair(deploy_fixture, tmp_path, failure):
    root = tmp_path / 'isolated-deploy'
    failed, _, marker = deploy_fixture(failure=failure)
    assert failed.returncode != 0 and marker == OLD_SHA
    assert 'Rollback asset retention incomplete' in failed.stderr
    assert (root / 'public-site/assets/entry-Previous.js').read_text() == 'previous script'
    assert json.loads((root / 'running-api').read_text())['source'] == 'previous'
    assert not (root / '.esv-deploy-recovery').exists()
