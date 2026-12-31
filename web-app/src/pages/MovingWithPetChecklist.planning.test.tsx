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

describe('Entry, border checks and later travel', () => {
    function openEntryGuide() {
        render(<HelmetProvider><MemoryRouter><MovingWithPetChecklist /></MemoryRouter></HelmetProvider>);
        return screen.getByRole('article');
    }

    it('puts the document choice and dog restrictions before the booking plan', () => {
        openEntryGuide();
        const plan = screen.getByRole('region', { name: 'Plan your move in the right order' });
        const start = screen.getByRole('region', { name: 'Where are you travelling from?' });
        expect(start.textContent).toMatch(/EU.*Northern Ireland.*pet passport.*non-EU.*health certificate.*blood test/is);
        expect(within(start).getByRole('link', { name: 'Germany breed-restriction guide' }).getAttribute('href'))
            .toBe('/blog/breed-restrictions-germany');
        expect(within(start).getByRole('link', { name: 'Official non-EU country list' }).getAttribute('href'))
            .toContain('listing-territories-and-non-eu-countries_en');
        expect(start.compareDocumentPosition(plan) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.queryByText('Audit the rabies timeline')).toBeNull();
    });

    it('uses the Commission’s designated points of entry and links onward travel from the document section', () => {
        openEntryGuide();
        expect(screen.getByRole('link', { name: 'EU travellers’ points of entry' }).getAttribute('href'))
            .toBe('https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travellers-points-entry_en');
        const next = screen.getByRole('link', { name: /certificate covers your next trip/i });
        expect(next.getAttribute('href')).toBe('/blog/eu-pet-passport-germany');
        for (const [first, second] of [[document.getElementById('documents')!, next], [next, document.getElementById('titration')!]]) {
            expect(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        }
    });

    it('uses consistent identification guidance in the timing section, questions and search data', () => {
        const article = openEntryGuide();
        const visible = [...article.querySelectorAll('section[aria-labelledby="faq"] details')];
        expect(visible).toHaveLength(4);
        const timing = screen.getByRole('heading', { name: 'Match the vaccine to the pet' }).parentElement!;
        for (const el of [timing, visible[0]]) {
            expect(el.textContent).toMatch(/microchip.*before or on the same day.*rabies/i);
            expect(el.textContent).toMatch(/readable tattoo.*before 3 July 2011/i);
        }
        const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')]
            .map(s => JSON.parse(s.textContent!)).filter(s => s['@type'] === 'FAQPage');
        expect(schemas).toHaveLength(1);
        expect(schemas[0].mainEntity).toEqual(visible.map(el => ({
            '@type': 'Question', name: el.querySelector('summary')!.firstChild!.textContent!.trim(),
            acceptedAnswer: { '@type': 'Answer', text: el.querySelector('p')!.textContent },
        })));
    });
});
