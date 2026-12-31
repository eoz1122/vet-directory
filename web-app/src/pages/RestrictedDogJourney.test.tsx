import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import Rules from './BreedRestrictionsGermany';
import Move from './RestrictedDogMoveGermany';
import Compare from './RestrictedDogLawsByCountry';

vi.mock('../components/Header', () => ({ default: () => null }));
vi.mock('../components/Footer', () => ({ default: () => null }));
vi.mock('../components/BlogSidebar', () => ({ default: () => null }));
afterEach(cleanup);

const guides = [
    { slug: 'breed-restrictions-germany', Page: Rules, total: 5 },
    { slug: 'moving-to-germany-with-restricted-dog', Page: Move, total: 5 },
    { slug: 'restricted-dog-laws-by-country', Page: Compare, total: 4 },
];

function openGuide(Page: typeof Rules) {
    const path = '/blog/' + guides.find(guide => guide.Page === Page)!.slug;
    render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Page /></MemoryRouter></HelmetProvider>);
    return screen.getByRole('article');
}

function beforeCover(node: Element) {
    const cover = document.querySelector('article img[width="768"]')!;
    expect(node.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
}

it.each(guides)('lets readers switch decisions before the cover on $slug', ({ Page }) => {
    openGuide(Page);
    const nav = screen.getByRole('navigation', { name: 'Related restricted-dog guides' });
    beforeCover(nav);
    const links = within(nav).getAllByRole('link').map(a => a.getAttribute('href'));
    for (const other of guides) {
        if (other.Page !== Page) expect(links).toContain('/blog/' + other.slug);
    }
});

it.each(guides)('publishes the same questions and answers for search and readers on $slug', async ({ Page, total }) => {
    const article = openGuide(Page);
    const details = [...article.querySelectorAll('details.guide-faq')];
    expect(details).toHaveLength(total);
    const schema = [...document.querySelectorAll('script[type="application/ld+json"]')]
        .map(el => JSON.parse(el.textContent!)).filter(item => item['@type'] === 'FAQPage');
    expect(schema).toHaveLength(1);
    expect(schema[0].mainEntity).toEqual(details.map(el => ({
        '@type': 'Question',
        name: el.querySelector('summary')!.firstChild!.textContent!.trim(),
        acceptedAnswer: { '@type': 'Answer', text: el.querySelector('p')!.textContent },
    })));
});

it('separates the state-only exception from the four named breeds and explains proof for a visit', () => {
    const article = openGuide(Rules);
    expect(article.textContent).toMatch(/only under the destination state.*four named breeds/is);
    expect(article.textContent).toMatch(/officially certified German translation/i);
    const shortVisit = within(article).getByText('Short visit.').closest('li')!;
    expect(shortVisit.textContent).toMatch(/import.*Customs certificate.*departure/is);
    expect(article.textContent?.match(/Customs certificate/gi)).toHaveLength(1);
    expect(article.textContent).toMatch(/originals on request/i);
    expect(article.textContent).toMatch(/apply for a certificate of conduct within three weeks/i);
    expect(article.querySelector('a[href="https://www.gesetze-im-internet.de/hundverbreinfvo/__3.html"]')).toBeTruthy();
    expect(article.querySelector('a[href="#state-examples"]')).toBeTruthy();
});

it('offers a pre-booking sequence, a written enquiry and practical changes of plan', () => {
    const article = openGuide(Move);
    const sequence = screen.getByRole('list', { name: 'Before you book' });
    beforeCover(sequence);
    expect(within(sequence).getAllByRole('listitem')).toHaveLength(3);
    expect(sequence.textContent).toMatch(/Customs.*destination.*vet.*carrier/is);
    expect(article.querySelector('blockquote')?.textContent).toMatch(/\[breed or cross\].*\[address\].*\[date\]/);
    const questions = [...article.querySelectorAll('details.guide-faq summary')].map(q => q.textContent).join(' ');
    expect(questions).toMatch(/connection/i);
    expect(questions).toMatch(/address/i);
    expect(questions).not.toMatch(/Rottweiler|four-week|temperament test|permanently/i);
});

it('puts three destination choices first and links to the correct country sections and evidence', () => {
    const article = openGuide(Compare);
    const choices = article.querySelector('#quick-answer')!;
    beforeCover(choices);
    expect([...choices.querySelectorAll('a')].map(link => link.hash)).toEqual(['#germany', '#united-kingdom', '#united-states']);
    for (const link of choices.querySelectorAll('a')) expect(article.querySelector(link.hash)).toBeTruthy();
    expect(choices.textContent).toMatch(/state.*appearance.*CDC/is);
    expect(article.querySelector('#united-kingdom a[href*="nidirect.gov.uk"]')).toBeTruthy();
    expect(article.querySelector('#united-states a[href*="aphis.usda.gov"]')).toBeTruthy();
    expect(article.querySelector('#united-states')?.textContent).toMatch(/six months/i);
});

it('includes the younger dog deadline and distinguishes the start of the seventh month in Berlin', () => {
    const article = openGuide(Rules);
    expect(article.textContent).toMatch(/within four weeks of (the dog )?turning 15 months/i);
    expect(article.textContent).toMatch(/start of the seventh month/i);
});
