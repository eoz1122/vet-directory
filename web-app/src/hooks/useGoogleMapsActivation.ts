import { useCallback, useEffect, useState } from 'react';

const DESKTOP_MAP_QUERY = '(min-width: 1280px)';

declare global {
    interface Window { __ESV_PRERENDER__?: boolean }
}

function isPrerendering() {
    return typeof window !== 'undefined' && window.__ESV_PRERENDER__ === true;
}

function shouldEnableMapsInitially() {
    if (isPrerendering() || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return false;
    }

    return window.matchMedia(DESKTOP_MAP_QUERY).matches;
}

export function useGoogleMapsActivation() {
    const [desktopMapVisible, setDesktopMapVisible] = useState(shouldEnableMapsInitially);
    const [mapsEnabled, setMapsEnabled] = useState(shouldEnableMapsInitially);
    const [placesEnabled, setPlacesEnabled] = useState(false);
    const prerendering = isPrerendering();

    useEffect(() => {
        if (prerendering || typeof window.matchMedia !== 'function') return;

        const desktopQuery = window.matchMedia(DESKTOP_MAP_QUERY);
        const enableOnDesktop = (event: MediaQueryListEvent) => {
            setDesktopMapVisible(event.matches);
            if (event.matches) setMapsEnabled(true);
        };

        desktopQuery.addEventListener('change', enableOnDesktop);
        return () => desktopQuery.removeEventListener('change', enableOnDesktop);
    }, [prerendering]);

    // Explicit Places activation also boots the shared SDK when the map is hidden.
    const enableMaps = useCallback(() => {
        if (isPrerendering()) return;
        setPlacesEnabled(true);
        setMapsEnabled(true);
    }, []);

    const enableMapView = useCallback(() => {
        if (isPrerendering()) return;
        setMapsEnabled(true);
    }, []);

    return { mapsEnabled, placesEnabled, desktopMapVisible, enableMaps, enableMapView, prerendering };
}
