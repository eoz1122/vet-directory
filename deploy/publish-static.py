"""Publish only build output, switching a public symlink atomically."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import tempfile
import time
import uuid


def replace_link(link: Path, target: Path) -> None:
    if link.exists() and not link.is_symlink():
        raise ValueError(f'Refusing to overwrite a non-symlink: {link}')
    pending = link.with_name(link.name + '.next')
    if pending.exists() or pending.is_symlink():
        raise ValueError(f'Unexpected pending release link: {pending}')
    try:
        pending.symlink_to(target, target_is_directory=True)
        os.replace(pending, link)
    finally:
        if pending.is_symlink():
            pending.unlink()


# Vite emits flat, fingerprinted JS and CSS into /assets, including lazy chunks.
BUNDLE = re.compile(r'[A-Za-z0-9_][A-Za-z0-9_.-]*-[A-Za-z0-9_-]{8}\.(?:js|css)')
GRACE_SECONDS = 24 * 60 * 60


def bundle_files(releases: Path, directory: Path) -> dict[str, Path]:
    if releases.is_symlink() or directory.resolve(strict=True).parent != releases:
        raise ValueError('Asset source must be a retained release.')
    index = directory / 'index.html'
    if index.is_symlink() or not index.is_file():
        raise ValueError('Retained release is missing a regular index.html.')
    assets = directory / 'assets'
    if assets.is_symlink():
        raise ValueError('Unexpected symlink at the release assets directory.')
    if not assets.exists():
        return {}
    files = {}
    for item in assets.iterdir():
        if BUNDLE.fullmatch(item.name):
            if item.is_symlink() or not item.is_file():
                raise ValueError('Expected a regular bundle file, without a symlink.')
            files[item.name] = item
    return files


def expiry_file(release: Path) -> Path:
    return release.parent / f'.{release.name}.asset-expiry.json'


def read_expiries(release: Path) -> dict[str, int]:
    path = expiry_file(release)
    if path.is_symlink():
        raise ValueError('Unexpected symlink at the asset expiry record.')
    try:
        data = json.loads(path.read_text(encoding='utf-8'))
    except FileNotFoundError:
        # A release from the original publisher contains only its own bundles.
        return {}
    if not isinstance(data, dict) or not all(BUNDLE.fullmatch(k) and type(v) is int for k, v in data.items()):
        raise ValueError('Invalid asset expiry record.')
    return data


def retain_assets(releases: Path, outgoing: Path, incoming: Path) -> None:
    old = bundle_files(releases, outgoing)
    new = bundle_files(releases, incoming)
    old_expiries = read_expiries(outgoing)
    expiries = read_expiries(incoming)
    now = int(time.time())
    additions = []
    for name, source in old.items():
        if name in new and source.read_bytes() != new[name].read_bytes():
            raise ValueError(f'Conflicting bytes for immutable asset {name}.')
        # An original bundle gets a full day from retirement, even on a long-lived release.
        # A carried bundle keeps its original deadline across rapid subsequent switches.
        deadline = old_expiries.get(name, now + GRACE_SECONDS)
        if deadline <= now or (name in new and name not in expiries):
            continue
        expiries[name] = max(deadline, expiries.get(name, 0))
        if name not in new:
            additions.append(source)

    if expiries:
        # Record borrowed names before linking so a retry never mistakes them for originals.
        pending = None
        try:
            with tempfile.NamedTemporaryFile(dir=releases, mode='w', delete=False) as f:
                pending = Path(f.name)
                json.dump(expiries, f, sort_keys=True)
            os.replace(pending, expiry_file(incoming))
        finally:
            if pending is not None:
                pending.unlink(missing_ok=True)
    if additions:
        assets = incoming / 'assets'
        assets.mkdir(exist_ok=True)
        for source in additions:
            os.link(source, assets / source.name)


def restore_previous(root: Path) -> Path:
    current = root / 'public-site'
    fallback = root / 'previous-public-site'
    if not current.is_symlink() or not fallback.is_symlink():
        raise ValueError('Static rollback requires two retained release links.')
    outgoing, previous = current.resolve(strict=True), fallback.resolve(strict=True)
    if outgoing != previous:
        retain_assets(root / 'site-releases', outgoing, previous)
        replace_link(current, previous)
    return previous



def publish(project_root: Path) -> Path:
    root = project_root.resolve()
    build = root / 'web-app/dist'
    if not (build / 'index.html').is_file():
        raise ValueError('Build is missing index.html; current release was not changed.')
    # Refuse source/runtime data accidentally added to a build by a future script.
    for item in build.rglob('*'):
        if item.is_symlink() or any(part.startswith('.') for part in item.relative_to(build).parts):
            raise ValueError('Build contains a symlink or hidden file.')
        if item.suffix.lower() in {'.csv', '.jsonl', '.log', '.py', '.sh', '.toml', '.yaml', '.yml', '.md', '.bak'} or item.name.lower().endswith(
            ('.sqlite3', '.sqlite3-journal', '.sqlite3-wal', '.sqlite3-shm', '.jsonl.lock')
        ):
            raise ValueError('Build contains a private file type.')
    current = root / 'public-site'
    previous = current.resolve() if current.is_symlink() else None
    if current.exists() and not current.is_symlink():
        raise ValueError('public-site must be a symlink, not an existing directory.')
    releases = root / 'site-releases'
    if releases.is_symlink():
        raise ValueError("Unexpected symlink at the retained releases directory.")
    releases.mkdir(exist_ok=True)
    release = Path(tempfile.mkdtemp(prefix='release-', dir=releases))
    try:
        shutil.copytree(build, release, dirs_exist_ok=True)
        # A public, non-secret identity proves Nginx serves this symlink, not
        # an old source-root copy or an un-reloaded configuration.
        (release / 'esv-release-id.txt').write_text(uuid.uuid4().hex + '\n', encoding='ascii')
        if previous:
            retain_assets(releases, previous, release)
            replace_link(root / 'previous-public-site', previous)
        replace_link(current, release)
    except Exception:
        expiry_file(release).unlink(missing_ok=True)
        shutil.rmtree(release)
        raise
    return release


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--restore-previous', action='store_true', help='Restore the prior compatible static release.')
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    print(restore_previous(root) if args.restore_previous else publish(root))
