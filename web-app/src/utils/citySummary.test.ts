import { describe, it, expect } from 'vitest';
import { generateCitySummary } from './citySummary';
import type { Vet } from '../types/vet';

const mk = (over: Partial<Vet>): Vet => ({
    id: 'x', practice_name: 'Test Clinic', city: 'Hofheim', district: 'Unknown',
    address: 'Somewhere 1', coordinates: { lat: 50.09, lng: 8.44 },
    contact: { website: 'https://example.org', phone: '06192 1234' },
    verification: { status: 'Verified', last_scanned: '2026-06-01', english_signals: ['English website'] },
    community_status: 'Verified', ...over,
});

const hofheim = [
    mk({ id: 'a', practice_name: 'Tierarzt Hofheim Mitte' }),
    mk({ id: 'b', practice_name: 'Kleintierpraxis Nord', community_status: 'Community Sourced', verification: { status: 'Community Sourced', last_scanned: '2026-05-01', english_signals: ['Review mention'] }, contact: { website: null, phone: '06192 999' } }),
];

const frankfurt = Array.from({ length: 8 }, (_, i) =>
    mk({ id: `f${i}`, practice_name: `Frankfurt Vet ${i}`, city: 'Frankfurt', district: 'Nordend', coordinates: { lat: 50.11, lng: 8.68 }, verification: { status: 'Verified', last_scanned: '2026-06-01', english_signals: [], emergency_services: i === 0 ? '24/7' : '' } }),
);

describe('generateCitySummary', () => {
    it('does not list a practice as emergency care when the stored value is No', () => {
        const vet = mk({ verification: { ...hofheim[0].verification, emergency_services: 'No' } });
        const { content } = generateCitySummary('Hofheim', [vet], [vet]);
        expect(content).toContain('use the emergency guide above');
        expect(content).not.toContain('lists emergency care');
    });
    it('produces city-specific prose naming real practices and counts', () => {
        const s = generateCitySummary('Hofheim', hofheim, [...hofheim, ...frankfurt]);
        expect(s.content).toContain('Hofheim');
        expect(s.content).toContain('Tierarzt Hofheim Mitte');
        expect(s.content).toContain('2');
        expect(s.content).toMatch(/^Before you book in Hofheim, ask whether the practice can see your pet/);
        expect(s.content).not.toContain('A few practical notes from the data');
    });

    it('distinguishes verified from community-sourced honestly', () => {
        const s = generateCitySummary('Hofheim', hofheim, hofheim);
        expect(s.content).toContain('2 listings await directory review.');
        expect(s.content).not.toMatch(/top-rated/i); // no unearned superlatives
    });

    it('describes government veterinary evidence without calling it community-confirmed', () => {
        const governmentVet = mk({
            verification: {
                status: 'Verified',
                last_scanned: '2026-07-26',
                english_signals: ['Government directory confirms English'],
                evidence_type: 'government_source' as Vet['verification']['evidence_type'],
            },
        });
        const s = generateCitySummary('Hofheim', [governmentVet], [governmentVet]);

        expect(s.content).toContain('government veterinary source');
        expect(s.content).not.toContain('community-confirmed by pet owners');
        expect(s.content).not.toContain('confirmed by its official website');
    });

    it('describes direct practice confirmation separately from community reports', () => {
        const practiceConfirmed = mk({
            verification: {
                status: 'Verified',
                last_scanned: '2026-09-18',
                english_signals: ['Practice representative confirmed English service'],
                evidence_type: 'practice_confirmed',
            },
        });
        const s = generateCitySummary('Hofheim', [practiceConfirmed], [practiceConfirmed]);

        expect(s.content).toContain('A practice representative confirmed English support');
        expect(s.content).not.toContain('community-confirmed by pet owners');
    });

    it('differs meaningfully between two cities (no shared boilerplate)', () => {
        const a = generateCitySummary('Hofheim', hofheim, [...hofheim, ...frankfurt]).content;
        const b = generateCitySummary('Frankfurt', frankfurt, [...hofheim, ...frankfurt]).content;
        const aSent = new Set(a.split('. '));
        const shared = b.split('. ').filter((s) => aSent.has(s));
        expect(shared.length).toBeLessThanOrEqual(1);
    });

    it('points small cities to the nearest bigger hub with distance', () => {
        const s = generateCitySummary('Hofheim', hofheim, [...hofheim, ...frankfurt]);
        expect(s.nearestHub).not.toBeNull();
        expect(s.nearestHub!.city).toBe('Frankfurt');
        expect(s.nearestHub!.count).toBe(8);
        expect(s.nearestHub!.distanceKm).toBeGreaterThan(5);
        expect(s.nearestHub!.distanceKm).toBeLessThan(40);
    });

    it('returns no hub for a city that IS the hub', () => {
        const s = generateCitySummary('Frankfurt', frankfurt, [...hofheim, ...frankfurt]);
        expect(s.nearestHub).toBeNull();
    });

    it('mentions emergency availability only when the data supports it', () => {
        const f = generateCitySummary('Frankfurt', frankfurt, frankfurt);
        expect(f.content.toLowerCase()).toContain('emergency');
        const h = generateCitySummary('Hofheim', hofheim, hofheim);
        expect(h.content.toLowerCase()).not.toContain('24/7');
    });

    it('never emits em dashes, undefined, or NaN', () => {
        for (const cityVets of [hofheim, frankfurt]) {
            const s = generateCitySummary(cityVets[0].city, cityVets, [...hofheim, ...frankfurt]);
            expect(s.content).not.toMatch(/—|undefined|NaN/);
        }
    });

    it('avoids unsupported registration, appointment and fee promises', () => {
        for (const cityVets of [hofheim, frankfurt]) {
            const s = generateCitySummary(cityVets[0].city, cityVets, [...hofheim, ...frankfurt]);

            expect(s.content).not.toMatch(/free, five minutes/i);
            expect(s.content).not.toMatch(/existing patient makes urgent appointments far easier/i);
            expect(s.content).not.toMatch(/legal minimum surcharge/i);
            expect(s.content).toMatch(/who can speak English at your appointment/i);
        }
    });

    it('gives a home-visit service an address check and labels hub distances as straight-line', () => {
        const mobile = mk({ home_visits_only: true, practice_name: 'Vet at Home' });
        const home = generateCitySummary('Hofheim', [mobile], [...hofheim, ...frankfurt]);
        expect(home.content).toContain('Ask whether the service covers your address');
        expect(home.content).not.toContain('directions to Vet at Home');
        expect(generateCitySummary('Hofheim', hofheim, [...hofheim, ...frankfurt]).content)
            .toContain('in a straight line');
    });
});
