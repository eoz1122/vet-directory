import type { ReactNode } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import vetsData from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { slugify } from '../utils/url';
import Home from './Home';

vi.mock('@vis.gl/react-google-maps', () => ({
    APIProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
    useApiLoadingStatus: () => 'LOADED',
    APILoadingStatus: { FAILED: 'FAILED', AUTH_FAILURE: 'AUTH_FAILURE' },
}));
vi.mock('../components/Map', () => ({ default: () => null }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/vet/VetCard', () => ({ VetCard: () => null }));
vi.mock('../components/vet/VetFilters', () => ({ VetFilters: () => null }));
vi.mock('../components/ui/Pagination', () => ({ Pagination: () => null }));

describe('Home WebSite structured data', () => {
    beforeEach(() => {
        HTMLElement.prototype.scrollTo = vi.fn();
        window.scrollTo = vi.fn();
    });

    it('keeps the introduction text runs identical before and after client mount', () => {
        const { container } = render(<HelmetProvider><MemoryRouter><Home /></MemoryRouter></HelmetProvider>);
        const lead = container.querySelector('.directory-intro > p:last-child')!;
        const parsed = new DOMParser().parseFromString(lead.outerHTML, 'text/html').body.firstElementChild!;
        const parts = (element: Element) => Array.from(element.childNodes, child => [child.nodeType, child.textContent]);
        expect(parts(lead)).toEqual(parts(parsed));
    });

    it('keeps site identity without advertising the retired sitelinks search box', async () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        await waitFor(() => {
            expect(document.querySelector('script[type="application/ld+json"]')).toBeTruthy();
        });

        const schemas = Array.from(
            document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
        ).flatMap((script) => {
            const parsed = JSON.parse(script.textContent || 'null');
            return Array.isArray(parsed) ? parsed : [parsed];
        });
        const websiteSchema = schemas.find((schema) => schema?.['@type'] === 'WebSite');

        expect(websiteSchema).toEqual({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'The Pack: English-Speaking Vets',
            url: 'https://englishspeakinggermany.online',
        });
    });

    it('exposes the directory as the main landmark with readable small-text styles', async () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        expect(await screen.findByRole('main')).toBeTruthy();
        const mast = screen.getByRole('navigation', { name: 'Main navigation' });
        expect(mast.querySelector('[aria-current="page"]')?.textContent).toBe('Directory');
        expect(mast.querySelectorAll('a')).toHaveLength(4);
        expect(within(mast).getByRole('link', { name: 'Guides' }).getAttribute('href')).toBe('/blog');
        const count = document.querySelector('.directory-tally');
        expect(count?.getAttribute('role')).toBe('status');
        expect(count?.textContent).toMatch(/practices? in Germany/);
    });

    it('uses document scrolling with a sticky map only on large desktops', () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const main = screen.getByRole('main');
        const columns = main.querySelector('.directory-columns');
        expect(columns?.querySelector('[data-directory-shell]')).toBeTruthy();
        expect(columns?.querySelector('[data-directory-map]')).toBeTruthy();
        const map = main.querySelector('[data-directory-map]')!;
        expect(map.className).toContain('xl:block');
        expect(map.className).toContain('xl:sticky');
        expect(map.className).toContain('xl:top-4');
        expect(map.className).not.toContain('lg:block');
        expect(main.className).not.toMatch(/(?:h-dvh|h-screen|overflow-hidden)/);
        const list = main.querySelector('[data-directory-shell]')!;
        expect(list.className).not.toMatch(/(?:overflow-y|h-dvh|h-screen)/);
        const header = document.querySelector('header')!;
        expect(main.getAttribute('aria-labelledby')).toBe(screen.getByRole('heading', { level: 1 }).id);
        expect(main.getAttribute('aria-labelledby')).toBeTruthy();
        expect(main.contains(header)).toBe(false);
        expect(main.contains(document.querySelector('footer'))).toBe(false);
        expect(header.contains(screen.getByRole('navigation', { name: 'Main navigation' }))).toBe(true);
        expect(header.className.split(' ')).not.toContain('sticky');
    });

    it('targets English-speaking vet searches with city paths and transparent trust copy', async () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        await waitFor(() => {
            expect(document.title).toBe(
                'English-Speaking Vets in Berlin & Germany | EnglishSpeakingVets',
            );
            const cities = new Set(filterDisplayableVets(vetsData as Vet[]).map(vet => vet.city));
            const description = `Find an English-speaking vet in ${cities.size} German cities, including Berlin, Hamburg, Munich and Frankfurt. Check English support, contact details and emergency options.`;
            for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
                const tags = document.head.querySelectorAll(selector);
                expect(tags).toHaveLength(1);
                expect(tags[0].getAttribute('content')).toBe(description);
            }
        });

        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Find an English-Speaking Vet in Germany',
        })).toBeTruthy();
        expect(screen.getByText(/ask who can see your pet in English when you book/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'How we check English support' }).getAttribute('href'))
            .toBe('/quality-promise');

        const cityPaths = [
            ['English-speaking vets in Berlin', '/vets/berlin'],
            ['English-speaking vets in Hamburg', '/vets/hamburg'],
            ['English-speaking vets in Munich', '/vets/munich'],
            ['English-speaking vets in Frankfurt', '/vets/frankfurt'],
            ['English-speaking vets in Cologne', '/vets/cologne'],
        ];
        const popularCitiesNav = screen.getByRole('navigation', {
            name: 'Popular city directories',
        });
        for (const [name, href] of cityPaths) {
            expect(within(popularCitiesNav).getByRole('link', { name }).getAttribute('href'))
                .toBe(href);
        }
    });

    it('uses a descriptive Berlin housing anchor for the apartments guide', () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        expect(screen.getByRole('link', {
            name: 'Pet-Friendly Apartments Berlin',
        }).getAttribute('href')).toBe('/blog/pet-friendly-apartments-germany');
    });

    it('exposes every listed city as a crawlable, alphabetized directory link', () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const expectedCities = Array.from(new Set(
            filterDisplayableVets(vetsData as Vet[])
                .map((vet) => vet.city),
        )).sort((left, right) => left.localeCompare(right, 'en'));
        const allCitiesNav = screen.getByRole('navigation', {
            name: 'All city directories',
        });
        const cityLinks = within(allCitiesNav).getAllByRole('link');

        expect(cityLinks).toHaveLength(expectedCities.length);
        expect(cityLinks.map((link) => link.textContent)).toEqual(expectedCities);

        // Check accessible names in one pass instead of rescanning every link per city.
        const labelledLinks = within(allCitiesNav).getAllByRole('link', {
            name: (name, link) => name === `English-speaking vets in ${link?.textContent}`,
        });
        expect(labelledLinks).toHaveLength(cityLinks.length);
        expect(cityLinks.map((link) => link.getAttribute('href')))
            .toEqual(expectedCities.map((city) => `/vets/${slugify(city)}`));
    });

    it('routes homepage authority to the practical vet cost guide', () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const vetCostLink = screen.getByRole('link', { name: /Vet Costs & GOT Fees/ });

        expect(vetCostLink.getAttribute('href')).toBe('/blog/vet-costs-germany');
        expect(vetCostLink.className).toContain('min-h-11');
    });

    it('surfaces the high-intent guides that need stronger discovery', () => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={['/']}>
                    <Home />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const section = screen.getByRole('region', { name: 'Essential pet guides' });
        const expectedPaths = [
            '/blog/english-speaking-vet-berlin',
            '/blog/english-speaking-vet-hamburg',
            '/blog/pet-friendly-apartments-germany',
            '/blog/vet-costs-germany',
            '/guides/emergency-vets-munich',
            '/blog/pet-vaccination-costs-germany',
            '/blog/neutering-cost-germany',
            '/blog/hundesteuer-dog-tax-germany',
            '/blog/eu-pet-passport-germany',
            '/blog/adopting-pet-tierheim-germany',
            '/blog/public-transport-with-dogs-hamburg',
            '/blog/public-transport-with-dogs-frankfurt',
            '/blog/pet-medication-germany-guide',
            '/blog/puppy-first-year-germany',
        ];

        const guideNavigation = within(section).getByRole('navigation', {
            name: 'Essential pet guides',
        });
        expect(within(guideNavigation).getByRole('link', { name: 'Booking a vet online in Berlin' })
            .getAttribute('href')).toBe('/blog/english-speaking-vet-berlin');
        expect(within(guideNavigation).getByRole('link', { name: 'Booking a vet by phone in Hamburg' })
            .getAttribute('href')).toBe('/blog/english-speaking-vet-hamburg');
        expect(within(guideNavigation).getAllByRole('link').map(
            (link) => link.getAttribute('href'),
        )).toEqual(expectedPaths);
    });
});
