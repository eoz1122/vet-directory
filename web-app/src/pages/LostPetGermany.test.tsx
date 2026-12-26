import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { appRoutes } from '../routes';

const guide = '/blog/lost-dog-cat-germany';

async function renderArticle(path: string) {
    const route = appRoutes.find(entry => entry.path === path);
    expect(route, path).toBeDefined();
    await route!.prepare();
    const markup = renderToStaticMarkup(
        <HelmetProvider><MemoryRouter initialEntries={[path]}>{route!.element}</MemoryRouter></HelmetProvider>,
    );
    return new DOMParser().parseFromString(markup, 'text/html').querySelector('main article')!;
}

describe('missing-pet guide', () => {
    it('offers both official reporting routes and dialable numbers in the opening checklist', async () => {
        const article = await renderArticle(guide);
        const checklist = article.querySelector('ol')!;
        expect(checklist.querySelector('a[href="tel:+496190937300"]')).toBeTruthy();
        expect(checklist.querySelector('a[href="tel:+492286049635"]')).toBeTruthy();
        expect(checklist.querySelector('a[href^="https://www.tasso.net/Tierregister/Tier-vermisst"]')).toBeTruthy();
        expect(checklist.querySelector('a[href^="https://www.findefix.com/haustier-vermisst-gefunden/haustier-vermisst-melden"]')).toBeTruthy();
        expect(article.querySelectorAll('#german-messages ~ p[lang="de"]').length).toBeGreaterThanOrEqual(2);
    });

    it('keeps immediate reporting actions before the responsive cover and local search advice after it', async () => {
        const article = await renderArticle(guide);
        const checklist = article.querySelector('ol')!;
        const localSearch = article.querySelector('#local-search')!;
        const cover = article.querySelector<HTMLImageElement>('img[alt="A dachshund beside a pinned missing-pet poster."]')!;
        const messages = article.querySelector('#german-messages')!;

        expect(cover).toBeTruthy();
        expect(checklist.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(localSearch) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(messages) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('lost-pet-dachshund-poster-480.webp 480w');
        expect(cover.getAttribute('loading')).toBe('lazy');
        expect(cover.width / cover.height).toBeCloseTo(16 / 9);
    });

    it.each(['/blog/pet-gps-tracker-germany', '/blog/cat-registration-germany'])(
        '%s directs readers with a missing pet to the checklist from the article body', async path => {
            const article = await renderArticle(path);
            expect(article.querySelector(`p a[href="${guide}"]`)).toBeTruthy();
        },
    );
});
