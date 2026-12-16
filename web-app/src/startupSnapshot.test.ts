import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DIRECTORY_FILTER_KEYS } from './utils/directoryFilters';

const html = readFileSync('index.html', 'utf8');
it('keeps fallback descriptions independent of the number of cities', () => {
    const snapshot = new DOMParser().parseFromString(html, 'text/html');
    const tags = snapshot.querySelectorAll('meta[data-prerender-fallback][name$="description"], meta[data-prerender-fallback][property$="description"]');
    expect(tags).toHaveLength(3);
    for (const tag of tags) {
        expect(tag.getAttribute('content')).toMatch(/English-speaking vet/i);
        expect(tag.getAttribute('content')).not.toMatch(/\d+\+? (?:German )?cities/);
    }
});

describe('filtered snapshot first paint', () => {
    afterEach(() => document.documentElement.removeAttribute('data-directory-pending'));
    it('scopes pending visibility to results in both directory layouts', () => {
        for (const path of ['src/pages/Home.tsx', 'src/components/vet/CityVetFinder.tsx']) {
            const source = readFileSync(path, 'utf8');
            expect(source).toContain('data-directory-shell');
            expect(source).toContain('data-directory-results');
        }
        expect(html).toContain('[data-directory-pending] [data-directory-results] { visibility: hidden; }');
    });
    it('gates only directory snapshots with saved filters before the body can paint', () => {
        const source = html.match(/<script data-directory-bootstrap>([\s\S]*?)<\/script>/)?.[1];
        expect(source).toBeTruthy();
        expect(html.indexOf('data-directory-bootstrap')).toBeLessThan(html.indexOf('<body>'));
        for (const key of DIRECTORY_FILTER_KEYS) {
            const execute = new Function('location', 'document', source!);
            execute({ pathname: '/', search: `?${key}=test` }, document);
            expect(document.documentElement.hasAttribute('data-directory-pending')).toBe(true);
            document.documentElement.removeAttribute('data-directory-pending');
        }
        new Function('location', 'document', source!)({ pathname: '/', search: '?utm_source=test' }, document);
        expect(document.documentElement.hasAttribute('data-directory-pending')).toBe(false);
        new Function('location', 'document', source!)({ pathname: '/blog/vet-costs-germany', search: '?s=test' }, document);
        expect(document.documentElement.hasAttribute('data-directory-pending')).toBe(false);
    });
});

it('offers independent recovery when the saved-filter entry never executes', () => {
    vi.useFakeTimers();
    try {
        const source = html.match(/<script data-directory-bootstrap>([\s\S]*?)<\/script>/)![1];
        new Function('location', 'document', source)({ pathname: '/vets/stuttgart', search: '?emergency=1' }, document);
        vi.advanceTimersByTime(21_000);
        expect(document.documentElement.hasAttribute('data-directory-unavailable')).toBe(true);
        expect(html).toMatch(/<noscript>[\s\S]*?href="\/cities"[\s\S]*?<\/noscript>/);
    } finally {
        document.documentElement.removeAttribute('data-directory-unavailable');
        document.documentElement.removeAttribute('data-directory-pending');
        vi.useRealTimers();
    }
});

describe('consent snapshot first paint', () => {
    it.each(['accepted', 'declined'])('handles an early %s choice before the app loads', choice => {
        const doc = document.implementation.createHTMLDocument();
        const storage = { getItem: vi.fn(), setItem: vi.fn() };
        const source = html.match(/<script data-directory-bootstrap>([\s\S]*?)<\/script>/)![1];
        new Function('location', 'document', 'localStorage', source)(new URL('https://example.test/'), doc, storage);
        doc.body.innerHTML = '<div data-prerender-consent><button><span>Choose</span></button></div>';
        const button = doc.querySelector('button')!;
        button.dataset.consentChoice = 'unknown';
        button.click();
        expect(storage.setItem).not.toHaveBeenCalled();
        button.dataset.consentChoice = choice;
        doc.querySelector('span')!.click();
        expect(storage.setItem).toHaveBeenCalledWith('cookie-consent', choice);
        expect(doc.documentElement.hasAttribute('data-saved-analytics-choice')).toBe(true);
    });

    it.each([['declined', true], ['accepted', true], [null, false], ['unknown', false]])(
        'uses the saved choice %s only to hide the static panel',
        (choice, hidden) => {
            const source = html.match(/<script data-directory-bootstrap>([\s\S]*?)<\/script>/)![1];
            const doc = document.implementation.createHTMLDocument();
            const storage = { getItem: vi.fn().mockReturnValue(choice) };
            new Function('location', 'document', 'localStorage', source)(new URL('https://example.test/'), doc, storage);
            expect(storage.getItem).toHaveBeenCalledWith('cookie-consent');
            expect(doc.documentElement.hasAttribute('data-saved-analytics-choice')).toBe(hidden);
            expect(html).toContain('[data-saved-analytics-choice] [data-prerender-consent] { display: none; }');
        },
    );
});
