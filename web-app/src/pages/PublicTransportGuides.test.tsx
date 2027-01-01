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

it.each([
    {
        city: 'frankfurt', Page: PublicTransportFrankfurt, id: 'knut', service: 'Knut',
        source: 'https://www.rmv.de/c/de/start/frankfurt/mobilitaet-vor-ort/verkehrsmittel/knut-on-demand-shuttle',
        decisions: [/pet dog on a lead/i, /guide dogs/i, /other necessary assistance animals/i, /carrier/i, /footwell/i, /seat/i],
    },
    {
        city: 'hamburg', Page: PublicTransportHamburg, id: 'hvv-hop', service: 'hvv hop',
        source: 'https://vhh-mobility.de/hop/on-demand-shuttle-harburg/',
        decisions: [/Harburg Stadt\/Ost/, /Harburg West/, /€2/, /per passenger/i, /Deutschlandticket/, /same dog rules/i],
    },
    {
        city: 'stuttgart', Page: PublicTransportStuttgart, id: 'ssb-flex', service: 'SSB Flex',
        source: 'https://www.ssb-ag.de/agb/agb-ssb-flex/',
        decisions: [/pet dog on a lead/i, /guide dog/i, /carrier/i, /space/i, /seat/i, /section 8/i],
    },
])('distinguishes $service from regular transport on the $city guide', ({ city, Page, id, service, source, decisions }) => {
    const path = '/blog/public-transport-with-dogs-' + city;
    const { container } = render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Page /></MemoryRouter></HelmetProvider>);
    const article = container.querySelector('article')!;
    expect(article.querySelector('h1 + p')?.textContent).toContain(service);
    if (city === 'stuttgart') {
        expect(article.querySelector('h1 + p')?.textContent).toMatch(/SSB Flex.*cannot.*pet dog on a lead/i);
        expect(article.querySelector('#ticket-prices + p + p')?.textContent).toMatch(/return.*€3\.34.*€3\.60/i);
    }
    if (city === 'frankfurt') expect(article.querySelector('h1 + p')?.textContent).toMatch(/Knut.*doesn’t take pet dogs on a lead/i);

    expect(article.querySelector(`nav a[href="#${id}"]`)?.textContent).toContain(service);
    const heading = article.querySelector('h2#' + id)!;
    expect(heading.textContent).toContain(service);
    const details = [];
    for (let el = heading.nextElementSibling; el && el.tagName !== 'H2'; el = el.nextElementSibling) details.push(el);
    const text = details.map(el => el.textContent).join(' ');
    for (const decision of decisions) expect(text).toMatch(decision);
    const links = details.flatMap(el => Array.from(el.querySelectorAll('a'), a => a.getAttribute('href')));
    expect(links).toContain(source);
    if (city === 'hamburg') expect(links).toContain('https://vhh-mobility.de/hop/');
    if (city === 'frankfurt') expect(links.some(link => link?.endsWith('/on-demand-verkehre-befoerderung-und-tarif'))).toBe(true);
    expect(article.querySelector(`a[href="/vets/${city}"]`)).toBeTruthy();
    expect(article.textContent).toContain('1 January 2027');
});
