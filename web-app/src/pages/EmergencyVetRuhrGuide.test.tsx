import { render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetRuhrGuide from './EmergencyVetRuhrGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <EmergencyVetRuhrGuide />
        </MemoryRouter>
    </HelmetProvider>,
);

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

describe('EmergencyVetRuhrGuide', () => {
    it('shows the paid line and the limits of the Dortmund rota beside the first actions', () => {
        renderGuide();

        const lead = document.querySelector('.guide-emphasis');
        expect(lead?.textContent).toMatch(/paid.*18:00 to 22:00.*10:00 to 18:00/i);
        expect(lead?.querySelector('a[href="#overnight"]')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Dortmund practice on duty' }).getAttribute('href'))
            .toBe('https://www.tiernotdienst-dortmund.de/');
        expect(document.body.textContent).toMatch(/call the practice.*before travelling/i);
        expect(document.body.textContent).not.toMatch(/0231 533|Tina Brahm/);
    });

    it('pairs each overnight number and route with the right clinic', () => {
        renderGuide();

        const apelt = screen.getByRole('link', { name: 'Directions to Dr Apelt in Essen' });
        expect(apelt.getAttribute('href')).toBe(
            'https://www.google.com/maps/dir/?api=1&destination=Stankeitstra%C3%9Fe%2011%2C%2045326%20Essen',
        );
        const essen = apelt.closest('section');
        expect(essen?.querySelector('a[href="tel:+49201342604"]')).toBeTruthy();
        expect(essen?.textContent).toMatch(/Stankeitstraße 11, 45326 Essen.*call ahead.*08:30 to 18:00/i);

        const aniCura = screen.getByRole('link', { name: 'Directions to AniCura Recklinghausen' });
        expect(aniCura.getAttribute('href')).toBe(
            'https://www.google.com/maps/dir/?api=1&destination=51.5966291,7.1853074',
        );
        const recklinghausen = aniCura.closest('section');
        expect(recklinghausen?.querySelector('a[href="tel:+4923619045980"]')?.textContent).toContain('02361 9045 980');
        expect(recklinghausen?.textContent).toMatch(/Am Stadion 113, 45659 Recklinghausen.*call ahead/i);
        expect(screen.getByRole('link', { name: 'AniCura emergency information' }).getAttribute('href'))
            .toBe('https://www.anicura.de/standorte/recklinghausen-tieraerztliche-klinik-fuer-kleintiere/kontakt/');
        expect(document.getElementById('overnight')?.textContent).toMatch(/24-hour clinics/i);
    });

    it('publishes official Essen and Dortmund emergency routes with safe language', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vets in Essen and Dortmund: Who to Call at Night',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            'Find Essen’s paid duty line, Dortmund’s rota and two 24-hour emergency clinics in the Ruhr area with phone numbers and directions.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe('https://englishspeakinggermany.online/guides/emergency-vets-ruhr');
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vets in Essen and Dortmund: Who to Call at Night',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: 'Call Essen duty line 01806 451300 (paid)',
        }).getAttribute('href')).toBe('tel:+491806451300');
        expect(screen.getByRole('link', {
            name: 'Call Dr Apelt 0201 342604',
        }).getAttribute('href')).toBe('tel:+49201342604');
        expect(screen.getByRole('link', {
            name: 'Official Nordrhein emergency service information',
        }).getAttribute('href')).toBe(
            'https://www.tieraerztekammer-nordrhein.de/informationen-zum-tieraerztlichen-notdienst/',
        );
        expect(screen.getByRole('link', {
            name: 'Official Essen clinic emergency information',
        }).getAttribute('href')).toBe(
            'https://tieraerztliche-klinik.de/kontakt/',
        );
        expect(screen.getByRole('link', {
            name: 'Official Dortmund duty schedule',
        }).getAttribute('href')).toBe('https://www.tiernotdienst-dortmund.de/');
        expect(screen.getByRole('link', {
            name: 'Westfalen-Lippe veterinary duty finder',
        }).getAttribute('href')).toBe(
            'https://www.tieraerztekammer-wl.de/fuer-tierhalter/notdienst-finder/',
        );
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Essen',
        }).getAttribute('href')).toBe('/vets/essen');
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Dortmund',
        }).getAttribute('href')).toBe('/vets/dortmund');
        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Düsseldorf',
        }).getAttribute('href')).toBe('/guides/emergency-vets-duesseldorf');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/checked on 13 December 2026.*fees checked on 25 July 2026/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/Monday to Friday, 18:00 to 22:00/i);
        expect(articleText).toMatch(/Weekends and public holidays, 10:00 to 18:00/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).toMatch(/call before (you )?travel/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-ruhr',
        );
        expect(schema.datePublished).toBe('2026-07-25');
        expect(schema.dateModified).toBe('2026-12-13');
    });
});
