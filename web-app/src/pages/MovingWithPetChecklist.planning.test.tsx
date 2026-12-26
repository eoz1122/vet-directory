import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import MovingWithPetChecklist from './MovingWithPetChecklist';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav aria-label="Table of Contents" /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

describe('Moving guide planning workflow', () => {
    it('puts the move plan and route warning before the responsive cover', () => {
        render(<HelmetProvider><MemoryRouter><MovingWithPetChecklist /></MemoryRouter></HelmetProvider>);

        const plan = screen.getByRole('region', { name: 'Plan your move in the right order' });
        const routeWarning = screen.getByText(/The correct checklist depends on where the journey starts/i);
        const lastRoute = screen.getByRole('heading', { name: 'Other non-EU country or territory' });
        const cover = screen.getByRole('img', { name: 'A sable collie sits beside a teal suitcase with a coral luggage tag.' });
        const timing = screen.getByRole('heading', { name: '2. Microchip and rabies timing' });

        for (const guidance of [plan, routeWarning]) {
            expect(guidance.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        }
        expect(cover.compareDocumentPosition(lastRoute) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(lastRoute.compareDocumentPosition(timing) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('moving-with-pet-collie-suitcase-480.webp 480w');
        expect(cover.getAttribute('loading')).toBe('lazy');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('gives owners a sequenced plan and separates arrival tasks from entry clearance', () => {
        render(<HelmetProvider><MemoryRouter><MovingWithPetChecklist /></MemoryRouter></HelmetProvider>);
        const plan = screen.getByRole('region', { name: 'Plan your move in the right order' });
        expect(within(plan).getAllByRole('listitem')).toHaveLength(4);
        expect(plan.textContent).toMatch(/before booking transport/i);
        expect(plan.textContent).toMatch(/90 days before certificate issue/i);
        expect(plan.textContent).toMatch(/10-day entry window/i);
        expect(plan.compareDocumentPosition(screen.getByRole('navigation', { name: 'Table of Contents' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        const arrival = screen.getByRole('region', { name: 'After arrival: organise everyday care' });
        expect(within(arrival).getByRole('link', { name: 'Find a vet in Stuttgart' }).getAttribute('href')).toBe('/vets/stuttgart');
        expect(within(arrival).getByRole('link', { name: 'Find a vet in Leipzig' }).getAttribute('href')).toBe('/vets/leipzig');
        expect(arrival.textContent).toMatch(/do not replace border-entry requirements/i);
        expect(screen.queryByText(/There is a live certificate transition/i)).toBeNull();
        expect(screen.getByText(/For a certificate issued now, use the current model/i)).toBeTruthy();
        expect(document.querySelector('main article')?.className).toContain('min-w-0');
    });
});
