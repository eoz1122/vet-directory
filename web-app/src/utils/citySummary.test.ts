import { describe, it, expect } from 'vitest';
import { countDirectoryEvidence, describeDirectoryEvidence } from './directoryEvidence';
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
        const { content } = generateCitySummary('Hofheim', [vet]);
        expect(content).toContain('Test Clinic in Hofheim');
        expect(content).not.toMatch(/emergency/i);
    });
    it('produces city-specific prose naming real practices and counts', () => {
        const s = generateCitySummary('Hofheim', hofheim);
        expect(s.content).toContain('Hofheim');
        expect(s.content).toContain('Tierarzt Hofheim Mitte');
        expect(s.content).toContain('2');
        expect(s.content).toMatch(/^Before you book in Hofheim, ask whether the practice can see your pet/);
        expect(s.content).not.toContain('A few practical notes from the data');
    });

    it('distinguishes verified from community-sourced honestly', () => {
        const s = generateCitySummary('Hofheim', hofheim);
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
        const s = { content: describeDirectoryEvidence(countDirectoryEvidence([governmentVet])) };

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
        const s = { content: describeDirectoryEvidence(countDirectoryEvidence([practiceConfirmed])) };

        expect(s.content).toContain('A practice representative confirmed English support');
        expect(s.content).not.toContain('community-confirmed by pet owners');
    });

    it('differs meaningfully between two cities (no shared boilerplate)', () => {
        const a = generateCitySummary('Hofheim', hofheim).content;
        const b = generateCitySummary('Frankfurt', frankfurt).content;
        const aSent = new Set(a.split('. '));
        const shared = b.split('. ').filter((s) => aSent.has(s));
        expect(shared.length).toBeLessThanOrEqual(1);
    });

    it('leaves recommendations to the linked nearby panel for both small and large cities', () => {
        for (const group of [hofheim, frankfurt]) {
            expect(generateCitySummary(group[0].city, group).content).not.toMatch(/planned visit|km away/);
        }
    });

    it('mentions emergency availability only when the data supports it', () => {
        const f = generateCitySummary('Frankfurt', frankfurt);
        expect(f.content.toLowerCase()).toContain('emergency');
        const h = generateCitySummary('Hofheim', hofheim);
        expect(h.content.toLowerCase()).not.toContain('24/7');
    });

    it('never emits em dashes, undefined, or NaN', () => {
        for (const cityVets of [hofheim, frankfurt]) {
            const s = generateCitySummary(cityVets[0].city, cityVets);
            expect(s.content).not.toMatch(/—|undefined|NaN/);
        }
    });

    it('avoids unsupported registration, appointment and fee promises', () => {
        for (const cityVets of [hofheim, frankfurt]) {
            const s = generateCitySummary(cityVets[0].city, cityVets);

            expect(s.content).not.toMatch(/free, five minutes/i);
            expect(s.content).not.toMatch(/existing patient makes urgent appointments far easier/i);
            expect(s.content).not.toMatch(/legal minimum surcharge/i);
            expect(s.content).toMatch(/who can speak English at your appointment/i);
        }
    });

    it('gives a home-visit service an address check and omits all distance claims', () => {
        const mobile = mk({ home_visits_only: true, practice_name: 'Vet at Home' });
        const home = generateCitySummary('Hofheim', [mobile]);
        expect(home.content).toContain('Ask whether the service covers your address');
        expect(home.content).not.toContain('directions to Vet at Home');
        expect(home.content).not.toMatch(/km|straight line/);
    });
});
