import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import type { Vet } from '../types/vet';
import DirectoryViewSwitch, { type DirectoryView } from '../components/vet/DirectoryViewSwitch';
import Home from './Home';

const sdk = vi.hoisted(() => ({ mounted: vi.fn(), fail: undefined as (() => void) | undefined }));
vi.mock('../data/vets.json', () => ({ default: Array.from({ length: 14 }, (_, i) => ({
    id: `compact-${i + 1}`, practice_name: `Compact Practice ${i + 1}`, city: 'Berlin', district: 'Mitte',
    address: 'Example 1', coordinates: { lat: 52.5, lng: 13.4 }, contact: {}, community_status: 'Verified',
    verification: { status: 'Verified', evidence_type: 'official_website', english_signals: [], last_scanned: '2026-01-01' },
})) }));
vi.mock('../components/GoogleMapsProvider', () => ({ default: ({ children, onError }: { children: ReactNode; onError: () => void }) => {
    sdk.mounted(); sdk.fail = onError; return <>{children}</>;
} }));
vi.mock('../components/Map', () => ({ default: ({ vets, onSelectVet }: { vets: Vet[]; onSelectVet: (vet: Vet) => void }) => <div data-testid="compact-map">
    <button onClick={() => onSelectVet(vets[11])}>Choose practice twelve</button>
</div> }));
vi.mock('../components/PlaceAutocomplete', () => ({ default: () => <div data-testid="places-widget" /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer>Footer fixture</footer> }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: ({ vet }: { vet: Vet }) => <article>{vet.practice_name}</article> }));

function Query() { return <output aria-label="Current query">{useLocation().search}</output>; }
function show(query = '?city=Berlin&page=2&utm_source=compact-test') {
    return render(<HelmetProvider><MemoryRouter initialEntries={['/' + query]}><Query /><Home /></MemoryRouter></HelmetProvider>);
}
function viewport(width: number) {
    vi.stubGlobal('matchMedia', vi.fn((query: string) => ({ matches: width >= 1280, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
}

beforeEach(() => {
    sdk.mounted.mockClear(); sdk.fail = undefined;
    vi.stubGlobal('scrollTo', vi.fn()); vi.stubGlobal('scrollY', 0);
    HTMLElement.prototype.scrollIntoView = vi.fn();
    viewport(973);
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('compact directory list/map view', () => {
    it.each([390, 768, 973, 1279])('offers a map at %spx without initially booting Google', width => {
        viewport(width); show();
        const list = screen.getByRole('button', { name: 'List', exact: true });
        const map = screen.getByRole('button', { name: 'Map', exact: true });
        expect(list.getAttribute('aria-pressed')).toBe('true');
        expect(map.getAttribute('aria-pressed')).toBe('false');
        expect(document.getElementById(list.getAttribute('aria-controls')!)).toBeTruthy();
        expect(document.getElementById(map.getAttribute('aria-controls')!)).toBeTruthy();
        expect(sdk.mounted).not.toHaveBeenCalled();
        expect(screen.queryByTestId('compact-map')).toBeNull();
    });

    it('activates the compact map without activating Places and retains the draft/query on return', async () => {
        show();
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: 'Unapplied postal draft' } });
        vi.stubGlobal('scrollY', 680);
        fireEvent.click(screen.getByRole('button', { name: 'Map', exact: true }));
        expect(await screen.findByTestId('compact-map')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Map', exact: true }).getAttribute('aria-pressed')).toBe('true');
        expect(document.querySelector('[data-directory-shell]')?.classList.contains('hidden')).toBe(true);
        expect(screen.queryByTestId('places-widget')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'List', exact: true }));
        expect(document.querySelector('[data-directory-shell]')?.classList.contains('hidden')).toBe(false);
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('Unapplied postal draft');
        expect(screen.getByLabelText('Current query').textContent).toBe('?city=Berlin&page=2&utm_source=compact-test');
        expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 680, behavior: 'instant' });
    });

    it('does not scroll to a hidden card when selecting a marker, then reveals it on returning to List', async () => {
        show('?city=Berlin&utm_source=compact-test');
        fireEvent.click(screen.getByRole('button', { name: 'Map', exact: true }));
        fireEvent.click(await screen.findByRole('button', { name: 'Choose practice twelve' }));
        const cards = [...document.querySelectorAll('[data-directory-card]')];
        expect(screen.getByLabelText('Current query').textContent).toContain('page=2');
        expect(vi.mocked(HTMLElement.prototype.scrollIntoView).mock.instances.some(node => cards.includes(node))).toBe(false);
        fireEvent.click(screen.getByRole('button', { name: 'List', exact: true }));
        await waitFor(() => expect(vi.mocked(HTMLElement.prototype.scrollIntoView).mock.instances.some(node => cards.includes(node))).toBe(true));
    });

    it('keeps the view controls and list recovery usable when Maps fails', async () => {
        show();
        fireEvent.click(screen.getByRole('button', { name: 'Map', exact: true }));
        await screen.findByTestId('compact-map');
        act(() => sdk.fail?.());
        expect(await screen.findByRole('heading', { name: 'Map unavailable' })).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: 'List', exact: true }));
        expect(document.querySelector('[data-directory-shell]')?.classList.contains('hidden')).toBe(false);
        expect(screen.getByLabelText('Current query').textContent).toContain('page=2');
        expect(screen.getAllByRole('article')).toHaveLength(4);
    });

    it('keeps keyboard focus on the Map control while the lazy provider mounts', async () => {
        show();
        const button = screen.getByRole('button', { name: 'Map', exact: true });
        button.focus();
        fireEvent.click(button);
        await screen.findByTestId('compact-map');
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Map', exact: true }));
    });

    it('does not reuse a recovered focus request during a later Maps error rerender', async () => {
        show();
        const button = screen.getByRole('button', { name: 'Map', exact: true });
        button.focus(); fireEvent.click(button);
        await screen.findByTestId('compact-map');
        (document.activeElement as HTMLElement).blur();
        expect(document.activeElement?.tagName).toBe('BODY');
        act(() => sdk.fail?.());
        await screen.findByRole('heading', { name: 'Map unavailable' });
        expect(document.activeElement?.tagName).toBe('BODY');
    });

    it('preserves focus through a loading reparent, consumes it when ready, then respects later blur', () => {
        const request = { current: 'map' as DirectoryView | null };
        const container = { current: null };
        const change = vi.fn();
        const view = render(<DirectoryViewSwitch key="loading" view="map" onChange={change}
            containerRef={container} focusRequest={request} focusReady={false} />);
        expect(document.activeElement?.textContent).toBe('Map');
        expect(request.current).toBe('map');
        view.rerender(<DirectoryViewSwitch key="ready" view="map" onChange={change}
            containerRef={container} focusRequest={request} focusReady />);
        expect(document.activeElement?.textContent).toBe('Map');
        expect(request.current).toBeNull();
        (document.activeElement as HTMLElement).blur();
        view.rerender(<DirectoryViewSwitch key="ready" view="map" onChange={vi.fn()}
            containerRef={container} focusRequest={request} focusReady />);
        expect(document.activeElement?.tagName).toBe('BODY');
    });

    it('explains empty map results instead of hiding all filter recovery', async () => {
        show('?s=not-a-practice');
        fireEvent.click(screen.getByRole('button', { name: 'Map', exact: true }));
        expect(await screen.findByText('No practices match these filters. Switch to List to change or clear them.')).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: 'List', exact: true }));
        fireEvent.click(screen.getByRole('button', { name: 'Clear all filters' }));
        expect(screen.getAllByRole('article')).toHaveLength(10);
    });

    it('retains the wide split layout and a bounded, accessible compact map area', async () => {
        viewport(1280); show();
        expect(await screen.findByTestId('compact-map')).toBeTruthy();
        expect(screen.getByRole('group', { name: 'Directory view' }).classList.contains('xl:hidden')).toBe(true);
        const map = document.querySelector('[data-directory-map]')!;
        expect(map.className).toContain('xl:sticky');
        expect(map.className).toContain('min-h-64');
        for (const name of ['List', 'Map']) {
            expect(screen.getByRole('button', { name, exact: true }).className).toContain('min-h-11');
        }
    });
});
