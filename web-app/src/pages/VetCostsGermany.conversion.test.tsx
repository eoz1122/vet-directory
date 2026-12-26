import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import VetCostsGermany from './VetCostsGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav aria-label="Table of Contents" /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderPage = () => render(
    <HelmetProvider>
        <MemoryRouter>
            <VetCostsGermany />
        </MemoryRouter>
    </HelmetProvider>,
);

describe('VetCostsGermany conversion structure', () => {
    it('places a scoped examination table before related reading and links the key tasks', () => {
        renderPage();
        expect(screen.getByRole('heading', { name: 'What does a vet visit cost in Germany?', level: 1 })).toBeTruthy();
        const table = screen.getByRole('table', { name: 'Examination only, including 19% VAT' });
        expect(within(table).getByRole('columnheader', { name: 'Fee' })).toBeTruthy();
        expect(within(table).getByRole('rowheader', { name: '1×' })).toBeTruthy();
        expect(table.compareDocumentPosition(screen.getByRole('navigation', { name: 'Related vet-cost guides' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByRole('complementary', { name: 'Sources for this guide' })).toBeTruthy();
        const tasks = screen.getByRole('navigation', { name: 'Guide tasks' });
        for (const link of within(tasks).getAllByRole('link')) {
            expect(document.getElementById(link.getAttribute('href')!.slice(1))).toBeTruthy();
        }
    });
    it('shows a direct cost summary and periodic review marker', () => {
        renderPage();

        expect(screen.getByRole('heading', {
            level: 2,
            name: '1. Quick answer: what changes the final bill',
        })).toBeTruthy();
        expect(screen.getByText(/GOT 1x base fee of €23\.62 net/i)).toBeTruthy();
        expect(screen.getByText('Published 11 July 2026 · Periodic review: cost examples checked 9 November 2026')).toBeTruthy();
    });

    it('surfaces VAT-inclusive examination examples before the contents without promising a total bill', () => {
        renderPage();
        const example = screen.getByRole('region', { name: 'What the examination line can cost' });
        expect(within(example).getByText('€28.11')).toBeTruthy();
        expect(within(example).getByText('€84.32')).toBeTruthy();
        expect(example.textContent).toMatch(/examination only, not a complete visit price/i);
        expect(within(example).getByRole('link', { name: 'Check GOT examination item 16' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/anlage.html');
        expect(example.compareDocumentPosition(screen.getByRole('navigation', { name: 'Table of Contents' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Vaccination cost guide' }).getAttribute('href'))
            .toBe('/blog/pet-vaccination-costs-germany');
        expect(screen.getByRole('link', { name: 'Neutering cost guide' }).getAttribute('href'))
            .toBe('/blog/neutering-cost-germany');
    });

    it('shows the responsive vet bill cover after the examination prices', () => {
        renderPage();
        const priceTable = screen.getByRole('table', { name: 'Examination only, including 19% VAT' });
        const cover = screen.getByRole('img', { name: 'A black-and-white cat rests a paw on an itemised vet bill.' });
        const quickAnswer = screen.getByRole('heading', { name: /Quick answer: what changes the final bill/i });

        expect(priceTable.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(quickAnswer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('vet-costs-cat-invoice-480.webp 480w');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('puts practical cost guides near the top of the page', () => {
        renderPage();

        const navigation = screen.getByRole('navigation', { name: 'Related vet-cost guides' });
        expect(within(navigation).getByRole('link', {
            name: 'Compare pet insurance',
        }).getAttribute('href')).toBe('/blog/pet-insurance-germany');
        expect(within(navigation).getByRole('link', {
            name: 'Prepare for your first vet visit',
        }).getAttribute('href')).toBe('/blog/first-vet-visit-germany');
    });
});
