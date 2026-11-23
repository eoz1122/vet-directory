import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import NewsletterSignup from './NewsletterSignup';

describe('NewsletterSignup', () => {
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
