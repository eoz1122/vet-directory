import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import CookieConsent from './CookieConsent';

describe('CookieConsent accessibility', () => {
    it('keeps the site usable when browser storage is blocked', () => {
        const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new DOMException('Blocked', 'SecurityError'); });
        const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('Blocked', 'SecurityError'); });
        try {
            render(<MemoryRouter><CookieConsent /></MemoryRouter>);
            fireEvent.click(screen.getByRole('button', { name: 'Decline analytics' }));
            expect(screen.queryByRole('region', { name: 'Cookie Settings' })).toBeNull();
        } finally { get.mockRestore(); set.mockRestore(); }
    });
    beforeEach(() => {
        document.documentElement.removeAttribute('data-consent-unavailable');
        localStorage.removeItem('cookie-consent');
        window.gtag = vi.fn();
    });

    it('marks only the prerendered panel so reopened live settings remain visible', () => {
        vi.stubGlobal('__ESV_PRERENDER__', true);
        try {
            const saved = render(<MemoryRouter><CookieConsent /></MemoryRouter>);
            expect(screen.getByRole('region').hasAttribute('data-prerender-consent')).toBe(true);
            expect(screen.getByRole('button', { name: 'Accept analytics' }).dataset.consentChoice).toBe('accepted');
            expect(screen.getByRole('button', { name: 'Decline analytics' }).dataset.consentChoice).toBe('declined');
            saved.unmount();
        } finally { vi.unstubAllGlobals(); }
        localStorage.setItem('cookie-consent', 'declined');
        render(<MemoryRouter><CookieConsent /></MemoryRouter>);
        act(() => window.dispatchEvent(new Event('open-cookie-settings')));
        expect(screen.getByRole('region').hasAttribute('data-prerender-consent')).toBe(false);
    });

    it('lets a visitor choose when the stored value is unrecognized', () => {
        localStorage.setItem('cookie-consent', 'unknown');
        render(<MemoryRouter><CookieConsent /></MemoryRouter>);
        expect(screen.getByRole('region', { name: 'Cookie Settings' })).toBeTruthy();
        expect(window.gtag).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole('button', { name: 'Decline analytics' }));
        expect(localStorage.getItem('cookie-consent')).toBe('declined');
    });

    it('uses a readable foreground and background for the accept action', () => {
        render(
            <MemoryRouter>
                <CookieConsent />
            </MemoryRouter>,
        );

        const acceptButton = screen.getByRole('button', { name: 'Accept analytics' });
        expect(acceptButton.className).toContain('bg-accent-ink');
        expect(acceptButton.className).toContain('text-white');
        const region = screen.getByRole('region', { name: 'Cookie Settings' });
        expect(region).toBeTruthy();
        expect(region.className).toContain('max-h-[45vh]');
        expect(region.className).toContain('overflow-y-auto');
        expect(acceptButton.className).toContain('min-h-11');
    });

    it('lets a visitor reopen settings and withdraw analytics consent', () => {
        render(
            <MemoryRouter>
                <CookieConsent />
            </MemoryRouter>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Accept analytics' }));
        expect(localStorage.getItem('cookie-consent')).toBe('accepted');
        expect(screen.queryByRole('region', { name: 'Cookie Settings' })).toBeNull();

        act(() => window.dispatchEvent(new Event('open-cookie-settings')));
        fireEvent.click(screen.getByRole('button', { name: 'Decline analytics' }));

        expect(localStorage.getItem('cookie-consent')).toBe('declined');
        expect(document.querySelector('script[src*="googletagmanager.com"]')).toBeNull();
        expect(window.gtag).not.toHaveBeenCalled();
    });

    it('only announces a new analytics opt-in when consent changes to accepted', () => {
        const consentGrantedListener = vi.fn();
        window.addEventListener('analytics-consent-granted', consentGrantedListener);

        const { unmount } = render(
            <MemoryRouter>
                <CookieConsent />
            </MemoryRouter>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Accept analytics' }));
        expect(consentGrantedListener).toHaveBeenCalledTimes(1);

        act(() => window.dispatchEvent(new Event('open-cookie-settings')));
        fireEvent.click(screen.getByRole('button', { name: 'Accept analytics' }));
        expect(consentGrantedListener).toHaveBeenCalledTimes(1);

        unmount();
        window.removeEventListener('analytics-consent-granted', consentGrantedListener);
    });
});
