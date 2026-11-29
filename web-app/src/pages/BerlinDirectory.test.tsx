import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import CityVets from './CityVets';
import DistrictVets from './DistrictVets';

function open(path: string) {
    window.scrollTo = vi.fn();
    return render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Routes>
        <Route path="/vets/:city" element={<CityVets />} />
        <Route path="/vets/:city/:district" element={<DistrictVets />} />
    </Routes></MemoryRouter></HelmetProvider>);
}

describe('Berlin directory design', () => {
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

    it.each(['/vets/hamburg', '/vets/berlin/kreuzberg'])('keeps the current directory presentation on %s', path => {
        const { container } = open(path);
        expect(container.querySelector('.local-directory')).toBeNull();
    });
});
