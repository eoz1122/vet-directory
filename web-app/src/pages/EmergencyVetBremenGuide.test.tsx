import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetBremenGuide from './EmergencyVetBremenGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <EmergencyVetBremenGuide />
        </MemoryRouter>
    </HelmetProvider>,
);

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

describe('EmergencyVetBremenGuide', () => {
    it('pairs each phone link with the correct departure instruction', () => {
        renderGuide();

        const urgent = screen.getByRole('region', { name: 'Life-threatening emergency' });
        expect(urgent.textContent).toMatch(/leave for Tierklinik Posthausen immediately/i);
        expect(urgent.textContent).toMatch(/passenger.*call on the way/i);
        expect(within(urgent).getByRole('link', { name: /call Tierklinik Posthausen/i }).getAttribute('href'))
            .toBe('tel:+494297168990');

        const duty = screen.getByRole('region', { name: 'Bremen city duty service' });
        expect(duty.textContent).toMatch(/call.*register.*before you travel/i);
        expect(within(duty).getByRole('link', { name: 'Call the official Bremen veterinary duty service' }).getAttribute('href'))
            .toBe('tel:+49421438167');

        const clinicCard = screen.getByRole('heading', { name: 'Tierklinik Posthausen' }).closest('section')!;
        expect(clinicCard.textContent).toMatch(/life-threatening.*leave immediately/i);
        expect(within(clinicCard).getByRole('link', { name: 'Call Tierklinik Posthausen' }).getAttribute('href'))
            .toBe('tel:+494297168990');
        expect(document.body.textContent).not.toMatch(/call the clinic before travelling whenever/i);
    });

    it('publishes the official Bremen duty service and its current limits', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Bremen: Official Duty Number & Hours (2026)',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            'Find the number to call before visiting Bremen’s duty practice and how to reach Tierklinik Posthausen immediately in a life-threatening emergency.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-bremen',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Bremen: Official Duty Number & Hours (2026)',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: 'Call the official Bremen veterinary duty service',
        }).getAttribute('href')).toBe('tel:+49421438167');
        expect(screen.getByRole('link', {
            name: 'Official Bremen veterinary duty service',
        }).getAttribute('href')).toBe(
            'https://tieraerztekammer-bremen.org/notdienst/',
        );
        expect(screen.getByRole('link', {
            name: 'Official Bremen animal-emergency guidance',
        }).getAttribute('href')).toBe(
            'https://www.gesundheit.bremen.de/das-ressort/stabsbereich-landesbeauftragte-fuer-den-tierschutz/tiernotfall-46575',
        );
        expect(screen.getByRole('link', {
            name: 'Official German veterinary emergency warning signs',
        }).getAttribute('href')).toBe(
            'https://www.bundestieraerztekammer.de/tierhalter/downloads/Notdienst_NEU.pdf?m=1751375232',
        );
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Bremen',
        }).getAttribute('href')).toBe('/vets/bremen');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/checked against official sources on 26 July 2026/i);
        expect(articleText).toMatch(/Monday to Friday.*18:00.*22:00/i);
        expect(articleText).toMatch(/Saturday, Sunday, and public holidays.*08:00.*22:00/i);
        expect(articleText).toMatch(/telephone registration is mandatory/i);
        expect(articleText).toMatch(/Tierklinik Posthausen.*04297 168990/i);
        expect(articleText).toMatch(/Klinik für Kleintiere Sottrum.*04264 2240/i);
        expect(articleText).toMatch(/TiHo Hannover.*0511 953-6200/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/24-hour vet in Bremen/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-bremen',
        );
        expect(schema.datePublished).toBe('2026-07-26');
        expect(schema.dateModified).toBe('2026-12-31');
    });
});
