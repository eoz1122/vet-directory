import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetDuesseldorfGuide from './EmergencyVetDuesseldorfGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <EmergencyVetDuesseldorfGuide />
        </MemoryRouter>
    </HelmetProvider>,
);

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

describe('EmergencyVetDuesseldorfGuide', () => {
    it('gives an immediate fallback when the call goes unanswered', () => {
        renderGuide();

        const lead = screen.getAllByRole('link', { name: 'Call 0211 62 68 68' })[0].closest('section')!;
        expect(lead.textContent).toMatch(/call ahead if you can/i);
        expect(lead.textContent).toMatch(/if nobody answers.*recorded message/i);
        expect(lead.textContent).toMatch(/do not wait for a callback/i);
        expect(within(lead).getByRole('link', { name: 'clinic contact page' }).getAttribute('href'))
            .toBe('https://www.anicura.de/standorte/tierklinik-duesseldorf/kontakt/');
        expect(within(lead).getByRole('link', { name: 'Find another emergency clinic' }).getAttribute('href'))
            .toBe('https://www.anicura.de/notfallkliniken-und-praxen/');
        expect(document.body.textContent).not.toMatch(/confirm the clinic can receive|call before you travel/i);
    });

    it('pairs each phone link with the clinic’s own directions', () => {
        renderGuide();

        const calls = document.querySelectorAll('a[href^="tel:"]');
        expect(calls).toHaveLength(2);
        for (const call of calls) {
            expect(call.getAttribute('href')).toBe('tel:+49211626868');
            expect(call.textContent).toContain('0211 62 68 68');
            const section = call.closest('section')!;
            expect(section.textContent).toContain('Münsterstraße 359, 40470 Düsseldorf');
            const directions = within(section).getByRole('link', { name: /directions to AniCura Düsseldorf/i });
            expect(directions.getAttribute('href')).toBe('https://www.google.com/maps/dir/?api=1&destination=51.2534945,6.802864799999999');
        }
    });

    it('publishes the current 24-hour clinic and the chamber hotline limitation', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Düsseldorf: 24-Hour Clinic and Directions',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            "Need an emergency vet in Düsseldorf? Call a current 24/7 clinic, see the chamber's hotline status, GOT fees, warning signs, and English phrases.",
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-duesseldorf',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Düsseldorf: 24-Hour Clinic and Directions',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: 'Official Düsseldorf clinic emergency information',
        }).getAttribute('href')).toBe(
            'https://www.anicura.de/standorte/tierklinik-duesseldorf/kontakt/',
        );
        expect(screen.getByRole('link', {
            name: 'Official English clinic page',
        }).getAttribute('href')).toBe(
            'https://www.anicura.de/en/our-clinics/tierklinik-duesseldorf/',
        );
        expect(screen.getByRole('link', {
            name: 'Official Nordrhein emergency service information',
        }).getAttribute('href')).toBe(
            'https://www.tieraerztekammer-nordrhein.de/informationen-zum-tieraerztlichen-notdienst/',
        );
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Düsseldorf',
        }).getAttribute('href')).toBe('/vets/düsseldorf');
        expect(screen.getByRole('link', {
            name: 'Emergency help in Essen and the Ruhr area',
        }).getAttribute('href')).toBe('/guides/emergency-vets-ruhr');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/checked against official sources on 25 July 2026/i);
        expect(articleText).toMatch(/does not currently publish a central Düsseldorf emergency phone number/i);
        expect(articleText).toMatch(/every day, 00:00 to 24:00/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-duesseldorf',
        );
        expect(schema.datePublished).toBe('2026-07-25');
        expect(schema.dateModified).toBe('2026-12-31');
    });
});
