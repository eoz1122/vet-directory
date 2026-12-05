import { reviewedVisitor } from '../../../tests/reviewedVisitor';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { VetWithDistance } from '../../types/vet';
import { VetCard } from './VetCard';

const vet: VetWithDistance = {
    id: 'hierarchy-test', practice_name: 'Example Veterinary Practice with a Long Name',
    city: 'Berlin', district: 'Mitte', address: 'Example Street 1, Berlin', distance: 1.2,
    coordinates: { lat: 52.5, lng: 13.4 },
    contact: { phone: '+49 30 123456', website: 'https://example.test' },
    community_status: 'Verified',
    verification: { status: 'Verified', last_scanned: '2025-01-01', ...reviewedVisitor, english_signals: [] },
};

function show(value = vet) {
    return render(<MemoryRouter><VetCard vet={value} onSelect={vi.fn()} onReportIssue={vi.fn()} /></MemoryRouter>);
}
function precedes(first: Element, second: Element) {
    return Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
}
beforeEach(() => vi.stubGlobal('fetch', vi.fn()));

describe('compact card decision hierarchy', () => {
    it('shows recorded provenance on the directory row and keeps contribution actions in a disclosure', () => {
        const legacy = { ...vet, verification: { ...vet.verification, evidence_type: undefined } };
        render(<MemoryRouter><VetCard vet={legacy} directoryLayout /></MemoryRouter>);
        expect(screen.getByText('Awaiting directory review')).toBeTruthy();
        expect(screen.getByText('Report or contribute').closest('details')).toBeTruthy();
        expect(screen.queryByText('Community Confirmed')).toBeNull();
    });
    it('gives the practice name the full header before location and distance, without a competing badge', () => {
        show();
        const header = screen.getByRole('article').querySelector('header');
        const heading = screen.getByRole('heading', { name: vet.practice_name });
        expect(screen.getByRole('article').className).toContain('@container/card');
        expect(header).not.toBeNull();
        expect(header?.firstElementChild).toBe(heading);
        expect(header?.contains(screen.getByText('Berlin'))).toBe(true);
        expect(header?.contains(screen.getByText(/1\.2 km/))).toBe(true);
        expect(header?.contains(screen.getByRole('button', { name: 'Verification evidence: Community Confirmed' }))).toBe(false);
        expect(heading.className).not.toMatch(/truncate|line-clamp/);
    });

    it('pairs readable English evidence with a quieter, touch-accessible source badge', () => {
        show();
        const evidence = screen.getByRole('group', { name: 'English-language evidence' });
        const badge = within(evidence).getByRole('button', { name: 'Verification evidence: Community Confirmed' });
        const signal = within(evidence).getByText(reviewedVisitor.community_report.summary);
        expect(badge.className).toContain('min-h-11');
        expect(badge.className).toContain('text-[11px]');
        expect(badge.className).not.toMatch(/bg-accent\/20|uppercase|font-black/);
        expect(signal.className).toContain('text-[12px]');
        expect(signal.className).not.toMatch(/italic|line-clamp|truncate/);
    });

    it('does not repeat the city as its own neighborhood chip', () => {
        show({ ...vet, district: 'Berlin' });
        expect(screen.getAllByText('Berlin')).toHaveLength(1);
    });

    it('lets long evidence use the full card width below the source instead of a permanent narrow column', () => {
        const signal = 'The practice team page explicitly states that veterinarians Bernhard Regensburger and Daniela Haupt speak English, and that Julie Minner Viegas speaks fluent English';
        show({ ...vet, verification: { ...vet.verification, evidence_type: 'official_website', english_signals: [signal] } });
        const evidence = screen.getByRole('group', { name: 'English-language evidence' });
        const badge = within(evidence).getByRole('button', { name: /Verification evidence/ });
        expect(evidence.className).toContain('flow-root');
        expect(badge.parentElement?.parentElement?.className).toContain('float-left');
        expect(within(evidence).getByText(signal).className).not.toMatch(/line-clamp|truncate/);
    });

    it('puts decision evidence and contact actions before contribution controls and check metadata', () => {
        show();
        const article = screen.getByRole('article');
        const evidence = screen.getByRole('group', { name: 'English-language evidence' });
        const call = screen.getByRole('link', { name: `Call ${vet.practice_name}` });
        const contribution = screen.getByRole('group', { name: 'Contribute to this listing' });
        expect(precedes(article.querySelector('header')!, evidence)).toBe(true);
        expect(precedes(evidence, call)).toBe(true);
        expect(precedes(call, contribution)).toBe(true);
        expect(precedes(contribution, screen.getByText('Last checked: 2026'))).toBe(true);
        expect(call.className).toContain('bg-primary');
        const patient = within(contribution).getByRole('button', { name: `I visited ${vet.practice_name} and English was available` });
        expect(patient.className).not.toMatch(/bg-primary\s|font-black/);
        expect(fetch).not.toHaveBeenCalled();
    });

    it('keeps emergency scope ahead of English evidence and preserves the prominent full-width call', () => {
        show({ ...vet, verification: { ...vet.verification, emergency_services: '24/7 emergency clinic' } });
        const emergency = screen.getByText('24h Emergency Service');
        const evidence = screen.getByRole('group', { name: 'English-language evidence' });
        const call = screen.getByRole('link', { name: `Call ${vet.practice_name}` });
        expect(precedes(emergency, evidence)).toBe(true);
        expect(precedes(evidence, call)).toBe(true);
        expect(call.className).toContain('bg-red-600');
        expect(call.className).toContain('w-full');
        expect(call.className).toContain('min-h-11');
    });

    it('does not describe telephone-only help as a 24-hour clinic', () => {
        show({ ...vet, verification: { ...vet.verification, emergency_services: '24/7 telephone advice only' } });
        expect(screen.queryByText('24h Emergency Service')).toBeNull();
        expect(screen.getByRole('link', { name: `Call ${vet.practice_name}` }).className).toContain('bg-primary');
    });

    it('shows the recorded research date on a compact editor-reviewed card', () => {
        show({ ...vet, verification: {
            ...vet.verification, evidence_type: undefined, directory_review: { attested_on: '2026-12-05' },
        } });
        const date = screen.getByText('2026-12-05');
        expect(date.getAttribute('datetime')).toBe('2026-12-05');
        expect(date.parentElement?.textContent).toContain('Research recorded');
        expect(screen.queryByText('English availability: confirm when booking')).toBeNull();
    });

    it('retains explicit unconfirmed evidence when there is no source signal', () => {
        show({ ...vet, community_status: 'Community Sourced', verification: { ...vet.verification, status: 'Community Sourced', english_signals: [] } });
        const evidence = screen.getByRole('group', { name: 'English-language evidence' });
        expect(within(evidence).getByRole('button', { name: 'Verification evidence: Confirmation Needed' })).toBeTruthy();
        expect(within(evidence).getByText('Ask which English-speaking clinician is available when booking.')).toBeTruthy();
        expect(screen.queryByText('Last checked: 2026')).toBeNull();
    });

    it('keeps a clear map fallback for a mobile practice without direct contacts', () => {
        show({ ...vet, address: 'Mobile Service', contact: { phone: null, website: null } });
        expect(screen.getByText(/Mobile Service - Berlin/)).toBeTruthy();
        expect(screen.getByText('No direct website or phone listed')).toBeTruthy();
        expect(screen.getByRole('link', { name: `Search for ${vet.practice_name} on Google Maps` }).className).toContain('min-h-11');
        expect(screen.queryByRole('link', { name: `Call ${vet.practice_name}` })).toBeNull();
    });

    it('retains the source tooltip and Escape dismissal after moving the badge', () => {
        show();
        const badge = screen.getByRole('button', { name: 'Verification evidence: Community Confirmed' });
        fireEvent.click(badge);
        expect(screen.getByRole('tooltip').textContent).toContain('Community members have confirmed English availability');
        fireEvent.keyDown(badge, { key: 'Escape' });
        expect(badge.getAttribute('aria-expanded')).toBe('false');
    });
});
