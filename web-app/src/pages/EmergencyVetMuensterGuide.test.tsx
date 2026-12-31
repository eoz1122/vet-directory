import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetMuensterGuide from './EmergencyVetMuensterGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <EmergencyVetMuensterGuide />
        </MemoryRouter>
    </HelmetProvider>,
);

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

describe('EmergencyVetMuensterGuide', () => {
    it('explains which date to use before and after the weekend handover beside both PDFs', () => {
        renderGuide();

        const calendar = screen.getByRole('link', { name: /2027 calendar/i });
        const lead = calendar.closest('section');
        expect(lead?.textContent).toMatch(/weekends and public holidays/i);
        expect(lead?.textContent).toMatch(/before 08:00.*yesterday/i);
        expect(lead?.textContent).toMatch(/from 08:00.*today/i);
        expect(lead?.textContent).toMatch(/call.*before travelling/i);
        expect(lead?.contains(screen.getByRole('link', { name: /2027 phone list/i }))).toBe(true);
        expect(lead?.textContent).toContain('Kreisstelle Münster');
        expect(document.body.textContent).not.toMatch(/find the abbreviation or name for today.s date/i);
    });

    it('pairs each calendar with its own phone list, including the previous year for overnight duty', () => {
        renderGuide();

        const chamber = 'https://www.tieraerztekammer-wl.de/fileadmin/user_upload/tak/04_Fuer_Tierhalter/04.3_Notdienst-Finder/';
        for (const [year, calendar, contacts] of [
            ['2027', 'Tieraerztlicher_Notdienst_2027_161226.pdf', 'NamenslisteKollegenNotdienst27.pdf'],
            ['2026', 'NotdienstMuenster2026_240926.pdf', 'NamenslisteKollegenNotdienstMuenster2025Neu.pdf'],
        ]) {
            const group = screen.getByRole('group', { name: `${year} Münster duty documents` });
            const links = within(group).getAllByRole('link');
            expect(links.map(a => a.getAttribute('href'))).toEqual([chamber + calendar, chamber + contacts]);
            expect(within(group).getByRole('link', { name: `${year} calendar (PDF)` })).toBe(links[0]);
            expect(within(group).getByRole('link', { name: `${year} phone list (PDF)` })).toBe(links[1]);
            for (const a of links) expect(a.getAttribute('rel')).toContain('noopener');
        }
        expect(document.querySelector('section.guide-emphasis')?.textContent).toMatch(/before 08:00 on 1 January 2027.*31 December 2026/i);
    });

    it('explains split shifts and gives the caller a way to confirm a handover', () => {
        renderGuide();

        const lead = document.querySelector('section.guide-emphasis')?.textContent;
        expect(lead).toMatch(/two start times/i);
        expect(lead).not.toMatch(/each shift starts at 08:00/i);
        expect(document.body.textContent).toMatch(/21 March and 21 November 2027.*08:00.*18:00/i);
        expect(document.body.textContent).toMatch(/16 December 2026.*4 December 2026/i);
        const prompt = screen.getByText('Haben Sie jetzt Notdienst, oder hat eine andere Praxis übernommen?');
        expect(prompt.lang).toBe('de');
        expect(prompt.nextElementSibling?.textContent).toBe('Are you on duty now, or has another practice taken over?');
    });

    it('publishes the chamber calendar workflow without freezing a daily practice into the guide', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Münster: Duty Rota and Phone List',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            'Find the emergency vet on duty in Münster. Match the chamber calendar to the phone list, check the handover time and call before travelling.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-muenster',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Münster: Duty Rota and Phone List',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: '2026 calendar (PDF)',
        }).getAttribute('href')).toBe('https://www.tieraerztekammer-wl.de/fileadmin/user_upload/tak/04_Fuer_Tierhalter/04.3_Notdienst-Finder/NotdienstMuenster2026_240926.pdf');
        expect(screen.getByRole('link', {
            name: 'Chamber finder for Westfalen-Lippe veterinary emergencies',
        }).getAttribute('href')).toBe('https://www.tieraerztekammer-wl.de/fuer-tierhalter/notdienst-finder/');
        expect(screen.getByRole('link', {
            name: '2026 phone list (PDF)',
        }).getAttribute('href')).toBe('https://www.tieraerztekammer-wl.de/fileadmin/user_upload/tak/04_Fuer_Tierhalter/04.3_Notdienst-Finder/NamenslisteKollegenNotdienstMuenster2025Neu.pdf');
        expect(screen.getByRole('link', {
            name: 'Official Münster veterinary emergency instructions',
        }).getAttribute('href')).toBe('https://www.tieraerztekammer-wl.de/fileadmin/user_upload/tak/04_Fuer_Tierhalter/04.3_Notdienst-Finder/Was_tun_im_Notfall.pdf');
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Münster',
        }).getAttribute('href')).toBe('/vets/münster');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/checked against official chamber sources on 26 July 2026/i);
        expect(articleText).toMatch(/24 September 2026/i);
        expect(articleText).toMatch(/does not publish a central.*number/i);
        expect(articleText).toMatch(/08:00.*following day at 08:00/i);
        expect(articleText).toMatch(/call.*before travelling/i);
        expect(articleText).toMatch(/regular veterinarian.*voicemail.*duty practice/i);
        expect(articleText).toMatch(/house visits are not available/i);
        expect(articleText).toMatch(/organise.*transport/i);
        expect(articleText).toMatch(/payment.*usually.*immediately.*cash/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/fixed 24-hour clinic in Münster/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-muenster',
        );
        expect(schema.datePublished).toBe('2026-07-26');
        expect(schema.dateModified).toBe('2026-12-31');
    });
});
