import { describe, expect, it } from 'vitest';
import type { Vet } from '../types/vet';
import { getMapSearchTarget, isMappableCoordinates } from './mapCamera';

const vets = [
    { city: 'Cologne', district: 'Lindenthal', address: '50931 Cologne', practice_name: 'West', coordinates: { lat: 50.92, lng: 6.92 } },
    { city: 'Cologne', district: 'Deutz', address: '50679 Cologne', practice_name: 'East', coordinates: { lat: 50.95, lng: 6.99 } },
    { city: 'Bonn', district: 'Centre', address: '53111 Bonn', practice_name: 'Bonn', coordinates: { lat: 50.73, lng: 7.1 } },
] as Vet[];
const criteria = { city: 'All', where: '', location: null, radius: null };
describe('applied map search target', () => {
    it('fits the initial city deep link rather than defaulting to Germany', () => {
        const target = getMapSearchTarget({ ...criteria, city: 'Cologne' }, vets);
        expect(target.bounds).toEqual({ south: 50.92, north: 50.95, west: 6.92, east: 6.99 });
    });
    it('fits local postal/district matching without another geocoding service', () => {
        expect(getMapSearchTarget({ ...criteria, where: '50679' }, vets).center).toEqual({ lat: 50.95, lng: 6.99 });
        expect(getMapSearchTarget({ ...criteria, where: 'Lindenthal' }, vets).center).toEqual({ lat: 50.92, lng: 6.92 });
    });
    it('centres an explicit location and reserves its chosen radius', () => {
        const point = { lat: 52.52, lng: 13.405 };
        const target = getMapSearchTarget({ ...criteria, location: point, radius: 25 }, vets);
        expect(target.center).toEqual(point);
        expect(target.bounds!.north).toBeGreaterThan(point.lat);
        expect(target.bounds!.south).toBeLessThan(point.lat);
        expect(target.bounds!.east).toBeGreaterThan(point.lng);
        expect(target.bounds!.west).toBeLessThan(point.lng);
        expect(getMapSearchTarget({ ...criteria, location: point, radius: null }, vets).bounds).toBeUndefined();
    });
    it('uses the filtered pins for each refinement, even when the location remains unchanged', () => {
        const city = { ...criteria, city: 'Cologne' };
        const before = getMapSearchTarget(city, vets);
        for (const filter of [{ emergency: true }, { evidence: 'official_website' }, { mobile: true }, { verified: true }, { search: 'West' }]) {
            const next = getMapSearchTarget({ ...city, ...filter }, vets, [vets[0]]);
            expect(next.key).not.toBe(before.key);
            expect(next.center).toEqual(vets[0].coordinates);
            expect(next.bounds).toBeUndefined();
        }
    });
    it('uses the selected area when empty and restores the radius when a name is cleared', () => {
        const area = { ...criteria, location: { lat: 50.96, lng: 6.95 }, radius: 25 };
        const narrowed = getMapSearchTarget({ ...area, search: 'East' }, vets, [vets[1]]);
        expect(narrowed.center).toEqual(vets[1].coordinates);
        const cleared = getMapSearchTarget(area, vets, vets);
        expect(cleared.bounds).toEqual(getMapSearchTarget(area, vets).bounds);
        expect(cleared.key).not.toBe(narrowed.key);
        const empty = getMapSearchTarget({ ...area, search: 'Missing' }, vets, []);
        expect(empty.bounds).toEqual(cleared.bounds);
        expect(empty.key).not.toBe(cleared.key);
    });
    it('supports any catalog city, including single-coordinate cities', () => {
        expect(getMapSearchTarget({ ...criteria, city: 'Bonn' }, vets).center).toEqual({ lat: 50.73, lng: 7.1 });
        expect(getMapSearchTarget({ ...criteria, city: 'Missing' }, vets).zoom).toBe(6);
    });
    it('uses stable search keys and validates marker coordinates', () => {
        expect(getMapSearchTarget(criteria, vets).key).toBe(getMapSearchTarget(criteria, [...vets]).key);
        expect(getMapSearchTarget({ ...criteria, where: 'Deutz' }, vets).key).not.toBe(getMapSearchTarget(criteria, vets).key);
        for (const point of [{ lat: 0, lng: 0 }, { lat: NaN, lng: 13 }, { lat: 91, lng: 13 }, { lat: 52, lng: 181 }]) expect(isMappableCoordinates(point)).toBe(false);
        expect(isMappableCoordinates({ lat: 52, lng: 13 })).toBe(true);
    });
    it('keeps radius bounds valid at the dateline and poles', () => {
        for (const location of [{ lat: 89.99, lng: 179.99 }, { lat: -89.99, lng: -179.99 }]) {
            const bounds = getMapSearchTarget({ ...criteria, location, radius: 50 }, []).bounds!;
            expect(bounds.north).toBeLessThanOrEqual(90);
            expect(bounds.south).toBeGreaterThanOrEqual(-90);
            expect(bounds.east).toBeLessThanOrEqual(180);
            expect(bounds.west).toBeGreaterThanOrEqual(-180);
        }
    });
});
