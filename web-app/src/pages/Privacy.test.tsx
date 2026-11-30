import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import Privacy from './Privacy';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));

const renderPrivacy = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <Privacy />
        </MemoryRouter>
    </HelmetProvider>,
);

describe('Privacy affiliate disclosure', () => {
    it('accurately identifies Awin and its pseudonymous affiliate tracking', () => {
        renderPrivacy();

        expect(screen.getByRole('heading', {
            level: 2,
            name: '9. Affiliate-Programme (Awin)',
        })).toBeTruthy();

        const policyLink = screen.getByRole('link', { name: 'Awin-Datenschutzerklärung' });
        expect(policyLink.getAttribute('href')).toBe('https://www.awin.com/gb/privacy');

        const optOutLink = screen.getByRole('link', { name: 'Awin Tracking-Opt-out' });
        expect(optOutLink.getAttribute('href')).toBe('https://www.awin.com/gb/legal/optout');

        const policyText = document.body.textContent || '';
        expect(policyText).toMatch(/pseudonyme Klick- und Transaktionsdaten/i);
        expect(policyText).toMatch(/Tracking-Cookies und weitere Zuordnungsverfahren/i);
        expect(policyText).toMatch(/Provision/i);
        expect(policyText).not.toMatch(/Admitad/i);
    });

    it('uses the shared reading layout and identifies the German title', () => {
        renderPrivacy();

        expect(screen.getByRole('main').classList.contains('info-frame')).toBe(true);
        const heading = screen.getByRole('heading', {
            level: 1,
            name: 'Datenschutzerklärung / Privacy Policy',
        });
        expect(heading.closest('.info-heading')).toBeTruthy();
        expect(screen.getByText('Datenschutzerklärung').getAttribute('lang')).toBe('de');
    });

    it('states consent as the legal basis for Google Analytics', () => {
        renderPrivacy();

        const analyticsSection = screen.getByRole('heading', {
            level: 2,
            name: '7. Google Analytics',
        }).closest('section');
        expect(analyticsSection?.textContent).toMatch(/Art\. 6 Abs\. 1 lit\. a DSGVO/i);
        expect(analyticsSection?.textContent).toMatch(/jederzeit.*widerrufen/i);
        expect(analyticsSection?.textContent).not.toMatch(/berechtigtes Interesse/i);
    });
});

it('publishes the approved retention periods and the deletion contact', () => {
    renderPrivacy();
    const section = screen.getByRole('heading', { name: 'Speicherfristen für Einsendungen' }).parentElement!;
    expect(section.textContent).toMatch(/90 Tage nach Abschluss/);
    expect(section.textContent).toMatch(/innerhalb von 90 Tagen/);
    expect(section.textContent).toMatch(/Abmeldung.*sofort/);
    expect(section.textContent).toMatch(/30 Tage/);
    expect(section.querySelector('a')?.getAttribute('href')).toBe('mailto:contact@englishspeakinggermany.online');
});
