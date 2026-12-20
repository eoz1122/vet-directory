import fs from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as readiness from './prerender-readiness.js';

describe('SDK-free directory prerendering', () => {
    afterEach(() => { document.body.innerHTML = ''; vi.unstubAllGlobals(); });

    it('gives the standalone city list its own canonical URL and a current description', () => {
        const nav = document.createElement('nav');
        nav.innerHTML = '<a href="/vets/berlin">Berlin</a><a href="/vets/kiel">Kiel</a>';
        const markup = readiness.renderCityIndex(nav, readiness.canonicalForRoute('/cities'));
        const page = new DOMParser().parseFromString(markup, 'text/html');
        expect(page.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
        expect(page.querySelector('link[rel="canonical"]').href).toBe('https://englishspeakinggermany.online/cities');
        expect(page.querySelector('meta[name="description"]').content).toContain('2 German cities');
        expect(page.querySelector('main > p').textContent)
            .toBe('Choose a city to see practice contacts and how we checked English support.');
        expect(page.querySelector('nav').outerHTML).toBe(nav.outerHTML);
        expect(page.querySelector('script')).toBeNull();
        nav.replaceChildren();
        expect(() => readiness.renderCityIndex(nav, readiness.canonicalForRoute('/cities'))).toThrow('City links are missing');
    });

    it('enables the build-only mode before any app script executes', () => {
        readiness.enablePrerenderMode();
        expect(window.__ESV_PRERENDER__).toBe(true);
        const source = fs.readFileSync('scripts/prerender.js', 'utf8');
        expect(source.indexOf('await page.evaluateOnNewDocument(enablePrerenderMode)')).toBeGreaterThan(0);
        expect(source.indexOf('await page.evaluateOnNewDocument(enablePrerenderMode)')).toBeLessThan(source.indexOf('await page.goto(url'));
        expect(source).toContain('await page.waitForFunction(isDirectorySnapshotReady');
        delete window.__ESV_PRERENDER__;
    });

    it('accepts native search with real directory cards, not a loading-only snapshot', () => {
        document.body.innerHTML = '<main><div data-directory-search><input name="location" /></div><div data-directory-results><div data-directory-card="one"><article>Practice</article></div></div></main>';
        expect(readiness.isDirectorySnapshotReady()).toBe(true);
        document.querySelector('[data-directory-results]').innerHTML = '<p role="status">Loading...</p>';
        expect(readiness.isDirectorySnapshotReady()).toBe(false);
    });

    it.each(['<gmp-place-autocomplete></gmp-place-autocomplete>', '<div class="pac-container"></div>', '<div class="gm-style"></div>', '<script src="https://maps.googleapis.com/maps/api/js"></script>'])(
        'rejects saved SDK-specific content: %s', sdk => {
            document.body.innerHTML = '<main><div data-directory-search><input name="location" /></div><div data-directory-results><div data-directory-card="one"><article>Practice</article></div></div></main>' + sdk;
            expect(readiness.isDirectorySnapshotReady()).toBe(false);
        },
    );

    it('does not apply directory requirements to other guide routes', () => {
        document.body.innerHTML = '<main><h1>Guide</h1></main>';
        expect(readiness.isDirectorySnapshotReady()).toBe(true);
    });

    it('rejects a root snapshot when the directory search has not committed', () => {
        document.body.innerHTML = '<main><h1>Directory</h1><p>Loading...</p></main>';
        expect(readiness.isDirectorySnapshotReady(true)).toBe(false);
    });
});
