import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import PetDentalCareGermany from './PetDentalCareGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderGuide = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <PetDentalCareGermany />
        </MemoryRouter>
    </HelmetProvider>,
);

const getSchema = (type: string) => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === type);

describe('PetDentalCareGermany', () => {
    it('publishes evergreen search metadata', async () => {
        renderGuide();

        await waitFor(() => {
            expect(document.title).toBe(
                'Dog & Cat Dental Care in Germany: Costs | EnglishSpeakingVets',
            );
        });

        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toBe(
            'Ask what your dog or cat needs, what the dental estimate includes and when the vet will call. Compare two worked examples with Germany’s official GOT fees.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe('https://englishspeakinggermany.online/blog/pet-dental-care-germany');
        expect(
            document.head.querySelector('meta[property="og:type"]')?.getAttribute('content'),
        ).toBe('article');
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'My vet recommended a Zahnsanierung. What should I ask before I book?',
        })).toBeTruthy();
    });

    it('puts the booking questions before the fee tables', () => {
        renderGuide();
        const checklist = screen.getByRole('list', { name: 'Questions to ask your vet' });
        const questions = within(checklist).getAllByRole('listitem');
        expect(questions).toHaveLength(3);
        expect(questions[0].textContent).toMatch(/what did you find/i);
        expect(questions[1].textContent).toMatch(/anaesthesia, monitoring and dental X-rays/i);
        expect(questions[2].textContent).toMatch(/call.*cost/i);
        expect(checklist.compareDocumentPosition(screen.getAllByRole('table')[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('keeps booking questions before the responsive cover and exam details after it', () => {
        renderGuide();

        const questions = screen.getByRole('list', { name: 'Questions to ask your vet' });
        const examination = screen.getByRole('link', { name: 'WSAVA dental guidelines' });
        const cover = screen.getByRole('img', { name: 'A blue-grey cat rests beside a sage-green toothbrush.' });
        const fees = screen.getByRole('heading', { name: 'The official GOT dental fees' });

        expect(questions.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(examination) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(examination.compareDocumentPosition(fees) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('pet-dental-cat-toothbrush-480.webp 480w');
        expect(cover.getAttribute('loading')).toBe('lazy');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('quotes the verified GOT Stomatologie fees', async () => {
        renderGuide();
        await waitFor(() => expect(getSchema('Article')).toBeTruthy());

        const articleText = document.body.textContent || '';

        expect(articleText).toMatch(/14\. Stomatologie/);
        expect(articleText).toMatch(/931/);
        expect(articleText).toMatch(/€20\.54/);
        expect(articleText).toMatch(/932/);
        expect(articleText).toMatch(/€61\.97/);
        expect(articleText).toMatch(/933/);
        expect(articleText).toMatch(/€108\.82/);
        expect(articleText).toMatch(/951/);
        expect(articleText).toMatch(/€10\.26/);
        expect(articleText).toMatch(/955/);
        expect(articleText).toMatch(/€41\.04/);
        expect(articleText).toMatch(/€61\.57/);
        expect(articleText).toMatch(/€23\.62/);
    });

    it('shows worked bill examples and names what is billed separately', async () => {
        renderGuide();
        await waitFor(() => expect(getSchema('Article')).toBeTruthy());

        const articleText = document.body.textContent || '';

        expect(articleText).toMatch(/€350\.24/);
        expect(articleText).toMatch(/€1,027\.02/);
        expect(articleText).toMatch(/no separate dental radiograph item/i);
        expect(articleText).toMatch(/each total covers only the lines shown/i);
    });

    it('states the anaesthesia position and the cat-specific risk', async () => {
        renderGuide();
        await waitFor(() => expect(getSchema('Article')).toBeTruthy());

        const articleText = document.body.textContent || '';

        expect(articleText).toMatch(/anaesthesia-free/i);
        expect(articleText).toMatch(/below the gumline/i);
        expect(articleText).toMatch(/0\.05%/);
        expect(articleText).toMatch(/0\.11%/);
        expect(articleText).toMatch(/FORL/);
        expect(articleText).toMatch(/tooth resorption/i);
    });

    it('links readers into the directory and the related money guides', async () => {
        renderGuide();
        await waitFor(() => expect(getSchema('Article')).toBeTruthy());

        const hrefs = Array.from(
            document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'),
        ).map((link) => link.getAttribute('href'));

        expect(hrefs).toContain('/blog/vet-costs-germany#invoice');
        expect(hrefs).toContain('/blog/pet-insurance-germany');
        expect(hrefs).toContain('/blog/first-vet-visit-germany');
        expect(hrefs).toContain('/blog/german-vet-survival-kit-phrases');
        expect(hrefs).toContain('/vets/berlin');
        expect(hrefs).toContain('/vets/munich');
        expect(hrefs).toContain('/');
    });

    it('emits article and FAQ structured data and avoids em dashes', async () => {
        renderGuide();
        await waitFor(() => expect(getSchema('Article')).toBeTruthy());

        const article = getSchema('Article');
        expect(article.mainEntityOfPage['@id']).toBe(
            'https://englishspeakinggermany.online/blog/pet-dental-care-germany',
        );
        expect(article.datePublished).toBe('2026-08-02');
        expect(article.dateModified).toBe('2026-12-31');
        expect(article.headline).toBe(
            'My vet recommended a Zahnsanierung. What should I ask before I book?',
        );

        const faq = getSchema('FAQPage');
        expect(faq.mainEntity.length).toBeGreaterThanOrEqual(4);
        expect(faq.mainEntity.length).toBeLessThanOrEqual(5);

        expect(document.body.textContent || '').not.toContain('—');
        expect(document.head.textContent || '').not.toContain('—');
    });
});
