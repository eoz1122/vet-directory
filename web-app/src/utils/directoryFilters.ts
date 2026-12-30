import { evidenceFilter } from './directoryEvidence';
import type { Vet } from '../types/vet';

export const DIRECTORY_FILTER_KEYS = ['city', 's', 'q', 'verified', 'mobile', 'emergency', 'lat', 'lng', 'radius', 'where', 'page', 'district', 'evidence'] as const;
export const DIRECTORY_RADII = [1, 3, 5, 10, 25, 50];
export type LocationPoint = { lat: number; lng: number };
export type DirectoryPatch = Record<string, string | number | null>;
const fold = (value: string) => value.trim().toLocaleLowerCase('de').normalize('NFD').replace(/\p{Diacritic}/gu, '');
const aliases: Record<string, string> = { koln: 'Cologne', koeln: 'Cologne', munchen: 'Munich', muenchen: 'Munich', nurnberg: 'Nuremberg', nuernberg: 'Nuremberg', frankfurtammain: 'Frankfurt' };

export function isOnlineOnly(vet: Vet): boolean {
    return Boolean(vet.verification.english_signals?.some(signal => /^digital-only service\b/i.test(signal.trim())));
}

export function isMobileService(vet: Vet): boolean {
    return Boolean(vet.home_visits_only || vet.address?.includes('Mobile Service') ||
        vet.address?.includes('Home Visits') || vet.address === 'Unknown');
}

export function resolveDirectoryCity(value: string, cities: readonly string[]): string | null {
    const normalized = fold(value);
    const canonical = aliases[normalized.replace(/\s+/g, '')] ?? value;
    return cities.find(city => fold(city) === fold(canonical)) ?? null;
}

export function isDirectoryOnlyEvidence(value: string | null) {
    return value === 'unspecified' || value === 'directory_research';
}

export function cityFilterPatch(city: string): DirectoryPatch {
    return { city: city === 'All' ? null : city, lat: null, lng: null, radius: null, where: null };
}

export function evidenceFilterPatch(evidence: string): DirectoryPatch {
    return { evidence: evidence === 'all' ? null : evidence, ...(isDirectoryOnlyEvidence(evidence) ? { verified: null } : {}) };
}

export function readDirectoryFilters(params: URLSearchParams, cities: readonly string[]) {
    const lat = params.get('lat');
    const lng = params.get('lng');
    const location = lat?.trim() && lng?.trim() && Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))
        && Math.abs(Number(lat)) <= 90 && Math.abs(Number(lng)) <= 180
        ? { lat: Number(lat), lng: Number(lng) } : null;
    const radius = Number(params.get('radius'));
    const page = Number(params.get('page'));
    return {
        city: resolveDirectoryCity(params.get('city') ?? '', cities) ?? 'All',
        evidence: evidenceFilter(params.get('evidence')),
        search: (params.get('s') ?? params.get('q') ?? '').slice(0, 200),
        where: (params.get('where') ?? '').slice(0, 200),
        verified: !isDirectoryOnlyEvidence(params.get('evidence')) && params.get('verified') === '1',
        mobile: params.get('mobile') === '1', emergency: params.get('emergency') === '1',
        location, radius: location && DIRECTORY_RADII.includes(radius) ? radius : null,
        page: Number.isSafeInteger(page) && page >= 1 && page <= 10000 ? page : 1,
    };
}

export function patchDirectoryParams(params: URLSearchParams, patch: DirectoryPatch, reset = false) {
    const next = new URLSearchParams(params);
    if (reset) DIRECTORY_FILTER_KEYS.forEach(key => next.delete(key));
    else {
        if (!Object.hasOwn(patch, 'page')) next.delete('page');
        if (Object.hasOwn(patch, 's')) next.delete('q');
    }
    Object.entries(patch).forEach(([key, value]) => {
        if (value === null || value === '') next.delete(key);
        else next.set(key, ['s', 'q', 'where'].includes(key) ? String(value).slice(0, 200) : String(value));
    });
    return next;
}

export function matchDirectoryLocation(vet: Pick<Vet, 'city' | 'district' | 'address' | 'practice_name'>, text: string) {
    const term = fold(text);
    return !term || [vet.city, vet.district, vet.address, vet.practice_name].some(value => fold(value ?? '').includes(term));
}
