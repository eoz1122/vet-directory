import importlib.util
from pathlib import Path

import pytest
import re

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
