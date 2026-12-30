import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import CityVets, { DistrictVetsFixture as DistrictVets } from '../../tests/CityVetsFixture';

function open(path: string) {
    window.scrollTo = vi.fn();
    return render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Routes>
        <Route path="/vets/:city" element={<CityVets />} />
        <Route path="/vets/:city/:district" element={<DistrictVets />} />
    </Routes></MemoryRouter></HelmetProvider>);
}

describe('Local directory design', () => {
    it('opens with the finder and gives district browsing a separate labelled area', () => {
        open('/vets/berlin');
        const nav = screen.getByRole('navigation', { name: 'Main navigation' });
        expect(within(nav).getByRole('link', { name: 'Directory' }).getAttribute('aria-current')).toBe('location');
        const finder = screen.getByRole('search', { name: 'Filter Berlin vets' });
        const evidence = screen.getByRole('region', { name: 'How we verify Berlin listings' });
        expect(finder.compareDocumentPosition(evidence) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByRole('complementary', { name: 'Berlin districts' })).toBeTruthy();
    });

    it('presents the digital Mitte service and its contact information before the visit notes', () => {
        open('/vets/berlin/mitte');
        const listing = screen.getByRole('article');
        expect(within(listing).getByText('Online consultations')).toBeTruthy();
        expect(within(listing).getByRole('link', { name: /Call Pfotendoctor/ }).getAttribute('href')).toMatch(/^tel:/);
        expect(within(listing).getByRole('link', { name: /Visit Pfotendoctor/ })).toBeTruthy();
        expect(within(listing).queryByRole('link', { name: /Google Maps/ })).toBeNull();
        expect(screen.getByRole('link', { name: 'Compare practices across Berlin' }).getAttribute('href')).toBe('/vets/berlin');
    });

    it.each([
        ['/vets/hamburg', 'Hamburg', '/blog/emergency-vet-hamburg-english'],
        ['/vets/essen', 'Essen', '/guides/emergency-vets-ruhr'],
        ['/vets/bad-homburg', 'Bad Homburg', '/guides/pet-emergency-germany'],
    ])('uses the shared city finder and the relevant emergency guide on %s', (path, city, guide) => {
        const { container } = open(path);
        const nav = screen.getByRole('navigation', { name: city + ' page sections' });
        expect(within(nav).getByRole('link', { name: 'Emergency care' }).getAttribute('href')).toBe(guide);
        if (city === 'Bad Homburg') {
            expect(screen.queryByRole('search', { name: 'Filter Bad Homburg vets' })).toBeNull();
            expect(screen.getByRole('region', { name: 'Bad Homburg vet results' }).querySelectorAll('article')).toHaveLength(1);
        } else {
            expect(screen.getByRole('search', { name: 'Filter ' + city + ' vets' })).toBeTruthy();
        }
        expect(container.querySelectorAll('main [data-directory-row]').length).toBeGreaterThan(0);
        for (const jump of nav.querySelectorAll('a[href^="#"]')) {
            expect(document.getElementById(jump.hash.slice(1))).toBeTruthy();
        }
    });

    it('filters Hamburg by the same evidence category shown on each row', () => {
        const { container } = open('/vets/hamburg?evidence=directory_research');
        const rows = container.querySelectorAll('main [data-directory-row]');
        expect(rows).toHaveLength(25);
        for (const row of rows) expect(row.textContent).toContain('English support checked by EnglishSpeakingVets');
    });

    it.each([
        ['/vets/hamburg/bramfeld', 'Hamburg', 'Bramfeld', 1],
        ['/vets/leipzig/gohlis', 'Leipzig', 'Gohlis', 1],
        ['/vets/berlin/kreuzberg', 'Berlin', 'Kreuzberg', 2],
    ] as const)('keeps the district, city and practice count local on %s', (path, city, district, count) => {
        const { container } = open(path);
        const listings = screen.getByRole('region', { name: (count === 1 ? 'Practice in ' : 'Practices in ') + district });
        expect(listings.querySelectorAll('[data-directory-row]')).toHaveLength(count);
        expect(screen.getByRole('link', { name: 'Compare practices across ' + city }).getAttribute('href')).toBe(path.slice(0, path.lastIndexOf('/')));
        const filters = container.querySelector('.local-disclosure input[type=text]');
        expect(filters?.getAttribute('aria-label')).toBe('Search ' + district + ' listings');
        if (count > 1) expect(filters!.compareDocumentPosition(listings.querySelector('article')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
});
