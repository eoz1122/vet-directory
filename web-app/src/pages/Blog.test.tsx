import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { GUIDE_CATALOG } from '../content/guideCatalog';
import { FEATURED_POST_URLS, GUIDE_SECTION_DEFINITIONS } from '../content/guideTopics';
import Blog from './Blog';

vi.mock('../components/Footer', () => ({ default: () => <footer /> }));

const renderBlog = () => render(
    <HelmetProvider>
        <MemoryRouter initialEntries={['/blog']}>
            <Blog />
        </MemoryRouter>
    </HelmetProvider>,
);

const guideUrlsIn = (container: ParentNode) => Array.from(
    container.querySelectorAll<HTMLElement>('[data-guide-url]'),
).map((card) => card.getAttribute('data-guide-url'));

describe('Blog guide discovery', () => {
    beforeEach(() => {
        document.title = '';
    });

    it('serves the neighbourhood dog walk in responsive sizes', () => {
        const { container } = renderBlog();
        const hero = container.querySelector('.guides-hero-photo img');
        expect(hero?.getAttribute('src')).toBe('/images/guides-dog-walk-480.webp');
        for (const width of [480, 768, 1024]) {
            expect(hero?.getAttribute('srcset')).toContain(`/images/guides-dog-walk-${width}.webp ${width}w`);
        }
    });

    it('uses the shared Guides navigation and puts the topic index before the catalogue', () => {
        renderBlog();
        const mast = screen.getByRole('navigation', { name: 'Main navigation' });
        const guides = within(mast).getByRole('link', { name: 'Guides' });
        expect(guides.getAttribute('href')).toBe('/blog');
        expect(guides.getAttribute('aria-current')).toBe('page');
        const topics = screen.getByRole('navigation', { name: 'Guide topics' });
        const featured = screen.getByRole('region', { name: 'Start here' });
        expect(topics.compareDocumentPosition(featured) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        const costs = document.querySelector('[data-guide-url="/blog/vet-costs-germany"]');
        expect(costs?.closest('section')?.id).toBe('moving-paperwork');
    });

    it('preserves the current search metadata while adding task navigation', async () => {
        renderBlog();

        await waitFor(() => {
            expect(document.title).toBe('Expat Dog & Cat Guides Germany | EnglishSpeakingVets');
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            'Essential guides for pet owners in Germany. Dog tax, public transport rules, finding apartments, and EU pet passports explained for expats.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe('https://englishspeakinggermany.online/blog');

        const topicNavigation = screen.getByRole('navigation', { name: 'Guide topics' });
        expect(
            within(topicNavigation).getAllByRole('link').map((link) => link.getAttribute('href')),
        ).toEqual([
            '#start-here',
            '#emergency-vet-care',
            '#moving-paperwork',
            '#health-safety',
            '#everyday-life',
            '#new-pet-essentials',
        ]);
    });

    it('explains the editorial standard before commercial links', () => {
        renderBlog();

        const standards = screen.getByRole('region', { name: 'Editorial standards' });
        expect(within(standards).getByText(/official German sources/i)).toBeTruthy();
        expect(within(standards).getByRole('link', { name: 'Read our Quality Promise' }).getAttribute('href'))
            .toBe('/quality-promise');
    });

    it('shows every guide once in the approved task-based hierarchy', () => {
        renderBlog();

        const allGuideUrls = guideUrlsIn(document);

        expect(allGuideUrls).toHaveLength(GUIDE_CATALOG.length);
        expect(new Set(allGuideUrls).size).toBe(GUIDE_CATALOG.length);

        GUIDE_SECTION_DEFINITIONS.forEach(({ id, categories }) => {
            const section = document.getElementById(id);
            expect(section).toBeTruthy();
            const expected = GUIDE_CATALOG
                .filter(guide => categories.includes(guide.category) && !FEATURED_POST_URLS.includes(guide.url))
                .map(guide => guide.url);
            expect(guideUrlsIn(section as HTMLElement).sort()).toEqual(expected.sort());
        });

        const emergencySection = screen.getByRole('region', { name: 'Emergency and vet care' });
        const berlinGuide = within(emergencySection).getByRole('link', { name: /emergency vets in berlin/i });
        expect(berlinGuide.getAttribute('href')).toBe('/guides/emergency-vets-berlin');

        expect(guideUrlsIn(document.getElementById('start-here') as HTMLElement)).toEqual([
            '/guides/pet-emergency-germany',
            '/blog/moving-to-germany-with-pet',
            '/blog/pet-friendly-apartments-germany',
        ]);
    });

    it('places the sponsored offer after editorial guidance and removes stale emergency claims', () => {
        renderBlog();

        const startHere = document.getElementById('start-here');
        const sponsoredOffer = screen.getByTestId('sponsored-partner');

        expect(startHere).toBeTruthy();
        expect(
            (startHere?.compareDocumentPosition(sponsoredOffer) ?? 0)
            & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(
            (document.getElementById('new-pet-essentials')?.compareDocumentPosition(sponsoredOffer) ?? 0)
            & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(within(sponsoredOffer).getByText('Sponsored partner')).toBeTruthy();
        expect(sponsoredOffer.textContent).not.toMatch(/€\s*30|30\s*€/);
        expect(sponsoredOffer.textContent).toMatch(/policy terms/i);
        expect(sponsoredOffer.textContent).not.toMatch(/speaks your language/i);

        const sponsoredUrl = new URL(sponsoredOffer.getAttribute('href') || '');
        expect(sponsoredUrl.hostname).toBe('www.awin1.com');
        expect(sponsoredUrl.searchParams.get('awinmid')).toBe('13775');
        expect(sponsoredUrl.searchParams.get('awinaffid')).toBe('2707844');
        expect(sponsoredUrl.searchParams.get('clickref')).toBe('blog_hub_banner');

        expect(screen.getByText('24-Hour Emergency Vets in Berlin')).toBeTruthy();
        expect(screen.getByText(
            'Five clinics from the current Berlin Veterinary Chamber list, verified phone numbers, warning signs, GOT fees, and English call phrases.',
        )).toBeTruthy();
        expect(screen.getByText('24-Hour Emergency Vet Hamburg: What to Call')).toBeTruthy();
        expect(screen.getByText(
            'Use Hamburg’s rotating veterinary duty service, current call number, published hours, warning signs, and GOT fee rules.',
        )).toBeTruthy();
        expect(screen.getByText('Emergency Vet Cologne: Official Numbers and 24/7 Help')).toBeTruthy();
        expect(screen.getByText(
            'Official Cologne duty line, two current 24/7 clinics, call-ahead steps, warning signs, English phrases and GOT fees.',
        )).toBeTruthy();
        expect(document.body.textContent).not.toMatch(/24-hour English-speaking vet services/i);
        expect(document.body.textContent).not.toMatch(/English-speaking staff\. Phone numbers/i);
    });
});
