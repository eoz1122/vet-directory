import { useCallback, useEffect, useRef, useState } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import { MarkerClusterer, type Marker } from '@googlemaps/markerclusterer';
import { PRACTICE_MAP_PADDING } from '../../utils/mapCamera';
import { mapPracticeScope, type MapPracticeGroup } from '../../utils/mapGroups';

export type OpenMapGroup = (ids: string[], zoom?: () => void) => void;

// Supercluster uses 512 units per 256 px map tile. Group pins within one 48 px marker width.
const algorithmOptions = { maxZoom: 20, radius: 2 * 48 };

/** React owns location markers; the clusterer owns only their visibility and cluster pins. */
export function usePracticeClusters(groups: MapPracticeGroup[], onOpen: OpenMapGroup, selectedId?: string) {
    const map = useMap();
    const [markers, setMarkers] = useState<Record<string, google.maps.marker.AdvancedMarkerElement>>({});
    const latest = useRef({ groups, onOpen });
    useEffect(() => { latest.current = { groups, onOpen }; }, [groups, onOpen]);
    const scope = mapPracticeScope(groups.flatMap(group => group.vets));
    const register = useCallback((key: string, marker: google.maps.marker.AdvancedMarkerElement | null) => {
        setMarkers(previous => {
            if (previous[key] === marker || (!marker && !previous[key])) return previous;
            const next = { ...previous };
            if (marker) next[key] = marker; else delete next[key];
            return next;
        });
    }, []);

    useEffect(() => {
        if (!map) return;
        const entries = latest.current.groups.flatMap(group => markers[group.key] ? [{ marker: markers[group.key], ids: group.vets.map(v => v.id) }] : []);
        if (!entries.length) return;
        const members = new Map<Marker, string[]>(entries.map(entry => [entry.marker, entry.ids]));
        const idsFor = (clusterMarkers: Marker[]) => [...new Set(clusterMarkers.flatMap(marker => members.get(marker) ?? []))];
        let active = true;
        const clusterer = new MarkerClusterer({
            map, markers: entries.map(entry => entry.marker), algorithmOptions,
            renderer: { render: cluster => {
                const ids = idsFor(cluster.markers);
                const count = ids.length;
                const selected = selectedId !== undefined && ids.includes(selectedId);
                const content = document.createElement('div');
                content.className = `flex h-12 min-w-12 items-center justify-center rounded-full border-2 border-white px-2 text-sm font-bold text-white shadow-lg ${selected ? 'bg-accent-ink ring-4 ring-accent/25' : 'bg-primary'}`;
                content.textContent = String(count);
                content.setAttribute('aria-hidden', 'true');
                return new google.maps.marker.AdvancedMarkerElement({ position: cluster.position, content, gmpClickable: true, title: `${count} practices in this area${selected ? ', includes selected practice' : ''}`, zIndex: 500 + count });
            } },
            onClusterClick: (_event, cluster) => {
                const ids = idsFor(cluster.markers);
                const bounds = cluster.bounds;
                if (active && ids.length > 1) latest.current.onOpen(ids, bounds ? () => map.fitBounds(bounds, PRACTICE_MAP_PADDING) : undefined);
            },
        });
        return () => { active = false; clusterer.setMap(null); clusterer.clearMarkers(true); };
    }, [map, markers, scope, selectedId]);
    return register;
}
