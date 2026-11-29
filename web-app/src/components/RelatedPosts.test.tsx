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
