import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import PublicTransportHamburg from './PublicTransportHamburg';
import PublicTransportFrankfurt from './PublicTransportFrankfurt';
import PublicTransportStuttgart from './PublicTransportStuttgart';

it.each([
    { city: 'hamburg', Page: PublicTransportHamburg, fare: /dog travels free.*your own ticket/i, source: 'www.hvv.de' },
    { city: 'frankfurt', Page: PublicTransportFrankfurt, fare: /dog.*free/i, source: 'www.rmv.de' },
    { city: 'stuttgart', Page: PublicTransportStuttgart, fare: /child fare/i, source: 'www.vvs.de' },
])('answers the $city fare question and keeps the catalogue and source links usable', ({ city, Page, fare, source }) => {
    const path = '/blog/public-transport-with-dogs-' + city;
    const { container } = render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Page /></MemoryRouter></HelmetProvider>);
    const article = container.querySelector('article')!;
    const title = GUIDE_CATALOG.find(guide => guide.url === path)!.title;
    expect(article.querySelector('h1 + p')?.textContent).toMatch(fare);
    expect(article.querySelector('h1')?.textContent).toBe(title);
    expect(document.title).toBe(title + ' | EnglishSpeakingVets');
    expect(article.querySelector('a[href^="https://' + source + '/"]')).toBeTruthy();
    for (const link of article.querySelectorAll('nav a[href^="#"]')) {
        expect(article.querySelector(link.getAttribute('href')!)).toBeTruthy();
    }
    if (city === 'hamburg') {
        expect(article.querySelector('a[href="https://hadag.de/de/faq/"]')).toBeTruthy();
    }
    if (city === 'stuttgart') {
        const table = article.querySelector('#summary-table + div table')!;
        expect(table.textContent).toMatch(/group day ticket.*one person/i);
        expect(table.textContent).toMatch(/small dog.*carrier.*free/i);
        expect(article.querySelector('h1 + p')?.textContent).toContain('Deutschlandticket');
    }
});
