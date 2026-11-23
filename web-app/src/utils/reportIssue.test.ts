import { describe, expect, it } from 'vitest';
import type { Vet } from '../types/vet';
import { buildReportIssueHref, resolveReportIssue } from './reportIssue';

const reportVets: Vet[] = [
    { id: 'Berlin-17', practice_name: 'Trusted Practice & Team', city: 'Berlin', district: 'Mitte', address: 'Example Street 1', coordinates: { lat: 52, lng: 13 }, contact: { website: null, phone: null }, verification: { status: 'Verified', last_scanned: '', english_signals: [] } },
    { id: 'closed-vet', practice_name: 'Closed Practice', city: 'Berlin', district: '', address: '', coordinates: { lat: 52, lng: 13 }, contact: { website: null, phone: null }, verification: { status: 'Permanently Closed', last_scanned: '', english_signals: [] } },
    { id: 'old-vet', canonical_listing_id: 'Berlin-17', practice_name: 'Old Practice Name', city: 'Berlin', district: '', address: '', coordinates: { lat: 52, lng: 13 }, contact: { website: null, phone: null }, verification: { status: 'Verified', last_scanned: '', english_signals: [] } },
];

const resolve = (query: string, state: unknown = null) => resolveReportIssue(new URLSearchParams(query), state, reportVets);

describe('shareable report context', () => {
    it('builds a URL containing only a public identity and known reason code', () => {
        expect(buildReportIssueHref('Berlin-17', 'Data Error')).toBe('/contact?topic=report_issue&vetId=Berlin-17&reason=data_incorrect');
        expect(buildReportIssueHref('Berlin-17', 'Data Incorrect')).toBe(buildReportIssueHref('Berlin-17', 'data_incorrect'));
        expect(buildReportIssueHref('Berlin-17', 'untrusted')).toBe('/contact?topic=report_issue');
    });
    it('resolves names from the catalog and ignores a tampered query name', () => {
        const result = resolve('topic=report_issue&vetId=Berlin-17&reason=data_incorrect&vetName=Injected');
        expect(result.status).toBe('ready');
        expect(result.message).toContain('Practice: Trusted Practice & Team');
        expect(result.message).not.toContain('Injected');
    });
    it('keeps legacy router state compatible without trusting its practice name', () => {
        const result = resolve('', { topic: 'report_issue', vetId: 'Berlin-17', vetName: 'Forged Name', reason: 'Data Incorrect' });
        expect(result.message).toContain('Practice: Trusted Practice & Team');
        expect(result.message).not.toContain('Forged Name');
    });
    it.each(['Data Incorrect', 'Data Error', 'Permanently Closed', 'Owner Request Removal'])('recognizes legacy reason %s', reason => {
        expect(resolve(`topic=report_issue&vetId=Berlin-17&reason=${encodeURIComponent(reason)}`).status).toBe('ready');
    });
    it('resolves canonical aliases instead of reporting stale names', () => {
        const result = resolve('topic=report_issue&vetId=old-vet&reason=data_incorrect');
        expect(result.message).toContain('ID: Berlin-17');
        expect(result.message).not.toContain('Old Practice Name');
    });
    it('resolves reviewed aliases even when no old catalog record exists', () => {
        const result = resolveReportIssue(new URLSearchParams('topic=report_issue&vetId=reviewed-old&reason=data_incorrect'), null, reportVets, { 'reviewed-old': 'Berlin-17' });
        expect(result.message).toContain('ID: Berlin-17');
    });
    it('allows a closed listing correction with an explicit status notice', () => {
        const result = resolve('topic=report_issue&vetId=closed-vet&reason=permanently_closed');
        expect(result.status).toBe('ready');
        expect(result.notice).toMatch(/marked as permanently closed/i);
        expect(result.message).toContain('Practice: Closed Practice');
    });
    it.each([
        'topic=report_issue&vetId=unknown&reason=data_incorrect',
        'topic=report_issue&vetId=Berlin-17&reason=untrusted',
        'topic=report_issue&vetId=Berlin-17',
        'topic=report_issue&reason=data_incorrect',
        'topic=report_issue&vetName=SuppliedName',
        'topic=report_issue&vetId=Berlin-17&vetId=closed-vet&reason=data_incorrect',
        'topic=report_issue&vetId=Berlin-17&reason=data_incorrect&reason=permanently_closed',
        `topic=report_issue&vetId=${'x'.repeat(101)}&reason=data_incorrect`,
    ])('fails safely for malformed or unknown context: %s', query => {
        const result = resolve(query);
        expect(result.status).toBe('invalid');
        expect(result.message).toBe('');
        expect(result.notice).toMatch(/report link/i);
    });
    it('does not let router state override a broken explicit URL', () => {
        expect(resolve('topic=report_issue&vetId=unknown&reason=data_incorrect', { topic: 'report_issue', vetId: 'Berlin-17', vetName: 'Trusted Practice', reason: 'Data Incorrect' }).status).toBe('invalid');
    });
    it('bounds alias traversal and rejects missing targets', () => {
        for (const aliases of [{ 'Berlin-17': 'Berlin-17' }, { 'Berlin-17': 'missing' }, { 'Berlin-17': 'cycle', cycle: 'Berlin-17' }]) {
            expect(resolveReportIssue(new URLSearchParams('topic=report_issue&vetId=Berlin-17&reason=data_incorrect'), null, reportVets, aliases).status).toBe('invalid');
        }
    });
    it('does not affect ordinary contact and owner flows', () => {
        expect(resolve('').status).toBe('none');
        expect(resolve('topic=vet_owner&vetId=Berlin-17').status).toBe('none');
    });
    it('keeps intentionally generic report links neutral rather than broken', () => {
        const result = resolve('topic=report_issue');
        expect(result.status).toBe('generic');
        expect(result.message).toBe('');
        expect(result.notice).toBe('');
    });
});
