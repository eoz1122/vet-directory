"""Public error contracts use isolated fixtures and never send email."""
import json
from pathlib import Path

import main
import pytest


def test_rate_limit_returns_json_and_actual_retry_window():
    client = main.app.test_client()
    for _ in range(3):
        assert client.post('/api/newsletter', json={}).status_code == 400
    response = client.post('/api/newsletter', json={})
    assert response.status_code == 429
    assert response.is_json
    assert response.json['code'] == 'rate_limited'
    assert 1 <= int(response.headers['Retry-After']) <= 61
    assert response.json['retry_after'] == int(response.headers['Retry-After'])
    assert response.headers['Cache-Control'] == 'no-store'


@pytest.mark.parametrize('path', ['/api/contact', '/api/newsletter', '/api/confirm-vet'])
@pytest.mark.parametrize('body,content_type,status', [('{broken', 'application/json', 400), ('hello', 'text/plain', 415)])
def test_framework_errors_are_safe_json(path, body, content_type, status):
    response = main.app.test_client().post(path, data=body, content_type=content_type)
    assert response.status_code == status
    assert response.is_json
    assert response.json['code'] == 'invalid_request'
    assert body not in response.get_data(as_text=True)


def test_method_error_retains_allow_header():
    response = main.app.test_client().get('/api/newsletter')
    assert response.status_code == 405
    assert response.is_json
    assert 'POST' in response.headers['Allow']


def test_unexpected_error_does_not_expose_diagnostics(monkeypatch):
    def broken():
        raise RuntimeError('PRIVATE_STORAGE_DIAGNOSTIC')
    monkeypatch.setitem(main.app.view_functions, 'health', broken)
    monkeypatch.setitem(main.app.config, 'PROPAGATE_EXCEPTIONS', False)
    response = main.app.test_client().get('/api/health')
    assert response.status_code == 500
    assert response.is_json
    assert response.json['code'] == 'unavailable'
    assert 'PRIVATE_STORAGE_DIAGNOSTIC' not in response.get_data(as_text=True)


def test_nginx_edge_errors_have_fixed_json_and_keep_upstream_responses():
    import importlib.util
    root = Path(__file__).resolve().parents[2]
    spec = importlib.util.spec_from_file_location('nginx_parser', root / 'deploy/validate-public-root.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    config = (root / 'api/nginx_vet_api.conf').read_text()
    locations = {tuple(args): children for name, args, children in module.parse(config) if name == 'location'}
    for path in ('contact', 'newsletter', 'confirm-vet', 'csp-report'):
        directives = locations[('=', f'/api/{path}')]
        assert ('proxy_intercept_errors', ['off'], []) in directives
        assert ('error_page', ['429', '=', '@esv_api_rate_limited'], []) in directives
        assert ('error_page', ['413', '=', '@esv_api_too_large'], []) in directives
        assert ('error_page', ['502', '503', '504', '=', '@esv_api_unavailable'], []) in directives
    for name, status, code in [('rate_limited', '429', 'rate_limited'), ('too_large', '413', 'too_large'), ('unavailable', '503', 'unavailable')]:
        directives = locations[(f'@esv_api_{name}',)]
        assert ('default_type', ['application/json'], []) in directives
        body = next(args[1] for directive, args, _ in directives if directive == 'return' and args[0] == status)
        assert json.loads(body)['code'] == code
        assert ('add_header', ['Cache-Control', 'no-store', 'always'], []) in directives
    assert ('add_header', ['Retry-After', '60', 'always'], []) in locations[('@esv_api_rate_limited',)]


def test_health_identifies_the_worker_that_started(tmp_path, monkeypatch):
    import importlib.util
    import shutil

    api = tmp_path / 'api'
    api.mkdir()
    shutil.copyfile(main.__file__, api / 'main.py')
    (api / 'valid_vet_ids.json').write_text('["Test-1"]')
    catalog = tmp_path / 'web-app/src/data/vets.json'
    catalog.parent.mkdir(parents=True)
    catalog.write_text('[{"id":"Test-1","practice_name":"Test Clinic","city":"Test City"}]')
    # The test imports three workers independently, without a real listener or .env file.
    monkeypatch.setattr('dotenv.load_dotenv', lambda: None)

    def start_worker():
        spec = importlib.util.spec_from_file_location('main', api / 'main.py')
        worker = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(worker)
        return worker.app.test_client()

    legacy = start_worker()
    tag = api / '.esv-release-id'
    tag.write_text('a' * 32 + '\n')
    prior = start_worker()
    tag.write_text('b' * 32 + '\n')
    candidate = start_worker()
    assert legacy.get('/api/health').json == {'status': 'ok'}
    assert prior.get('/api/health').json == {'status': 'ok', 'release_id': 'a' * 32}
    assert candidate.get('/api/health').json == {'status': 'ok', 'release_id': 'b' * 32}
