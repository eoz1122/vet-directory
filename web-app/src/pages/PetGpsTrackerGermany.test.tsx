import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import PetGpsTrackerGermany from './PetGpsTrackerGermany';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><PetGpsTrackerGermany /></MemoryRouter></HelmetProvider>);
    return within(screen.getByRole('article'));
}

it('explains scanning versus locating before the contents and keeps missing-pet help there', () => {
    const guide = openGuide();
    const lead = guide.getByText(/a vet or shelter can scan/i);
    const contents = guide.getByRole('navigation', { name: /table of contents/i });
    const help = guide.getByRole('link', { name: /report a missing dog or cat/i });
    for (const element of [lead, help]) {
        expect(element.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(lead.textContent).toMatch(/map/);
    expect(screen.getByRole('article').textContent).not.toMatch(/expat pets get lost more|statistically when/i);
});

it('links to device and plan costs without pushing the urgent missing-pet link below the cover', () => {
    const guide = openGuide();
    const link = guide.getByRole('link', { name: /compare device prices and subscriptions/i });
    expect(link.getAttribute('href')).toBe('#comparison');
    expect(document.getElementById('comparison')?.textContent).toMatch(/device and the plan/i);
    const help = guide.getByRole('link', { name: /report a missing dog or cat/i });
    const cover = guide.getByRole('img', { name: /Shiba Inu/i });
    expect(help.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(link.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it('puts missing-pet help before the responsive cover and tracker details after it', () => {
    const guide = openGuide();
    const help = guide.getByRole('link', { name: /report a missing dog or cat/i });
    const tracking = guide.getByText(/Apple designed it to find belongings/i);
    const cover = guide.getByRole('img', { name: 'A Shiba Inu beside a pet tracker with a coral location pin.' });
    const pricing = guide.getByRole('heading', { name: 'What do I pay for the device and the plan?' });

    expect(help.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.compareDocumentPosition(tracking) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(tracking.compareDocumentPosition(pricing) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toContain('pet-gps-shiba-tracker-480.webp 480w');
    expect(cover.getAttribute('loading')).toBe('lazy');
    expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
});

it('pairs the headline subscription rates with prepaid terms and direct manufacturer sources', () => {
    const guide = openGuide();
    const table = guide.getByRole('table');
    const kippy = within(table).getByRole('row', { name: /Kippy DOG/ });
    expect(kippy.textContent).toMatch(/€199\.99.*five years.*€3\.33/);
    expect(kippy.textContent).toMatch(/€10\.99.*four months/);
    const tractive = within(table).getByRole('row', { name: /Tractive DOG 6/ });
    expect(within(tractive).getByRole('link', { name: /Premium plan prices/ }).getAttribute('href')).toContain('tractive.com/de/c/plans');
    expect(tractive.textContent).toMatch(/€120.*two years.*€5/);
    for (const domain of ['tractive.com', 'kippy.eu', 'www.apple.com']) {
        expect(within(table).getAllByRole('link').some(link => new URL(link.getAttribute('href')!).hostname === domain)).toBe(true);
    }
});
