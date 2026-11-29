import type { Vet } from '../src/types/vet';

const source = 'https://reports.example.test/visits/1';
export const reviewedVisitor = {
    evidence_type: 'community',
    source_urls: [source],
    community_report: {
        source_url: source,
        summary: 'A visitor reported speaking English during their appointment.',
        reviewed_on: '2026-01-01',
    },
} satisfies Pick<Vet['verification'], 'evidence_type' | 'source_urls' | 'community_report'>;
