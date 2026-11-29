import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { GUIDE_CATALOG } from '../content/guideCatalog';
import ArticleLayout from './ArticleLayout';
import { pickRelated } from './relatedSelection';

vi.mock('./Footer', () => ({ default: () => <footer /> }));

describe('ArticleLayout', () => {
    it('adds recommendations after the article body using its canonical path', () => {
        const canonicalPath = '/blog/restricted-dog-laws-by-country';
        render(<MemoryRouter initialEntries={[canonicalPath.toUpperCase() + '/?view=reader#related-guides']}>
            <ArticleLayout><h1>Example article</h1><p>Final paragraph</p></ArticleLayout>
        </MemoryRouter>);

        const article = screen.getByRole('article');
        const recommendations = within(article).getByRole('navigation', { name: 'More guides for expats' });
        expect(article.lastElementChild).toBe(recommendations);
        expect(within(recommendations).getAllByRole('link').map(link => link.getAttribute('href')))
            .toEqual(pickRelated(GUIDE_CATALOG, canonicalPath, 4).map(guide => guide.url));
    });

    it('uses the editorial frame and links back to the catalogue topic for this article', () => {
        render(<MemoryRouter initialEntries={['/guides/emergency-vets-berlin']}>
            <ArticleLayout><h1>Example guide</h1></ArticleLayout>
        </MemoryRouter>);
        const mast = screen.getByRole('navigation', { name: 'Main navigation' });
        expect(within(mast).getByRole('link', { name: 'Guides' }).getAttribute('aria-current')).toBe('location');
        expect(screen.getByRole('article').contains(screen.getByRole('heading', { name: 'Example guide' }))).toBe(true);
        const rail = screen.getByRole('complementary', { name: 'Guide resources' });
        expect(within(rail).getByRole('link', { name: 'Emergency and vet care' }).getAttribute('href')).toBe('/blog#emergency-vet-care');
        expect(within(rail).getByRole('link', { name: 'Browse all guides' }).getAttribute('href')).toBe('/blog');
    });

    it('points to the supplied sources section and its named primary references', () => {
        render(<MemoryRouter><ArticleLayout sourcesId="references" references={[{ href: 'https://example.test/source', name: 'Example source' }]}>
            <h1>Guide</h1><h2 id="references">References</h2>
        </ArticleLayout></MemoryRouter>);
        const rail = screen.getByRole('complementary', { name: 'Sources for this guide' });
        expect(within(rail).getByRole('link', { name: 'Example source' }).getAttribute('href')).toBe('https://example.test/source');
        expect(within(rail).getByRole('link', { name: 'All sources used in this guide' }).getAttribute('href')).toBe('#references');
    });
});
