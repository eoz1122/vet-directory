import { useCallback } from 'react';
import { AdvancedMarker } from '@vis.gl/react-google-maps';
import type { MapPracticeGroup } from '../../utils/mapGroups';

export function PracticeMarker({ group, selected, register, onClick }: {
    group: MapPracticeGroup; selected: boolean;
    register: (key: string, marker: google.maps.marker.AdvancedMarkerElement | null) => void;
    onClick: () => void;
}) {
    const ref = useCallback((marker: google.maps.marker.AdvancedMarkerElement | null) => register(group.key, marker), [group.key, register]);
    const shared = group.vets.length > 1;
    return <AdvancedMarker ref={ref} position={group.position} onClick={onClick}
        zIndex={selected ? 1000 : undefined}
        title={shared ? `${group.vets.length} practices at this location` : `${group.vets[0].practice_name}, ${group.vets[0].city}`}>
        <div aria-hidden="true" className={`flex h-11 min-w-11 items-center justify-center rounded-full border-2 px-2 text-sm font-bold shadow-lg transition-colors ${selected ? 'bg-accent-ink border-white text-white ring-4 ring-accent/25' : shared ? 'bg-primary border-white text-white' : 'bg-white border-accent-ink text-accent-ink'}`}>
            {shared ? group.vets.length : <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m15 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M9 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4m6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4m-3 1a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9" /></svg>}
        </div>
    </AdvancedMarker>;
}
