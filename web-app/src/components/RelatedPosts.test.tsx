import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { directoryEmergencyGuide, nationalEmergencyGuide } from '../content/directoryEmergencyGuide';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import { pickRelated } from './relatedSelection';
import RelatedPosts from './RelatedPosts';

it('exposes the related guides as a named list of links with readable descriptions', () => {
    const path = '/blog/restricted-dog-laws-by-country';
    const guides = pickRelated(GUIDE_CATALOG, path, 4);
    render(<MemoryRouter><RelatedPosts currentPath={path} /></MemoryRouter>);

    const nav = screen.getByRole('navigation', { name: 'More guides for expats' });
    const items = within(nav).getAllByRole('listitem');
    expect(items).toHaveLength(guides.length);
    for (const [index, guide] of guides.entries()) {
        const link = within(items[index]).getByRole('link', { name: guide.title });
        expect(link.getAttribute('href')).toBe(guide.url);
        expect(within(items[index]).getByText(guide.desc)).toBeTruthy();
    }
});

it.each([
    ['berlin', '/guides/emergency-vets-berlin'],
    ['hamburg', '/blog/emergency-vet-hamburg-english'],
])('pairs the %s booking example with help for that city and the first appointment', (city, localHelp) => {
    const path = '/blog/english-speaking-vet-' + city;
    const related = pickRelated(GUIDE_CATALOG, path, 4).map(guide => guide.url);
    expect(related).toEqual(expect.arrayContaining([
        localHelp, '/blog/first-vet-visit-germany', '/blog/german-vet-survival-kit-phrases',
    ]));
    expect(related.filter(url => url.includes('emergency'))).toEqual([localHelp]);
});

it.each([
    ['/guides/emergency-vets-berlin', '/blog/english-speaking-vet-berlin'],
    ['/english-speaking-vet-access-germany', '/blog/english-speaking-vet-hamburg'],
])('preserves the booking link on %s when adjusting the booking guide’s own recommendations', (from, to) => {
    expect(pickRelated(GUIDE_CATALOG, from, 4).map(guide => guide.url)).toContain(to);
});

it('keeps four distinct, stable suggestions and only recommends matching local emergency services', () => {
    for (const article of GUIDE_CATALOG) {
        const related = pickRelated(GUIDE_CATALOG, article.url, 4);
        expect(new Set(related.map(item => item.url)).size, article.url).toBe(4);
        expect(related, article.url).not.toContain(article);
        expect(pickRelated([...GUIDE_CATALOG].reverse(), article.url, 4)).toEqual(related);
        const localHelp = article.topics.map(directoryEmergencyGuide);
        for (const item of related) {
            if (item.category === 'Emergency' && item.url !== nationalEmergencyGuide) {
                expect(localHelp, article.url).toContain(item.url);
            }
        }
    }
});

it('offers national help and call phrases on regional emergency guides without suggesting distant appointments', () => {
    for (const article of GUIDE_CATALOG.filter(guide => guide.category === 'Emergency')) {
        const related = pickRelated(GUIDE_CATALOG, article.url, 4);
        const urls = related.map(guide => guide.url);
        if (article.url !== nationalEmergencyGuide) expect(urls, article.url).toContain(nationalEmergencyGuide);
        expect(urls, article.url).toContain('/blog/german-vet-survival-kit-phrases');
        for (const guide of related.filter(item => item.topics.includes('booking'))) {
            expect(guide.topics.map(directoryEmergencyGuide), article.url).toContain(article.url);
            expect(article.url).not.toBe(nationalEmergencyGuide);
        }
    }
});

it.each([
    ['/blog/german-vet-survival-kit-phrases', [nationalEmergencyGuide, '/blog/first-vet-visit-germany', '/blog/vet-costs-germany']],
    ['/blog/pet-gps-tracker-germany', ['/blog/lost-dog-cat-germany', '/blog/cat-microchipping-germany']],
    ['/blog/hundesteuer-dog-tax-germany', ['/blog/dog-liability-insurance-germany', '/blog/new-pet-checklist-germany']],
    ['/blog/adopting-pet-tierheim-germany', ['/blog/new-pet-checklist-germany', '/blog/puppy-first-year-germany']],
    ['/blog/new-pet-checklist-germany', ['/blog/first-vet-visit-germany', '/blog/puppy-first-year-germany', '/blog/pet-vaccination-costs-germany']],
    ['/english-speaking-vet-access-germany', ['/blog/english-speaking-vet-berlin', '/blog/english-speaking-vet-hamburg']],
    ['/blog/emergency-vet-hamburg-english', ['/blog/english-speaking-vet-hamburg']],
    ['/guides/emergency-vets-bonn', ['/guides/emergency-vets-cologne']],
    [nationalEmergencyGuide, ['/blog/german-vet-survival-kit-phrases', '/blog/vet-costs-germany', '/blog/first-vet-visit-germany', '/english-speaking-vet-access-germany']],
])('offers relevant next steps on %s', (path, expected) => {
    expect(pickRelated(GUIDE_CATALOG, path, 4).map(guide => guide.url)).toEqual(expect.arrayContaining(expected));
});
