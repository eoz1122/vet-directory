import importlib.util
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time

import pytest

spec = importlib.util.spec_from_file_location('publish_static', Path(__file__).with_name('publish-static.py'))
publisher = importlib.util.module_from_spec(spec)
spec.loader.exec_module(publisher)


def test_publish_excludes_checkout_and_retains_previous_release(tmp_path):
    build = tmp_path / 'web-app/dist'
    build.mkdir(parents=True)
    (build / 'index.html').write_text('first')
    (tmp_path / '.git').mkdir()
    (tmp_path / '.git/config').write_text('private metadata')
    publisher.publish(tmp_path)
    first = (tmp_path / 'public-site').resolve()
    assert (first / 'index.html').read_text() == 'first'
    assert not (first / '.git').exists()
    assert re.fullmatch(r'[0-9a-f]{32}\n', (first / 'esv-release-id.txt').read_text())
    (build / 'index.html').write_text('second')
    publisher.publish(tmp_path)
    assert (tmp_path / 'previous-public-site').resolve() == first
    assert (tmp_path / 'public-site/index.html').read_text() == 'second'


def test_bad_build_leaves_current_release_untouched(tmp_path):
    build = tmp_path / 'web-app/dist'
    build.mkdir(parents=True)
    (build / 'index.html').write_text('good')
    publisher.publish(tmp_path)
    current = (tmp_path / 'public-site').resolve()
    (build / 'index.html').unlink()
    with pytest.raises(ValueError):
        publisher.publish(tmp_path)
    assert (tmp_path / 'public-site').resolve() == current


def test_previous_release_marker_cannot_overwrite_an_unrelated_file(tmp_path):
    build = tmp_path / 'web-app/dist'
    build.mkdir(parents=True)
    (build / 'index.html').write_text('good')
    publisher.publish(tmp_path)
    marker = tmp_path / 'previous-public-site'
    marker.write_text('retain me')
    with pytest.raises(ValueError):
        publisher.publish(tmp_path)
    assert marker.read_text() == 'retain me'


@pytest.mark.parametrize('filename', [
    'records.jsonl.index.sqlite3', 'records.jsonl.index.sqlite3-journal',
    'records.jsonl.index.sqlite3-wal', 'records.jsonl.index.sqlite3-shm',
    'records.jsonl.lock', 'submissions.sqlite3', 'submissions.sqlite3-journal',
])
def test_private_submission_sidecars_cannot_be_published(tmp_path, filename):
    build = tmp_path / 'web-app/dist'
    build.mkdir(parents=True)
    (build / 'index.html').write_text('good')
    publisher.publish(tmp_path)
    current = (tmp_path / 'public-site').resolve()
    (build / filename).write_bytes(b'synthetic private sentinel')
    with pytest.raises(ValueError, match='private file type'):
        publisher.publish(tmp_path)
    assert (tmp_path / 'public-site').resolve() == current
    assert not (current / filename).exists()


def build_version(root, files, html='page'):
    build = root / 'web-app/dist'
    if build.exists():
        shutil.rmtree(build)
    (build / 'assets').mkdir(parents=True)
    (build / 'index.html').write_text(html)
    for name, body in files.items():
        (build / 'assets' / name).write_text(body)


def test_recent_chunks_survive_rapid_switches_but_do_not_accumulate(tmp_path, monkeypatch):
    clock = 2_000_000_000
    monkeypatch.setattr(time, 'time', lambda: clock)
    first = {'index-Ab_-c123.js': 'entry', 'Route-x_y-z987.js': 'lazy',
             'Route-Wx_5te-2.css': 'style', 'catalog.json': 'retired', 'plain.js': 'unversioned'}
    build_version(tmp_path, first, 'old page')
    publisher.publish(tmp_path)
    # A page can be fetched immediately before a long-running release retires.
    clock += 7 * 86400
    build_version(tmp_path, {'index-New00002.js': 'next'}, 'new page')
    publisher.publish(tmp_path)
    public = tmp_path / 'public-site'
    assert (public / 'index.html').read_text() == 'new page'
    for name in ('index-Ab_-c123.js', 'Route-x_y-z987.js', 'Route-Wx_5te-2.css'):
        assert (public / 'assets' / name).read_text() == first[name]
    for name in ['catalog.json', 'plain.js']:
        assert not (public / 'assets' / name).exists()
    clock += 86399
    build_version(tmp_path, {'index-New00003.js': 'third'})
    publisher.publish(tmp_path)
    assert (public / 'assets/Route-x_y-z987.js').read_text() == 'lazy'
    clock += 2
    build_version(tmp_path, {'index-New00004.js': 'fourth'})
    publisher.publish(tmp_path)
    assert not (public / 'assets/Route-x_y-z987.js').exists()
    assert (public / 'assets/index-New00002.js').read_text() == 'next'


def test_conflicting_immutable_url_leaves_current_page_and_bytes_intact(tmp_path):
    name = 'entry-Stable01.js'
    build_version(tmp_path, {name: 'old bytes'})
    selected = publisher.publish(tmp_path)
    build_version(tmp_path, {name: 'different bytes'})
    with pytest.raises(ValueError, match='[Cc]onflict'):
        publisher.publish(tmp_path)
    assert (tmp_path / 'public-site').resolve() == selected
    assert (selected / 'assets' / name).read_text() == 'old bytes'


@pytest.mark.parametrize('unsafe_path', ['assets', 'assets/entry-Example1.js'])
def test_retention_rejects_symlinks_in_a_previous_release(tmp_path, unsafe_path):
    build_version(tmp_path, {'entry-Example1.js': 'old'})
    selected = publisher.publish(tmp_path)
    outside = tmp_path / 'outside'
    outside.mkdir()
    (outside / 'entry-Example1.js').write_text('sentinel')
    item = selected / unsafe_path
    if item.is_dir():
        shutil.rmtree(item)
        item.symlink_to(outside, target_is_directory=True)
    else:
        item.unlink()
        item.symlink_to(outside / item.name)
    build_version(tmp_path, {'entry-Example2.js': 'new'})
    with pytest.raises(ValueError, match='symlink'):
        publisher.publish(tmp_path)
    assert (tmp_path / 'public-site').resolve() == selected



def test_manual_static_rollback_preserves_candidate_scripts_at_original_urls(tmp_path):
    build_version(tmp_path, {'entry-Previous.js': 'old'})
    old = publisher.publish(tmp_path)
    build_version(tmp_path, {'entry-Next0002.js': 'new'})
    publisher.publish(tmp_path)
    script = tmp_path / 'deploy/publish-static.py'
    script.parent.mkdir()
    shutil.copyfile(publisher.__file__, script)
    for _ in range(2):
        subprocess.run([sys.executable, script, '--restore-previous'], check=True)
        assert (tmp_path / 'public-site').resolve() == old
        assert (old / 'assets/entry-Next0002.js').read_text() == 'new'



def test_manual_rollback_refuses_a_release_without_html(tmp_path):
    build_version(tmp_path, {'entry-Previous.js': 'old'})
    old = publisher.publish(tmp_path)
    build_version(tmp_path, {'entry-Next0002.js': 'new'})
    current = publisher.publish(tmp_path)
    (old / 'index.html').unlink()
    with pytest.raises(ValueError, match='index.html'):
        publisher.restore_previous(tmp_path)
    assert (tmp_path / 'public-site').resolve() == current
    assert not (old / 'assets/entry-Next0002.js').exists()
