import { describe, expect, it, vi } from 'vitest';
import { CLIENT_STARTUP_TIMEOUT_MS, startClient } from './clientStartup';

describe('snapshot to client handoff', () => {
    it('offers recovery for a stalled download and ignores its late completion', async () => {
        vi.useFakeTimers();
        try {
            document.body.innerHTML = '<div id="root"><h1>Saved guide</h1></div>';
            let finish!: () => void;
            const mount = vi.fn();
            const started = startClient(() => new Promise<void>(resolve => { finish = resolve; }), mount);
            await vi.advanceTimersByTimeAsync(CLIENT_STARTUP_TIMEOUT_MS);
            await started;
            expect(document.querySelector('[role="alert"]')?.textContent).toContain('Reload');
            expect(document.querySelector('h1')?.textContent).toBe('Saved guide');
            finish();
            await Promise.resolve();
            expect(mount).not.toHaveBeenCalled();
            expect(vi.getTimerCount()).toBe(0);
        } finally { vi.useRealTimers(); }
    });
    it('preserves the readable snapshot and metadata until the initial route is prepared', async () => {
        document.body.innerHTML = '<div id="root"><h1>Saved guide</h1></div>';
        document.head.innerHTML = '<title data-prerender-route>Saved title</title>';
        let ready!: () => void;
        const mount = vi.fn();
        const started = startClient(() => new Promise<void>(resolve => { ready = resolve; }), mount);
        expect(document.querySelector('h1')?.textContent).toBe('Saved guide');
        expect(document.querySelector('[data-prerender-route]')).toBeTruthy();
        expect(mount).not.toHaveBeenCalled();
        ready();
        await started;
        expect(document.querySelector('[data-prerender-route]')).toBeNull();
        expect(mount).toHaveBeenCalledTimes(1);
    });

    it('preserves snapshot text and provides a reload link if initial loading fails', async () => {
        document.body.innerHTML = '<div id="root"><h1>Saved guide</h1></div>';
        const mount = vi.fn();
        await startClient(() => Promise.reject(new Error('offline')), mount);
        expect(mount).not.toHaveBeenCalled();
        expect(document.querySelector('h1')?.textContent).toBe('Saved guide');
        expect(document.querySelector('[role="alert"]')?.textContent).toContain('Reload');
        expect(document.querySelector('[role="alert"] a')?.getAttribute('href')).toBe(window.location.href);
    });
});
