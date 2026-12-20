import { describe, it, expect } from 'vitest';
import { generateDistrictContent } from './districtContent';
import type { Vet } from '../types/vet';

const mk = (over: Partial<Vet>): Vet => ({
    id: 'x', practice_name: 'Test Clinic', city: 'Berlin', district: 'Mitte',
    address: 'Somewhere 1', coordinates: { lat: 0, lng: 0 },
    contact: { website: null, phone: null },
    verification: { status: 'Verified', last_scanned: '2025-01-01', english_signals: [] },
    community_status: 'Verified', ...over,
});

describe('generateDistrictContent', () => {
    const vets: Vet[] = [
        mk({ practice_name: 'Tierklinik A', verification: { status: 'Verified', last_scanned: '2025-01-01', evidence_type: 'official_website', english_signals: ['University Clinic'], emergency_services: '24/7' } }),
        mk({ practice_name: 'Vet Practice B', community_status: 'Community Sourced', verification: { status: 'Community Sourced', last_scanned: '2025-01-01', english_signals: ['Confirmed via Google Review: "spoke English"'] } }),
    ];

    it('produces a unique, substantive intro mentioning the district and real practice names', () => {
        const c = generateDistrictContent('Friedrichshain / Others', 'Berlin', vets);
        expect(c.intro).toContain('Friedrichshain / Others');
        expect(c.intro).toContain('Tierklinik A');
        expect(c.intro).toMatch(/^The directory lists 2 veterinary practices/);
        expect(c.intro).not.toMatch(/undefined|NaN|—/);   // no holes, no em dash
    });

    it('returns exactly 4 data-driven FAQs with answers', () => {
        const c = generateDistrictContent('Mitte', 'Berlin', vets);
        expect(c.faqs).toHaveLength(4);
        for (const f of c.faqs) {
            expect(f.q.length).toBeGreaterThan(8);
            expect(f.a.length).toBeGreaterThan(15);
            expect(f.a).not.toMatch(/undefined|—/);
        }
        expect(c.faqs[0].q.toLowerCase()).toContain('english');
    });

    // GSC data (July 2026): real searches phrase this conversationally, e.g.
    // "is there an english-speaking vet in berlin prenzlauer berg you can recommend?"
    it('names listed practices without recommending one', () => {
        const c = generateDistrictContent('Prenzlauer Berg', 'Berlin', vets);
        const rec = c.faqs.find(f => /who can i contact/i.test(f.q));
        expect(rec).toBeDefined();
        expect(rec!.q).toContain('Prenzlauer Berg');
        expect(rec!.a).toContain('Tierklinik A');
        expect(rec!.a).not.toMatch(/undefined|—/);
    });

    it('omits the recommendation FAQ when the district has no vets', () => {
        const c = generateDistrictContent('Empty District', 'Berlin', []);
        expect(c.faqs.some(f => /who can i contact/i.test(f.q))).toBe(false);
    });

    it('surfaces emergency availability when present in the data', () => {
        const c = generateDistrictContent('Mitte', 'Berlin', vets);
        expect((c.intro + JSON.stringify(c.faqs)).toLowerCase()).toContain('emergency');
    });

    it('never leaks a raw Google-review quote into the prose (combined ; signals)', () => {
        const messy = [mk({
            practice_name: 'ElbVet',
            verification: {
                status: 'Verified', last_scanned: '2025-01-01',
                english_signals: ['Verified English Support; Confirmed via Google Review: "could communicate well in English."'],
            },
        })];
        const c = generateDistrictContent('Altona', 'Hamburg', messy);
        const blob = (c.intro + JSON.stringify(c.faqs)).toLowerCase();
        expect(blob).not.toContain('google review:');   // no raw quote dumped
        expect(blob).not.toContain('could communicate well');
    });

    it('omits the emergency FAQ when neither district nor city has emergency data', () => {
        const noEmergency = [mk({ practice_name: 'Small Clinic', verification: { status: 'Verified', last_scanned: '2025-01-01', english_signals: ['Verified English Support'] } })];
        const c = generateDistrictContent('Near Heidelberg', 'Wiesloch', noEmergency, noEmergency);
        const blob = (c.intro + JSON.stringify(c.faqs)).toLowerCase();
        expect(c.faqs.some(f => /emergency vet near/i.test(f.q))).toBe(false);  // no unanswerable FAQ
        expect(blob).not.toContain('use our wiesloch listings'); // no dead-end promise
    });

    it('points the emergency FAQ to a real nearby clinic when the city (not the district) has one', () => {
        const districtVets = [mk({ practice_name: 'Local Vet', district: 'Suburb', verification: { status: 'Verified', last_scanned: '2025-01-01', english_signals: ['Verified English Support'] } })];
        const cityVets = [...districtVets, mk({ practice_name: 'Central ER', district: 'Downtown', verification: { status: 'Verified', last_scanned: '2025-01-01', english_signals: [], emergency_services: '24/7' } })];
        const c = generateDistrictContent('Suburb', 'Hamburg', districtVets, cityVets);
        const er = c.faqs.find(f => /emergency vet near/i.test(f.q));
        expect(er?.a).toContain('Central ER');
        expect(er?.a).toContain('Other Hamburg listings with emergency information include Central ER');
        expect(er?.a).not.toMatch(/nearest|not in suburb/i);
    });

    it('softens the English claim (no definitive "Yes") when nothing is Verified', () => {
        const unverified = [mk({ practice_name: 'Maybe Vet', community_status: 'Community Sourced', verification: { status: 'Community Sourced', last_scanned: '2025-01-01', english_signals: ['Verified English Support'] } })];
        const c = generateDistrictContent('Tinyplace', 'Smalltown', unverified, unverified);
        expect(c.faqs[0].a.startsWith('Yes')).toBe(false);
        expect(c.faqs[0].a).toContain('1 listing awaits directory review');
        expect(c.intro.toLowerCase()).not.toContain('community-sourced');
        expect(c.intro).not.toContain('where you can discuss diagnoses');
    });

    it('handles a single-vet district with singular grammar', () => {
        const c = generateDistrictContent('Sülz', 'Cologne', [vets[0]]);
        expect(c.intro).not.toMatch(/—|undefined/);
        expect(c.intro.toLowerCase()).toContain('sülz');
    });

    it('describes a government-listed practice without converting it to community evidence', () => {
        const governmentVet = mk({
            practice_name: 'Government Directory Vet',
            verification: {
                status: 'Verified',
                last_scanned: '2026-07-26',
                english_signals: ['Government directory confirms English'],
                evidence_type: 'government_source' as Vet['verification']['evidence_type'],
            },
        });
        const c = generateDistrictContent(
            'Nordenstadt',
            'Wiesbaden',
            [governmentVet],
            [governmentVet],
        );
        const blob = `${c.intro} ${JSON.stringify(c.faqs)}`;

        expect(blob).toContain('government veterinary source');
        expect(blob).not.toContain('community-confirmed');
        expect(blob).not.toContain('official website');
    });

    it('describes direct practice confirmation separately from community evidence', () => {
        const practiceVet = mk({
            practice_name: 'Practice Confirmed Vet',
            verification: {
                status: 'Verified',
                last_scanned: '2026-07-26',
                english_signals: ['Practice representative confirmed English service'],
                evidence_type: 'practice_confirmed',
            },
        });
        const c = generateDistrictContent('Westend', 'Frankfurt', [practiceVet], [practiceVet]);
        const blob = `${c.intro} ${JSON.stringify(c.faqs)}`;

        expect(blob).toContain('practice representative');
        expect(blob).not.toContain('community-confirmed');
    });

    it('does not label a mixed-evidence district as entirely community-sourced', () => {
        const officialVet = mk({
            practice_name: 'Official English Vet',
            verification: {
                status: 'Verified',
                last_scanned: '2026-07-26',
                english_signals: ['The practice states that its team speaks English'],
                evidence_type: 'official_website',
            },
        });
        const communityVet = mk({
            id: 'y',
            practice_name: 'Community English Vet',
            verification: {
                status: 'Verified',
                last_scanned: '2026-07-26',
                english_signals: ['Verified English Support'],
            },
        });

        const c = generateDistrictContent(
            'Tegel',
            'Berlin',
            [officialVet, communityVet],
        );

        expect(c.intro).toContain(
            'The directory lists 2 veterinary practices in Tegel, Berlin',
        );
        expect(c.intro).not.toContain(
            'We list 2 community-sourced veterinary practices',
        );
    });
});

it('only quotes language evidence in district copy', () => {
    const listing = mk({ verification: { status: 'Verified', last_scanned: '2026-01-01',
        evidence_type: 'official_website', english_signals: ['Centrally located; Our vets speak English.'] } });
    expect(generateDistrictContent('West', 'Stuttgart', [listing]).intro).toContain('our vets speak english');
    expect(generateDistrictContent('West', 'Stuttgart', [listing]).intro).not.toContain('centrally located');
    listing.verification.english_signals = ['Near the English Garden', 'Located in English Garden district', 'Central location'];
    expect(generateDistrictContent('West', 'Stuttgart', [listing]).intro).not.toContain('signals such as');
});
