import type { Vet } from '../types/vet';
import reviewedAliases from '../data/listingAliases.json';

export interface ReportIssueNavigationState {
    topic: 'report_issue';
    vetId: string;
    vetName: string;
    reason: string;
}

const isBoundedString = (value: unknown, maxLength: number): value is string => (
    typeof value === 'string' && value.length > 0 && value.length <= maxLength
);

export const isReportIssueNavigationState = (
    value: unknown,
): value is ReportIssueNavigationState => {
    if (!value || typeof value !== 'object') return false;

    const candidate = value as Partial<ReportIssueNavigationState>;
    return candidate.topic === 'report_issue'
        && isBoundedString(candidate.vetId, 100)
        && isBoundedString(candidate.vetName, 200)
        && isBoundedString(candidate.reason, 100);
};
const reasonLabels = {
    data_incorrect: 'Data Incorrect',
    permanently_closed: 'Permanently Closed',
    owner_removal: 'Owner Request Removal',
} as const;
type ReportReason = keyof typeof reasonLabels;

function reportReason(value: unknown): ReportReason | null {
    if (typeof value !== 'string') return null;
    switch (value) {
        case 'data_incorrect': case 'Data Incorrect': case 'Data Error': return 'data_incorrect';
        case 'permanently_closed': case 'Permanently Closed': return 'permanently_closed';
        case 'owner_removal': case 'Owner Request Removal': return 'owner_removal';
        default: return null;
    }
}

export function buildReportIssueHref(vetId: string, reason: string): string {
    const code = reportReason(reason);
    if (!isBoundedString(vetId, 100) || !code) return '/contact?topic=report_issue';
    return `/contact?${new URLSearchParams({ topic: 'report_issue', vetId, reason: code })}`;
}

interface ReportContext {
    status: 'none' | 'generic' | 'ready' | 'invalid';
    message: string;
    notice: string;
}
const noReport: ReportContext = { status: 'none', message: '', notice: '' };
const invalidReport: ReportContext = {
    status: 'invalid', message: '',
    notice: "We couldn't match this report link to a practice and correction type. Find the listing in the directory and choose Report issue again, or describe the practice below.",
};

/** Resolve public report context without trusting supplied names or free-form reasons. */
export function resolveReportIssue(
    params: URLSearchParams,
    state: unknown,
    vets: readonly Vet[],
    aliases: Readonly<Record<string, string>> = reviewedAliases,
): ReportContext {
    const explicit = params.has('topic') || params.has('vetId') || params.has('reason');
    const legacy = isReportIssueNavigationState(state) ? state : null;
    if (explicit ? params.get('topic') !== 'report_issue' : !legacy) return noReport;
    if (explicit && params.getAll('topic').length === 1 && !['vetId', 'vetName', 'reason'].some(key => params.has(key))) {
        return { status: 'generic', message: '', notice: '' };
    }
    if (explicit && ['topic', 'vetId', 'reason'].some(key => params.getAll(key).length !== 1)) return invalidReport;
    const id = explicit ? params.get('vetId') : legacy?.vetId;
    const reason = reportReason(explicit ? params.get('reason') : legacy?.reason);
    if (!isBoundedString(id, 100) || !reason) return invalidReport;

    const visited = new Set<string>();
    let current = id;
    // Bound traversal even when reviewed data accidentally contains an alias cycle.
    for (let hop = 0; hop < 20; hop += 1) {
        if (visited.has(current)) return invalidReport;
        visited.add(current);
        const vet = vets.find(candidate => candidate.id === current);
        const target = vet?.canonical_listing_id ?? (Object.hasOwn(aliases, current) ? aliases[current] : undefined);
        if (target) { current = target; continue; }
        if (!vet) return invalidReport;
        return {
            status: 'ready',
            message: `[REPORT] ${reasonLabels[reason]}\nPractice: ${vet.practice_name}\nID: ${vet.id}\n\nDetails: `,
            notice: vet.verification.status === 'Permanently Closed'
                ? 'This practice is marked as permanently closed in our directory. You can still send a correction for human review.'
                : '',
        };
    }
    return invalidReport;
}
