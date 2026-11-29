import { reviewedVisitor } from '../../tests/reviewedVisitor';
import { describe, it, expect } from 'vitest';
import { filterDisplayableVets } from './activeVets';
import { isCommunityConfirmed } from './verifiedLabel';
import type { Vet } from '../types/vet';

function makeVet(id: string, status: string): Vet {
    return {
        id,
        practice_name: `Practice ${id}`,
        city: 'Berlin',
        district: 'Mitte',
        address: 'Teststr. 1, 10115 Berlin',
        coordinates: { lat: 52.5, lng: 13.4 },
        contact: { phone: '030 1234567', website: 'https://example.org', google_maps: null },
        verification: {
            status,
            last_scanned: '2026-01-01',
            english_signals: ['English website'],
            emergency_services: false,
        },
        community_status: 'Verified',
    } as unknown as Vet;
}

describe('filterDisplayableVets', () => {
    it('preserves unknown provenance in the directory and retains explicit evidence from an alias', () => {
        const current = makeVet('current', 'Verified');
        const alias = { ...makeVet('older', 'Verified'), canonical_listing_id: 'current' };
        const options = { preserveMissingEvidence: true };
        expect(filterDisplayableVets([current, alias], options)[0].verification.evidence_type).toBeUndefined();
        alias.verification.evidence_type = 'community';
        expect(filterDisplayableVets([current, alias], options)[0].verification.evidence_type).toBe('community');
    });
    it('counts a verified visitor report on an active alias once', () => {
        const canonical = makeVet('canonical', 'Community Sourced');
        canonical.community_status = 'Community Sourced';
        const alias = { ...makeVet('alias', 'Verified'), canonical_listing_id: canonical.id };
        Object.assign(alias.verification, reviewedVisitor);
        const visible = filterDisplayableVets([canonical, alias]);
        expect(visible.filter(isCommunityConfirmed).map(vet => vet.id)).toEqual([canonical.id]);
        canonical.verification.evidence_type = 'official_website';
        expect(filterDisplayableVets([canonical, alias]).filter(isCommunityConfirmed)).toHaveLength(0);
    });

    it('keeps an incomplete, pending, closed or untyped report out of merged confirmations', () => {
        const canonical = makeVet('canonical', 'Verified');
        canonical.verification.source_urls = reviewedVisitor.source_urls;
        const alias = { ...makeVet('alias', 'Verified'), canonical_listing_id: canonical.id };
        Object.assign(alias.verification, reviewedVisitor, { source_urls: [] });
        expect(filterDisplayableVets([canonical, alias]).some(isCommunityConfirmed)).toBe(false);
        alias.verification.source_urls = reviewedVisitor.source_urls;
        for (const status of ['Pending', 'Permanently Closed']) {
            alias.verification.status = status;
            expect(filterDisplayableVets([canonical, alias]).some(isCommunityConfirmed)).toBe(false);
        }
        Object.assign(canonical.verification, reviewedVisitor, { evidence_type: undefined });
        expect(filterDisplayableVets([canonical]).some(isCommunityConfirmed)).toBe(false);
    });

    it('merges reviewed duplicate evidence without modifying original records', () => {
        const older = makeVet('Stuttgart-New-1', 'Verified');
        older.verification.english_signals = ['English confirmed by a visitor'];
        older.verification.source_urls = ['https://older.example'];
        const current = makeVet('stuttgart-anicura-plieningen', 'Verified');
        current.verification.evidence_type = 'official_website';
        current.verification.source_urls = ['https://current.example'];
        const result = filterDisplayableVets([older, current]);
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(current.id);
        expect(result[0].verification.english_signals).toContain('English confirmed by a visitor');
        expect(result[0].verification.source_urls).toEqual(['https://current.example', 'https://older.example']);
        expect(result[0].verification.evidence_type).toBe('official_website');
        expect(older.verification.status).toBe('Verified');
    });
    it('excludes permanently closed practices', () => {
        const vets = [makeVet('a', 'Verified'), makeVet('b', 'Permanently Closed'), makeVet('c', 'Verified')];
        const result = filterDisplayableVets(vets);
        expect(result.map((v) => v.id)).toEqual(['a', 'c']);
    });

    it('keeps vets with other statuses, including "Verified but No Website Found"', () => {
        const vets = [makeVet('a', 'Verified but No Website Found'), makeVet('b', 'Verified')];
        expect(filterDisplayableVets(vets)).toHaveLength(2);
    });

    it('keeps canonical aliases in the audit data but removes them from public results', () => {
        const canonical = makeVet('a', 'Verified');
        const alias = {
            ...makeVet('b', 'Verified'),
            canonical_listing_id: canonical.id,
        };

        expect(filterDisplayableVets([canonical, alias]).map((vet) => vet.id)).toEqual(['a']);
        expect(alias.verification.status).toBe('Verified');
    });

    it('returns an empty array for an empty input', () => {
        expect(filterDisplayableVets([])).toEqual([]);
    });

    it('does not mutate the input array', () => {
        const vets = [makeVet('a', 'Permanently Closed')];
        filterDisplayableVets(vets);
        expect(vets).toHaveLength(1);
    });

    it('normalizes legacy public evidence to the community evidence type', () => {
        const legacy = makeVet('legacy', 'Verified');

        const [normalized] = filterDisplayableVets([legacy]);

        expect(normalized.verification.evidence_type).toBe('community');
        expect(legacy.verification.evidence_type).toBeUndefined();
    });

    it('preserves an explicit structured evidence type', () => {
        const official = makeVet('official', 'Verified');
        official.verification.evidence_type = 'official_website';

        const [normalized] = filterDisplayableVets([official]);

        expect(normalized.verification.evidence_type).toBe('official_website');
    });
});
