import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Contact from './Contact';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../data/vets.json', () => ({ default: [] }));

function show() { return render(<HelmetProvider><MemoryRouter><Contact /></MemoryRouter></HelmetProvider>); }
function change(label: string, value: string) { fireEvent.change(screen.getByLabelText(label), { target: { value } }); }
function complete() { change('Your Name', 'Example Tester'); change('Your Email', 'preview@example.test'); change('Message', 'A directory question.'); }
function submit() { fireEvent.submit(screen.getByLabelText('Your Name').closest('form')!); }
function pending() {
    let resolve!: (response: Response) => void;
    vi.mocked(fetch).mockReturnValueOnce(new Promise<Response>(done => { resolve = done; }));
    return (status = 200, body = '{"success":true}') => act(async () => { resolve(new Response(body, { status })); });
}
function expectInline(label: string, text: RegExp) {
    const field = screen.getByLabelText(label);
    expect(field.getAttribute('aria-invalid')).toBe('true');
    const id = field.getAttribute('aria-describedby');
    expect(id).toBeTruthy();
    expect(document.getElementById(id!)?.textContent).toMatch(text);
}

beforeEach(() => { vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{"success":true}'))); });

describe('contact field validation and editable submission drafts', () => {
    it('does not submit an email rejected by native domain-label validation', () => {
        show(); complete(); change('Your Email', 'preview@example..test'); submit();
        expect(fetch).not.toHaveBeenCalled();
        expectInline('Your Email', /valid email/i);
    });
    it('rejects whitespace-only fields inline and focuses the first invalid field', async () => {
        show(); change('Your Name', '  '); change('Your Email', 'not-an-email'); change('Message', '\n  '); submit();
        expect(fetch).not.toHaveBeenCalled();
        expectInline('Your Name', /enter your name/i);
        expectInline('Your Email', /valid email/i);
        expectInline('Message', /enter a message/i);
        await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText('Your Name')));
    });

    it.each([['Your Name', 100], ['Your Email', 254], ['Message', 5000]] as const)('enforces the %s limit without sending an oversized draft', (label, limit) => {
        show(); complete(); change(label, 'x'.repeat(limit + 1)); submit();
        expect(fetch).not.toHaveBeenCalled();
        expectInline(label, new RegExp(String(limit)));
        expect(screen.getByLabelText(label).getAttribute('maxlength')).toBe(String(limit));
    });

    it.each(['submit_vet', 'vet_owner'])('requires practice identity for %s', (topic) => {
        show(); complete(); change('I want to...', topic); submit();
        expect(fetch).not.toHaveBeenCalled();
        expectInline('Practice Name', /practice name/i);
        if (topic === 'submit_vet') expectInline('City', /choose.*city/i);
    });

    it('requires the Other city name and rejects unsafe website schemes', () => {
        show(); complete(); change('I want to...', 'submit_vet'); change('Practice Name', 'Example Practice');
        change('City', 'Other'); change('Specify City Name', '  '); change('Official website (Optional)', 'javascript:alert(1)'); submit();
        expect(fetch).not.toHaveBeenCalled();
        expectInline('Specify City Name', /city name/i);
        expectInline('Official website (Optional)', /https?:\/\//i);
    });

    it('trims submitted values and rejects a duplicate pending submit', async () => {
        const finish = pending(); show(); complete(); change('Your Name', '  Example Tester  '); change('Message', '  A directory question.  ');
        submit(); submit();
        expect(fetch).toHaveBeenCalledTimes(1);
        const payload = JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string);
        expect(payload.name).toBe('Example Tester'); expect(payload.message).toBe('A directory question.');
        await finish();
        expect(document.activeElement).toBe(await screen.findByRole('status', { name: 'Message Sent!' }));
    });

    it('does not clear or hide newer edits when an older draft succeeds', async () => {
        const finish = pending(); show(); complete(); submit();
        const message = screen.getByLabelText('Message') as HTMLTextAreaElement;
        expect(message.disabled).toBe(false); message.focus(); change('Message', 'My newer unsent draft.');
        await finish();
        expect(screen.getByLabelText('Message')).toBe(message);
        expect(message.value).toBe('My newer unsent draft.');
        expect(document.activeElement).toBe(message);
        expect((await screen.findByRole('status')).textContent).toMatch(/newer edits.*not.*sent/i);
        expect(screen.queryByText('Message Sent!')).toBeNull();
    });

    it('keeps an edited-and-reverted draft and allows its explicit later submission', async () => {
        const finish = pending(); show(); complete(); submit();
        change('Message', 'A changed draft.'); change('Message', 'A directory question.');
        await finish();
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('A directory question.');
        expect((await screen.findByRole('status')).textContent).toMatch(/newer edits/i);
        submit();
        expect((await screen.findByRole('status')).textContent).toContain('Message Sent!');
        expect(fetch).toHaveBeenCalledTimes(2);
    });

    it('keeps a draft on a transient network failure and sends it only on explicit retry', async () => {
        vi.mocked(fetch).mockRejectedValueOnce(new TypeError('Synthetic private network failure'));
        show(); complete(); submit();
        expect((await screen.findByRole('alert')).textContent).toContain('Connection interrupted');
        expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('A directory question.');
        submit();
        expect((await screen.findByRole('status')).textContent).toContain('Message Sent!');
        expect(fetch).toHaveBeenCalledTimes(2);
    });

    it('associates trusted server field errors with the unchanged draft', async () => {
        const finish = pending(); show(); complete(); submit();
        await finish(400, '{"error":"Invalid email format.","field_errors":{"email":"invalid_email"}}');
        expectInline('Your Email', /valid email/i);
        await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText('Your Email')));
    });

    it('does not attach old server validation errors or steal focus from newer edits', async () => {
        const finish = pending(); show(); complete(); submit();
        const email = screen.getByLabelText('Your Email') as HTMLInputElement;
        email.focus(); change('Your Email', 'newer@example.test');
        await finish(400, '{"error":"Invalid email format.","field_errors":{"email":"invalid_email"}}');
        expect(email.value).toBe('newer@example.test');
        expect(email.getAttribute('aria-invalid')).not.toBe('true');
        expect(document.activeElement).toBe(email);
        expect((await screen.findByRole('alert')).textContent).toMatch(/newer edits/i);
    });
    it('does not erase validation already shown for newer edits when an old request fails', async () => {
        const finish = pending(); show(); complete(); submit();
        change('Message', '  '); fireEvent.blur(screen.getByLabelText('Message'));
        expectInline('Message', /enter a message/i);
        await finish(400, '{"error":"Invalid email format.","field_errors":{"email":"invalid_email"}}');
        expectInline('Message', /enter a message/i);
        expect(screen.getByLabelText('Your Email').getAttribute('aria-invalid')).not.toBe('true');
    });
});
