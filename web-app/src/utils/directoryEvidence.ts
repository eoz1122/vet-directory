import type { Vet } from '../types/vet';
import { isVetVerified } from './verifiedLabel';

export const evidenceLabels = {
    official_website: 'Practice website',
    government_source: 'Government source',
    practice_confirmed: 'Practice confirmation',
    community: 'Community evidence',
    unspecified: 'English support unconfirmed',
} as const;

export function directoryEvidence(vet: Vet): keyof typeof evidenceLabels {
    const type = vet.verification?.evidence_type;
    if (type === 'community' && !isVetVerified(vet)) return 'unspecified';
    return type && Object.hasOwn(evidenceLabels, type) ? type : 'unspecified';
}

export function evidenceFilter(value: string | null) {
    return value && Object.hasOwn(evidenceLabels, value) ? value : '';
}
