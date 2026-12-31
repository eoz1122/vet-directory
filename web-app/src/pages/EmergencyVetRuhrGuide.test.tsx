import { act, render, screen, waitFor } from '@testing-library/react';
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
    it('shows the Essen clinic and the limits of the Dortmund rota beside the first actions', () => {
        renderGuide();

        const lead = document.querySelector('.guide-emphasis');
        expect(lead?.textContent).toMatch(/Essen.*18:00 to 22:00.*10:00 to 18:00/i);
        for (const id of ['essen', 'dortmund', 'overnight', 'recklinghausen']) {
            expect(lead?.querySelector('a[href="#' + id + '"]')).toBeTruthy();
            expect(document.getElementById(id)).toBeTruthy();
        }
        expect(lead?.querySelector('a[href="tel:+49201342604"]')).toBeTruthy();
        expect(lead?.textContent).toMatch(/Recklinghausen.*cannot.*phone/i);
        expect(document.body.textContent).not.toMatch(/paid duty line|01806|02361 9045/);
        expect(document.body.textContent).toMatch(/updating.*duty number/i);
        expect(screen.getByRole('link', { name: 'Dortmund practice on duty' }).getAttribute('href'))
            .toBe('https://www.tiernotdienst-dortmund.de/');
        expect(document.body.textContent).toMatch(/call the practice.*before travelling/i);
        expect(document.body.textContent).not.toMatch(/0231 533|Tina Brahm/);
    });

    it('keeps the dated Marl duty service separate from the Recklinghausen clinic', () => {
        vi.useFakeTimers();
        try {
            vi.setSystemTime(new Date('2027-01-02T13:59:59+01:00'));
            const { container, unmount } = renderGuide();
            const marl = () => container.querySelector('a[href="tel:+491722867688"]');
            const changeTime = (iso: string) => act(() => vi.advanceTimersByTime(Date.parse(iso) - Date.now()));
            expect(container.textContent).toMatch(/Christiana Brathe.*2 January 2027.*14:00.*17:00.*3 January 2027.*11:00.*14:00/);
            expect(marl()).toBeNull();
            changeTime('2027-01-02T14:00:00+01:00');
            expect(marl()?.textContent).toContain('0172 28 67 688');
            expect(container.querySelector('#recklinghausen a[href^="tel:"]')).toBeNull();
            changeTime('2027-01-02T17:00:00+01:00');
            expect(marl()).toBeNull();
            changeTime('2027-01-03T11:00:00+01:00');
            expect(marl()?.textContent).toContain('0172 28 67 688');
            changeTime('2027-01-03T14:00:00+01:00');
            expect(container.textContent).not.toMatch(/Christiana Brathe|0172 28 67 688/);
            expect(container.querySelector('a[href$="/ringnotdienst-der-niedergelassenen-tierarzte-im-kreis-re/"]')).toBeTruthy();
            unmount();
        } finally {
            vi.useRealTimers();
        }
    });

    it('never bakes temporary duty advice into the static fallback', () => {
        vi.useFakeTimers();
        vi.stubGlobal('__ESV_PRERENDER__', true);
        try {
            vi.setSystemTime(new Date('2027-01-03T11:30:00+01:00'));
            const { container, unmount } = renderGuide();
            expect(container.querySelector('a[href$="/ringnotdienst-der-niedergelassenen-tierarzte-im-kreis-re/"]')).toBeTruthy();
            expect(container.textContent).not.toMatch(/Christiana Brathe|0172 28 67 688/);
            unmount();
        } finally {
            vi.unstubAllGlobals();
            vi.useRealTimers();
        }
    });

    it('pairs each overnight admission rule and route with the right clinic', () => {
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
        expect(recklinghausen?.querySelector('a[href^="tel:"]')).toBeNull();
        expect(recklinghausen?.textContent).toMatch(/Am Stadion 113, 45659 Recklinghausen.*24-hour.*cannot.*phone/i);
        expect(recklinghausen?.textContent).not.toMatch(/call ahead/i);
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
            'Call Dr Apelt in Essen, find the practice on duty in Dortmund or get directions to the 24-hour emergency clinic in Recklinghausen.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe('https://englishspeakinggermany.online/guides/emergency-vets-ruhr');
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vets in Essen and Dortmund: Who to Call at Night',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: 'Call the Essen clinic 0201 342604',
        }).getAttribute('href')).toBe('tel:+49201342604');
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
        expect(articleText).toMatch(/checked on 31 December 2026/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/Monday to Friday, 18:00 to 22:00/i);
        expect(articleText).toMatch(/Weekends and public holidays, 10:00 to 18:00/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).toMatch(/call ahead outside regular hours/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-ruhr',
        );
        expect(schema.datePublished).toBe('2026-07-25');
        expect(schema.dateModified).toBe('2026-12-31');
    });
});
