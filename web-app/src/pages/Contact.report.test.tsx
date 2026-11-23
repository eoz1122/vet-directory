import { fireEvent, render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Contact from './Contact';
import GuideDisclaimer from '../components/GuideDisclaimer';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../data/vets.json', () => ({ default: [
    { id: 'Berlin-17', practice_name: 'Catalog Practice', verification: { status: 'Verified' } },
    { id: 'old-vet', canonical_listing_id: 'Berlin-17', practice_name: 'Old Name', verification: { status: 'Verified' } },
    { id: 'closed-vet', practice_name: 'Closed Practice', verification: { status: 'Permanently Closed' } },
] }));

function Navigation() { const navigate = useNavigate(); return <button onClick={() => navigate('/contact?topic=report_issue&vetId=closed-vet&reason=data_incorrect')}>Another report</button>; }
function show(query: string) { return render(<HelmetProvider><MemoryRouter initialEntries={[query]}><Contact /><Navigation /></MemoryRouter></HelmetProvider>); }

describe('contact report links without navigation state', () => {
    it('keeps the generic guide disclaimer report path free of broken-link warnings', () => {
        const { unmount } = render(<MemoryRouter><GuideDisclaimer /></MemoryRouter>);
        const query = screen.getByRole('link', { name: /report an outdated detail/i }).getAttribute('href')!;
        unmount(); show(query);
        expect((screen.getByLabelText('I want to...') as HTMLSelectElement).value).toBe('report_issue');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('');
        expect(screen.queryByRole('status')).toBeNull();
        expect(screen.queryByRole('link', { name: 'Find the practice in the directory' })).toBeNull();
    });
    it('prefills a copied/reloaded link from catalog identity, not URL name', () => {
        const query = '/contact?topic=report_issue&vetId=Berlin-17&reason=data_incorrect&vetName=Forged';
        const { unmount } = show(query);
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toContain('Practice: Catalog Practice');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).not.toContain('Forged');
        unmount(); show(query);
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toContain('ID: Berlin-17');
    });
    it('provides directory recovery for unknown listing IDs without fabricated prefill', () => {
        show('/contact?topic=report_issue&vetId=unknown&vetName=Forged&reason=data_incorrect');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('');
        expect(screen.getByRole('status').textContent).toMatch(/report link/i);
        expect(screen.getByRole('link', { name: 'Find the practice in the directory' }).getAttribute('href')).toBe('/');
    });
    it('keeps closed practices reportable with readable human-review guidance', () => {
        show('/contact?topic=report_issue&vetId=closed-vet&reason=permanently_closed');
        expect(screen.getByRole('status').textContent).toMatch(/marked as permanently closed/i);
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toContain('Practice: Closed Practice');
    });
    it('does not overwrite typed details on ordinary rerenders', () => {
        show('/contact?topic=report_issue&vetId=Berlin-17&reason=data_incorrect');
        fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'My detailed correction.' } });
        fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'Example Tester' } });
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('My detailed correction.');
    });
    it('updates context on a deliberate report-link navigation', () => {
        show('/contact?topic=report_issue&vetId=Berlin-17&reason=data_incorrect');
        fireEvent.click(screen.getByRole('button', { name: 'Another report' }));
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toContain('Practice: Closed Practice');
    });
});
