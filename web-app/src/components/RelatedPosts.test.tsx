import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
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
