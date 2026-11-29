import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Contact from './Contact';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../data/vets.json', () => ({ default: [
    ...['Leipzig', 'Berlin', 'Stuttgart', 'Cologne', 'Munich', 'Düsseldorf', 'Überlingen', 'Leipzig', '', 'Unknown'].map((city, index) => ({
        id: `active-${index}`, practice_name: `Example Practice ${index}`, city,
        verification: { status: 'Verified', english_signals: [] },
    })),
    { id: 'closed', city: 'Closed-only City', verification: { status: 'Permanently Closed', english_signals: [] } },
    { id: 'alias', city: 'Alias-only City', canonical_listing_id: 'active-0', verification: { status: 'Verified', english_signals: [] } },
] }));

function show(topic = 'submit_vet') {
    render(<HelmetProvider><MemoryRouter initialEntries={[`/contact?topic=${topic}`]}><Contact /></MemoryRouter></HelmetProvider>);
}
function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
}
function complete() {
    change('Your Name', 'Example Tester');
    change('Your Email', 'tester@example.test');
    change('Practice Name', 'Synthetic Practice');
    change('Why do you recommend them?', 'Please review this synthetic practice.');
}
function submittedPayload() {
    return JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string);
}

beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{"success":true}', { headers: { 'Content-Type': 'application/json' } })));
});

describe('Contact active city selection', () => {
    it.each(['submit_vet', 'vet_owner'])('offers sorted unique active cities for %s, without closed or alias-only cities', (topic) => {
        show(topic);
        const values = within(screen.getByLabelText('City')).getAllByRole('option').map(option => option.getAttribute('value'));
        expect(values).toEqual(['', 'Berlin', 'Cologne', 'Düsseldorf', 'Leipzig', 'Munich', 'Stuttgart', 'Überlingen', 'Other']);
    });

    it.each(['Leipzig', 'Stuttgart', 'Düsseldorf', 'Überlingen'])('submits a catalog city without requiring Other: %s', async (city) => {
        show(); complete(); change('City', city);
        expect(screen.queryByLabelText('Specify City Name')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        await screen.findByText('Message Sent!');
        expect(submittedPayload()).toMatchObject({ topic: 'submit_vet', vetCity: city, otherCity: '' });
    });

    it.each([['Köln', 'Cologne'], ['Muenchen', 'Munich'], ['München', 'Munich']])(
        'uses the existing directory alias for an Other entry %s', async (typed, canonical) => {
            show(); complete(); change('City', 'Other'); change('Specify City Name', typed);
            fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
            await screen.findByText('Message Sent!');
            expect(submittedPayload()).toMatchObject({ vetCity: canonical, otherCity: '' });
        },
    );

    it('keeps genuinely new cities available through Other', async () => {
        show(); complete(); change('City', 'Other'); change('Specify City Name', '  New Example City  ');
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        await screen.findByText('Message Sent!');
        expect(submittedPayload()).toMatchObject({ vetCity: 'Other', otherCity: 'New Example City' });
    });

    it('omits hidden Other text after switching to a catalog city, without erasing the draft', async () => {
        vi.mocked(fetch).mockRejectedValue(new TypeError('Synthetic network failure'));
        show(); complete(); change('City', 'Other'); change('Specify City Name', 'New Example City'); change('City', 'Stuttgart');
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        await screen.findByRole('alert');
        expect(submittedPayload()).toMatchObject({ vetCity: 'Stuttgart', otherCity: '' });
        change('City', 'Other');
        expect((screen.getByLabelText('Specify City Name') as HTMLInputElement).value).toBe('New Example City');
    });

    it('requires the Other city name before submitting', async () => {
        show(); complete(); change('City', 'Other');
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        expect(fetch).not.toHaveBeenCalled();
        expect(await screen.findByText('Enter the city name.')).toBeTruthy();
    });

    it('preserves the selected city and typed fields after a rate-limit response', async () => {
        vi.mocked(fetch).mockResolvedValue(new Response('{"error":"Too many requests"}', { status: 429, headers: { 'Retry-After': '60' } }));
        show(); complete(); change('City', 'Leipzig');
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        await screen.findByRole('alert');
        expect((screen.getByLabelText('City') as HTMLSelectElement).value).toBe('Leipzig');
        expect((screen.getByLabelText('Practice Name') as HTMLInputElement).value).toBe('Synthetic Practice');
        expect((screen.getByLabelText('Why do you recommend them?') as HTMLTextAreaElement).value).toBe('Please review this synthetic practice.');
    });

    it('keeps practice-owner context while selecting a newly available city', async () => {
        show('vet_owner&vetId=active-2&vetName=Synthetic%20Owner%20Practice');
        await waitFor(() => expect((screen.getByLabelText('Practice Name') as HTMLInputElement).value).toBe('Synthetic Owner Practice'));
        change('City', 'Stuttgart');
        expect((screen.getByLabelText('I want to...') as HTMLSelectElement).value).toBe('vet_owner');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toContain('ID: active-2');
        expect((screen.getByLabelText('City') as HTMLSelectElement).value).toBe('Stuttgart');
    });
});
