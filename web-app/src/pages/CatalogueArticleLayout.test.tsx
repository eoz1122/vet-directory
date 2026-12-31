import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Navigate } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import { appRoutes } from '../routes';

function expectBefore(first: Element, second: Element) {
    expect(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
}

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

    it.each(GUIDE_CATALOG)('$url has a page title, guide frame, cover order and valid section links', async ({ url, category }) => {
        const route = appRoutes.find(entry => entry.path === url)!;
        await route.prepare();
        const markup = renderToStaticMarkup(
            <HelmetProvider><MemoryRouter initialEntries={[url]}>{route.element}</MemoryRouter></HelmetProvider>,
        );
        const page = new DOMParser().parseFromString(markup, 'text/html');
        expect(page.head.querySelectorAll('title')).toHaveLength(1);
        expect(page.title.replace(/\s*\|\s*EnglishSpeakingVets$/i, '').trim(), url).not.toBe('');
        const article = page.querySelector('main article')!;
        const headings = article.querySelectorAll('h1');
        const covers = article.querySelectorAll('img[srcset][loading="lazy"]');
        const contents = article.querySelectorAll('nav[aria-label="Table of Contents"]');
        expect(headings).toHaveLength(1);
        expect(covers).toHaveLength(1);
        expectBefore(headings[0], covers[0]);

        if (category === 'Emergency') {
            const actions = article.querySelectorAll('a[href^="tel:"], a[href*="google.com/maps"], a[href*="maps.app.goo.gl"], .guide-emphasis a[href], a[href="#find-help"]');
            expect([...actions].some(action => action.compareDocumentPosition(covers[0]) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
        } else if (category === 'Report') {
            const figures = article.querySelectorAll('.guide-entry.text-center');
            expect(figures).toHaveLength(4);
            expect(contents).toHaveLength(1);
            expectBefore(contents[0], covers[0]);
            expectBefore(article.querySelector('.guide-caution')!, covers[0]);
            figures.forEach(figure => expectBefore(figure, covers[0]));
        } else {
            expect(contents).toHaveLength(1);
            expectBefore(covers[0], contents[0]);
        }
        const recommendations = page.querySelectorAll('#related-guides');
        expect(recommendations).toHaveLength(1);
        expect(article.lastElementChild).toBe(recommendations[0]);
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
