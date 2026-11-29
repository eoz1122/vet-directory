import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Navigate } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import { appRoutes } from '../routes';

describe('catalogue article layout', () => {
    it('includes each canonical blog and guide route in the catalogue checked by the browser', () => {
        const paths = appRoutes.map(route => route.path);
        expect(new Set(paths).size).toBe(paths.length);
        const urls = GUIDE_CATALOG.map(guide => guide.url);
        for (const route of appRoutes) {
            if (/^\/(blog|guides)\//.test(route.path) && route.element.type !== Navigate) {
                expect(urls, route.path).toContain(route.path);
            }
        }
    });

    it.each(GUIDE_CATALOG.map(guide => guide.url))('%s uses the guide frame and valid section links', async url => {
        const route = appRoutes.find(entry => entry.path === url)!;
        await route.prepare();
        const markup = renderToStaticMarkup(
            <HelmetProvider><MemoryRouter initialEntries={[url]}>{route.element}</MemoryRouter></HelmetProvider>,
        );
        const page = new DOMParser().parseFromString(markup, 'text/html');
        expect(page.querySelectorAll('main article h1')).toHaveLength(1);
        const recommendations = page.querySelectorAll('#related-guides');
        expect(recommendations).toHaveLength(1);
        expect(page.querySelector('main article')?.lastElementChild).toBe(recommendations[0]);
        expect(recommendations[0].querySelectorAll('a')).toHaveLength(Math.min(4, GUIDE_CATALOG.length - 1));
        expect(recommendations[0].querySelector(`a[href="${url}"]`)).toBeNull();
        expect(page.querySelector('header nav [aria-current="location"]')?.getAttribute('href')).toBe('/blog');
        expect(page.querySelector('main > aside a[href="/blog"]')).toBeTruthy();
        for (const link of page.querySelectorAll('main nav a[href^="#"], main > aside a[href^="#"]')) {
            const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
            expect(page.getElementById(id), id).toBeTruthy();
        }
    });
});
