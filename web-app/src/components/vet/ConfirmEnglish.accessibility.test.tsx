import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Vet } from '../../types/vet';
import { ConfirmEnglish } from './ConfirmEnglish';

const vet: Vet = {
    id: 'test-vet',
    practice_name: 'Test Veterinary Clinic',
    city: 'Berlin',
    district: 'Mitte',
    address: 'Example Street 1',
    coordinates: { lat: 52.52, lng: 13.405 },
    contact: { website: null, phone: null },
    verification: {
        status: 'Verified',
        last_scanned: '2026-07-01',
        english_signals: [],
    },
};

describe('ConfirmEnglish accessibility', () => {
    it('uses a secondary two-column contribution row without shrinking either touch target', () => {
        render(<ConfirmEnglish vet={vet} />);
        const group = screen.getByRole('group', { name: 'Contribute to this listing' });
        const button = screen.getByRole('button', { name: 'I visited Test Veterinary Clinic and English was available' });
        const owner = screen.getByRole('link', { name: 'Practice representative? Confirm directly' });
        expect(group.className).toContain('grid-cols-[minmax(0,1fr)_auto]');
        expect(button.className).toContain('min-h-11');
        expect(button.className).not.toContain('border-primary/10');
        expect(owner.className).toContain('min-h-11');
        expect(owner.className).toContain('@sm/card:max-w-none');
        expect(owner.textContent).toBe('Practice representative? Confirm directly');
        expect(owner.getAttribute('href')).toContain('vetId=test-vet');
        expect(fetch).not.toHaveBeenCalled();
    });
    it('does not confirm English availability for a message-only 200 response', async () => {
        vi.mocked(fetch).mockResolvedValue(new Response('{"message":"upstream unavailable"}'));
        render(<ConfirmEnglish vet={vet} />);
        fireEvent.click(screen.getByRole('button', { name: 'I visited Test Veterinary Clinic and English was available' }));
        expect((await screen.findByRole('alert')).textContent).toContain('could not confirm');
        expect(screen.queryByRole('status')).toBeNull();
    });
    it('submits the hidden anti-spam field and a bounded request signal', async () => {
        vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: true }) } as Response);
        const { container } = render(<ConfirmEnglish vet={vet} />);
        const input = container.querySelector('input[name="company"]');
        expect(input).not.toBeNull();
        fireEvent.change(input!, { target: { value: 'filled-by-bot' } });
        fireEvent.click(screen.getByRole('button', { name: 'I visited Test Veterinary Clinic and English was available' }));
        await waitFor(() => expect(fetch).toHaveBeenCalled());
        const options = vi.mocked(fetch).mock.calls[0][1]!;
        expect(options.signal).toBeInstanceOf(AbortSignal);
        expect(JSON.parse(options.body as string).company).toBe('filled-by-bot');
    });
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
    });

    it('keeps focus during submission and announces an API failure', async () => {
        let resolveRequest: ((response: Response) => void) | undefined;
        vi.mocked(fetch).mockReturnValue(new Promise((resolve) => {
            resolveRequest = resolve;
        }));

        render(<ConfirmEnglish vet={vet} />);
        const button = screen.getByRole('button', {
            name: 'I visited Test Veterinary Clinic and English was available',
        });
        button.focus();
        fireEvent.click(button);

        expect(button.getAttribute('aria-disabled')).toBe('true');
        expect(button.getAttribute('aria-busy')).toBe('true');
        expect(button.hasAttribute('disabled')).toBe(false);
        expect(document.activeElement).toBe(button);

        resolveRequest?.(new Response('<html>Too many requests</html>', { status: 429, headers: { 'Retry-After': '120' } }));

        const alert = await screen.findByRole('alert');
        expect(alert.textContent).toContain('2 minutes');
        expect(alert.className).not.toContain('sr-only');
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(document.activeElement).toBe(button);
    });

    it('announces success and moves focus to the completed status', async () => {
        vi.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ success: true }) } as Response);
        render(<ConfirmEnglish vet={vet} />);

        fireEvent.click(screen.getByRole('button', {
            name: 'I visited Test Veterinary Clinic and English was available',
        }));

        const status = await screen.findByRole('status');
        await waitFor(() => expect(document.activeElement).toBe(status));
        expect(status.textContent).toContain("Thanks! We'll review your confirmation.");
        expect(screen.getByRole('link', { name: 'Practice representative? Confirm directly' })
            .getAttribute('href')).toBe('/contact?topic=vet_owner&vetId=test-vet&vetName=Test%20Veterinary%20Clinic');
    });
});
