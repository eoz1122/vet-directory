// @vitest-environment-options {"url":"https://englishspeakinggermany.online/contact?s=private#personal"}
import { readFileSync } from 'node:fs';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import CookieConsent from './CookieConsent';
import { sendGAEvent } from '../utils/analytics';

const selector = 'iframe[data-analytics]';
const analytics = () => document.querySelector<HTMLIFrameElement>(selector)?.contentWindow;
const finishLoading = () => {
    const frame = document.querySelector<HTMLIFrameElement>(selector)!;
    expect(frame.src).toBe('https://englishspeakinggermany.online/analytics-frame.html');
    frame.contentDocument!.open();
    frame.contentDocument!.write('<html><head></head><body></body></html>');
    frame.contentDocument!.close();
    fireEvent.load(frame);
};
const disabled = 'ga-disable-G-J6ZEGYZGVV';
const open = () => act(() => window.dispatchEvent(new Event('open-cookie-settings')));
const click = (choice: string) => fireEvent.click(screen.getByRole('button', { name: choice + ' analytics' }));
const start = () => render(<StrictMode><MemoryRouter><input aria-label="Draft" defaultValue="Keep" /><CookieConsent /></MemoryRouter></StrictMode>);

describe('analytics consent on the public host', () => {
    beforeEach(() => {
        localStorage.clear();
        window.gtag = vi.fn();
    });
    afterEach(() => {
        document.documentElement.removeAttribute('data-consent-unavailable');
        document.querySelectorAll(selector).forEach(tag => tag.remove());
        vi.restoreAllMocks();
        Reflect.deleteProperty(window, disabled);
        document.cookie = 'other=; Max-Age=0; Path=/';
    });

    it('keeps the tag absent through decline and loads once on an explicit opt-in', () => {
        start();
        expect(document.querySelector(selector)).toBeNull();
        click('Decline');
        expect(document.querySelector(selector)).toBeNull();
        open();
        click('Accept');
        expect(document.querySelectorAll(selector)).toHaveLength(1);
        finishLoading();
        const calls = analytics()!.dataLayer!.map(entry => Array.from(entry));
        expect(calls).toContainEqual(['config', 'G-J6ZEGYZGVV', expect.objectContaining({
            send_page_view: false, page_location: 'https://englishspeakinggermany.online/contact',
        })]);
        expect(JSON.stringify(calls)).not.toContain('private');
        expect(calls).toContainEqual(['consent', 'default', expect.objectContaining({
            ad_storage: 'denied', ad_personalization: 'denied', ad_user_data: 'denied',
        })]);
        expect(analytics()!.document.querySelectorAll('script[src^="https://www.googletagmanager.com/gtag/js"]')).toHaveLength(1);
        open();
        click('Accept');
        expect(document.querySelectorAll(selector)).toHaveLength(1);
    });

    it('isolates scroll measurement from an empty, fully visible document', () => {
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        const frame = document.querySelector<HTMLIFrameElement>(selector)!;
        expect(frame.hidden).toBe(false);
        expect(frame.inert).toBe(true);
        expect(frame.tabIndex).toBe(-1);
        expect(frame.style.visibility).toBe('hidden');
        expect(frame.style.position).toBe('fixed');
        expect(frame.style.height).toBe('1px');
        expect(readFileSync('public/analytics-frame.html', 'utf8')).toContain('min-height: 200vh');
    });

    it('withdraws without replacing the document and clears only Analytics cookies', () => {
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        expect(document.querySelectorAll(selector)).toHaveLength(1);
        document.cookie = '_ga=abc; Path=/';
        document.cookie = '_ga_J6ZEGYZGVV=abc; Domain=englishspeakinggermany.online; Path=/';
        document.cookie = 'other=keep; Path=/';
        const draft = screen.getByLabelText('Draft');
        finishLoading();
        const old = analytics()!;
        const queue = old.dataLayer!;
        open();
        click('Decline');
        expect(Reflect.get(old, disabled)).toBe(true);
        expect(Array.from(queue.at(-1)!)).toEqual(['consent', 'update', { analytics_storage: 'denied' }]);
        expect(analytics()).toBeFalsy();
        expect(window.gtag).toBeUndefined();
        expect(document.cookie).toBe('other=keep');
        expect(screen.getByLabelText('Draft')).toBe(draft);
        open();
        click('Accept');
        expect(analytics() === old).toBe(false);
        finishLoading();
        expect(analytics()!.dataLayer).not.toBe(queue);
        expect(document.querySelectorAll(selector)).toHaveLength(1);
    });

    it('drops a pending load when consent is revoked before the frame is ready', () => {
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        const frame = document.querySelector<HTMLIFrameElement>(selector)!;
        open();
        click('Decline');
        fireEvent.load(frame);
        expect(window.gtag).toBeUndefined();
        expect(analytics()).toBeFalsy();
    });

    it('disables the loaded tag on withdrawal in another tab or clearing settings', () => {
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        localStorage.clear();
        act(() => window.dispatchEvent(new StorageEvent('storage', { key: null })));
        expect(analytics()).toBeFalsy();
        expect(window.gtag).toBeUndefined();
    });

    it('stops events even if the previous acceptance cannot be overwritten', () => {
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('full'); });
        open();
        click('Decline');
        expect(analytics()).toBeFalsy();
        window.gtag = vi.fn();
        sendGAEvent('vet_phone_click');
        expect(window.gtag).not.toHaveBeenCalled();
        expect(localStorage.getItem('cookie-consent')).not.toBe('accepted');
    });

    it('never loads the live tag during prerender', () => {
        localStorage.setItem('cookie-consent', 'accepted');
        vi.stubGlobal('__ESV_PRERENDER__', true);
        try {
            start();
            expect(document.querySelector(selector)).toBeNull();
        } finally { vi.unstubAllGlobals(); }
    });
});
