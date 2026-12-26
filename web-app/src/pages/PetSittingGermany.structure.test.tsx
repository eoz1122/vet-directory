import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import PetSittingGermany from './PetSittingGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

describe('PetSittingGermany guide structure', () => {
    it('leads with the first meeting and gives owners a handover they can copy', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <PetSittingGermany />
                </MemoryRouter>
            </HelmetProvider>,
        );

        expect(screen.getByRole('heading', { level: 1, name: /what should I ask a pet sitter before booking/i })).toBeTruthy();
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
        const cover = screen.getByRole('img', { name: 'A calico cat beside a brass house key with a coral paw-shaped fob.' });
        const meet = screen.getByRole('heading', { name: /walk me through a normal day/i });
        const handover = screen.getByRole('list', { name: 'Sitter handover checklist' });
        expect(within(contents).getByRole('link', { name: 'Copy the handover checklist' }).getAttribute('href')).toBe('#checklist');
        expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(meet) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('pet-sitting-calico-house-key-480.webp 480w');
        expect(meet.compareDocumentPosition(handover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(handover.textContent).toMatch(/medication/i);
        expect(handover.textContent).toMatch(/backup contact/i);
        expect(handover.textContent).toMatch(/authorise/i);
        expect(screen.getByRole('link', { name: /Pawshake guarantee terms/i }).getAttribute('href')).toBe('https://www.pawshake.de/peace-of-mind-guarantee');
        expect(screen.queryByRole('link', { name: 'All sources used in this guide' })).toBeNull();
        expect(screen.getByRole('link', { name: /Pawshake’s pricing explanation/i })).toBeTruthy();
        expect(screen.getByText(/checked 7 December 2026/i)).toBeTruthy();
    });
});
