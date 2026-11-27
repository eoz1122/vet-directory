import { afterEach, describe, expect, it, vi } from 'vitest';
import { SuperClusterAlgorithm, type Marker } from '@googlemaps/markerclusterer';
import { groupMapPractices } from './mapGroups';
import type { Vet } from '../types/vet';

class Point {
    private latitude: number; private longitude: number;
    constructor(lat: number | { lat: number; lng: number }, lng?: number) { this.latitude = typeof lat === 'number' ? lat : lat.lat; this.longitude = typeof lat === 'number' ? lng! : lat.lng; }
    lat() { return this.latitude; } lng() { return this.longitude; }
}
class Pin { constructor(public position: { lat: number; lng: number }) {} }
afterEach(() => vi.unstubAllGlobals());
describe('real Google clustering algorithm with isolated Maps primitives', () => {
    it('consolidates a Germany-wide view, splits on district zoom and collapses again', () => {
        vi.stubGlobal('google', { maps: { LatLng: Point, marker: { AdvancedMarkerElement: Pin } } });
        const algorithm = new SuperClusterAlgorithm({ maxZoom: 20 });
        const vets = ['a', 'b', 'c'].map((id, index) => ({ id, coordinates: { lat: 52.5 + index * 0.001, lng: 13.4 } }) as Vet);
        const markers = groupMapPractices(vets).map(group => new Pin(group.position)) as unknown as Marker[];
        const calculate = (zoom: number, subset = markers) => algorithm.calculate({ markers: subset, map: { getZoom: () => zoom } as google.maps.Map, mapCanvasProjection: {} as google.maps.MapCanvasProjection }).clusters;
        expect(calculate(6)).toHaveLength(1);
        expect(calculate(19)).toHaveLength(3);
        expect(calculate(6)).toHaveLength(1);
        expect(calculate(6, markers.slice(0, 1))[0].markers).toHaveLength(1);
    });
});
