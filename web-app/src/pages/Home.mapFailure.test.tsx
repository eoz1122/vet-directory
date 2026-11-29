import { useEffect, type ReactNode } from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Home from './Home';

const failure = vi.hoisted(() => ({ kind: 'none' as 'none' | 'render' | 'effect' | 'cleanup' | 'places', trigger: undefined as (() => void) | undefined }));
vi.mock('../data/vets.json', () => ({ default: Array.from({ length: 14 }, (_, index) => ({
    id: `clinic-${index}`, practice_name: `Example clinic ${index + 1}`, city: index < 12 ? 'Berlin' : 'Hamburg',
    district: 'Mitte', address: 'Example Street 1, 10115', coordinates: { lat: 52.5, lng: 13.4 },
    contact: {}, community_status: 'Verified', verification: { status: 'Verified', evidence_type: 'official_website', english_signals: [] },
})) }));
vi.mock('../hooks/useGoogleMapsActivation', () => ({ useGoogleMapsActivation: () => ({ mapsEnabled: true, placesEnabled: true, desktopMapVisible: true, enableMaps: vi.fn() }) }));
vi.mock('../components/GoogleMapsProvider', () => ({ default: ({ children, onError }: { children: ReactNode; onError: () => void }) => {
    failure.trigger = onError;
    return <>{children}</>;
} }));
vi.mock('@vis.gl/react-google-maps', () => ({ useMapsLibrary: () => {
    if (failure.kind === 'places') throw new Error('PRIVATE_PLACES_DIAGNOSTIC');
    return null;
} }));
vi.mock('../components/Map', () => ({ default: function MockMap() {
    useEffect(() => {
        if (failure.kind === 'effect') throw new Error('PRIVATE_MARKER_DIAGNOSTIC');
        return () => { if (failure.kind === 'cleanup') throw new Error('PRIVATE_MARKER_CLEANUP'); };
    }, []);
    if (failure.kind === 'render') throw new Error('PRIVATE_MAP_DIAGNOSTIC');
    return <div>Healthy map fixture</div>;
} }));
vi.mock('../components/Footer', () => ({ default: () => <input aria-label="Unaffected footer draft" /> }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: ({ vet }: { vet: { practice_name: string } }) => <article aria-label={vet.practice_name}>{vet.practice_name}</article> }));

function Query() { return <output aria-label="Applied query">{useLocation().search}</output>; }
function show() {
    return render(<HelmetProvider><MemoryRouter initialEntries={['/?city=Berlin&page=2&utm_source=test']}><Query /><Home /></MemoryRouter></HelmetProvider>);
}

beforeEach(() => {
    failure.kind = 'none'; failure.trigger = undefined;
    vi.stubGlobal('scrollTo', vi.fn());
    vi.stubGlobal('scrollY', 0);
    HTMLElement.prototype.scrollTo = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('directory survives optional Maps failures', () => {
    it.each(['render', 'effect'] as const)('contains a map %s exception and keeps native search usable', async (kind) => {
        failure.kind = kind;
        show();
        expect(await screen.findByRole('heading', { name: 'Map unavailable' })).toBeTruthy();
        expect(screen.getByRole('heading', { name: 'Find an English-Speaking Vet in Germany' })).toBeTruthy();
        expect(screen.getAllByRole('article')).toHaveLength(2);
        expect(screen.getByLabelText('Applied query').textContent).toContain('page=2');
        expect(document.body.textContent).not.toContain('PRIVATE_');
        const input = screen.getByRole('textbox', { name: 'Search by location' });
        fireEvent.change(input, { target: { value: 'Hamburg' } });
        fireEvent.submit(input.closest('form')!);
        expect(await screen.findByRole('article', { name: 'Example clinic 13' })).toBeTruthy();
        expect(screen.getByLabelText('Applied query').textContent).toContain('city=Hamburg');
        expect(screen.getByLabelText('Applied query').textContent).toContain('utm_source=test');
    });

    it.each(['none', 'cleanup', 'places'] as const)('retains list nodes, scroll, focus and drafts after %s failure', async (kind) => {
        const view = show();
        await screen.findByText('Healthy map fixture');
        const list = document.querySelector<HTMLElement>('[data-directory-shell]')!;
        window.scrollY = 430;
        fireEvent.scroll(window);
        const footer = screen.getByRole('textbox', { name: 'Unaffected footer draft' });
        fireEvent.change(footer, { target: { value: 'Keep this draft' } });
        const input = screen.getByRole('textbox', { name: 'Search by location' });
        fireEvent.change(input, { target: { value: 'Unapplied postal draft' } });
        footer.focus();
        failure.kind = kind;
        if (kind === 'places') view.rerender(<HelmetProvider><MemoryRouter initialEntries={['/?city=Berlin&page=2&utm_source=test']}><Query /><Home /></MemoryRouter></HelmetProvider>);
        else act(() => failure.trigger?.());
        await waitFor(() => expect(screen.getByRole('heading', { name: 'Map unavailable' })).toBeTruthy());
        expect(document.querySelector('[data-directory-shell]')).toBe(list);
        expect(window.scrollY).toBe(430);
        expect(screen.getByRole('textbox', { name: 'Unaffected footer draft' })).toBe(footer);
        expect((footer as HTMLInputElement).value).toBe('Keep this draft');
        expect(document.activeElement).toBe(footer);
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('Unapplied postal draft');
        expect(screen.getByLabelText('Applied query').textContent).toBe('?city=Berlin&page=2&utm_source=test');
        expect(document.body.textContent).not.toContain('PRIVATE_');
    });

    it('does not overwrite or delete an existing SDK authentication callback', async () => {
        const sdkWindow = window as Window & { gm_authFailure?: () => void };
        const sdkCallback = vi.fn();
        sdkWindow.gm_authFailure = sdkCallback;
        try {
            const view = show();
            await screen.findByText('Healthy map fixture');
            expect(sdkWindow.gm_authFailure).toBe(sdkCallback);
            view.unmount();
            expect(sdkWindow.gm_authFailure).toBe(sdkCallback);
        } finally { delete sdkWindow.gm_authFailure; }
    });
});
