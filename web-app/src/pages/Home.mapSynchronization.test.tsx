import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Vet } from '../types/vet';
import Home from './Home';

vi.mock('../data/vets.json', () => ({ default: Array.from({ length: 14 }, (_, i) => ({
    id: `vet-${i + 1}`, practice_name: `Clinic ${i + 1}`, city: i < 12 ? 'Berlin' : 'Hamburg', district: 'Centre', address: `Example ${i + 1}`,
    coordinates: { lat: 52.5 + i / 1000, lng: 13.4 }, contact: {}, community_status: 'Verified', verification: { status: 'Verified', evidence_type: 'official_website', english_signals: [], last_scanned: '' },
})) }));
vi.mock('../hooks/useGoogleMapsActivation', () => ({ useGoogleMapsActivation: () => ({ mapsEnabled: true, placesEnabled: false, desktopMapVisible: true, enableMaps: vi.fn() }) }));
vi.mock('../components/GoogleMapsProvider', () => ({ default: ({ children }: { children: ReactNode }) => <>{children}</> }));
vi.mock('@vis.gl/react-google-maps', () => ({ useMapsLibrary: () => null }));
vi.mock('../components/Footer', () => ({ default: () => null }));
vi.mock('../components/Map', () => ({ default: ({ vets, selectedVet, onSelectVet }: { vets: Vet[]; selectedVet: Vet | null; onSelectVet: (vet: Vet | null) => void }) => <div>
    <output aria-label="Selected marker">{selectedVet?.id ?? 'none'}</output>
    {vets.map(vet => <button key={vet.id} onClick={() => onSelectVet(vet)}>Select marker {vet.id}</button>)}
</div> }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: ({ vet, isSelected }: { vet: Vet; isSelected: boolean }) => <article aria-label={vet.practice_name} data-selected={isSelected}>{vet.practice_name}</article> }));
function Query() { return <output aria-label="Query">{useLocation().search}</output>; }
function show(url = '/?city=Berlin&utm_source=test') { return render(<HelmetProvider><MemoryRouter initialEntries={[url]}><Query /><Home /></MemoryRouter></HelmetProvider>); }

describe('directory map/list handoff', () => {
    beforeEach(() => { window.scrollTo = vi.fn(); HTMLElement.prototype.scrollTo = vi.fn(); HTMLElement.prototype.scrollIntoView = vi.fn(); });
    it('reveals new results after explicit pagination without an inner scroll reset', async () => {
        show();
        fireEvent.click(screen.getByRole('button', { name: 'Next →' }));
        expect(await screen.findByRole('article', { name: 'Clinic 12' })).toBeTruthy();
        const results = document.querySelector('[data-directory-results]');
        expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled();
        expect(vi.mocked(HTMLElement.prototype.scrollIntoView).mock.instances).toContain(results);
        expect(HTMLElement.prototype.scrollTo).not.toHaveBeenCalled();
    });
    it('reveals the off-page marker card and preserves applied URL filters', async () => {
        show();
        fireEvent.click(await screen.findByRole('button', { name: 'Select marker vet-12' }));
        expect(await screen.findByRole('article', { name: 'Clinic 12' })).toBeTruthy();
        expect(screen.queryByRole('article', { name: 'Clinic 1', exact: true })).toBeNull();
        expect(screen.getByLabelText('Query').textContent).toContain('page=2');
        expect(screen.getByLabelText('Query').textContent).toContain('city=Berlin');
        expect(screen.getByLabelText('Query').textContent).toContain('utm_source=test');
        await waitFor(() => expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled());
        expect(screen.getByRole('article', { name: 'Clinic 12' }).getAttribute('data-selected')).toBe('true');
    });
    it('never leaves an info window selected after filtering away its practice', async () => {
        show();
        fireEvent.click(await screen.findByRole('button', { name: 'Select marker vet-2' }));
        expect(screen.getByLabelText('Selected marker').textContent).toBe('vet-2');
        fireEvent.change(screen.getByRole('textbox', { name: 'Practice or place' }), { target: { value: 'Clinic 9' } });
        await waitFor(() => expect(screen.getByLabelText('Selected marker').textContent).toBe('none'));
        expect(screen.getAllByRole('article')).toHaveLength(1);
    });
    it('does not force-scroll the selected card when editing an unapplied location draft', async () => {
        show('/?city=Berlin&lat=52.5&lng=13.4&radius=25');
        fireEvent.click(await screen.findByRole('button', { name: 'Select marker vet-2' }));
        await waitFor(() => expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledTimes(1));
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: 'Unapplied draft' } });
        expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledTimes(1);
    });
});
