import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetLeipzigGuide from './EmergencyVetLeipzigGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <EmergencyVetLeipzigGuide />
        </MemoryRouter>
    </HelmetProvider>,
);

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

describe('EmergencyVetLeipzigGuide', () => {
    it('directs critical cases straight to the clinic and gives callers the Saxon duty number', () => {
        renderGuide();
        const overview = screen.getByRole('region', { name: 'Emergency care in Leipzig' });
        expect(overview.textContent).toMatch(/life-threatening emergency.*go straight to.*An den Tierkliniken 23, 04103 Leipzig/i);
        const name = 'Call the Saxon veterinary duty service on 01805 843736';
        expect(within(overview).getByRole('link', { name }).getAttribute('href')).toBe('tel:+491805843736');
        for (const link of screen.getAllByRole('link', { name })) {
            expect(link.textContent).toContain('01805 843736');
            expect(link.getAttribute('href')).toBe('tel:+491805843736');
        }
        expect(screen.getByRole('link', { name: 'Saxon veterinary duty service instructions' }).getAttribute('href'))
            .toBe('https://www.notdienst-tierarzt-leipzig.de/');
        expect(screen.getByRole('link', { name: /university reception and appointments/i }).getAttribute('href'))
            .toBe('tel:+493419738711');
        expect(document.body.textContent).toMatch(/call before travelling to the on-duty practice/i);
        expect(document.body.textContent).not.toMatch(/0341\s*94679466|to hear the current emergency number/i);
        expect(document.querySelector('a[href="tel:+4934194679466"]')).toBeNull();
    });

    it('publishes current Leipzig emergency pathways without overstating access', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Leipzig: University Clinic and Duty Service',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            "Where to take a critically ill pet in Leipzig, how to call the Saxon veterinary duty service, and where to find night, weekend and exotic-pet care.",
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-leipzig',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Leipzig: University Clinic and Duty Service',
        })).toBeTruthy();

        expect(screen.getByRole('link', {
            name: 'Call Leipzig-Stötteritz veterinary emergency clinic',
        }).getAttribute('href')).toBe('tel:+4934199991740');
        expect(screen.getByRole('link', {
            name: 'Official Leipzig-Stötteritz emergency information',
        }).getAttribute('href')).toBe('https://notfalltierarzt-leipzig.de/');
        expect(screen.getByRole('link', {
            name: 'Official Leipzig University small-animal emergency guidance',
        }).getAttribute('href')).toBe(
            'https://kleintierklinik.uni-leipzig.de/',
        );
        expect(screen.getByRole('link', {
            name: 'Call Leipzig University bird and reptile emergency service',
        }).getAttribute('href')).toBe('tel:+491751956835');
        expect(screen.getByRole('link', {
            name: 'Official Leipzig University bird and reptile emergency guidance',
        }).getAttribute('href')).toBe(
            'https://www.vetmed.uni-leipzig.de/klinik-fuer-voegel-und-reptilien/klinik/dienstleistungen/notdienst',
        );
        expect(screen.getByRole('link', {
            name: 'Browse English-speaking vets in Leipzig',
        }).getAttribute('href')).toBe('/vets/leipzig');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/University access and Saxon duty service checked on 29 November 2026/i);
        expect(articleText).toMatch(/Monday to Thursday.*19:00.*08:00/i);
        expect(articleText).toMatch(/Friday 19:00.*Monday 08:00/i);
        expect(articleText).toMatch(/requires advance telephone notice/i);
        expect(articleText).toMatch(/24-hour small-animal emergency department/i);
        expect(articleText).toMatch(/Saturday, Sunday, and public holidays.*09:30.*13:00.*14:00.*17:30/i);
        expect(articleText).toMatch(/only birds and reptiles with life-threatening conditions/i);
        expect(articleText).toMatch(/English availability is not guaranteed/i);
        expect(articleText).toMatch(/€59\.50 gross emergency-service fee/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);
        expect(articleText).not.toMatch(/general 24-hour clinic/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-leipzig',
        );
        expect(schema.datePublished).toBe('2026-07-26');
        expect(schema.dateModified).toBe('2026-11-29');
    });
});
