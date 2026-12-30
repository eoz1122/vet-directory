import { describe, expect, it } from 'vitest';
import type { Vet } from '../types/vet';
import records from '../data/vets.json';
import { filterDisplayableVets } from './activeVets';
import { directoryEvidence, evidenceLabels } from './directoryEvidence';
import { getVerificationPresentation } from './verifiedLabel';

const active = filterDisplayableVets(records as Vet[]);
const berlin = active.find(vet => vet.id === 'Berlin-10')!;
const cologne = active.find(vet => vet.id === 'Cologne-New-1')!;

describe('EnglishSpeakingVets research', () => {
    it('credits the directory review and identifies the recorded source', () => {
        for (const [vet, source] of [[berlin, /Google reviews/i], [cologne, /Reddit/i]] as const) {
            expect(directoryEvidence(vet)).toBe('directory_research');
            expect(evidenceLabels[directoryEvidence(vet)]).toBe('English support checked by EnglishSpeakingVets');
            expect(getVerificationPresentation(vet).description).toMatch(source);
        }
    });

    it('requires an explicit review for a new import with similar notes', () => {
        const { directory_review: originalReview, ...verification } = berlin.verification;
        expect(originalReview).toBeDefined();
        expect(directoryEvidence({ ...berlin, id: 'new-import', verification })).toBe('unspecified');
    });

    it('keeps more specific evidence and separates language sources from contact pages', () => {
        expect(directoryEvidence(active.find(vet => vet.id === 'leipzig-tierarztpraxis-leutzsch')!)).toBe('official_website');
        const clinic = active.find(vet => vet.id === 'Internal-6')!;
        expect(directoryEvidence(clinic)).toBe('directory_research');
        expect(clinic.verification.directory_review?.source_url).toBeUndefined();
        expect(active.find(vet => vet.id === 'dortmund-lawrence-mayfeld')?.verification.directory_review?.source_url).toMatch(/^https:\/\/www.reddit.com\/r\/Dortmund\//);
    });
});

describe('practice-specific English sources for single-practice cities', () => {
    it.each([
        ['Frankfurt-53', 'https://www.kleintierpraxis-vetpetcare.de/en/', /Cavalcanti speaks English/],
        ['Internal-4', 'https://tierklinik-ismaning.de/ueber-die-tierklinik-ismaning/unser-team-2/', /lists English.*team/],
        ['Nuremberg-New-3', 'https://zoodocs.de/en/about.html', /most.*speak English/i],
        ['Frankfurt-66', 'https://www.kleintierpraxis-oberursel.de/praxis', /German and English/],
    ] as const)('uses the practice’s own language statement first for %s', (id, url, scope) => {
        const vet = active.find(record => record.id === id)!;
        expect(directoryEvidence(vet)).toBe('official_website');
        expect(vet.verification.source_urls?.[0]).toBe(url);
        expect(vet.verification.english_signals[0]).toMatch(scope);
        expect(vet.verification.status).toBe('Verified');
        expect(vet.community_status).toBe('Verified');
    });

    it.each([
        ['Frankfurt-67', 'https://www.jameda.de/profil/katja-feuerbacher', /Jameda.*Katja Feuerbacher/],
        ['Internal-Karlsruhe-1', 'https://petla.app/tierarzt-finden/wiesloch/anicura-fachtierarztpraxis-sandpfad', /Petla.*Sandpfad/],
        ['Frankfurt-62', 'https://www.vetstage.de/arbeitgeber/tierklinik-dr-trillig-obertshausen', /VetStage.*staff/],
    ] as const)('keeps %s under directory research with a booking prompt', (id, url, source) => {
        const vet = active.find(record => record.id === id)!;
        const review = vet.verification.directory_review;
        expect(directoryEvidence(vet)).toBe('directory_research');
        expect(review?.source_url).toBe(url);
        expect(vet.verification.source_urls?.[0]).toBe(url);
        expect(review?.source_note).toMatch(source);
        expect(review?.source_note).toMatch(/English.*Ask /);
        expect(review?.attested_on).toBe('2026-12-05');
    });
});
