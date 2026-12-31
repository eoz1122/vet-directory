import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import vetsData from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import EnglishSpeakingVetHamburg from './EnglishSpeakingVetHamburg';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav aria-label="Table of Contents" /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

describe('EnglishSpeakingVetHamburg', () => {
    it('publishes a focused Hamburg vet guide with official emergency links', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <EnglishSpeakingVetHamburg />
                </MemoryRouter>
            </HelmetProvider>,
        );

        expect(document.title).toBe(
            'How to book an English-speaking vet by phone in Hamburg',
        );
        expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
            'Call a Hamburg practice in St. Pauli, ask for a vet who speaks English and find out whether they can take your dog as a new patient.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'How to book an English-speaking vet by phone in Hamburg',
        })).toBeTruthy();
        expect(screen.queryByText(/Our directory currently lists/i)).toBeNull();
        const practice = filterDisplayableVets(vetsData as Vet[]).find(vet => vet.id === 'Hamburg-72')!;
        const listing = document.querySelector<HTMLAnchorElement>('#directory a[href^="/vets/"]')!;
        expect(listing.pathname).toBe('/vets/hamburg');
        expect(new URL(listing.href).searchParams.get('s')).toBe(practice.practice_name);
        expect(listing.hash).toBe('#city-practices');
        expect(document.querySelector('#directory')?.textContent).toContain(practice.address);
        expect(document.querySelector('#directory a[href^="tel:"]')?.getAttribute('href'))
            .toBe('tel:' + practice.contact.phone?.replace(/\s/g, ''));
        expect(document.querySelector('#directory')?.textContent).toContain('Karen Voelkel');
        expect(document.querySelector('#directory a[href="https://www.tierarztpraxis-am-millerntor.de/en/team/"]')).toBeTruthy();
        expect(document.querySelector('#directory a[href="tel:+4940434001"]')).toBeTruthy();
        expect(document.querySelector('#booking-checks [lang="de"]')?.textContent).toContain('Nehmen Sie noch neue Patienten auf?');
        expect(document.querySelector('#emergency a[href="/blog/emergency-vet-hamburg-english"]')).toBeTruthy();
        expect(document.querySelector('#quick-answer a[href="/vets/hamburg"]')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Browse all Hamburg listings' }).getAttribute('href'))
            .toBe('/vets/hamburg');
        expect(screen.getByRole('link', { name: 'Hamburg veterinary emergency service' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-hamburg.de/was-ist-ein-notfall');
        expect(screen.getByRole('link', { name: 'Hamburg current duty rota' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-hamburg.de/aktueller-notdienstplan');
        expect(screen.getByRole('link', { name: 'Submit an English-speaking vet' }).getAttribute('href'))
            .toBe('/contact?topic=submit_vet');
        expect(screen.getByText('Directory research')).toBeTruthy();
        expect(screen.getByText('English support checked by EnglishSpeakingVets')).toBeTruthy();

        const articleSchema = Array.from(
            document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
        )
            .map((script) => JSON.parse(script.textContent || 'null'))
            .find((schema) => schema?.['@type'] === 'Article');

        expect(articleSchema.datePublished).toBe('2026-11-09');
        expect(articleSchema.dateModified).toBe('2026-12-31');
    });
});
