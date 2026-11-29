"""Recover the serving files of one deployment under the existing deploy lock."""
import json
import os
from pathlib import Path
import re
import runpy
import shutil
import subprocess
import sys
import tempfile
import time


ROOT = Path.cwd()
CHECKPOINT = ROOT / '.esv-deploy-recovery'
PUBLIC = ROOT / 'public-site'
VENV = ROOT / 'api/venv'
TAG = ROOT / 'api/.esv-release-id'
MARKER = Path(os.environ.get('ESV_DEPLOY_MARKER') or Path.home() / '.esv-last-successful-deploy')
STATIC_URL = 'https://englishspeakinggermany.online/esv-release-id.txt'
HEALTH_URL = 'http://127.0.0.1:5000/api/health'
# Only tracked runtime inputs. Mutable databases, JSONL, locks and .env are outside this list.
RUNTIME = [':(top,glob)api/*.py', 'api/valid_vet_ids.json', 'api/requirements.txt',
           'api/requirements-dev.txt', 'web-app/src/data/vets.json']


def run(*args):
    return subprocess.run(args, check=True, stdout=subprocess.PIPE, text=True).stdout.strip()


def optional_text(path):
    try:
        return path.read_text(encoding='ascii').strip()
    except FileNotFoundError:
        return None


def write_atomic(path, value):
    with tempfile.NamedTemporaryFile(mode='w', dir=path.parent, delete=False) as temp:
        temp.write(value + '\n')
    try:
        os.replace(temp.name, path)
    finally:
        Path(temp.name).unlink(missing_ok=True)


def release_id(directory):
    if directory.parent != ROOT / 'site-releases' or not directory.is_dir():
        raise ValueError('Static release is outside the retained releases directory.')
    identity = (directory / 'esv-release-id.txt').read_text(encoding='ascii').strip()
    if not re.fullmatch('[0-9a-f]{32}', identity):
        raise ValueError('Invalid static release identity.')
    return identity


def verify_worker(expected):
    for attempt in range(8):
        try:
            data = json.loads(run('curl', '--noproxy', '*', '-fsS', '--max-time', '2', HEALTH_URL))
            if isinstance(data, dict) and data.get('status') == 'ok' and data.get('release_id') == expected:
                return
        except (subprocess.CalledProcessError, ValueError):
            pass
        if attempt < 7:
            time.sleep(0.4)
    raise RuntimeError('API readiness did not confirm the expected worker release.')


def verify_pair(frontend, worker):
    if release_id(PUBLIC.resolve()) != frontend or run('curl', '-fsS', '--max-time', '10', STATIC_URL) != frontend:
        raise RuntimeError('Public server did not select the expected static release.')
    verify_worker(worker)


def prepare():
    previous = PUBLIC.resolve(strict=True)
    identity = release_id(previous)
    tag = optional_text(TAG)
    if not PUBLIC.is_symlink() or (tag is not None and tag != identity):
        raise ValueError('Cannot establish compatible baseline release identities.')
    verify_pair(identity, tag)
    marker = optional_text(MARKER)
    if not marker or not re.fullmatch('[0-9a-f]{40}', marker):
        raise ValueError('A known last-successful revision is required to restore the baseline.')
    run('git', 'diff', '--quiet', marker, '--', *RUNTIME)
    if VENV.is_symlink() or not VENV.is_dir():
        raise ValueError('Cannot checkpoint the service virtual environment.')
    state = dict(previous=previous.name, frontend=identity, worker=tag, marker=marker)
    staging = Path(tempfile.mkdtemp(prefix='.esv-recovery-', dir=ROOT))
    try:
        shutil.copytree(VENV, staging / 'venv', symlinks=True)
        shutil.copyfile(__file__, staging / 'recover.py')
        shutil.copyfile(ROOT / 'deploy/publish-static.py', staging / 'publish-static.py')
        (staging / 'state.json').write_text(json.dumps(state))
        staging.rename(CHECKPOINT)
    finally:
        if staging.exists():
            shutil.rmtree(staging)


def clear_api_bytecode():
    # Timestamp-based bytecode can survive a same-size source change within a second.
    cache = ROOT / 'api/__pycache__'
    if cache.is_symlink():
        raise ValueError('Unexpected symlink at the API bytecode directory.')
    for compiled in cache.glob('*.pyc'):
        compiled.unlink()


def bind(state):
    candidate = release_id(PUBLIC.resolve(strict=True))
    if candidate == state['frontend']:
        raise ValueError('The publisher did not select a fresh release.')
    state['candidate'] = candidate
    state['candidate_revision'] = run('git', 'rev-parse', '--verify', 'HEAD')
    write_atomic(CHECKPOINT / 'state.json', json.dumps(state))
    clear_api_bytecode()
    write_atomic(TAG, candidate)


def restore_venv():
    # Keep the original checkpoint intact until a restarted worker confirms readiness.
    with tempfile.TemporaryDirectory(dir=CHECKPOINT) as tmp:
        staged = Path(tmp) / 'restored'
        displaced = Path(tmp) / 'displaced'
        shutil.copytree(CHECKPOINT / 'venv', staged, symlinks=True)
        if VENV.exists():
            VENV.rename(displaced)
        try:
            staged.rename(VENV)
        except OSError:
            if displaced.exists():
                displaced.rename(VENV)
            raise


def discard():
    # After the atomic move, a cleanup interruption cannot leave a partial checkpoint active.
    with tempfile.TemporaryDirectory(prefix='.esv-recovery-', dir=ROOT) as tmp:
        CHECKPOINT.rename(Path(tmp) / 'finished')


def recover(state):
    marker = optional_text(MARKER)
    if marker != state['marker']:
        if marker == state.get('candidate_revision') and state.get('candidate'):
            verify_pair(state['candidate'], state['candidate'])
            discard()
            return
        raise RuntimeError('Success marker changed independently. Checkpoint retained.')
    previous = (ROOT / 'site-releases' / state['previous']).resolve(strict=True)
    if release_id(previous) != state['frontend'] or not PUBLIC.is_symlink():
        raise RuntimeError('Cannot reselect the retained frontend.')
    if PUBLIC.resolve() != previous:
        try:
            retain_assets = runpy.run_path(str(CHECKPOINT / 'publish-static.py'))['retain_assets']
            retain_assets(ROOT / 'site-releases', PUBLIC.resolve(strict=True), previous)
        except (KeyError, OSError, SyntaxError, ValueError) as error:
            # Restore the working pair even if a damaged bundle cannot be carried back.
            print(f'Rollback asset retention incomplete: {error}', file=sys.stderr)
        link = CHECKPOINT / 'restore-link'
        link.unlink(missing_ok=True)
        link.symlink_to(previous, target_is_directory=True)
        os.replace(link, PUBLIC)
    run('git', 'restore', '--source=' + state['marker'], '--staged', '--worktree', '--', *RUNTIME)
    clear_api_bytecode()
    restore_venv()
    if state['worker'] is None:
        TAG.unlink(missing_ok=True)
    else:
        write_atomic(TAG, state['worker'])
    run('sudo', '-n', 'systemctl', 'restart', 'vet-api')
    verify_pair(state['frontend'], state['worker'])
    discard()
    print('Previous frontend and API recovered and verified.')


def main(action):
    if action == 'prepare':
        prepare()
        return
    state = json.loads((CHECKPOINT / 'state.json').read_text())
    if action == 'bind':
        bind(state)
    elif action == 'verify':
        verify_pair(state['candidate'], state['candidate'])
    elif action == 'recover':
        recover(state)
    elif action == 'finish':
        if optional_text(MARKER) != state['candidate_revision']:
            raise RuntimeError('Candidate success marker missing. Checkpoint retained.')
        discard()
    else:
        raise ValueError('Unknown recovery action.')


if __name__ == '__main__':
    try:
        main(sys.argv[1])
    except (OSError, RuntimeError, ValueError, subprocess.CalledProcessError) as error:
        sys.exit(f'Deploy recovery failed: {error}')
