import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import Contact from './Contact';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../data/vets.json', () => ({ default: [
    { id: 'Berlin-17', practice_name: 'Tierarztpraxis Bartels & Wende', verification: { status: 'Verified' } },
    { id: 'Berlin-16', practice_name: 'Catalog Practice Lorenz', verification: { status: 'Verified' } },
] }));

function renderContact(initialEntry = '/contact') {
    return render(
        <HelmetProvider>
            <MemoryRouter initialEntries={[initialEntry]}>
                <Contact />
            </MemoryRouter>
        </HelmetProvider>,
    );
}

function completeRequiredFields() {
    fireEvent.change(screen.getByLabelText('Your Name'), {
        target: { value: 'Jane Doe' },
    });
    fireEvent.change(screen.getByLabelText('Your Email'), {
        target: { value: 'jane@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Message'), {
        target: { value: 'Please help with a directory question.' },
    });
}

describe('Contact analytics', () => {
    it('retains the contact draft when a 200 body lacks an explicit success acknowledgement', async () => {
        vi.mocked(fetch).mockResolvedValue(new Response('{"message":"upstream unavailable"}'));
        renderContact();
        completeRequiredFields();
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        expect((await screen.findByRole('alert')).textContent).toContain('could not confirm');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('Please help with a directory question.');
        expect(screen.queryByText('Message Sent')).toBeNull();
    });
    it.each([429, 502, 503])('preserves all contact fields after HTML %i and keeps errors readable', async (status) => {
        vi.mocked(fetch).mockResolvedValue(new Response('<html>private diagnostic</html>', { status, headers: { 'Retry-After': '120' } }));
        renderContact();
        completeRequiredFields();
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        const alert = await screen.findByRole('alert');
        expect(alert.textContent).toMatch(status === 429 ? /2 minutes/ : /could not confirm/i);
        expect((screen.getByLabelText('Your Name') as HTMLInputElement).value).toBe('Jane Doe');
        expect((screen.getByLabelText('Your Email') as HTMLInputElement).value).toBe('jane@example.com');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('Please help with a directory question.');
        await waitFor(() => expect(document.activeElement).toBe(alert));
        expect(fetch).toHaveBeenCalledTimes(1);
    });
    it('submits the actual hidden anti-spam field', async () => {
        vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: true }) } as Response);
        const { container } = renderContact();
        completeRequiredFields();
        const hidden = container.querySelector('input[name="company"]');
        expect(hidden).not.toBeNull();
        fireEvent.change(hidden!, { target: { value: 'bot-filled' } });
        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        await waitFor(() => expect(fetch).toHaveBeenCalled());
        expect(JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string).company).toBe('bot-filled');
    });
    beforeEach(() => {
        localStorage.setItem('cookie-consent', 'accepted');
        window.gtag = vi.fn();
        vi.stubGlobal('fetch', vi.fn());
    });

    it('tracks one distinct conversion after a successful API response', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: true,
            json: async () => ({ success: true, message: 'sent' }),
        } as Response);
        renderContact();
        completeRequiredFields();

        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));

        const successStatus = await screen.findByRole('status');
        expect(successStatus.textContent).toContain('Message Sent!');
        await waitFor(() => expect(document.activeElement).toBe(successStatus));
        expect(window.gtag).toHaveBeenCalledTimes(1);
        expect(window.gtag).toHaveBeenCalledWith('event', 'contact_form_success', {
            form_name: 'contact_form',
            form_topic: 'general',
            event_category: 'engagement',
            event_label: 'Contact Form - general',
        });
    });

    it('records a privacy-safe failure event when the API rejects the submission', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: false,
            json: async () => ({ error: 'Please try again.' }),
        } as Response);
        renderContact();
        completeRequiredFields();

        fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));

        const errorAlert = await screen.findByRole('alert');
        expect(errorAlert.textContent).toContain('Please try again.');
        expect(document.activeElement).toBe(errorAlert);
        expect(window.gtag).toHaveBeenCalledTimes(1);
        expect(window.gtag).toHaveBeenCalledWith('event', 'contact_form_error', {
            form_name: 'contact_form',
            form_topic: 'general',
            event_category: 'engagement',
        });
    });

    it('does not preserve an unsupported topic from the URL', () => {
        renderContact('/contact?topic=private-query-value');

        expect((screen.getByLabelText('I want to...') as HTMLSelectElement).value)
            .toBe('general');
    });

    it('prefills a report from navigation state without requiring query parameters', async () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={[{
                    pathname: '/contact',
                    state: {
                        topic: 'report_issue',
                        vetId: 'Berlin-17',
                        vetName: 'Tierarztpraxis Bartels & Wende',
                        reason: 'Data Incorrect',
                    },
                }]}>
                    <Contact />
                </MemoryRouter>
            </HelmetProvider>,
        );

        await waitFor(() => {
            const message = screen.getByLabelText('Message') as HTMLTextAreaElement;
            expect(message.value).toContain('Practice: Tierarztpraxis Bartels & Wende');
            expect(message.value).toContain('ID: Berlin-17');
        });
    });

    it('continues to prefill reports from legacy query parameters', async () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={[
                    '/contact?topic=report_issue&vetId=Berlin-16&vetName=Tierarztpraxis%20Lorenz&reason=Data%20Incorrect',
                ]}>
                    <Contact />
                </MemoryRouter>
            </HelmetProvider>,
        );

        await waitFor(() => {
            const message = screen.getByLabelText('Message') as HTMLTextAreaElement;
            expect(message.value).toContain('Practice: Catalog Practice Lorenz');
            expect(message.value).not.toContain('Practice: Tierarztpraxis Lorenz');
            expect(message.value).toContain('ID: Berlin-16');
        });
    });

    it('prefills a practice confirmation request with the listing identity', async () => {
        renderContact('/contact?topic=vet_owner&vetId=test-vet&vetName=Test%20Veterinary%20Clinic');

        await waitFor(() => {
            expect((screen.getByLabelText('I want to...') as HTMLSelectElement).value)
                .toBe('vet_owner');
            const message = screen.getByLabelText('Message') as HTMLTextAreaElement;
            expect(message.value).toContain('Practice: Test Veterinary Clinic');
            expect(message.value).toContain('ID: test-vet');
            expect(message.value).toContain('practice representative');
        });
    });
});
