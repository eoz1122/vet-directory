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
