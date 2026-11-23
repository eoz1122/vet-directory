import { useEffect, useRef } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import type { Vet } from '../../types/vet';
import { isMappableCoordinates, type MapSearchTarget } from '../../utils/mapCamera';

export function MapCameraController({ target, selectedVet, selectionRevision }: {
    target: MapSearchTarget; selectedVet: Vet | null; selectionRevision: number;
}) {
    const map = useMap();
    const applied = useRef<{ map: typeof map; searchKey: string; selectionKey: string | null } | null>(null);
    const selectionKey = selectedVet ? `${selectedVet.id}:${selectionRevision}` : null;
    useEffect(() => {
        if (!map) return;
        const previous = applied.current;
        const newMap = previous?.map !== map;
        const newSearch = previous?.searchKey !== target.key;
        const newSelection = previous?.selectionKey !== selectionKey;
        if (selectedVet && isMappableCoordinates(selectedVet.coordinates) && (newMap || (!newSearch && newSelection))) {
            map.panTo(selectedVet.coordinates);
            map.setZoom(15);
        } else if (newMap || newSearch) {
            if (target.bounds) map.fitBounds(target.bounds, 32);
            else map.moveCamera({ center: target.center, zoom: target.zoom });
        }
        applied.current = { map, searchKey: target.key, selectionKey };
    }, [map, target, selectedVet, selectionKey]);
    return null;
}
