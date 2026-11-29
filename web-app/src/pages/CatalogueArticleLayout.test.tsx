import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import { appRoutes } from '../routes';

describe('catalogue article layout', () => {
    it.each(GUIDE_CATALOG.map(guide => guide.url))('%s uses the guide frame and valid section links', async url => {
        const route = appRoutes.find(entry => entry.path === url)!;
        await route.prepare();
        const markup = renderToStaticMarkup(
            <HelmetProvider><MemoryRouter initialEntries={[url]}>{route.element}</MemoryRouter></HelmetProvider>,
        );
        const page = new DOMParser().parseFromString(markup, 'text/html');
        expect(page.querySelectorAll('main article h1')).toHaveLength(1);
        expect(page.querySelector('header nav [aria-current="location"]')?.getAttribute('href')).toBe('/blog');
        expect(page.querySelector('main > aside a[href="/blog"]')).toBeTruthy();
        for (const link of page.querySelectorAll('main nav a[href^="#"], main > aside a[href^="#"]')) {
            const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
            expect(page.getElementById(id), id).toBeTruthy();
        }
    });
});
