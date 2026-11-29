import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Home from './Home';

vi.mock('../data/vets.json', () => ({ default: Array.from({ length: 14 }, (_, i) => ({
    id: `scroll-vet-${i}`, practice_name: `Scroll Clinic ${i}`, city: 'Berlin', district: '', address: 'Example 1',
    coordinates: { lat: 52.5, lng: 13.4 }, contact: {}, community_status: 'Verified',
    verification: { status: 'Verified', last_scanned: '', english_signals: [] },
})) }));
vi.mock('../hooks/useGoogleMapsActivation', () => ({ useGoogleMapsActivation: () => ({ mapsEnabled: false, placesEnabled: false, desktopMapVisible: false, enableMaps: vi.fn() }) }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/vet/VetFilters', () => ({ VetFilters: () => null }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: () => <article /> }));

function Back() { const navigate = useNavigate(); return <button onClick={() => navigate(-1)}>Back to directory</button>; }
function Directory() { return <><output aria-label="Query">{useLocation().search}</output><Home /></>; }
const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');
const originalScrollTo = window.scrollTo;
beforeEach(() => {
    Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 0 });
    window.scrollTo = vi.fn((options?: ScrollToOptions | number) => { window.scrollY = typeof options === 'number' ? options : options?.top ?? 0; }) as typeof window.scrollTo;
    HTMLElement.prototype.scrollTo = vi.fn();
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => {
    vi.unstubAllGlobals(); window.scrollTo = originalScrollTo;
    if (originalScrollY) Object.defineProperty(window, 'scrollY', originalScrollY);
});

describe('homepage document scroll history', () => {
    it('restores the page offset and applied filters after leaving and returning on desktop', async () => {
        render(<HelmetProvider><MemoryRouter initialEntries={[{ pathname: '/', search: '?city=Berlin&utm_source=scroll-test', key: 'home-document-offset' }]}>
            <Routes><Route path="/" element={<Directory />} /><Route path="/contact" element={<Back />} /></Routes>
        </MemoryRouter></HelmetProvider>);
        window.scrollY = 900; fireEvent.scroll(window);
        fireEvent.click(screen.getByRole('link', { name: 'Contact' }));
        window.scrollY = 0;
        fireEvent.click(screen.getByRole('button', { name: 'Back to directory' }));
        await waitFor(() => expect(window.scrollY).toBe(900));
        expect(screen.getByLabelText('Query').textContent).toBe('?city=Berlin&utm_source=scroll-test');
        expect(HTMLElement.prototype.scrollTo).not.toHaveBeenCalled();
    });
});
