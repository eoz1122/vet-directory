import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { DIRECTORY_FILTER_KEYS } from './utils/directoryFilters';

const html = readFileSync('index.html', 'utf8');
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
