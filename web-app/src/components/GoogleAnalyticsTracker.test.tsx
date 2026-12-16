import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import GoogleAnalyticsTracker from './GoogleAnalyticsTracker';

function NavigationHarness() {
    const navigate = useNavigate();

    return (
        <>
            <GoogleAnalyticsTracker />
            <button type="button" onClick={() => navigate('/contact?from=test')}>
                Contact
            </button>
            <button type="button" onClick={() => navigate('?city=Berlin&s=clinic', { replace: true })}>Apply directory filter</button>
        </>
    );
}

describe('GoogleAnalyticsTracker', () => {
    it('never loads the Google tag from the initial HTML, even on the live host', () => {
        const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
        expect(html).not.toContain('googletagmanager.com');
        expect(html).not.toContain("gtag('config'");
    });
    it('does not send query-string personal data in page views', () => {
        render(<MemoryRouter initialEntries={['/contact?email=private@example.test&message=private']}><GoogleAnalyticsTracker /></MemoryRouter>);
        act(() => vi.runOnlyPendingTimers());
        const calls = JSON.stringify(vi.mocked(window.gtag).mock.calls);
        expect(calls).not.toContain('private');
        expect(calls).toContain('page_location');
    });
    beforeEach(() => {
        vi.useFakeTimers();
        localStorage.setItem('cookie-consent', 'accepted');
        window.gtag = vi.fn();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('sends one page view even when a grant arrives before the route timer', () => {
        localStorage.setItem('cookie-consent', 'declined');
        render(<MemoryRouter><GoogleAnalyticsTracker /></MemoryRouter>);
        localStorage.setItem('cookie-consent', 'accepted');
        act(() => window.dispatchEvent(new Event('analytics-consent-granted')));
        act(() => vi.runOnlyPendingTimers());
        expect(window.gtag).toHaveBeenCalledTimes(1);
    });

    it('sends exactly one explicit page view for each SPA route', () => {
        render(
            <MemoryRouter initialEntries={['/vets/berlin']}>
                <NavigationHarness />
            </MemoryRouter>,
        );

        expect(window.gtag).not.toHaveBeenCalled();
        act(() => vi.runOnlyPendingTimers());

        expect(window.gtag).toHaveBeenCalledTimes(1);
        expect(window.gtag).toHaveBeenLastCalledWith('event', 'page_view', {
            page_path: '/vets/berlin',
            page_location: window.location.origin + '/vets/berlin',
            page_title: document.title,
        });

        fireEvent.click(document.querySelector('button') as HTMLButtonElement);

        act(() => vi.runOnlyPendingTimers());

        expect(window.gtag).toHaveBeenCalledTimes(2);
        expect(window.gtag).toHaveBeenLastCalledWith('event', 'page_view', {
            page_path: '/contact',
            page_location: window.location.origin + '/contact',
            page_title: document.title,
        });
    });

    it('does not inflate page views when directory query filters change', () => {
        render(<MemoryRouter initialEntries={['/']}><NavigationHarness /></MemoryRouter>);
        act(() => vi.runOnlyPendingTimers());
        expect(window.gtag).toHaveBeenCalledTimes(1);
        fireEvent.click(screen.getByRole('button', { name: 'Apply directory filter' }));
        act(() => vi.runOnlyPendingTimers());
        expect(window.gtag).toHaveBeenCalledTimes(1);
    });

    it('starts on consent and stops after consent is withdrawn', () => {
        localStorage.setItem('cookie-consent', 'declined');

        render(
            <MemoryRouter initialEntries={['/vets/berlin']}>
                <NavigationHarness />
            </MemoryRouter>,
        );

        act(() => vi.runOnlyPendingTimers());
        expect(window.gtag).not.toHaveBeenCalled();

        localStorage.setItem('cookie-consent', 'accepted');
        act(() => window.dispatchEvent(new Event('analytics-consent-granted')));
        act(() => vi.runOnlyPendingTimers());

        expect(window.gtag).toHaveBeenCalledTimes(1);
        expect(window.gtag).toHaveBeenLastCalledWith('event', 'page_view', {
            page_path: '/vets/berlin',
            page_location: window.location.origin + '/vets/berlin',
            page_title: document.title,
        });

        localStorage.setItem('cookie-consent', 'declined');
        fireEvent.click(document.querySelector('button') as HTMLButtonElement);
        act(() => vi.runOnlyPendingTimers());

        expect(window.gtag).toHaveBeenCalledTimes(1);
    });
});
