import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import NewsletterSignup from './NewsletterSignup';

describe('NewsletterSignup', () => {
    it('contains hidden labels within the form instead of leaking out of a scroll pane', () => {
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const form = screen.getByLabelText('Email address').closest('form')!;
        expect(form.classList.contains('relative')).toBe(true);
        expect(form.querySelector('label.sr-only')).toBeTruthy();
        expect(form.querySelector('label[aria-hidden="true"].absolute')).toBeTruthy();
    });
    it('does not submit a malformed email domain when native validation is bypassed', () => {
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const email = screen.getByLabelText('Email address');
        fireEvent.change(email, { target: { value: 'preview@example..test' } });
        fireEvent.submit(email.closest('form')!);
        expect(fetch).not.toHaveBeenCalled();
        expect(email.getAttribute('aria-invalid')).toBe('true');
    });
    it('focuses an invalid email on submit even when blur already showed the same error', () => {
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const email = screen.getByLabelText('Email address');
        fireEvent.change(email, { target: { value: 'not-an-email' } });
        fireEvent.blur(email);
        const button = screen.getByRole('button', { name: 'Get periodic updates' });
        button.focus();
        fireEvent.click(button);
        expect(document.activeElement).toBe(email);
        expect(fetch).not.toHaveBeenCalled();
    });
    it('validates an email inline without a request', () => {
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const email = screen.getByLabelText('Email address');
        fireEvent.change(email, { target: { value: 'not-an-email' } });
        fireEvent.submit(email.closest('form')!);
        expect(fetch).not.toHaveBeenCalled();
        expect(email.getAttribute('aria-invalid')).toBe('true');
        expect(document.getElementById(email.getAttribute('aria-describedby')!)?.textContent).toMatch(/valid email/i);
        expect(email.getAttribute('maxlength')).toBe('254');
    });
    it('keeps a newer email editable after the earlier opt-in succeeds and sends no duplicate request', async () => {
        let resolve!: (response: Response) => void;
        vi.mocked(fetch).mockReturnValue(new Promise<Response>(done => { resolve = done; }));
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const email = screen.getByLabelText('Email address') as HTMLInputElement;
        fireEvent.change(email, { target: { value: 'first@example.test' } });
        const form = email.closest('form')!;
        fireEvent.submit(form); fireEvent.submit(form);
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(email.disabled).toBe(false);
        email.focus(); fireEvent.change(email, { target: { value: 'newer@example.test' } });
        await act(async () => { resolve(new Response('{"success":true}')); });
        expect(screen.getByLabelText('Email address')).toBe(email);
        expect(email.value).toBe('newer@example.test');
        expect(document.activeElement).toBe(email);
        expect((await screen.findByRole('status')).textContent).toMatch(/newer email.*not.*submitted/i);
    });
    it.each([false, true])('only attaches a server email error to its own draft (edited=%s)', async edited => {
        let resolve!: (response: Response) => void;
        vi.mocked(fetch).mockReturnValueOnce(new Promise<Response>(done => { resolve = done; }));
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const email = screen.getByLabelText('Email address') as HTMLInputElement;
        fireEvent.change(email, { target: { value: 'first@example.test' } });
        fireEvent.submit(email.closest('form')!);
        email.focus();
        if (edited) fireEvent.change(email, { target: { value: 'newer@example.test' } });
        await act(async () => { resolve(new Response('{"error":"Invalid email format.","field_errors":{"email":"invalid_email"}}', { status: 400 })); });
        expect(email.getAttribute('aria-invalid')).toBe(String(!edited));
        expect(document.activeElement).toBe(email);
        expect((await screen.findByRole('alert')).textContent).toMatch(edited ? /newer email/ : /valid email/i);
    });
    it('trims and lowercases the explicit opt-in email', async () => {
        vi.mocked(fetch).mockResolvedValueOnce(new Response('{"success":true}'));
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: ' Reader@Example.TEST ' } });
        fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));
        await screen.findByRole('status');
        expect(JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string).email).toBe('reader@example.test');
    });
    it('keeps newer client validation while reporting failure of the earlier opt-in', async () => {
        let resolve!: (response: Response) => void;
        vi.mocked(fetch).mockReturnValueOnce(new Promise<Response>(done => { resolve = done; }));
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        const email = screen.getByLabelText('Email address');
        fireEvent.change(email, { target: { value: 'first@example.test' } });
        fireEvent.submit(email.closest('form')!);
        fireEvent.change(email, { target: { value: 'x'.repeat(255) } }); fireEvent.blur(email);
        await act(async () => { resolve(new Response('', { status: 429, headers: { 'Retry-After': '60' } })); });
        expect(email.getAttribute('aria-invalid')).toBe('true');
        expect(document.getElementById(email.getAttribute('aria-describedby')!)?.textContent).toContain('254');
        expect((await screen.findByRole('alert')).textContent).toContain('1 minute');
    });
    it('retains the email when a 200 body lacks an explicit success acknowledgement', async () => {
        vi.mocked(fetch).mockResolvedValue(new Response('{"message":"upstream unavailable"}'));
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'preview@example.test' } });
        fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));
        expect((await screen.findByRole('alert')).textContent).toContain('could not confirm');
        expect((screen.getByLabelText('Email address') as HTMLInputElement).value).toBe('preview@example.test');
        expect(screen.queryByRole('status')).toBeNull();
    });
    it.each([429, 502, 503])('preserves the email draft after an HTML %i response', async (status) => {
        vi.mocked(fetch).mockResolvedValue(new Response('<html>private diagnostic</html>', { status, headers: { 'Retry-After': '120' } }));
        render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'preview@example.test' } });
        fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));
        const alert = await screen.findByRole('alert');
        expect(alert.textContent).toMatch(status === 429 ? /2 minutes/ : /could not confirm/i);
        expect((screen.getByLabelText('Email address') as HTMLInputElement).value).toBe('preview@example.test');
        expect(screen.getByRole('button', { name: 'Get periodic updates' }).hasAttribute('disabled')).toBe(false);
        expect(fetch).toHaveBeenCalledTimes(1);
    });
    it('contains offscreen labels inside the form instead of extending the desktop document', () => {
        const { container } = render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        expect(container.querySelector('form')?.className).toContain('relative');
    });
    it('submits the actual hidden anti-spam field', async () => {
        vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: true }) } as Response);
        const { container } = render(<MemoryRouter><NewsletterSignup /></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'jane@example.com' } });
        fireEvent.change(container.querySelector('input[name="company"]')!, { target: { value: 'bot-filled' } });
        fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));
        await waitFor(() => expect(fetch).toHaveBeenCalled());
        expect(JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string).company).toBe('bot-filled');
    });
    beforeEach(() => {
        localStorage.setItem('cookie-consent', 'accepted');
        window.gtag = vi.fn();
        vi.stubGlobal('fetch', vi.fn());
    });

    it('submits an explicit opt-in and tracks a privacy-safe success event', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: true,
            json: async () => ({ success: true, message: 'Thanks for joining.' }),
        } as Response);

        render(<MemoryRouter><NewsletterSignup source="dog_food_guide" /></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Email address'), {
            target: { value: 'jane@example.com' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));

        expect((await screen.findByRole('status')).textContent).toContain('You are subscribed.');
        expect(fetch).toHaveBeenCalledWith('/api/newsletter', expect.objectContaining({
            method: 'POST',
            body: JSON.stringify({
                email: 'jane@example.com',
                source: 'dog_food_guide',
                consent: true,
                company: '',
            }),
        }));
        expect(window.gtag).toHaveBeenCalledWith('event', 'newsletter_signup_success', {
            form_name: 'newsletter_signup',
            source: 'dog_food_guide',
            event_category: 'engagement',
        });
    });

    it('shows a recoverable error without exposing the email to analytics', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: false,
            json: async () => ({ error: 'Please try again.' }),
        } as Response);

        render(<MemoryRouter><NewsletterSignup source="site_footer" /></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Email address'), {
            target: { value: 'jane@example.com' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));

        expect((await screen.findByRole('alert')).textContent).toContain('Please try again.');
        await waitFor(() => expect(window.gtag).toHaveBeenCalledWith('event', 'newsletter_signup_error', {
            form_name: 'newsletter_signup',
            source: 'site_footer',
            event_category: 'engagement',
        }));
        const analyticsCalls = vi.mocked(window.gtag).mock.calls;
        expect(analyticsCalls.some((call) => JSON.stringify(call).includes('jane@example.com'))).toBe(false);
    });

    it('uses readable light text on the dark footer surface', () => {
        render(<MemoryRouter><NewsletterSignup source="site_footer" tone="dark" /></MemoryRouter>);

        expect(screen.getByRole('heading', { name: 'Practical pet updates for Germany' }).className)
            .toContain('text-secondary');
        expect(screen.getByText(/occasional English-language updates/i).className)
            .toContain('text-secondary');
    });
});
