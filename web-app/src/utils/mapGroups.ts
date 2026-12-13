import type { Vet } from '../types/vet';
import { hasPracticeLocation } from './mapCamera';

export interface MapPracticeGroup { key: string; position: NonNullable<Vet['coordinates']>; vets: Vet[] }
export function groupMapPractices(vets: readonly Vet[]): MapPracticeGroup[] {
    const groups = new Map<string, MapPracticeGroup>();
    const seen = new Set<string>();
    for (const vet of vets) {
        if (seen.has(vet.id) || !hasPracticeLocation(vet)) continue;
        seen.add(vet.id);
        const key = `${vet.coordinates.lat}:${vet.coordinates.lng}`;
        const group = groups.get(key) ?? { key, position: vet.coordinates, vets: [] };
        group.vets.push(vet); groups.set(key, group);
    }
    return [...groups.values()];
}
export function mapPracticeScope(vets: readonly Vet[]): string {
    return JSON.stringify(vets.filter(hasPracticeLocation).map(v => [v.id, v.coordinates.lat, v.coordinates.lng]).sort((a, b) => String(a[0]).localeCompare(String(b[0]))));
}
