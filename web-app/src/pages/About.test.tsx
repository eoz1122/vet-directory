import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { afterEach, describe, expect, it } from 'vitest';
import records from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { directoryEvidence, evidenceLabels } from '../utils/directoryEvidence';
import About from './About';

afterEach(cleanup);
const show = () => render(<HelmetProvider><MemoryRouter><About /></MemoryRouter></HelmetProvider>);
describe('factual About page', () => {
    it('explains the actual directory rather than an unconfirmed personal origin story', () => {
        show();
        expect(screen.getByRole('heading', { level: 1, name: 'About EnglishSpeakingVets' })).toBeTruthy();
        expect(screen.queryByText(/very bad Tuesday|Born on a Sofa|Chief Happiness Officer|Tempelhofer Feld/i)).toBeNull();
        expect(screen.getByText(/not a veterinary practice/i)).toBeTruthy();
    });
    it('explains funding honestly and links to evidence standards and corrections', () => {
        show();
        expect(screen.getByRole('heading', { name: 'How the site is funded' })).toBeTruthy();
        expect(screen.getByText(/may receive a commission/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'How we check listings' }).getAttribute('href')).toBe('/quality-promise');
        expect(screen.getByRole('link', { name: 'Send a correction' }).getAttribute('href')).toBe('/contact?topic=report_issue');
    });
    it('connects the booking example to its public listing, evidence label and primary source', () => {
        show();
        const vet = filterDisplayableVets(records as Vet[]).find(record => record.id === 'leipzig-tierarztpraxis-leutzsch')!;
        const listing = screen.getByRole('link', { name: vet.practice_name });
        const destination = new URL(listing.getAttribute('href')!, 'https://englishspeakinggermany.online');
        expect(destination.pathname).toBe('/vets/leipzig');
        expect(destination.searchParams.get('s')).toBe(vet.practice_name);
        expect(screen.getByText(evidenceLabels[directoryEvidence(vet)], { selector: 'strong' })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'team page' }).getAttribute('href')).toBe(vet.verification.source_urls?.[0]);
        expect(screen.getByText(/could I book a visit with an English-speaking vet/i)).toBeTruthy();
    });
    it('credits the directory creator and links to the interactive case study', () => {
        show();
        const section = screen.getByRole('region', { name: 'Behind the directory' });
        expect(section.textContent).toContain('EnglishSpeakingVets was built by Ali Emre Ozen');
        const link = screen.getByRole('link', { name: 'explore an interactive example' });
        expect(section.contains(link)).toBe(true);
        expect(link.getAttribute('href')).toBe('https://aliemreozen.cc/english-speaking-germany.html');
    });
    it('does not download unnecessary story or team photography', () => {
        const { container } = show();
        expect(container.querySelectorAll('main img')).toHaveLength(0);
        expect(container.querySelector('main')?.textContent).not.toContain('\u2014');
    });
});
