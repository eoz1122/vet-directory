import { reviewedVisitor } from '../../tests/reviewedVisitor';
import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Vet } from '../types/vet';
import AppMap from './Map';

vi.mock('@vis.gl/react-google-maps', () => ({
    Map: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    AdvancedMarker: () => null,
    InfoWindow: ({ children }: { children: ReactNode }) => <section aria-label="Map practice details">{children}</section>,
    useMap: () => null,
}));
const base: Vet = {
    id: 'test', practice_name: 'Test Practice', city: 'Berlin', district: 'Mitte', address: 'Example 1', coordinates: { lat: 52.52, lng: 13.405 },
    contact: { phone: '+4930123456', website: 'https://example.test' }, community_status: 'Verified',
    verification: { status: 'Verified', last_scanned: '', english_signals: ['English mentioned'], ...reviewedVisitor },
};
function show(vet: Vet) { return render(<AppMap vets={[vet]} selectedCity="Berlin" selectedVet={vet} onSelectVet={vi.fn()} />); }
describe('map evidence and emergency presentation', () => {
    it.each([
        ['official_website', 'Practice website'], ['practice_confirmed', 'Practice confirmation'], ['government_source', 'Government source'], ['community', 'Community evidence'],
    ] as const)('uses the shared %s evidence label', (evidence_type, label) => {
        show({ ...base, verification: { ...base.verification, evidence_type } });
        expect(screen.getByText(label, { exact: true })).toBeTruthy();
        expect(screen.queryByText('English Verified')).toBeNull();
    });
    it('identifies missing source types even on previously verified catalogue records', () => {
        show({ ...base, verification: { ...base.verification, evidence_type: undefined } });
        expect(screen.getByText('English support unconfirmed')).toBeTruthy();
    });
    it('does not promote an unconfirmed listing just because its signals are nonempty', () => {
        show({ ...base, community_status: 'Pending', verification: { ...base.verification, status: 'Pending' } });
        expect(screen.getByText('English support unconfirmed', { exact: true })).toBeTruthy();
        expect(screen.queryByText('English Verified')).toBeNull();
    });
    it('shows recorded 24h availability without English evidence and exposes a call action', () => {
        show({ ...base, verification: { ...base.verification, english_signals: [], emergency_services: '24/7 emergency clinic' } });
        expect(screen.getByText('24h Emergency Service')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Call Test Practice' }).getAttribute('href')).toBe('tel:+4930123456');
    });
    it('does not describe telephone-only availability as a 24h clinic', () => {
        show({ ...base, verification: { ...base.verification, emergency_services: '24/7 telephone advice only' } });
        expect(screen.queryByText('24h Emergency Service')).toBeNull();
    });
});
