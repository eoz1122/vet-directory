import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import vetsData from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import EnglishSpeakingVetBerlin from './EnglishSpeakingVetBerlin';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav aria-label="Table of Contents" /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

describe('EnglishSpeakingVetBerlin', () => {
    it('publishes a focused Berlin vet guide with official emergency and licensing links', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <EnglishSpeakingVetBerlin />
                </MemoryRouter>
            </HelmetProvider>,
        );

        expect(document.title).toBe(
            'How to book a vet appointment in English in Berlin',
        );
        expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
            'Booking online in Berlin? See how to use Petleo in Weißensee, confirm your vet speaks English and change the time if you need to.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'How to book a vet appointment in English in Berlin',
        })).toBeTruthy();
        expect(screen.queryByText(/Our directory currently lists/i)).toBeNull();
        const practice = filterDisplayableVets(vetsData as Vet[]).find(vet => vet.id === 'Berlin-11')!;
        const listing = document.querySelector<HTMLAnchorElement>('#directory a[href^="/vets/"]')!;
        expect(listing.pathname).toBe('/vets/berlin');
        expect(new URL(listing.href).searchParams.get('s')).toBe(practice.practice_name);
        expect(listing.hash).toBe('#city-practices');
        expect(document.querySelector('#directory')?.textContent).toContain(practice.address);
        expect(document.querySelector('#directory a[href^="tel:"]')?.getAttribute('href'))
            .toBe('tel:' + practice.contact.phone?.replace(/\s/g, ''));
        expect(document.querySelector('#directory')?.textContent).toContain('Dr. Anja Peters');
        expect(document.querySelector('#directory a[href="https://www.tierarztpraxis-peters-weissensee.de/en/"]')).toBeTruthy();
        expect(document.querySelector('#directory a[href="tel:+49309273441"]')).toBeTruthy();
        expect(document.querySelector('#booking-checks [lang="de"]')?.textContent).toContain('Ist die Untersuchung auf Englisch möglich?');
        expect(document.querySelector('#emergency a[href="/guides/emergency-vets-berlin"]')).toBeTruthy();
        expect(document.querySelector('#quick-answer a[href="/vets/berlin"]')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Browse all Berlin listings' }).getAttribute('href'))
            .toBe('/vets/berlin');
        expect(screen.getByRole('link', { name: 'Berlin veterinary emergency service' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-berlin.de/notdienst/');
        expect(screen.getByRole('link', { name: 'Berlin veterinary licensing information' }).getAttribute('href'))
            .toBe('https://service.berlin.de/dienstleistung/325553/en/');
        expect(screen.getByRole('link', { name: 'Submit an English-speaking vet' }).getAttribute('href'))
            .toBe('/contact?topic=submit_vet');
        expect(screen.getByText('Directory research')).toBeTruthy();
        expect(screen.getByText('English support checked by EnglishSpeakingVets')).toBeTruthy();

        const articleSchema = Array.from(
            document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
        )
            .map((script) => JSON.parse(script.textContent || 'null'))
            .find((schema) => schema?.['@type'] === 'Article');

        expect(articleSchema.datePublished).toBe('2026-11-09');
        expect(articleSchema.dateModified).toBe('2026-12-31');
    });

    it('places the responsive map illustration after the opening advice and before the contents', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <EnglishSpeakingVetBerlin />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const intro = screen.getByRole('link', { name: 'Browse all Berlin listings' });
        const cover = screen.getByRole('img', { name: 'A spaniel peeks over a folded street map with a coral paw pin.' });
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });

        expect(intro.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('vet-finding-berlin-map-480.webp 480w');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });
});
