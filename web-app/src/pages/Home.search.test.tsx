import { readFileSync } from 'node:fs';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { startClient } from '../utils/clientStartup';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Home from './Home';
import { useState, type ReactNode } from 'react';

vi.mock('../data/vets.json', () => ({ default: [
    { id: 'one', practice_name: 'Berlin Practice', city: 'Berlin', district: 'Mitte', address: 'Example 1, 10115 Berlin', coordinates: { lat: 52.52, lng: 13.405 }, contact: {}, community_status: 'Verified', verification: { status: 'Verified', evidence_type: 'practice_confirmed', english_signals: [], last_scanned: '2026-01-01' } },
    { id: 'two', practice_name: 'Hamburg Practice', city: 'Hamburg', district: 'Altona', address: 'Example 2, 22765 Hamburg', coordinates: { lat: 53.55, lng: 9.93 }, contact: {}, community_status: 'Verified', verification: { status: 'Verified', evidence_type: 'official_website', english_signals: [], last_scanned: '2026-01-01' } },
    { id: 'three', practice_name: 'Pending evidence practice', city: 'Berlin', district: 'Mitte', address: 'Example 3', coordinates: { lat: 52.53, lng: 13.4 }, contact: {}, community_status: 'Pending', verification: { status: 'Pending', english_signals: [], last_scanned: '' } },
] }));
vi.mock('../hooks/useGoogleMapsActivation', () => ({ useGoogleMapsActivation: () => {
    const [mapsEnabled, setMapsEnabled] = useState(false);
    return { mapsEnabled, placesEnabled: mapsEnabled, desktopMapVisible: false, enableMaps: () => setMapsEnabled(true) };
} }));
vi.mock('../components/GoogleMapsProvider', () => ({ default: ({ children }: { children: ReactNode }) => <>{children}</> }));
vi.mock('@vis.gl/react-google-maps', () => ({ useMapsLibrary: () => null }));
vi.mock('../components/Footer', () => ({ default: () => null }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: ({ vet }: { vet: { practice_name: string } }) => <article>{vet.practice_name}</article> }));

function HistoryControls() {
    const location = useLocation();
    const navigate = useNavigate();
    return <><output aria-label="Current query">{location.search}</output><button onClick={() => navigate(-1)}>History back</button><button onClick={() => navigate('/')}>Unfiltered URL</button></>;
}
function show(url = '/') {
    return render(<HelmetProvider><MemoryRouter initialEntries={[url]}><HistoryControls /><Home /></MemoryRouter></HelmetProvider>);
}

describe('homepage URL and search recovery', () => {
    beforeEach(() => { window.scrollTo = vi.fn(); HTMLElement.prototype.scrollTo = vi.fn(); });
    it('opens the actual city and evidence selected while the static directory is visible', async () => {
        const view = show();
        const snapshot = document.createElement('div');
        snapshot.id = 'root';
        snapshot.innerHTML = view.container.innerHTML;
        view.unmount();
        document.body.append(snapshot);
        const bootstrap = readFileSync('index.html', 'utf8').match(/<script data-directory-bootstrap>([\s\S]*?)<\/script>/)![1];
        try {
            new Function('location', 'document', bootstrap)(location, document);
            fireEvent.input(screen.getByLabelText('City'), { target: { value: 'Berlin' } });
            fireEvent.input(screen.getByLabelText('English evidence'), { target: { value: 'practice_confirmed' } });
            fireEvent.input(screen.getByLabelText('Practice or place'), { target: { value: 'Mitte' } });
            await startClient(async () => {}, () => {
                snapshot.remove();
                show(location.pathname + location.search);
            });
            expect(screen.getByLabelText('Current query').textContent).toContain('city=Berlin');
            expect(screen.getByLabelText('Practice or place')).toHaveProperty('value', 'Mitte');
            expect(screen.getByLabelText('English evidence')).toHaveProperty('value', 'practice_confirmed');
            expect(screen.getAllByRole('article').map(article => article.textContent)).toEqual(['Berlin Practice']);
        } finally {
            window.dispatchEvent(new Event('directory-ready'));
            snapshot.remove();
            history.replaceState(null, '', '/');
        }
    });
    it.each(['unspecified', 'directory_research'])('clears stale Verified when leaving a saved %s link', (source) => {
        show('/?city=Berlin&verified=1&evidence=' + source + '&utm_source=test');
        fireEvent.change(screen.getByRole('combobox', { name: 'English evidence' }), { target: { value: '' } });
        expect(screen.getByLabelText('Current query').textContent).toBe('?city=Berlin&utm_source=test');
        expect(screen.getAllByRole('article')).toHaveLength(2);
    });

    it('shows the full city and narrows it only when the visitor selects Verified', () => {
        show('/');
        const selectedCity = screen.getByRole('combobox', { name: 'City', exact: true });
        fireEvent.change(selectedCity, { target: { value: 'Berlin' } });
        expect(screen.getAllByRole('article')).toHaveLength(2);
        expect(screen.getByText('Pending evidence practice')).toBeTruthy();
        const tally = document.querySelector('.directory-tally')!;
        expect(tally.textContent).toContain('2 practices in Berlin');
        const refine = screen.getByRole('button', { name: /Refine results/ });
        expect(refine.textContent).not.toContain('active');
        fireEvent.click(refine);
        const verified = screen.getByRole('button', { name: /verified visitor report/ });
        fireEvent.click(verified);
        expect(screen.getAllByRole('article')).toHaveLength(1);
        expect(tally.textContent).toContain('1 of 2 practices in Berlin');
        expect(refine.textContent).toContain('1 active');
        expect(screen.getByLabelText('Current query').textContent).toContain('verified=1');
        fireEvent.click(verified);
        expect(tally.textContent).toContain('2 practices in Berlin');
        expect(screen.getByLabelText('Current query').textContent).toBe('?city=Berlin');
    });
    it('filters by the recorded English evidence and restores an evidence deep link', () => {
        show('/?evidence=official_website&utm_source=local');
        expect(screen.getAllByRole('article')).toHaveLength(1);
        expect(screen.getByText('Hamburg Practice')).toBeTruthy();
        fireEvent.change(screen.getByRole('combobox', { name: 'English evidence' }), { target: { value: 'unspecified' } });
        expect(screen.getByText('Pending evidence practice')).toBeTruthy();
        expect(screen.queryByText('Hamburg Practice')).toBeNull();
        expect(screen.getByLabelText('Current query').textContent).toContain('utm_source=local');
        expect(screen.getByLabelText('Current query').textContent).toContain('evidence=unspecified');
        expect(screen.getByRole('combobox', { name: 'City', exact: true })).toBeTruthy();
    });
    it('uses a compact research option that fits a mobile evidence selector', () => {
        show('/');
        const option = screen.getByRole('option', { name: 'Directory research' }) as HTMLOptionElement;
        expect(option.value).toBe('directory_research');
    });

    it('lets users change URL-initialized filters and restores them with Back', async () => {
        show('/?city=Berlin&s=Practice');
        expect(screen.getByText('Berlin Practice')).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: 'Hamburg', exact: true }));
        expect(screen.getByText('Hamburg Practice')).toBeTruthy();
        expect(screen.getByLabelText('Current query').textContent).toContain('city=Hamburg');
        fireEvent.click(screen.getByRole('button', { name: 'History back' }));
        expect(screen.getByText('Berlin Practice')).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: 'Unfiltered URL' }));
        expect(screen.getAllByRole('article')).toHaveLength(3);
    });
    it('applies a typed postal code without loading Google Maps', () => {
        show();
        const input = screen.getByRole('textbox', { name: 'Search by location' });
        fireEvent.change(input, { target: { value: '22765' } });
        fireEvent.submit(input.closest('form')!);
        expect(screen.queryByText('Berlin Practice')).toBeNull();
        expect(screen.getByText('Hamburg Practice')).toBeTruthy();
        expect(screen.getByLabelText('Current query').textContent).toContain('where=22765');
    });
    it('puts complete reset before guide content and clears every restrictive filter', async () => {
        show('/?city=Berlin&s=missing&verified=0&mobile=1&emergency=1&lat=52.52&lng=13.405&radius=1&where=Mitte&page=4&utm_source=test');
        const reset = screen.getByRole('button', { name: 'Clear all filters' });
        const guides = screen.getByRole('region', { name: 'Essential pet guides' });
        expect(reset.compareDocumentPosition(guides) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        fireEvent.click(reset);
        await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(3));
        expect(screen.getByLabelText('Current query').textContent).toBe('?utm_source=test');
        expect(screen.getByRole('button', { name: 'Practice, government or verified visitor report' }).getAttribute('aria-pressed')).toBe('false');
        expect(screen.queryByText(/Within 1km/)).toBeNull();
    });
    it('clears an unapplied location draft as well as active filters', async () => {
        show('/?emergency=1');
        const input = screen.getByRole('textbox', { name: 'Search by location' });
        fireEvent.change(input, { target: { value: 'unapplied draft' } });
        fireEvent.click(screen.getByRole('button', { name: 'Clear all filters' }));
        await waitFor(() => expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe(''));
    });
    it('keeps an unapplied postal draft through the mobile Maps activation handoff', async () => {
        show();
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: '22765' } });
        fireEvent.click(screen.getByRole('button', { name: 'Activate location search' }));
        await screen.findByRole('button', { name: 'Use my current location' });
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('22765');
    });
});
