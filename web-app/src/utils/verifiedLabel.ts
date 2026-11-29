import type { Vet } from '../types/vet';

/**
 * Evidence-check date. Recent recorded dates show month and year; older dates
 * retain their recorded year. This does not change the listing's evidence type.
 */
const SIX_MONTHS_MS = 183 * 24 * 60 * 60 * 1000;
// The owner confirmed this check year for legacy entries without a usable date.
const LEGACY_CHECK_YEAR = '2026';

export function formatVerifiedLabel(lastScanned: string | undefined, now: Date = new Date()): string {
    const d = lastScanned && /^\d{4}-\d{2}-\d{2}$/.test(lastScanned) ? new Date(lastScanned) : null;
    if (!d || isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== lastScanned || d > now) return LEGACY_CHECK_YEAR;
    if (now.getTime() - d.getTime() > SIX_MONTHS_MS) return String(d.getUTCFullYear());
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export interface VerificationPresentation {
    badge: 'Official Website' | 'Practice Confirmed' | 'Government Listed' | 'Community Confirmed' | 'Community Listed';
    title: 'Official Website Confirmed' | 'Practice Confirmation' | 'Government Source Confirmed' | 'Community Confirmed' | 'Confirmation Needed';
    description: string;
    verified: boolean;
}

export function isOfficialWebsiteConfirmed(vet: Vet): boolean {
    return vet.verification?.evidence_type === 'official_website';
}

export function isGovernmentSourceConfirmed(vet: Vet): boolean {
    return vet.verification?.evidence_type === 'government_source';
}

export function isPracticeConfirmed(vet: Vet): boolean {
    return vet.verification?.evidence_type === 'practice_confirmed';
}

export function isVetVerified(vet: Vet): boolean {
    return isOfficialWebsiteConfirmed(vet) ||
        isGovernmentSourceConfirmed(vet) ||
        isPracticeConfirmed(vet) ||
        vet.community_status === 'Verified' ||
        vet.verification?.status === 'Verified';
}

export function getVerificationPresentation(vet: Vet): VerificationPresentation {
    if (isOfficialWebsiteConfirmed(vet)) {
        return {
            badge: 'Official Website',
            title: 'Official Website Confirmed',
            description: 'The practice explicitly advertises English-language service on its own website. Confirm which English-speaking clinician will be available when booking.',
            verified: true,
        };
    }

    if (isGovernmentSourceConfirmed(vet)) {
        return {
            badge: 'Government Listed',
            title: 'Government Source Confirmed',
            description: 'A government veterinary resource identifies this practice as English-speaking. Confirm staff availability when booking because personnel and source details can change.',
            verified: true,
        };
    }

    if (isPracticeConfirmed(vet)) {
        return {
            badge: 'Practice Confirmed',
            title: 'Practice Confirmation',
            description: 'A practice representative has confirmed English-language service directly. Confirm which clinician will be available when booking.',
            verified: true,
        };
    }

    if (isVetVerified(vet)) {
        return {
            badge: 'Community Confirmed',
            title: 'Community Confirmed',
            description: 'Community members have confirmed English availability. Confirm again when booking because staff availability can change.',
            verified: true,
        };
    }

    return {
        badge: 'Community Listed',
        title: 'Confirmation Needed',
        description: 'This is a community-sourced listing. English availability has not yet been confirmed through our community process.',
        verified: false,
    };
}
