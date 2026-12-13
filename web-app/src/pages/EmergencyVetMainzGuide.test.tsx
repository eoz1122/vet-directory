import { render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetMainzGuide from './EmergencyVetMainzGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <EmergencyVetMainzGuide />
        </MemoryRouter>
    </HelmetProvider>,
);

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

describe('EmergencyVetMainzGuide', () => {
    it('separates Mainz phone registration from Hofheim emergency admission', () => {
        renderGuide();

        const lead = document.querySelector('.guide-emphasis');
        expect(lead?.textContent).toMatch(/find today.*call.*before travelling/i);
        expect(screen.getByRole('link', { name: /when to go to Hofheim/i })
            .getAttribute('href')).toBe('#hofheim');
        const text = document.body.textContent || '';
        expect(text).toMatch(/life-threatening emergency.*at any time.*do not wait for a referral/i);
        expect(text).toMatch(/Stark frequentiert.*Überlastet.*other acute.*written referral/i);
        expect(text).toMatch(/referral.*reception/i);
        expect(text).toMatch(/Hofheim \(Nord\).*Frankfurt Zeilsheim.*fire station/i);
        expect(screen.getByRole('link', { name: /Hofheim parking instructions/i })
            .getAttribute('href')).toBe('https://www.tierklinik-hofheim.de/die-klinik/anfahrt.html');
        expect(document.querySelectorAll('a[href^="tel:"]')).toHaveLength(1);
    });

    it('publishes the live rota workflow and keeps Hofheim clearly separated as the fallback', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Mainz: Who to Call and When to Go to Hofheim',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            'Find the duty vet in Mainz, call before travelling and check when to go directly to Tierklinik Hofheim, when a referral is needed and how to get there.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-mainz',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Mainz: Who to Call and When to Go to Hofheim',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: 'Open the Mainz city-linked veterinary emergency rota',
        }).getAttribute('href')).toBe('https://www.mainzer-marktplatz.de/notdienste/tieraerzte.htm');
        expect(screen.getByRole('link', {
            name: 'City of Mainz emergency-service source',
        }).getAttribute('href')).toBe('https://www.mainz.de/vv/produkte/z_haeufig-gesuchte-nichtstaedtische-dienstleistungen/tier-im-tierheim-abgeben');
        expect(screen.getByRole('link', {
            name: 'Mainz practice call-ahead guidance',
        }).getAttribute('href')).toBe('https://www.tierarztpraxis-rodelberg.de/notfall');
        expect(screen.getByRole('link', {
            name: 'Tierklinik Hofheim live emergency information and capacity',
        }).getAttribute('href')).toBe('https://www.tierklinik-hofheim.de/die-klinik/notfallambulanz.html');
        expect(screen.getByRole('link', {
            name: 'Call Hofheim 06192 290 290 (Mon to Fri, 08:00 to 19:00)',
        }).getAttribute('href')).toBe('tel:+496192290290');
        expect(screen.getByRole('link', {
            name: 'Get directions to Tierklinik Hofheim',
        }).getAttribute('href')).toBe(
            'https://www.google.com/maps/dir/?api=1&destination=Katharina-Kemmler-Stra%C3%9Fe+7%2C+65719+Hofheim',
        );
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Mainz',
        }).getAttribute('href')).toBe('/vets/mainz');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/checked.*26 July 2026/i);
        expect(articleText).toMatch(/City of Mainz links.*daily rota/i);
        expect(articleText).not.toMatch(/last changed on/i);
        expect(articleText).toMatch(/checked on 13 December 2026/i);
        expect(articleText).toMatch(/does not publish one universal set of local duty hours/i);
        expect(articleText).toMatch(/call.*before travelling/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/24 hours a day.*all year/i);
        expect(articleText).toMatch(/Monday to Friday.*08:00.*19:00.*call/i);
        expect(articleText).toMatch(/nights and weekends.*go directly.*phone is unstaffed/i);
        expect(articleText).toMatch(/Notfallambulanz.*red/i);
        expect(articleText).toMatch(/life-threatening.*emergency/i);
        expect(articleText).toMatch(/does not treat birds or reptiles/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/Ralph M\. Schuh/i);
        expect(articleText).not.toMatch(/fixed 24-hour clinic in Mainz/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-mainz',
        );
        expect(schema.datePublished).toBe('2026-07-26');
        expect(schema.dateModified).toBe('2026-12-13');
    });
});
