import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Contact from './pages/Contact';
import { ConfirmEnglish } from './components/vet/ConfirmEnglish';
import NewsletterSignup from './components/NewsletterSignup';
import type { Vet } from './types/vet';

vi.mock('./components/Header', () => ({ default: () => <header /> }));
vi.mock('./components/Footer', () => ({ default: () => <footer /> }));
vi.mock('./data/vets.json', () => ({ default: [] }));
vi.mock('./utils/analytics', () => ({ sendGAEvent: vi.fn(), trackConfirmEnglishClick: vi.fn() }));

const vet: Vet = {
    id: 'preview-vet', practice_name: 'Example Practice', city: 'Berlin', district: '', address: '',
    coordinates: { lat: 52, lng: 13 }, contact: { website: null, phone: null },
    verification: { status: 'Verified', last_scanned: '', english_signals: [] },
};

beforeEach(() => vi.stubGlobal('fetch', vi.fn().mockImplementation(async () => new Response('{"success":true}'))));
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe.each([true, false])('same-origin public forms (DEV=%s)', dev => {
    beforeEach(() => { vi.stubEnv('DEV', dev); vi.stubEnv('PROD', !dev); });
    it.each([
        ['contact', '/api/contact'],
        ['confirmation', '/api/confirm-vet'],
        ['newsletter', '/api/newsletter'],
    ])('posts %s through a relative API path on either local hostname', async (form, expectedPath) => {
        render(<HelmetProvider><MemoryRouter>
            {form === 'contact' ? <Contact /> : form === 'confirmation' ? <ConfirmEnglish vet={vet} /> : <NewsletterSignup />}
        </MemoryRouter></HelmetProvider>);
        if (form === 'contact') {
            for (const [label, value] of [['Your Name', 'Example Tester'], ['Your Email', 'preview@example.test'], ['Message', 'A local form test.']]) {
                fireEvent.change(screen.getByLabelText(label), { target: { value } });
            }
            fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
        } else if (form === 'confirmation') {
            fireEvent.click(screen.getByRole('button', { name: 'I visited Example Practice and English was available' }));
        } else {
            fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'preview@example.test' } });
            fireEvent.click(screen.getByRole('button', { name: 'Get periodic updates' }));
        }
        await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        const [path, options] = vi.mocked(fetch).mock.calls[0];
        expect(path).toBe(expectedPath);
        expect(options?.method).toBe('POST');
        for (const origin of ['http://localhost:5173', 'http://127.0.0.1:5173', 'https://englishspeakinggermany.online']) {
            const resolved = new URL(String(path), origin);
            expect(resolved.origin).toBe(origin);
            expect(resolved.pathname).toBe(expectedPath);
        }
        await screen.findByRole('status');
    });
});
