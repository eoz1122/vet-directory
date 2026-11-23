import { afterEach, describe, expect, it, vi } from 'vitest';
import { postJson } from './postJson';

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('bounded form requests', () => {
    it.each([429, 502, 503])('handles HTML %i without exposing proxy diagnostics', async (status) => {
        const fetchMock = vi.fn().mockResolvedValue(new Response('<html>private upstream diagnostic</html>', {
            status, headers: { 'Retry-After': '90' },
        }));
        vi.stubGlobal('fetch', fetchMock);
        const error = await postJson('/api/contact', {}).catch((reason) => reason);
        expect(error).toMatchObject({ status, code: status === 429 ? 'rate_limited' : 'unavailable' });
        expect(error.message).not.toMatch(/html|private|JSON|Unexpected/i);
        expect(error.message).toMatch(status === 429 ? /2 minutes/ : /could not confirm/i);
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('preserves known validation guidance but never forwards arbitrary server text', async () => {
        vi.stubGlobal('fetch', vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Invalid email format.' }), { status: 400 }))
            .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Private database path: /srv/customers' }), { status: 400 })));
        await expect(postJson('/api/contact', {})).rejects.toThrow('Invalid email format.');
        await expect(postJson('/api/contact', {})).rejects.toThrow('Please check your details');
    });

    it.each(['', '{broken', 'null', '[]', '{}', '{"success":false}', '{"error":"not saved"}', '{"message":"upstream unavailable"}', '{"success":"true"}'])('does not claim success for an invalid success body: %s', async (body) => {
            vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status: 200 })));
            await expect(postJson('/api/newsletter', {})).rejects.toMatchObject({ code: 'unconfirmed', status: 200 });
        });

    it.each(['', '{broken', '{"error":"PRIVATE_STORAGE_DIAGNOSTIC"}'])('keeps empty/malformed/server JSON failures safe: %s', async (body) => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status: 503 })));
        const error = await postJson('/api/contact', {}).catch((reason) => reason);
        expect(error).toMatchObject({ status: 503, code: 'unavailable' });
        expect(error.message).toContain('could not confirm');
        expect(error.message).not.toContain('PRIVATE_STORAGE_DIAGNOSTIC');
    });

    it('uses a numeric JSON retry hint and safe payload/origin errors', async () => {
        vi.stubGlobal('fetch', vi.fn()
            .mockResolvedValueOnce(new Response('{"retry_after":30}', { status: 429 }))
            .mockResolvedValueOnce(new Response('', { status: 413 }))
            .mockResolvedValueOnce(new Response('', { status: 403 })));
        await expect(postJson('/api/contact', {})).rejects.toMatchObject({ retryAfterSeconds: 30 });
        await expect(postJson('/api/contact', {})).rejects.toThrow('shorten it');
        await expect(postJson('/api/contact', {})).rejects.toThrow('refresh this page');
    });

    it.each([[60, '1 minute.'], [1, '1 second.']])('uses singular retry wording for %i seconds', async (seconds, expected) => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 429, headers: { 'Retry-After': String(seconds) } })));
        const error = await postJson('/api/contact', {}).catch((reason) => reason);
        expect(error.message).toContain(expected);
    });

    it('accepts a valid acknowledgement', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{"success":true}')));
        await expect(postJson('/api/contact', {})).resolves.toEqual({ success: true });
    });

    it('uses HTTP-date Retry-After and ignores invalid retry hints', async () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-11-23T10:00:00Z'));
        vi.stubGlobal('fetch', vi.fn()
            .mockResolvedValueOnce(new Response('', { status: 429, headers: { 'Retry-After': 'Mon, 23 Nov 2026 10:02:00 GMT' } }))
            .mockResolvedValueOnce(new Response('{"retry_after":"<b>private</b>"}', { status: 429, headers: { 'Retry-After': 'NaN' } })));
        await expect(postJson('/api/contact', {})).rejects.toMatchObject({ retryAfterSeconds: 120 });
        const error = await postJson('/api/contact', {}).catch((reason) => reason);
        expect(error.retryAfterSeconds).toBeNull();
        expect(error.message).toContain('wait a few minutes');
        expect(error.message).not.toContain('private');
    });

    it('does not leak network errors or retry an uncertain write', async () => {
        const fetchMock = vi.fn().mockRejectedValue(new TypeError('Private network diagnostic'));
        vi.stubGlobal('fetch', fetchMock);
        await expect(postJson('/api/contact', {})).rejects.toMatchObject({ status: null, code: 'network' });
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('bounds a stalled response body, not only the connection', async () => {
        vi.useFakeTimers();
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => new Promise(() => {}) }));
        const result = expect(postJson('/api/contact', {})).rejects.toThrow('timed out');
        await vi.advanceTimersByTimeAsync(15000);
        await result;
        expect(vi.getTimerCount()).toBe(0);
    });

    it('aborts a stalled request and provides a recoverable message', async () => {
        vi.useFakeTimers();
        vi.stubGlobal('fetch', vi.fn((_url, options) => new Promise((_resolve, reject) => {
            options.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
        })));
        const result = expect(postJson('/api/contact', {})).rejects.toThrow('timed out');
        await vi.advanceTimersByTimeAsync(15000);
        await result;
        expect(vi.getTimerCount()).toBe(0);
    });
});
