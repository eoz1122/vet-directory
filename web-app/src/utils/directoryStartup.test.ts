import { readFileSync } from 'node:fs';
import { afterEach, expect, it, vi } from 'vitest';
import { startClient } from './clientStartup';

const bootstrap = readFileSync('index.html', 'utf8').match(/<script data-directory-bootstrap>([\s\S]*?)<\/script>/)![1];

function snapshot(url = '/') {
    history.replaceState({ idx: 4 }, '', url);
    document.body.innerHTML = '<div id="root"><input data-directory-field="s" value="">' +
        '<select data-directory-field="city"><option>All</option><option>Berlin</option><option>Lübeck</option></select>' +
        '<select data-directory-field="evidence"><option value="">All</option><option>directory_research</option></select></div>';
    new Function('location', 'document', bootstrap)(location, document);
}

function edit(key: string, value: string) {
    const field = document.querySelector<HTMLInputElement | HTMLSelectElement>('[data-directory-field="' + key + '"]')!;
    field.value = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
}

afterEach(() => {
    window.dispatchEvent(new Event('directory-ready'));
    document.documentElement.removeAttribute('data-directory-pending');
    document.documentElement.removeAttribute('data-directory-unavailable');
    document.body.innerHTML = '';
    history.replaceState(null, '', '/');
});

it('applies the last early city change before the router reads its URL, without adding history', async () => {
    snapshot('/?page=3&lat=52&lng=13&where=Mitte&radius=5&utm_source=guide#directory');
    const size = history.length;
    const mount = vi.fn(() => location.search);
    let release!: () => void;
    const loaded = startClient(() => new Promise<void>(resolve => { release = resolve; }), mount);
    edit('city', 'Berlin');
    edit('city', 'Lübeck');
    expect(mount).not.toHaveBeenCalled();
    release();
    await loaded;
    expect(mount.mock.results[0].value).toBe('?utm_source=guide&city=L%C3%BCbeck');
    expect(location.hash).toBe('#directory');
    expect(history.state).toEqual({ idx: 4 });
    expect(history.length).toBe(size);
});

it('combines edits with saved filters, clearing incompatible verification and legacy search', async () => {
    snapshot('/?verified=1&emergency=1&city=Berlin&q=old&page=2');
    edit('evidence', 'directory_research');
    edit('s', 'Käfer & Co');
    await startClient(async () => {}, vi.fn());
    expect(Object.fromEntries(new URLSearchParams(location.search))).toEqual({
        city: 'Berlin', emergency: '1', s: 'Käfer & Co', evidence: 'directory_research',
    });
});

it('distinguishes changing back to All from never touching a saved link', async () => {
    snapshot('/?city=Berlin&s=dog&page=2');
    await startClient(async () => {}, vi.fn());
    expect(location.search).toBe('?city=Berlin&s=dog&page=2');
    edit('city', 'Lübeck');
    edit('city', 'All');
    await startClient(async () => {}, vi.fn());
    expect(location.search).toBe('?s=dog');
});

it('retains the city page district and search edits and restores the cursor in the new field', async () => {
    snapshot('/vets/berlin?emergency=1');
    const root = document.getElementById('root')!;
    root.innerHTML = '<select data-directory-field="district"><option>all</option><option>Mitte</option></select>' +
        '<input type="search" data-directory-field="s">';
    edit('district', 'Mitte');
    edit('s', 'hund');
    const input = root.querySelector('input')!;
    input.focus();
    input.setSelectionRange(1, 3);
    await startClient(async () => {}, () => {
        root.innerHTML = '<input type="search" data-directory-field="s" value="hund">';
    });
    expect(Object.fromEntries(new URLSearchParams(location.search))).toEqual({ emergency: '1', district: 'Mitte', s: 'hund' });
    const mounted = root.querySelector('input')!;
    expect(document.activeElement).toBe(mounted);
    expect([mounted.selectionStart, mounted.selectionEnd]).toEqual([1, 3]);
});

it('does not apply directory edits to other pages or capture unrelated inputs', async () => {
    snapshot('/contact?topic=general');
    edit('s', 'private');
    await startClient(async () => {}, vi.fn());
    expect(location.search).toBe('?topic=general');
});

it('leaves the URL and readable controls intact on a failed download', async () => {
    snapshot();
    edit('city', 'Berlin');
    const mount = vi.fn();
    await startClient(async () => { throw new Error('offline'); }, mount);
    expect(mount).not.toHaveBeenCalled();
    expect(location.search).toBe('');
    expect(document.querySelector('select')?.value).toBe('Berlin');
    expect(document.querySelector('[role="alert"]')?.textContent).toContain('Reload');
});

it('keeps early district checkbox changes including an explicit uncheck and a legacy query', async () => {
    snapshot('/vets/berlin/tegel?q=Kiez&verified=1&page=2&ref=guide');
    const root = document.getElementById('root')!;
    root.innerHTML = '<input type="checkbox" data-directory-field="mobile">' +
        '<input type="checkbox" data-directory-field="verified" checked>';
    const [mobile, verified] = root.querySelectorAll('input');
    mobile.click();
    verified.click();
    await startClient(async () => {}, vi.fn());
    expect(location.search).toBe('?q=Kiez&ref=guide&mobile=1');
});

it('does not reapply a suppressed Verified filter during an early evidence edit', async () => {
    snapshot('/?verified=1&evidence=directory_research&city=Berlin');
    edit('evidence', '');
    await startClient(async () => {}, vi.fn());
    expect(location.search).toBe('?city=Berlin');
});
