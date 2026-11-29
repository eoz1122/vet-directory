import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { appRoutes } from '../routes';

async function guideArticle(path: string) {
    const route = appRoutes.find(entry => entry.path === path)!;
    await route.prepare();
    const markup = renderToStaticMarkup(
        <HelmetProvider><MemoryRouter initialEntries={[path]}>{route.element}</MemoryRouter></HelmetProvider>,
    );
    return new DOMParser().parseFromString(markup, 'text/html').querySelector('main article')!;
}

describe('guide reading patterns', () => {
    it('gives the four origin routes the same comparison card and keeps each official source', async () => {
        const guide = await guideArticle('/blog/moving-to-germany-with-restricted-dog');
        const routeGrid = guide.querySelector('#origin-route + p + .grid')!;
        expect(routeGrid.children).toHaveLength(4);
        for (const card of routeGrid.children) {
            expect(card.classList.contains('guide-comparison')).toBe(true);
            expect(card.querySelector('h3')?.textContent).toBeTruthy();
            expect(card.querySelector('a')?.getAttribute('href')).toMatch(/^https:/);
        }
    });

    it('separates identification from entry requirements in the Great Britain section', async () => {
        const guide = await guideArticle('/blog/restricted-dog-laws-by-country');
        const paragraphs = guide.querySelectorAll('#united-kingdom > p');
        expect(paragraphs).toHaveLength(2);
        expect(paragraphs[0].textContent).toMatch(/official test/);
        expect(paragraphs[1].textContent).toMatch(/^A banned dog needs/);
    });
});
