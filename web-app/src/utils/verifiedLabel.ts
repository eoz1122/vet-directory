import type { Vet } from '../types/vet';

// Owner-confirmed directory check year, separate from historical source dates.
// Update only after another confirmed review, never from the current calendar.
export const DIRECTORY_LAST_CHECKED_YEAR = '2026';

export const directoryReviewLabel = 'English support checked by EnglishSpeakingVets';

export function directoryReview(vet: Vet) {
    const review = vet.verification?.directory_review;
    return review && /^\d{4}-\d{2}-\d{2}$/.test(review.attested_on) ? review : undefined;
}

export interface VerificationPresentation {
    badge: 'Official Website' | 'Practice Confirmed' | 'Government Listed' | 'Community Confirmed' | 'Community Listed' | 'Directory Research';
    title: 'Official Website Confirmed' | 'Practice Confirmation' | 'Government Source Confirmed' | 'Community Confirmed' | 'Confirmation Needed' | typeof directoryReviewLabel;
    description: string;
    verified: boolean;
}

export function englishEvidenceFragments(signals: string[]): string[] {
    // Free-text notes also contain addresses, local landmarks and practice amenities.
    const language = /\b(?:speaks?(?: fluent)?|spoke|speaking|offers?|lists?|mentions?|confirms?|(?:consultations?|appointments?|communication|service|care|available|fluent|fluency) in|German(?:, French)? and)\s+English\b|\bEnglish[- ](?:speaking|spoken|language|staff|support|service|consultation|appointment|communication|capability|available|website|page|registration|form|version)\b/i;
    return signals.flatMap(signal => signal.split(';'))
        .map(part => part.trim())
        .filter(part => language.test(part) && !/google review/i.test(part));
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

export function reviewedCommunityReport(vet: Vet) {
    const evidence = vet.verification;
    const report = evidence?.community_report;
    if (evidence?.evidence_type !== 'community' || evidence.status !== 'Verified' ||
        vet.community_status !== 'Verified' || !report?.summary?.trim() ||
        !/^\d{4}-\d{2}-\d{2}$/.test(report.reviewed_on) || !evidence.source_urls?.includes(report.source_url)) {
        return undefined;
    }
    try {
        const url = new URL(report.source_url);
        if (url.protocol === 'https:' && !url.username && !url.password) return report;
    } catch { /* A malformed reference cannot support a public confirmation. */ }
    return undefined;
}

export function isCommunityConfirmed(vet: Vet): boolean {
    return Boolean(reviewedCommunityReport(vet));
}

export function isVetVerified(vet: Vet): boolean {
    return isOfficialWebsiteConfirmed(vet) ||
        isGovernmentSourceConfirmed(vet) ||
        isPracticeConfirmed(vet) ||
        isCommunityConfirmed(vet);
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

    const review = directoryReview(vet);
    if (review) {
        return {
            badge: 'Directory Research',
            title: directoryReviewLabel,
            description: review.source_note ?? 'EnglishSpeakingVets checked online evidence of English-speaking care at this practice.',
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
