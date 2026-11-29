import { reviewedVisitor } from '../../tests/reviewedVisitor';
import { describe, it, expect } from 'vitest';
import type { Vet } from '../types/vet';
import {
    DIRECTORY_LAST_CHECKED_YEAR,
    getVerificationPresentation,
    isVetVerified,
} from './verifiedLabel';

const makeVet = (
    communityStatus: Vet['community_status'],
    evidenceType?: string,
): Vet => ({
    id: 'test-vet',
    practice_name: 'Test Vet',
    city: 'Leipzig',
    district: 'Leutzsch',
    address: 'Example 1, Leipzig',
    coordinates: { lat: 51.3, lng: 12.3 },
    contact: { website: 'https://example.test', phone: null },
    verification: {
        status: communityStatus === 'Verified' ? 'Verified' : 'Community Sourced',
        last_scanned: '2026-07-25',
        english_signals: ['English evidence'],
        evidence_type: evidenceType as Vet['verification']['evidence_type'],
    },
    community_status: communityStatus,
});

describe('directory check year', () => {
    it('records the owner-confirmed 2026 review independently of source scan dates', () => {
        expect(DIRECTORY_LAST_CHECKED_YEAR).toBe('2026');
    });
});

describe('getVerificationPresentation', () => {
    it('identifies explicit first-party website evidence without calling it community verified', () => {
        const vet = makeVet('Verified', 'official_website');

        expect(isVetVerified(vet)).toBe(true);
        expect(getVerificationPresentation(vet)).toEqual({
            badge: 'Official Website',
            title: 'Official Website Confirmed',
            description: 'The practice explicitly advertises English-language service on its own website. Confirm which English-speaking clinician will be available when booking.',
            verified: true,
        });
    });

    it('downgrades flags, unreviewed clicks and ordinary practice links', () => {
        const vet = makeVet('Verified', 'community');
        vet.verification.english_signals = ['A Google review mentions English'];
        vet.verification.source_urls = ['https://example.test/clinic'];
        vet.pending_community_confirmations = [{date: '2026-09-01', source: 'site_button'}];
        expect(getVerificationPresentation(vet).badge).toBe('Community Listed');
        expect(isVetVerified(vet)).toBe(false);
    });

    it.each(['javascript:alert(1)', 'http://reports.example.test/visit',
        'https://username@reports.example.test/visit', 'invalid'])('rejects an unusable report link: %s', source => {
        const vet = makeVet('Verified', 'community');
        Object.assign(vet.verification, reviewedVisitor, { source_urls: [source],
            community_report: { ...reviewedVisitor.community_report, source_url: source } });
        expect(getVerificationPresentation(vet).badge).toBe('Community Listed');
    });

    it('keeps genuine community confirmations distinct', () => {
        const vet = makeVet('Verified', 'community');
        Object.assign(vet.verification, reviewedVisitor);
        const presentation = getVerificationPresentation(vet);

        expect(presentation.badge).toBe('Community Confirmed');
        expect(presentation.title).toBe('Community Confirmed');
        expect(presentation.description).toContain('Community members');
        expect(presentation.description).not.toContain('practice explicitly');
    });

    it('keeps government veterinary evidence distinct from practice and community claims', () => {
        const presentation = getVerificationPresentation(
            makeVet('Verified', 'government_source'),
        );

        expect(isVetVerified(makeVet('Verified', 'government_source'))).toBe(true);
        expect(presentation.badge).toBe('Government Listed');
        expect(presentation.title).toBe('Government Source Confirmed');
        expect(presentation.description).toContain('government veterinary resource');
        expect(presentation.description).not.toContain('practice explicitly');
        expect(presentation.description).not.toContain('Community members');
    });

    it('labels direct practice confirmation separately from website and community evidence', () => {
        const presentation = getVerificationPresentation(
            makeVet('Verified', 'practice_confirmed'),
        );

        expect(isVetVerified(makeVet('Verified', 'practice_confirmed'))).toBe(true);
        expect(presentation.badge).toBe('Practice Confirmed');
        expect(presentation.title).toBe('Practice Confirmation');
        expect(presentation.description).toContain('practice representative');
        expect(presentation.description).not.toContain('Community members');
    });

    it('does not upgrade a community-sourced lead', () => {
        const vet = makeVet('Community Sourced');

        expect(isVetVerified(vet)).toBe(false);
        expect(getVerificationPresentation(vet).badge).toBe('Community Listed');
        expect(getVerificationPresentation(vet).title).toBe('Confirmation Needed');
    });
});
