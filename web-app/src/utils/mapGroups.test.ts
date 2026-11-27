import { describe, expect, it } from 'vitest';
import type { Vet } from '../types/vet';
import { groupMapPractices, mapPracticeScope } from './mapGroups';

const vet = (id: string, lat = 52.5, lng = 13.4) => ({ id, practice_name: id, city: 'Berlin', coordinates: { lat, lng } }) as Vet;
describe('map practice grouping', () => {
    it('groups identical coordinates without merging merely nearby practices', () => {
        const groups = groupMapPractices([vet('a'), vet('b'), vet('c', 52.50001)]);
        expect(groups.map(group => group.vets.map(v => v.id))).toEqual([['a', 'b'], ['c']]);
        expect(groups[0].position).toEqual({ lat: 52.5, lng: 13.4 });
    });
    it('excludes invalid coordinates and deduplicates listing IDs', () => {
        expect(groupMapPractices([vet('a'), vet('a'), vet('zero', 0), vet('invalid', NaN)]).flatMap(group => group.vets.map(v => v.id))).toEqual(['a']);
    });
    it('keeps the scope stable across ordering but changes it for filtering or moved coordinates', () => {
        expect(mapPracticeScope([vet('a'), vet('b')])).toBe(mapPracticeScope([vet('b'), vet('a')]));
        expect(mapPracticeScope([vet('a')])).not.toBe(mapPracticeScope([vet('a'), vet('b')]));
        expect(mapPracticeScope([vet('a')])).not.toBe(mapPracticeScope([vet('a', 53)]));
    });
});
