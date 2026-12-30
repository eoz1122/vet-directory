import type { Vet } from '../types/vet';
import { matchDirectoryLocation, type LocationPoint, type readDirectoryFilters } from './directoryFilters';

export type MapBounds = { north: number; south: number; east: number; west: number };
export type MapSearchTarget = { key: string; center: LocationPoint; zoom: number; bounds?: MapBounds };
type DirectoryFilters = ReturnType<typeof readDirectoryFilters>;
type SearchCriteria = Pick<DirectoryFilters, 'city' | 'where' | 'location' | 'radius'>
    & Partial<Pick<DirectoryFilters, 'search' | 'evidence' | 'verified' | 'mobile' | 'emergency'>>;
export const GERMANY_CAMERA = { center: { lat: 51.1657, lng: 10.4515 }, zoom: 6 };
// Google reserves 50 px at the top for map types and on the right for camera controls.
// A 48 px marker extends above its anchor and 24 px to either side. Leave an 8 px gap.
export const PRACTICE_MAP_PADDING = { top: 50 + 48 + 8, right: 50 + 24 + 8, bottom: 32, left: 32 };

function isFinitePoint(point?: LocationPoint | null): point is LocationPoint {
    return Boolean(point && Number.isFinite(point.lat) && Number.isFinite(point.lng)
        && Math.abs(point.lat) <= 90 && Math.abs(point.lng) <= 180);
}

export function isMappableCoordinates(point?: LocationPoint | null): point is LocationPoint {
    return isFinitePoint(point) && point.lat !== 0 && point.lng !== 0;
}

export function hasPracticeLocation(vet: Vet): vet is Vet & { coordinates: LocationPoint } {
    return !vet.home_visits_only && isMappableCoordinates(vet.coordinates);
}

function radiusBounds(point: LocationPoint, radius: number): MapBounds {
    const angle = radius / 6371;
    const degrees = angle * 180 / Math.PI;
    const polar = Math.abs(point.lat) + degrees >= 90;
    const delta = polar ? 180 : Math.asin(Math.min(1, Math.sin(angle) / Math.cos(point.lat * Math.PI / 180))) * 180 / Math.PI;
    const wrap = (longitude: number) => ((longitude + 540) % 360) - 180;
    return {
        north: Math.min(90, point.lat + degrees), south: Math.max(-90, point.lat - degrees),
        west: polar ? -180 : wrap(point.lng - delta), east: polar ? 180 : wrap(point.lng + delta),
    };
}

/** Frame every matching pin. Pagination, selection and unsubmitted edits leave the camera alone. */
export function getMapSearchTarget(criteria: SearchCriteria, vets: readonly Vet[], matches: readonly Vet[] = []): MapSearchTarget {
    const { city, where, location, radius, search = '', evidence = '', verified = false, mobile = false, emergency = false } = criteria;
    const key = JSON.stringify([city, where, location?.lat, location?.lng, radius, search, evidence, verified, mobile, emergency]);
    if (search || evidence || verified || mobile || emergency) {
        const points = matches.filter(hasPracticeLocation).map(vet => vet.coordinates);
        if (points.length) return framePins(key, points);
    }
    // With no matching pins, keep the selected geography as the fallback for Reset.
    if (isFinitePoint(location)) {
        return { key, center: location, zoom: 12,
            ...(radius && Number.isFinite(radius) && radius > 0 && radius <= 50 ? { bounds: radiusBounds(location, radius) } : {}),
        };
    }
    const points = city !== 'All' || where ? vets.filter(hasPracticeLocation).filter(vet =>
        (city === 'All' || vet.city === city) && matchDirectoryLocation(vet, where)
    ).map(vet => vet.coordinates) : [];
    return framePins(key, points);
}

function framePins(key: string, points: LocationPoint[]): MapSearchTarget {
    if (!points.length) return { key, ...GERMANY_CAMERA };
    const north = Math.max(...points.map(point => point.lat));
    const south = Math.min(...points.map(point => point.lat));
    const east = Math.max(...points.map(point => point.lng));
    const west = Math.min(...points.map(point => point.lng));
    const center = { lat: (north + south) / 2, lng: (east + west) / 2 };
    return { key, center, zoom: 12, ...(north !== south || east !== west ? { bounds: { north, south, east, west } } : {}) };
}
