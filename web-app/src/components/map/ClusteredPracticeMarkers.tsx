import type { Vet } from '../../types/vet';
import type { MapPracticeGroup } from '../../utils/mapGroups';
import { PracticeMarker } from './PracticeMarker';
import { usePracticeClusters, type OpenMapGroup } from './usePracticeClusters';

export function ClusteredPracticeMarkers({ groups, selectedVet, onSelect, onOpen }: {
    groups: MapPracticeGroup[]; selectedVet: Vet | null; onSelect: (vet: Vet) => void; onOpen: OpenMapGroup;
}) {
    const register = usePracticeClusters(groups, onOpen, selectedVet?.id);
    return groups.map(group => <PracticeMarker key={group.key} group={group} register={register}
        selected={group.vets.some(vet => vet.id === selectedVet?.id)}
        onClick={() => group.vets.length > 1 ? onOpen(group.vets.map(vet => vet.id)) : onSelect(group.vets[0])} />);
}
