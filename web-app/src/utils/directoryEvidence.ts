import type { Vet } from '../types/vet';
import { directoryReview, directoryReviewLabel, isVetVerified } from './verifiedLabel';

export const evidenceLabels = {
    official_website: 'Practice website',
    government_source: 'Government source',
    practice_confirmed: 'Practice confirmation',
    community: 'Community evidence',
    directory_research: directoryReviewLabel,
    unspecified: 'Awaiting directory review',
} as const;

export const evidenceFilterLabels = { ...evidenceLabels, directory_research: 'Directory research' };

export function directoryEvidence(vet: Vet): keyof typeof evidenceLabels {
    const type = vet.verification?.evidence_type;
    if (type && isVetVerified(vet)) return type;
    return directoryReview(vet) ? 'directory_research' : 'unspecified';
}

export function countDirectoryEvidence(vets: readonly Vet[]) {
    const counts = { official_website: 0, government_source: 0, practice_confirmed: 0, community: 0, directory_research: 0, unspecified: 0 };
    for (const vet of vets) counts[directoryEvidence(vet)]++;
    return counts;
}

export function describeDirectoryEvidence(counts: ReturnType<typeof countDirectoryEvidence>): string {
    const { official_website: official, government_source: government, practice_confirmed: practice,
        community, directory_research: researched, unspecified: pending } = counts;
    const statements = [];
    if (official) statements.push(official === 1 ? '1 practice lists English on its own website.' : `${official} practices list English on their own websites.`);
    if (government) statements.push(`A government veterinary source lists English for ${government} ${government === 1 ? 'practice' : 'practices'}.`);
    if (practice) statements.push(practice === 1
        ? 'A practice representative confirmed English support for 1 listing.'
        : `Practice representatives confirmed English support for ${practice} listings.`);
    if (community) statements.push(`Pet owners reported using English at ${community} ${community === 1 ? 'practice' : 'practices'}.`);
    if (researched) statements.push(`EnglishSpeakingVets checked online evidence of English-speaking care for ${researched} ${researched === 1 ? 'practice' : 'practices'}.`);
    if (pending) statements.push(`${pending} ${pending === 1 ? 'listing awaits' : 'listings await'} directory review.`);
    return statements.join(' ');
}

export function evidenceFilter(value: string | null) {
    return value && Object.hasOwn(evidenceLabels, value) ? value : '';
}
