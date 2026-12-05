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
