import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import GermanVetPhrases from './GermanVetPhrases';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

describe('GermanVetPhrases guide structure', () => {
    it('puts a translated read-aloud call before navigation and pairs the remaining phrases', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <GermanVetPhrases />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const article = screen.getByRole('article');
        const call = screen.getByText('Guten Tag. Meine Katze frisst seit gestern nicht mehr. Wann können wir vorbeikommen?');
        const translation = screen.getByText('Hello. My cat hasn’t eaten since yesterday. When can we come in?');
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(call.getAttribute('lang')).toBe('de');
        expect(call.nextElementSibling).toBe(translation);
        expect(translation.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        const phrases = article.querySelectorAll('dt[lang="de"]');
        expect(phrases.length).toBeGreaterThan(10);
        for (const phrase of phrases) {
            expect(phrase.nextElementSibling?.tagName).toBe('DD');
            expect(phrase.nextElementSibling?.textContent?.trim()).toBeTruthy();
        }
        expect(screen.getByRole('link', { name: 'Find emergency veterinary care' }).getAttribute('href')).toBe('/guides/pet-emergency-germany');
        expect(article.textContent).not.toMatch(/my own fridge|cracked phone|note from the sofa/i);
        expect(screen.getByText(/German and English phrases checked 8 December 2026/)).toBeTruthy();
    });
});
