// @vitest-environment-options {"url":"https://englishspeakinggermany.online/contact?s=private#personal"}
import { readFileSync } from 'node:fs';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import CookieConsent from './CookieConsent';
import { sendGAEvent } from '../utils/analytics';
import { syncAnalytics } from '../utils/analyticsConsent';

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
const eventCalls = (tagWindow = analytics()!) => tagWindow.dataLayer!.map(entry => Array.from(entry))
    .filter(([command]) => command === 'event');

function engagementClock() {
    let ms = 0;
    let visible = true;
    let focused = true;
    vi.spyOn(performance, 'now').mockImplementation(() => ms);
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visible ? 'visible' : 'hidden');
    vi.spyOn(document, 'hasFocus').mockImplementation(() => focused);
    return {
        advance: (delta: number) => { ms += delta; },
        visibility: (next: boolean) => {
            visible = next;
            fireEvent(document, new Event('visibilitychange'));
        },
        focus: (next: boolean) => {
            focused = next;
            fireEvent(window, new Event(next ? 'focus' : 'blur'));
        },
    };
}

describe('analytics consent on the public host', () => {
    beforeEach(() => {
        localStorage.clear();
        window.gtag = vi.fn();
    });
    afterEach(() => {
        document.documentElement.removeAttribute('data-consent-unavailable');
        localStorage.clear();
        syncAnalytics();
        vi.useRealTimers();
        vi.restoreAllMocks();
        Reflect.deleteProperty(window, disabled);
        document.cookie = 'other=; Max-Age=0; Path=/';
        window.history.replaceState({}, '', '/contact?s=private#personal');
    });

    it('reports focused time once and skips time in a hidden or unfocused tab', () => {
        const clock = engagementClock();
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        finishLoading();

        clock.advance(400);
        sendGAEvent('page_view');
        clock.advance(2200);
        clock.visibility(false);
        clock.focus(false);
        clock.advance(6000);
        clock.visibility(true);
        clock.advance(3000);
        clock.focus(true);
        clock.advance(1250);
        fireEvent(window, new Event('pagehide'));
        fireEvent(window, new Event('pagehide'));
        fireEvent(window, new Event('pageshow'));
        clock.advance(900);
        clock.focus(false);

        const location = 'https://englishspeakinggermany.online/contact';
        expect(eventCalls().filter(([, name]) => name === 'user_engagement')).toEqual(
            [2200, 1250, 900].map(engagement_time_msec => ['event', 'user_engagement', expect.objectContaining({
                engagement_time_msec, page_location: location,
            })]),
        );
    });

    it('flushes the outgoing route before the new page view and keeps private URL details out', () => {
        const clock = engagementClock();
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        finishLoading();
        sendGAEvent('page_view');
        clock.advance(4000);
        window.history.replaceState({}, '', '/blog?mail=secret#excerpt');
        sendGAEvent('page_view');
        clock.advance(2000);
        clock.focus(false);
        const events = eventCalls();

        expect(events.map(([, name]) => name)).toEqual([
            'page_view', 'user_engagement', 'page_view', 'user_engagement',
        ]);
        expect(events[1][2]).toMatchObject({
            engagement_time_msec: 4000, page_location: 'https://englishspeakinggermany.online/contact',
        });
        expect(events[3][2]).toMatchObject({
            engagement_time_msec: 2000, page_location: 'https://englishspeakinggermany.online/blog',
        });
        expect(JSON.stringify(events)).not.toMatch(/private|personal|secret|excerpt/);
    });

    it('discards unsent engagement on withdrawal and starts a fresh interval after renewed consent', () => {
        const clock = engagementClock();
        start();
        clock.advance(4000);
        click('Accept');
        finishLoading();
        const oldTag = analytics()!;
        sendGAEvent('page_view');
        clock.advance(5000);
        open();
        click('Decline');
        clock.advance(8000);
        fireEvent(window, new Event('pagehide'));
        expect(eventCalls(oldTag).map(([, name]) => name)).toEqual(['page_view']);

        open();
        click('Accept');
        finishLoading();
        sendGAEvent('page_view');
        clock.advance(1500);
        clock.focus(false);
        expect(eventCalls().filter(([, name]) => name === 'user_engagement')).toEqual([
            ['event', 'user_engagement', expect.objectContaining({ engagement_time_msec: 1500 })],
        ]);
    });

    it('sends time during a focused single-page visit and cancels future checkpoints on withdrawal', () => {
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
        const clock = engagementClock();
        const advance = (ms: number) => {
            clock.advance(ms);
            vi.advanceTimersByTime(ms);
        };
        localStorage.setItem('cookie-consent', 'accepted');
        start();
        finishLoading();
        const tag = analytics()!;
        const durations = () => eventCalls(tag)
            .filter(([, name]) => name === 'user_engagement')
            .map(([, , parameters]) => parameters.engagement_time_msec);
        sendGAEvent('page_view');

        advance(4999);
        expect(durations()).toEqual([]);
        advance(1);
        expect(durations()).toEqual([5000]);
        advance(14999);
        expect(durations()).toEqual([5000]);
        advance(1);
        expect(durations()).toEqual([5000, 15000]);
        advance(1375);
        clock.focus(false);
        advance(30000);
        expect(durations()).toEqual([5000, 15000, 1375]);

        clock.focus(true);
        advance(4999);
        open();
        click('Decline');
        advance(20000);
        expect(durations()).toEqual([5000, 15000, 1375]);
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
