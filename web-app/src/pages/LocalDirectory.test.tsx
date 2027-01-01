import { fireEvent, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import CityVets, { DistrictVetsFixture as DistrictVets } from '../../tests/CityVetsFixture';

function HistoryControls() {
    const location = useLocation();
    const navigate = useNavigate();
    return <><output aria-label="URL">{location.search}</output>
        <button onClick={() => navigate(-1)}>Back</button>
        <button onClick={() => navigate(1)}>Forward</button></>;
}

function open(path: string) {
    window.scrollTo = vi.fn();
    return render(<HelmetProvider><MemoryRouter initialEntries={[path]}><HistoryControls /><Routes>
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

it('restores a district deep link, keeps filter history and resets without dropping referrals', async () => {
    const { container } = open('/vets/berlin/charlottenburg?q=zzzzz&mobile=1&ref=guide');
    const search = screen.getByLabelText('Search Charlottenburg listings') as HTMLInputElement;
    const mobile = screen.getByLabelText('Mobile service') as HTMLInputElement;
    const verified = screen.getByLabelText(/verified visitor report/) as HTMLInputElement;
    expect(search.value).toBe('zzzzz');
    expect(mobile.checked).toBe(true);
    expect(mobile.closest('details')?.open).toBe(true);
    expect(mobile.dataset.directoryField).toBe('mobile');
    expect(verified.dataset.directoryField).toBe('verified');
    expect(search.dataset.directoryField).toBe('s');
    expect(container.querySelector('[data-directory-shell] [data-directory-results] [role="status"]')).toBeTruthy();
    fireEvent.change(search, { target: { value: 'no matches' } });
    expect(screen.getByLabelText('URL').textContent).toBe('?mobile=1&ref=guide&s=no+matches');
    fireEvent.click(verified);
    expect(screen.getByLabelText('URL').textContent).toContain('verified=1');
    fireEvent.click(screen.getByText('Back'));
    expect(verified.checked).toBe(false);
    fireEvent.click(screen.getByText('Forward'));
    expect(verified.checked).toBe(true);
    fireEvent.click(screen.getByText('Reset filters'));
    expect(screen.getByLabelText('URL').textContent).toBe('?ref=guide');
    expect(screen.getAllByRole('article').length).toBeGreaterThan(1);
});

it('keeps a visitable practice in the mobile service filter with its address and directions', () => {
    open('/vets/berlin/tegel?mobile=1&s=Kiezfidel');
    const row = screen.getByRole('article');
    expect(row.textContent).toContain('Brunowstraße 39');
    expect(row.textContent).toContain('Home visits available');
    expect(within(row).getByRole('link', { name: /Google Maps/ })).toBeTruthy();
    const schemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'), node => JSON.parse(node.textContent!));
    const collection = schemas.find(schema => schema['@type'] === 'CollectionPage');
    expect(JSON.stringify(collection)).toContain('Brunowstraße 39');
});

it('keeps the district filter open and focused when the final search character is deleted', () => {
    open('/vets/berlin/charlottenburg?s=a');
    const search = screen.getByLabelText('Search Charlottenburg listings');
    search.focus();
    fireEvent.change(search, { target: { value: '' } });
    expect(screen.getByLabelText('URL').textContent).toBe('');
    expect(search.closest('details')?.open).toBe(true);
    expect(document.activeElement).toBe(search);
});
