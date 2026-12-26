import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import PublicTransportBerlin from './PublicTransportBerlin';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

describe('PublicTransportBerlin guide structure', () => {
    it('answers the fare question in the guide header', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <PublicTransportBerlin />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const header = screen.getByRole('heading', { level: 1 }).closest('header')!;
        expect(header.textContent).toMatch(/closed carrier.*free/i);
        expect(header.textContent).toMatch(/single ticket.*reduced.fare/i);
        expect(header.textContent).toMatch(/24-hour ticket.*one dog/i);
        expect(header.textContent).toContain('5 December 2026');
    });

    it('gives the dog fare for each journey and the geographic limit on the Deutschlandticket', () => {
        render(<HelmetProvider><MemoryRouter><PublicTransportBerlin /></MemoryRouter></HelmetProvider>);
        expect(screen.getByRole('row', { name: /Berlin AB single/i }).textContent).toContain('€2.50');
        expect(screen.getByRole('row', { name: /Berlin ABC single/i }).textContent).toContain('€3.50');
        expect(screen.getByRole('row', { name: /short trip/i }).textContent).toContain('€2.10');
        expect(screen.getByText(/without breaking your journey/i).textContent).toMatch(/bus or tram.*without changing/i);
        expect(screen.getByText(/if your dog travels outside the carrier/i).textContent).toMatch(/muzzle and leash/i);
        expect(screen.getByText(/each additional dog outside a carrier/i)).toBeTruthy();
        expect(screen.getByText(/within the VBB area/i).textContent).toMatch(/Berlin and Brandenburg/);
        expect(screen.getByRole('link', { name: /BVG single-ticket fares/ }).getAttribute('href')).toBe(
            'https://www.bvg.de/en/subscriptions-and-tickets/all-tickets/single-tickets/single-ticket');
    });

    it('puts the opening Berlin fare advice before the responsive cover and the fare details after it', () => {
        render(<HelmetProvider><MemoryRouter><PublicTransportBerlin /></MemoryRouter></HelmetProvider>);

        const opening = screen.getByText(/A small dog in a closed carrier travels free/i);
        const fares = screen.getByRole('table', { name: /Berlin single-trip fares for a dog/i });
        const passGuidance = screen.getByText(/buy a reduced ticket for each additional dog/i);
        const cover = screen.getByRole('img', { name: 'A Dalmatian peeks over a paper rail ticket.' });
        const beyondBerlin = screen.getByRole('heading', { name: /How far does the Deutschlandticket cover my dog/i });

        expect(opening.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        for (const ticketInformation of [fares, passGuidance]) {
            expect(cover.compareDocumentPosition(ticketInformation) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        }
        expect(cover.compareDocumentPosition(beyondBerlin) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('berlin-dog-transport-ticket-480.webp 480w');
        expect(cover.getAttribute('loading')).toBe('lazy');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('adds a disclosed Hund unterwegs travel-supplies option', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <PublicTransportBerlin />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const callout = screen.getByRole('region', {
            name: 'Sponsored Hund unterwegs transport option',
        });
        const link = screen.getByRole('link', { name: 'Browse dog travel supplies' });
        const url = new URL(link.getAttribute('href') || '');

        expect(url.hostname).toBe('www.awin1.com');
        expect(url.searchParams.get('awinmid')).toBe('22115');
        expect(url.searchParams.get('awinaffid')).toBe('2707844');
        expect(url.searchParams.get('clickref')).toBe('hund_unterwegs_transport_guide');
        expect(url.searchParams.get('ued')).toBe('https://hund-unterwegs.de/');
        expect(link.getAttribute('rel')).toContain('sponsored');
        expect(callout.textContent).toMatch(/advertising link/i);
    });
});
