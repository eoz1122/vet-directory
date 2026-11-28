import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useGoogleMapsActivation } from './useGoogleMapsActivation';

function mockMatchMedia(matches: boolean) {
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: vi.fn().mockReturnValue({
            matches,
            media: '(min-width: 768px)',
            onchange: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            addListener: vi.fn(),
            removeListener: vi.fn(),
            dispatchEvent: vi.fn(),
        }),
    });
}

describe('useGoogleMapsActivation', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it('does not load Google Maps initially on mobile, but allows explicit activation', () => {
        mockMatchMedia(false);

        const { result } = renderHook(() => useGoogleMapsActivation());

        expect(result.current.mapsEnabled).toBe(false);
        expect(result.current.desktopMapVisible).toBe(false);
        act(() => result.current.enableMaps());
        expect(result.current.mapsEnabled).toBe(true);
        expect(result.current.desktopMapVisible).toBe(false);
    });

    it('loads Google Maps immediately when the desktop map is visible', () => {
        mockMatchMedia(true);

        const { result } = renderHook(() => useGoogleMapsActivation());

        expect(result.current.mapsEnabled).toBe(true);
        expect(result.current.desktopMapVisible).toBe(true);
    });

    it('lets a compact Map request activate only the map SDK, not Places', () => {
        mockMatchMedia(false);
        const { result } = renderHook(() => useGoogleMapsActivation());
        act(() => result.current.enableMapView());
        expect(result.current.mapsEnabled).toBe(true);
        expect(result.current.placesEnabled).toBe(false);
        expect(result.current.desktopMapVisible).toBe(false);
    });

    it('uses the same xl breakpoint as the visible map instead of loading a hidden tablet map', () => {
        mockMatchMedia(false);
        renderHook(() => useGoogleMapsActivation());
        expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1280px)');
    });

    it('does not enable Places just because a desktop map is visible', () => {
        mockMatchMedia(true);
        const { result } = renderHook(() => useGoogleMapsActivation());
        expect(result.current.mapsEnabled).toBe(true);
        expect(result.current.placesEnabled).toBe(false);
        act(() => result.current.enableMaps());
        expect(result.current.placesEnabled).toBe(true);
    });

    it('never activates a provider during deterministic prerendering', () => {
        mockMatchMedia(true);
        vi.stubGlobal('__ESV_PRERENDER__', true);
        const { result } = renderHook(() => useGoogleMapsActivation());
        expect(result.current.mapsEnabled).toBe(false);
        expect(result.current.prerendering).toBe(true);
        act(() => result.current.enableMaps());
        act(() => result.current.enableMapView());
        expect(result.current.mapsEnabled).toBe(false);
        expect(result.current.placesEnabled).toBe(false);
    });

    it.each([768, 960, 1024, 1279, 1280])('matches map visibility at %spx without importing Places', width => {
        mockMatchMedia(width >= 1280);
        const { result } = renderHook(() => useGoogleMapsActivation());
        expect(result.current.mapsEnabled).toBe(width >= 1280);
        expect(result.current.placesEnabled).toBe(false);
    });

    it('updates visible map state without enabling Places on viewport changes and cleans up', () => {
        let changed: ((event: { matches: boolean }) => void) | undefined;
        const remove = vi.fn();
        vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: (_: string, callback: typeof changed) => { changed = callback; }, removeEventListener: remove })));
        const { result, unmount } = renderHook(() => useGoogleMapsActivation());
        act(() => changed?.({ matches: true }));
        expect(result.current.desktopMapVisible).toBe(true);
        expect(result.current.mapsEnabled).toBe(true);
        expect(result.current.placesEnabled).toBe(false);
        act(() => changed?.({ matches: false }));
        expect(result.current.desktopMapVisible).toBe(false);
        expect(result.current.placesEnabled).toBe(false);
        unmount();
        expect(remove).toHaveBeenCalledWith('change', changed);
    });
});
