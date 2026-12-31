import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import PetFoodGermany from './PetFoodGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderPage = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <PetFoodGermany />
        </MemoryRouter>
    </HelmetProvider>,
);

const getMetaContent = (name: string) =>
    document.querySelector(`meta[name="${name}"]`)?.getAttribute('content');

describe('PetFoodGermany conversion structure', () => {
    it('presents a stronger search promise and a scannable comparison path', () => {
        renderPage();

        expect(document.title).toBe('Best Dog Food in Germany (2026): How to Choose, Labels & Prices');
        expect(getMetaContent('description')).toBe(
            'Find the best dog food in Germany for your dog: compare complete-food labels, dry and wet formats, prices, manufacturer checks and raw-diet risks.',
        );
        expect(screen.getByText('Food labels and shopping examples checked 31 December 2026', { exact: false })).toBeTruthy();
        expect(screen.getByRole('table', { name: 'Dog food format comparison' })).toBeTruthy();
        expect(screen.getByRole('columnheader', { name: 'Best for' })).toBeTruthy();
    });

    it('adds a compact internal guide path near the top of the article', () => {
        renderPage();

        expect(screen.getByRole('navigation', { name: 'Related dog-care guides' })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Vet costs' }).getAttribute('href')).toBe('/blog/vet-costs-germany');
        expect(screen.getByRole('link', { name: 'Pet insurance' }).getAttribute('href')).toBe('/blog/pet-insurance-germany');
        expect(screen.getByRole('link', { name: 'First vet visit' }).getAttribute('href')).toBe('/blog/first-vet-visit-germany');
    });

    it('labels the Hund unterwegs dog-supplies placement as sponsored', () => {
        renderPage();

        const disclosure = screen.getByRole('region', {
            name: 'Commercial disclosure',
        });
        const link = within(disclosure).getByRole('link', {
            name: 'Browse Hund unterwegs dog supplies (affiliate link)',
        });
        const url = new URL(link.getAttribute('href') || '');

        expect(within(disclosure).getAllByText(/affiliate links/i).length).toBeGreaterThan(0);
        expect(url.hostname).toBe('www.awin1.com');
        expect(url.searchParams.get('awinmid')).toBe('22115');
        expect(url.searchParams.get('awinaffid')).toBe('2707844');
        expect(url.searchParams.get('clickref')).toBe('hund_unterwegs_dog_food_guide');
        expect(url.searchParams.get('ued')).toBe('https://hund-unterwegs.de/');
        expect(link.getAttribute('rel')).toContain('sponsored');
    });

    it('compares two illustrative pack prices over the same period', () => {
        renderPage();
        const example = screen.getByRole('region', { name: 'Two bags at example prices' });
        expect(example.textContent).toContain('€24 ÷ 20 days = €1.20 per day');
        expect(example.textContent).toContain('€30 ÷ 30 days = €1.00 per day');
        expect(example.textContent).toContain('€6 less over 30 days');
        expect(screen.getByText('Wie viele Kilokalorien hat dieses Futter pro 100 Gramm?').lang).toBe('de');
        expect(screen.getByRole('link', { name: 'Compare two bags' }).getAttribute('href')).toBe('#daily-cost');
    });

    it('groups all five food answers under an accessible FAQ heading', () => {
        renderPage();
        const questions = screen.getByRole('region', { name: /frequently asked questions/i });
        expect(questions.querySelectorAll('details.guide-faq')).toHaveLength(5);
        expect(questions.querySelector('h2')?.id).toBe('faq');
    });
});
