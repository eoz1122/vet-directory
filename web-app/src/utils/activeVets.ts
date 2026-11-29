import type { Vet } from '../types/vet';
import { reviewedCommunityReport } from './verifiedLabel';
import reviewedAliases from '../data/listingAliases.json';

/**
 * Single source of truth for which vets are shown to users.
 * Closed practices and canonical aliases stay in vets.json as an audit trail,
 * but must never render as separate public listings.
 */
export function filterDisplayableVets(vets: Vet[], { preserveMissingEvidence = false } = {}): Vet[] {
    const aliases: Record<string, string> = reviewedAliases;
    const activeIds = new Set(vets.filter(vet => vet.verification?.status !== 'Permanently Closed').map(vet => vet.id));
    const target = (vet: Vet) => vet.canonical_listing_id ?? aliases[vet.id];
    return vets
        .filter(
            (vet) => vet.verification?.status !== 'Permanently Closed'
                && !(target(vet) && activeIds.has(target(vet))),
        )
        .map((vet) => preserveMissingEvidence || vet.verification.evidence_type ? vet : ({
            ...vet,
            verification: {
                ...vet.verification,
                evidence_type: 'community' as const,
                community_report: undefined,
            },
        }))
        .map(vet => {
            const olderRecords = vets.filter(older => target(older) === vet.id);
            if (!olderRecords.length) return vet;
            const records = [vet, ...olderRecords];
            // Validate each report on its own record before combining alias sources.
            const report = records.map(reviewedCommunityReport).find(Boolean);
            const rank = { unspecified: -1, community: 0, official_website: 1, government_source: 2, practice_confirmed: 3 };
            const strongest = records.reduce((best, candidate) =>
                rank[candidate.verification.evidence_type ?? 'unspecified'] > rank[best.verification.evidence_type ?? 'unspecified'] ? candidate : best, vet);
            return {
                ...vet,
                community_status: report ? 'Verified' as const : vet.community_status,
                verification: {
                    ...vet.verification,
                    status: report && strongest.verification.evidence_type === 'community' ? 'Verified' : vet.verification.status,
                    community_report: report,
                    evidence_type: strongest.verification.evidence_type,
                    english_signals: [...new Set(records.flatMap(record => record.verification.english_signals))],
                    source_urls: [...new Set(records.flatMap(record => record.verification.source_urls ?? []))],
                },
                pending_community_confirmations: records.flatMap(record => record.pending_community_confirmations ?? []),
            };
        });
}
