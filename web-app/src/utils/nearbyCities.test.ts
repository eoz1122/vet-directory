import { describe, expect, it } from 'vitest';

import vetsData from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from './activeVets';
import { isMobileService } from './directoryFilters';
import { hasPracticeLocation } from './mapCamera';
import { buildCityPages } from './cityPageData';
import { slugify } from './url';

const getNearbyCities = (city: string, records: Vet[]) =>
    buildCityPages(records).get(slugify(city))?.nearbyCities ?? [];

const makeVet = (
    id: string,
    city: string,
    lat: number,
    lng: number,
    overrides: Partial<Vet> = {},
): Vet => ({
    id,
    practice_name: `${city} Practice`,
    city,
    district: 'Unknown',
    address: `${city} 1`,
    coordinates: { lat, lng },
    contact: { website: 'https://example.org', phone: null },
    verification: {
        status: 'Verified',
        last_scanned: '2026-07-25',
        english_signals: ['English service confirmed'],
        evidence_type: 'official_website',
    },
    community_status: 'Verified',
    ...overrides,
});

describe('getNearbyCities', () => {
    it('returns the nearest reviewed practices in deterministic distance order', () => {
        const records = [
            makeVet('alpha-1', 'Alpha', 50, 8),
            makeVet('alpha-2', 'Alpha', 50, 8),
            makeVet('beta-1', 'Beta', 50.1, 8),
            makeVet('beta-2', 'Beta', 50.1, 8),
            makeVet('gamma-1', 'Gamma', 50.2, 8),
            makeVet('unverified-1', 'Unverified', 50.01, 8, {
                community_status: 'Community Sourced',
                verification: {
                    status: 'Community Sourced',
                    last_scanned: '2026-07-25',
                    english_signals: [],
                },
            }),
            makeVet('invalid-1', 'Invalid', 0, 0),
            makeVet('closed-1', 'Closed', 50.02, 8, {
                verification: {
                    status: 'Permanently Closed',
                    last_scanned: '2026-07-25',
                    english_signals: [],
                },
            }),
        ];

        expect(getNearbyCities('Alpha', records)).toMatchObject([
            { city: 'Beta', practiceCount: 2, distanceKm: 11.1 },
            { city: 'Gamma', practiceCount: 1, distanceKm: 22.2 },
        ]);
    });

    it('returns no destinations when the current city has no valid verified center', () => {
        expect(getNearbyCities('Missing', [
            makeVet('beta-1', 'Beta', 50.1, 8),
        ])).toEqual([]);
    });

    it('checks every public city against its destination counts and mapped locations', () => {
        const publicVets = filterDisplayableVets(vetsData as Vet[]);
        const pages = buildCityPages(vetsData as Vet[]);
        expect(pages.size).toBe(new Set(publicVets.map(vet => vet.city)).size);
        for (const { cityVets, nearbyCities } of pages.values()) {
            expect(nearbyCities.length).toBeLessThanOrEqual(4);
            expect(new Set(nearbyCities.map(c => c.city)).size).toBe(nearbyCities.length);
            for (const [i, choice] of nearbyCities.entries()) {
                expect(choice.city).not.toBe(cityVets[0].city);
                expect(choice.distanceKm).toBeGreaterThanOrEqual(nearbyCities[i - 1]?.distanceKm ?? 0);
                expect(choice.distanceKm).toBeLessThanOrEqual(50);
                expect(choice.practiceCount).toBe(pages.get(slugify(choice.city))?.cityVets.length);
            }
        }
    });
});

describe('public nearby options', () => {
    it('uses the closest mapped pair, counts home visits and excludes closed sites and aliases', () => {
        const records = [
            makeVet('a', 'A', 50, 8),
            makeVet('b1', 'B', 50.1, 8),
            makeVet('b2', 'B', 51, 8),
            makeVet('b3', 'B', 50.001, 8, { home_visits_only: true }),
            makeVet('alias', 'B', 50.002, 8, { canonical_listing_id: 'b1' }),
            makeVet('mobile', 'Mobile', 50.003, 8, { home_visits_only: true }),
            makeVet('far', 'Far', 52, 9),
        ];
        expect(getNearbyCities('A', records)).toMatchObject([
            { city: 'B', practiceCount: 3, distanceKm: 11.1, nearestPractice: 'B Practice' },
        ]);
        expect(getNearbyCities('Mobile', records)).toEqual([]);
    });

    it('offers Bochum and Aschheim their nearest real alternatives, regardless of research label', () => {
        const map = buildCityPages(vetsData as Vet[]);
        expect(map.get('bochum')?.nearbyCities[0]).toMatchObject({ city: 'Herne', distanceKm: 2.1 });
        expect(map.get('aschheim')?.nearbyCities[0]).toMatchObject({ city: 'Feldkirchen', distanceKm: 2.3 });
        expect(map.get('neuss')?.nearbyCities.find(c => c.city === 'Düsseldorf')?.practiceCount).toBe(10);
    });
});

it('never offers an administrative pin for a mobile or online service as a place to visit', () => {
    const records = [
        makeVet('a', 'Origin', 50, 8),
        makeVet('mobile', 'Town', 50.01, 8, { practice_name: 'Felmo Mobiler Tierarzt Town' }),
        makeVet('digital', 'Town', 50.02, 8, { verification: {
            ...makeVet('digital', 'Town', 50.02, 8).verification, english_signals: ['Digital-only service with English support'],
        } }),
        makeVet('visit', 'Town', 50.1, 8, { practice_name: 'Walk-in practice' }),
    ];
    expect(getNearbyCities('Origin', records)).toMatchObject([
        { city: 'Town', practiceCount: 3, distanceKm: 11.1, nearestPractice: 'Walk-in practice' },
    ]);
});

it('applies the 50 km boundary and closest pair before rounding for display', () => {
    const records = [
        makeVet('a', 'Origin', 50, 8),
        makeVet('alpha', 'Alpha', 50.1002, 8),
        makeVet('beta1', 'Beta', 50.1003, 8),
        makeVet('beta2', 'Beta', 50.1, 8, {
            practice_name: 'Clinic with home visits',
            home_visit_source: { url: 'https://example.test/visits', checked_on: '2027-01-01' },
        }),
        makeVet('beyond', 'Beyond', 50.45, 8),
    ];
    expect(getNearbyCities('Origin', records)).toMatchObject([
        { city: 'Beta', distanceKm: 11.1, nearestPractice: 'Clinic with home visits' },
        { city: 'Alpha', distanceKm: 11.1 },
    ]);
});

it('keeps the four felmo home-visit listings off the map and Kiezfidel visitable', () => {
    const active = filterDisplayableVets(vetsData as Vet[]);
    for (const [id, slug] of [
        ['Berlin-108', 'berlin'], ['Hamburg-94', 'hamburg'], ['Munich-133', 'muenchen'], ['Stuttgart-138', 'stuttgart'],
    ]) {
        const vet = active.find(record => record.id === id)!;
        expect(isMobileService(vet)).toBe(true);
        expect(vet.home_visit_source?.url).toBe('https://felmo.de/tierarzt/' + slug);
        expect(vet.home_visits_only).toBe(true);
        expect(vet.coordinates).toBeNull();
        expect(vet.contact.google_maps).toBeNull();
        expect(hasPracticeLocation(vet)).toBe(false);
    }
    const clinic = active.find(record => record.id === 'berlin-tierarztpraxis-kiezfidel')!;
    expect(isMobileService(clinic)).toBe(true);
    expect(hasPracticeLocation(clinic)).toBe(true);
    expect(clinic.home_visit_source?.url).toBe('https://www.tierarztpraxis-kiezfidel.de/');
    expect(buildCityPages(active).get('hamburg')?.summary.content).toContain('Felmo Mobiler Tierarzt');
});
