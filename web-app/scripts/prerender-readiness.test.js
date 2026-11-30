import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    assertPrerenderComplete,
    canonicalForRoute,
    isRouteMetadataReady,
    isRouteContentReady,
    markPrerenderRouteMetadata,
    removePrerenderFallbackMetadata,
    renderPrerenderRoutes,
    resolvePrerenderConcurrency,
    resolvePrerenderDistDir,
    resolveStaticRequestPath,
    shouldKeepModulePreload,
    prioritizeSnapshotAssets,
} from './prerender-readiness.js';

describe('prerender readiness', () => {
    it('discovers the homepage stylesheet before fonts and the saved-filter bootstrap', () => {
        const doc = new DOMParser().parseFromString('<head><meta charset="utf-8"><meta name="viewport"><script data-directory-bootstrap></script><link rel="preload" as="font"><link rel="stylesheet" href="/assets/site.css"></head>', 'text/html');
        prioritizeSnapshotAssets('/', doc);
        expect(doc.querySelector('meta[name="viewport"]').nextElementSibling).toBe(doc.querySelector('link[rel="stylesheet"]'));
        expect(doc.querySelectorAll('link[rel="stylesheet"]')).toHaveLength(1);
    });
    it('prioritizes styles and fonts over enhancement modules on a readable snapshot', () => {
        const doc = new DOMParser().parseFromString('<head><script type="module" src="/assets/main.js"></script><link rel="modulepreload" href="/assets/route.js"><link rel="stylesheet" href="/assets/page.css"><link rel="preload" as="font" href="/fonts/body.woff2"></head>', 'text/html');
        prioritizeSnapshotAssets('/about', doc);
        const priorities = Array.from(doc.querySelectorAll('script, link'), el => el.getAttribute('fetchpriority'));
        expect(priorities).toEqual(['low', 'low', null, null]);
    });
    it('lets the Quality Promise entry request its modules while the snapshot paints', () => {
        for (const href of ['/assets/react-vendor-abc.js', '/assets/page-layout-abc.js', '/assets/QualityPromise-abc.js']) {
            expect(shouldKeepModulePreload('/quality-promise', href)).toBe(false);
            expect(shouldKeepModulePreload('/about', href)).toBe(true);
        }
    });
    it.each([
        ['/vets/stuttgart', 'inter'], ['/vets/leipzig', 'inter'], ['/vets/cologne', 'inter'],
        ['/blog/vet-costs-germany', 'work-sans'], ['/blog/best-cat-food-germany', 'work-sans'],
        ['/blog/pet-insurance-germany', 'work-sans'],
        ['/quality-promise', 'work-sans'],
    ])('discovers the stylesheet first and preloads the largest text font on %s', (route, family) => {
        const doc = new DOMParser().parseFromString(`<head><meta charset="utf-8"><script data-directory-bootstrap></script>
            <link rel="preload" as="font" href="/fonts/inter-latin.woff2"><link rel="preload" as="font" href="/fonts/work-sans-latin.woff2">
            <link rel="modulepreload" href="/assets/route.js"><link rel="stylesheet" href="/assets/site.css"></head>`, 'text/html');
        prioritizeSnapshotAssets(route, doc);
        expect(doc.head.children[1]).toBe(doc.querySelector('link[rel="stylesheet"]'));
        expect(Array.from(doc.querySelectorAll('link[as="font"]'), link => link.getAttribute('href'))).toEqual([`/fonts/${family}-latin.woff2`]);
        expect(doc.querySelector('link[rel="modulepreload"]').getAttribute('fetchpriority')).toBe('low');
    });
    it.each(['/', '/guides/pet-emergency-germany'])('lets the stylesheet and module entry discover dependencies on %s', route => {
        const doc = new DOMParser().parseFromString(`
            <head><script data-directory-bootstrap></script>
            <link rel="stylesheet" href="/assets/site.css">
            <link rel="preload" as="font" href="/fonts/body.woff2">
            <link rel="modulepreload" href="/assets/shared.js">
            <link rel="canonical" href="https://englishspeakinggermany.online/">
            <script type="module" src="/assets/main.js"></script></head>`, 'text/html');
        prioritizeSnapshotAssets(route, doc);
        expect(doc.querySelectorAll('link[as="font"], link[rel="modulepreload"]')).toHaveLength(0);
        expect(doc.querySelector('link[rel="stylesheet"]').getAttribute('href')).toBe('/assets/site.css');
        expect(doc.querySelector('script[type="module"]').getAttribute('src')).toBe('/assets/main.js');
        expect(doc.querySelector('script[data-directory-bootstrap]')).not.toBeNull();
        expect(doc.querySelector('link[rel="canonical"]')).not.toBeNull();
    });
    it('accepts committed content labelled by its full-width page heading', () => {
        document.body.innerHTML = '<div id="root"><div data-route-ready><header><h1 id="directory-title">Directory</h1></header><main aria-labelledby="directory-title"><article>Practice</article></main></div></div>';
        expect(isRouteContentReady()).toBe(true);
        document.documentElement.setAttribute('data-directory-pending', '');
        expect(isRouteContentReady()).toBe(false);
        document.documentElement.removeAttribute('data-directory-pending');
    });
    it.each([
        '<header><h1>Unlinked heading</h1></header><main><article>Practice</article></main>',
        '<main aria-labelledby="missing"><article>Practice</article></main>',
        '<header><h2 id="not-page-heading">Other heading</h2></header><main aria-labelledby="not-page-heading"><article>Practice</article></main>',
        '<h1 id="directory-title">Directory</h1><main role="status" aria-labelledby="directory-title">Loading...</main>',
    ])('does not accept an unrelated heading or a labelled loading status: %s', markup => {
        document.body.innerHTML = `<h1 id="outside-route">Outside route</h1><div id="root"><div data-route-ready>${markup}</div></div>`;
        expect(isRouteContentReady()).toBe(false);
        document.querySelector('main').setAttribute('aria-labelledby', 'outside-route');
        expect(isRouteContentReady()).toBe(false);
    });
    it('requires a committed real page, not just metadata or a spinner', () => {
        document.body.innerHTML = '<div id="root"><main role="status">Opening this page...</main></div>';
        expect(isRouteContentReady()).toBe(false);
        document.body.innerHTML = '<div id="root"><div data-route-ready><main><h1>Directory</h1><article>Practice</article></main></div></div>';
        expect(isRouteContentReady()).toBe(true);
        document.documentElement.setAttribute('data-directory-pending', '');
        expect(isRouteContentReady()).toBe(false);
        document.documentElement.removeAttribute('data-directory-pending');
    });
    it('prerenders single-practice district pages so their noindex head is emitted', () => {
        const prerenderSource = fs.readFileSync(path.join(process.cwd(), 'scripts/prerender.js'), 'utf8');

        expect(prerenderSource).toContain('districtRoutes.push(`/vets/${key}`);');
        expect(prerenderSource).not.toContain('if (districtListingCount >= MIN_INDEXABLE_DISTRICT_LISTINGS)');
    });

    it('requires the canonical that belongs to the route', () => {
        expect(canonicalForRoute('/')).toBe('https://englishspeakinggermany.online');
        expect(canonicalForRoute('/vets/berlin/tempelhof')).toBe(
            'https://englishspeakinggermany.online/vets/berlin/tempelhof',
        );
        expect(canonicalForRoute('/blog/eu-pet-passport-germany')).toBe(
            'https://englishspeakinggermany.online/blog/eu-pet-passport-germany',
        );
        expect(canonicalForRoute('/404')).toBeNull();
    });

    it('recognizes React 19 metadata without relying on legacy data attributes', () => {
        document.head.innerHTML = `
            <title>Route title</title>
            <link rel="canonical" href="https://englishspeakinggermany.online/vets/berlin">
        `;

        expect(isRouteMetadataReady(
            'https://englishspeakinggermany.online/vets/berlin',
            'Fallback title',
        )).toBe(true);
        expect(isRouteMetadataReady(
            'https://englishspeakinggermany.online/vets/hamburg',
            'Fallback title',
        )).toBe(false);

        document.title = 'Fallback title';
        expect(isRouteMetadataReady(
            'https://englishspeakinggermany.online/vets/berlin',
            'Fallback title',
            true,
        )).toBe(false);
    });

    it('rejects failed or incomplete prerender runs', () => {
        expect(() => assertPrerenderComplete({ rendered: 2, failed: 0, total: 2 })).not.toThrow();
        expect(() => assertPrerenderComplete({ rendered: 1, failed: 1, total: 2 })).toThrow(
            'Pre-render incomplete: 1/2 rendered, 1 failed',
        );
        expect(() => assertPrerenderComplete({ rendered: 1, failed: 0, total: 2 })).toThrow(
            'Pre-render incomplete: 1/2 rendered, 0 failed',
        );
    });

    it('queues failed routes until the initial pass completes, then retries them sequentially', async () => {
        const events = [];
        const renderRoute = vi.fn(async (route, { attempt }) => {
            events.push(`${route}:${attempt}`);
            if (attempt === 1 && route !== '/healthy') {
                throw new Error(`${route} readiness timeout`);
            }
        });

        const result = await renderPrerenderRoutes(
            ['/first-failure', '/second-failure', '/healthy'],
            renderRoute,
            { concurrency: 2 },
        );

        expect(events).toEqual([
            '/first-failure:1',
            '/second-failure:1',
            '/healthy:1',
            '/first-failure:2',
            '/second-failure:2',
        ]);
        expect(result).toEqual({ failed: 0, failedRoutes: [], rendered: 3 });
    });

    it('reports a route that still fails during the sequential retry', async () => {
        const renderRoute = vi.fn(async (route) => {
            if (route === '/persistent-failure') {
                throw new Error('route readiness timeout');
            }
        });

        const result = await renderPrerenderRoutes(
            ['/healthy', '/persistent-failure'],
            renderRoute,
            { concurrency: 2 },
        );

        expect(result.rendered).toBe(1);
        expect(result.failed).toBe(1);
        expect(result.failedRoutes).toEqual([
            {
                error: expect.objectContaining({ message: 'route readiness timeout' }),
                route: '/persistent-failure',
            },
        ]);
        expect(renderRoute).toHaveBeenCalledTimes(3);
    });

    it('supports an isolated output directory for verification', () => {
        expect(resolvePrerenderDistDir('/project/scripts')).toBe('/project/dist');
        expect(resolvePrerenderDistDir('/project/scripts', '/tmp/vet-prerender')).toBe(
            '/tmp/vet-prerender',
        );
    });

    it('keeps five workers by default and accepts a bounded concurrency override', () => {
        expect(resolvePrerenderConcurrency()).toBe(5);
        expect(resolvePrerenderConcurrency('')).toBe(5);
        expect(resolvePrerenderConcurrency('1')).toBe(1);
        expect(resolvePrerenderConcurrency('10')).toBe(10);
        expect(() => resolvePrerenderConcurrency('0')).toThrow(
            'PRERENDER_CONCURRENCY must be an integer from 1 to 10',
        );
        expect(() => resolvePrerenderConcurrency('2.5')).toThrow(
            'PRERENDER_CONCURRENCY must be an integer from 1 to 10',
        );
        expect(() => resolvePrerenderConcurrency('not-a-number')).toThrow(
            'PRERENDER_CONCURRENCY must be an integer from 1 to 10',
        );
    });

    it('uses the immutable SPA shell for routes that are not rendered yet', () => {
        const existingPaths = new Set([
            '/project/dist/assets/app.js',
            '/project/dist/blog/rendered/index.html',
        ]);
        const exists = (candidate) => existingPaths.has(candidate);

        expect(resolveStaticRequestPath('/project/dist', '/assets/app.js', exists)).toBe(
            '/project/dist/assets/app.js',
        );
        expect(resolveStaticRequestPath('/project/dist', '/blog/rendered', exists)).toBe(
            '/project/dist/blog/rendered/index.html',
        );
        expect(resolveStaticRequestPath('/project/dist', '/blog/not-rendered', exists)).toBeNull();
    });

    it('does not resolve requests outside the production output directory', () => {
        const exists = () => true;

        expect(resolveStaticRequestPath('/project/dist', '/../secret.txt', exists)).toBeNull();
        expect(resolveStaticRequestPath('/project/dist', '/%2e%2e/secret.txt', exists)).toBeNull();
        expect(resolveStaticRequestPath('/project/dist', '/%E0%A4%A', exists)).toBeNull();
    });

    it('does not preload interactive map chunks before they are requested', () => {
        expect(shouldKeepModulePreload('/', '/assets/Map-abc.js')).toBe(false);
        expect(shouldKeepModulePreload('/', '/assets/maps-vendor-abc.js')).toBe(false);
        expect(shouldKeepModulePreload('/', '/assets/GoogleMapsProvider-abc.js')).toBe(false);
        expect(shouldKeepModulePreload('/', '/assets/PlaceAutocomplete-abc.js')).toBe(false);
        expect(shouldKeepModulePreload('/', '/assets/Home-abc.js')).toBe(true);
        expect(shouldKeepModulePreload('/blog/example', '/assets/vets-abc.js')).toBe(false);
        expect(shouldKeepModulePreload('/vets/berlin', '/assets/vets-abc.js')).toBe(true);
    });

    it('removes fallback metadata while preserving route-specific Helmet metadata', () => {
        document.head.innerHTML = `
            <title data-prerender-fallback>Homepage fallback title</title>
            <title data-rh="true">Route title</title>
            <meta name="description" content="Homepage fallback" data-prerender-fallback>
            <meta property="og:title" content="Homepage fallback" data-prerender-fallback>
            <meta name="description" content="Route description" data-rh="true">
            <meta property="og:title" content="Route title" data-rh="true">
        `;

        expect(removePrerenderFallbackMetadata(document)).toBe(3);
        expect(document.head.querySelectorAll('title')).toHaveLength(1);
        expect(document.head.querySelector('title')?.textContent).toBe('Route title');
        expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
        expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content'))
            .toBe('Route description');
        expect(document.head.querySelectorAll('meta[property="og:title"]')).toHaveLength(1);
        expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content'))
            .toBe('Route title');
    });

    it('marks only route head metadata for client bootstrap cleanup', () => {
        document.head.innerHTML = `
            <title>Route title</title>
            <meta name="description" content="Route description">
            <meta name="keywords" content="route, words">
            <meta property="og:title" content="Route title">
            <meta name="twitter:title" content="Route title">
            <link rel="canonical" href="https://example.com/route">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <meta name="google-adsense-account" content="ca-pub-example">
            <link rel="stylesheet" href="/assets/index.css">
        `;

        expect(markPrerenderRouteMetadata(document)).toBe(6);
        expect(document.head.querySelectorAll('[data-prerender-route]')).toHaveLength(6);
        expect(document.head.querySelector('meta[name="viewport"]')?.hasAttribute('data-prerender-route'))
            .toBe(false);
        expect(document.head.querySelector('meta[name="google-adsense-account"]')?.hasAttribute('data-prerender-route'))
            .toBe(false);
        expect(document.head.querySelector('link[rel="stylesheet"]')?.hasAttribute('data-prerender-route'))
            .toBe(false);
    });
});
