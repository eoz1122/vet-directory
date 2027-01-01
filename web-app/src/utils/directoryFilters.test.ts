import { describe, expect, it } from 'vitest';
import { isMobileService, readDirectoryFilters, patchDirectoryParams, matchDirectoryLocation, resolveDirectoryCity } from './directoryFilters';

describe('directory URL filters', () => {
    it('reads legacy search links and every active homepage filter', () => {
        const filters = readDirectoryFilters(new URLSearchParams('city=Berlin&q=clinic&verified=0&mobile=1&emergency=1&lat=52.52&lng=13.405&radius=5&where=Mitte&page=2'), ['Berlin']);
        expect(filters).toEqual({ city: 'Berlin', evidence: '', search: 'clinic', verified: false, mobile: true, emergency: true,
            location: { lat: 52.52, lng: 13.405 }, radius: 5, where: 'Mitte', page: 2 });
    });
    it('fails safely on malformed URL values and missing parameters', () => {
        expect(readDirectoryFilters(new URLSearchParams('city=unknown&page=-1&lat=Infinity&lng=13&radius=5000'), ['Berlin']))
            .toEqual({ city: 'All', evidence: '', search: '', verified: false, mobile: false, emergency: false,
                location: null, radius: null, where: '', page: 1 });
    });
    it.each([
        ['city=Berlin', false],
        ['city=Berlin&verified=0', false],
        ['city=Berlin&verified=1', true],
        ['city=Berlin&verified=no', false],
        ['city=Berlin&verified=1&evidence=unspecified', false],
    ])('only restricts to verified practices when explicitly requested in %s', (query, expected) => {
        expect(readDirectoryFilters(new URLSearchParams(query), ['Berlin']).verified).toBe(expected);
    });
    it('updates atomically, removes legacy aliases and resets only filter parameters', () => {
        const params = new URLSearchParams('city=Berlin&q=old&page=2&utm_source=test&emergency=1');
        const changed = patchDirectoryParams(params, { s: 'new', city: 'Hamburg' });
        expect(changed.get('s')).toBe('new');
        expect(changed.has('q')).toBe(false);
        expect(changed.has('page')).toBe(false);
        const reset = patchDirectoryParams(changed, {}, true);
        expect(reset.toString()).toBe('utm_source=test');
        expect(params.get('q')).toBe('old');
    });
    it('resolves German city aliases and matches postal codes and districts locally', () => {
        expect(resolveDirectoryCity('Köln', ['Cologne', 'Berlin'])).toBe('Cologne');
        expect(resolveDirectoryCity('münchen', ['Munich'])).toBe('Munich');
        const vet = { city: 'Berlin', district: 'Prenzlauer Berg', address: 'Example 12, 10405 Berlin', practice_name: 'Example Vet' };
        expect(matchDirectoryLocation(vet, '10405')).toBe(true);
        expect(matchDirectoryLocation(vet, 'prenzlauer berg')).toBe(true);
        expect(matchDirectoryLocation(vet, 'not-a-place')).toBe(false);
    });
    it('bounds written search text as well as parsed values', () => {
        const params = patchDirectoryParams(new URLSearchParams(), { s: 'x'.repeat(10000), where: 'y'.repeat(10000) });
        expect(params.get('s')).toHaveLength(200);
        expect(params.get('where')).toHaveLength(200);
    });
});

it('keeps deliberate verification, but drops incompatible evidence when verified is selected', () => {
    const conflicting = new URLSearchParams('evidence=directory_research&mobile=1');
    const verified = patchDirectoryParams(conflicting, { verified: '1' });
    expect(verified.toString()).toBe('mobile=1&verified=1');
    expect(patchDirectoryParams(verified, { evidence: 'official_website' }).get('verified')).toBe('1');
});

it('distinguishes known home visits from missing addresses and ordinary streets', () => {
    expect(isMobileService({ address: 'Unknown' })).toBe(false);
    expect(isMobileService({ address: 'Mobile-Straße 1' })).toBe(false);
    expect(isMobileService({ address: 'Online appointments', home_visits_only: true })).toBe(true);
    expect(isMobileService({ address: 'home visits in Town' })).toBe(true);
    expect(isMobileService({ address: 'Main Street 1', home_visit_source: {
        url: 'https://example.test/visits', checked_on: '2027-01-01',
    } })).toBe(true);
});
