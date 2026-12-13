import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Map as GoogleMap, InfoWindow } from '@vis.gl/react-google-maps';
import { trackMapPinClick } from '../utils/analytics';
import type { Vet } from '../types/vet';
import { DirectoryMapToolbar } from './map/DirectoryMapToolbar';
import { MapCameraController } from './map/MapCameraController';
import { MapPracticeDetails } from './map/MapPracticeDetails';
import { ClusteredPracticeMarkers } from './map/ClusteredPracticeMarkers';
import { MapPracticePicker } from './map/MapPracticePicker';
import { groupMapPractices, mapPracticeScope } from '../utils/mapGroups';
import { getMapSearchTarget, hasPracticeLocation, type MapSearchTarget } from '../utils/mapCamera';

interface MapProps {
    vets: Vet[]; selectedCity: string; searchTarget?: MapSearchTarget; selectionRevision?: number;
    selectedVet: Vet | null; onSelectVet: (vet: Vet | null) => void;
}
interface PickerState {
    ids: string[]; scope: string; selectionKey: string; zoom?: () => void; trigger: HTMLElement | null;
}
export default function AppMap({ vets, selectedCity, selectedVet, onSelectVet, searchTarget, selectionRevision = 0 }: MapProps) {
    const target = searchTarget ?? getMapSearchTarget({ city: selectedCity, where: '', location: null, radius: null }, vets);
    const groups = groupMapPractices(vets);
    const validVets = groups.flatMap(group => group.vets);
    const scope = mapPracticeScope(validVets);
    const selectionKey = `${selectedVet?.id ?? ''}:${selectionRevision}`;
    const [picker, setPicker] = useState<PickerState | null>(null);
    const container = useRef<HTMLDivElement>(null);
    const visiblePicker = picker?.scope === scope && picker.selectionKey === selectionKey ? picker : null;
    useLayoutEffect(() => {
        const root = container.current;
        if (!root || !visiblePicker) return;
        // Maps can open the picker during touchend. Stop the browser's follow-up click
        // from landing on the practice that just appeared under the user's finger.
        const preventTapThrough = (event: TouchEvent) => {
            if (event.cancelable && event.target instanceof Element && event.target.closest('gmp-advanced-marker')) {
                event.preventDefault();
            }
        };
        root.addEventListener('touchend', preventTapThrough, { capture: true, passive: false });
        return () => root.removeEventListener('touchend', preventTapThrough, true);
    }, [visiblePicker]);
    useEffect(() => {
        if (picker && (picker.scope !== scope || picker.selectionKey !== selectionKey)) {
            queueMicrotask(() => setPicker(current => current === picker ? null : current));
        }
    }, [picker, scope, selectionKey]);
    const pickerVets = visiblePicker ? validVets.filter(vet => visiblePicker.ids.includes(vet.id)) : [];
    const openGroup = (ids: string[], zoom?: () => void) => setPicker({ ids, zoom, scope, selectionKey, trigger: document.activeElement instanceof HTMLElement ? document.activeElement : null });
    const closePicker = () => {
        setPicker(null);
        const trigger = visiblePicker?.trigger;
        if (trigger?.isConnected && trigger !== document.body) trigger.focus({ preventScroll: true });
        else container.current?.focus({ preventScroll: true });
    };
    const select = (vet: Vet) => {
        if (visiblePicker) container.current?.focus({ preventScroll: true });
        setPicker(null); trackMapPinClick(vet.id, vet.city); onSelectVet(vet);
    };

    return <div ref={container} tabIndex={-1} aria-label={`Practice map and location picker${selectedVet ? `, selected ${selectedVet.practice_name}` : ''}`} className="relative flex h-full w-full flex-col">
        <DirectoryMapToolbar title={selectedCity === 'All' ? 'Germany' : selectedCity} target={target} />
        <div className="min-h-0 flex-1">
        <GoogleMap mapId="bf9e34e7" defaultCenter={target.center} defaultZoom={target.zoom}
            gestureHandling="cooperative" disableDefaultUI={false} className="h-full w-full"
            onClick={() => { setPicker(null); onSelectVet(null); }}>
            <MapCameraController target={target} selectedVet={selectedVet} selectionRevision={selectionRevision} />
            <ClusteredPracticeMarkers groups={groups} selectedVet={selectedVet} onSelect={select} onOpen={openGroup} />
            {!visiblePicker && selectedVet && hasPracticeLocation(selectedVet) && validVets.some(vet => vet.id === selectedVet.id) && <InfoWindow shouldFocus position={selectedVet.coordinates} onCloseClick={() => onSelectVet(null)}>
                <MapPracticeDetails vet={selectedVet} />
            </InfoWindow>}
        </GoogleMap>
        </div>
        {visiblePicker && pickerVets.length > 1 && <MapPracticePicker key={`${scope}:${visiblePicker.ids.join(',')}`} vets={pickerVets} area={Boolean(visiblePicker.zoom)}
            onSelect={select} onClose={closePicker} onZoom={visiblePicker.zoom ? () => { visiblePicker.zoom?.(); closePicker(); } : undefined} />}
    </div>;
}
