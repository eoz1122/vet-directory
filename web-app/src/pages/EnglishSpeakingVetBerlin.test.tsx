import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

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
            'English-Speaking Vets in Berlin (2026): How to Find and Book',
        );
        expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
            'Looking for an English-speaking vet in Berlin? Compare local practices, check the language evidence, and keep the official emergency number ready.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'English-Speaking Vets in Berlin: How to Find and Book',
        })).toBeTruthy();
        expect(screen.getByText(/Our directory currently lists/i)).toBeTruthy();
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
        expect(articleSchema.dateModified).toBe('2026-12-05');
    });

    it('places the responsive map illustration after the opening advice and before the contents', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <EnglishSpeakingVetBerlin />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const intro = screen.getByText(/^Use the Berlin listings to find English-speaking care/);
        const cover = screen.getByRole('img', { name: 'A spaniel peeks over a folded street map with a coral paw pin.' });
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });

        expect(intro.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('vet-finding-berlin-map-480.webp 480w');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });
});
