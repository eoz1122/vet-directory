import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import Home from './Home';

const provider = vi.hoisted(() => vi.fn());
vi.mock('../data/vets.json', () => ({ default: [{ id: 'test-one', practice_name: 'SDK Loading Test Practice', city: 'Berlin', district: 'Mitte', address: 'Example 1', coordinates: { lat: 52.5, lng: 13.4 }, contact: {}, community_status: 'Verified', verification: { status: 'Verified', evidence_type: 'official_website', english_signals: [], last_scanned: '2026-01-01' } }] }));
vi.mock('../components/GoogleMapsProvider', () => ({ default: ({ children }: { children: ReactNode }) => { provider(); return <>{children}</>; } }));
vi.mock('../components/Map', () => ({ default: () => <div data-testid="interactive-map">Map fixture</div> }));
vi.mock('../components/PlaceAutocomplete', () => ({ default: ({ draftValue, onDraftChange }: { draftValue: string; onDraftChange: (value: string) => void }) => <input aria-label="SDK location draft" value={draftValue} onChange={event => onDraftChange(event.target.value)} /> }));
vi.mock('../components/Footer', () => ({ default: () => null }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: () => <article>SDK Loading Test Practice</article> }));

function Query() { return <output aria-label="Current query">{useLocation().search}</output>; }
function show() { return render(<HelmetProvider><MemoryRouter initialEntries={['/?city=Berlin']}><Query /><Home /></MemoryRouter></HelmetProvider>); }
function viewport(width: number) {
    vi.stubGlobal('matchMedia', vi.fn((query: string) => ({ matches: width >= 1280, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
}

describe('Home provider activation boundaries', () => {
    beforeEach(() => { provider.mockClear(); vi.stubGlobal('scrollTo', vi.fn()); });
    afterEach(() => vi.unstubAllGlobals());

    it.each([768, 960, 1024, 1279])('does not mount a hidden provider or Places at %spx', width => {
        viewport(width);
        show();
        expect(screen.getByRole('article')).toBeTruthy();
        expect(provider).not.toHaveBeenCalled();
        expect(screen.queryByTestId('interactive-map')).toBeNull();
        expect(screen.queryByRole('textbox', { name: 'SDK location draft' })).toBeNull();
    });

    it('uses a visible desktop map without mounting the Places field automatically', async () => {
        viewport(1280);
        show();
        expect(await screen.findByTestId('interactive-map')).toBeTruthy();
        expect(provider).toHaveBeenCalled();
        expect(screen.queryByRole('textbox', { name: 'SDK location draft' })).toBeNull();
        expect(screen.getByRole('textbox', { name: 'Search by location' })).toBeTruthy();
    });

    it('keeps a controlled location draft and URL through explicit mobile activation', async () => {
        viewport(390);
        show();
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: '10115' } });
        expect(provider).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole('button', { name: 'Activate location search' }));
        const field = await screen.findByRole('textbox', { name: 'SDK location draft' });
        expect((field as HTMLInputElement).value).toBe('10115');
        expect(screen.getByLabelText('Current query').textContent).toBe('?city=Berlin');
        expect(screen.queryByTestId('interactive-map')).toBeNull();
    });

    it('prerenders real cards and reserved native search without an SDK or loading skeleton', async () => {
        viewport(1280);
        vi.stubGlobal('__ESV_PRERENDER__', true);
        const { container } = show();
        await waitFor(() => expect(screen.getByRole('article')).toBeTruthy());
        expect(provider).not.toHaveBeenCalled();
        expect(screen.queryByTestId('interactive-map')).toBeNull();
        expect(screen.getByRole('textbox', { name: 'Search by location' })).toBeTruthy();
        expect(container.querySelector('[data-directory-search]')?.className).toContain('min-h-12');
        expect(container.querySelector('[data-prerender-map]')).not.toBeNull();
        expect(container.querySelector('gmp-place-autocomplete')).toBeNull();
        expect(screen.queryByText(/Loading location search/)).toBeNull();
    });
});
