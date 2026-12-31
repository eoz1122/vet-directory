import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import PuppyFirstYearGermany from './PuppyFirstYearGermany';

function openGuide() {
    render(<HelmetProvider><MemoryRouter><PuppyFirstYearGermany /></MemoryRouter></HelmetProvider>);
}

it('puts the responsive cover above the first-week and vaccination shortcuts', () => {
    openGuide();
    const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
    const cover = screen.getByRole('img', { name: 'A chocolate-and-cream spaniel puppy beside a growth chart marked with a coral paw print.' });
    const checklist = screen.getByRole('heading', { name: 'What to do in the first week' });

    expect(within(contents).getByRole('link', { name: 'The first week' }).getAttribute('href')).toBe('#first-week');
    expect(within(contents).getByRole('link', { name: 'Vaccinations by age' }).getAttribute('href')).toBe('#timeline');
    expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.compareDocumentPosition(checklist) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toContain('puppy-first-year-spaniel-growth-chart-480.webp 480w');
    expect(cover.getAttribute('loading')).toBe('lazy');
});

it('shows which core vaccines are due at each scheduled age, including the visit after year one', () => {
    openGuide();
    const table = within(screen.getByRole('table', { name: /core vaccination/i }));
    for (const age of ['8 weeks', '12 weeks', '15 months']) {
        expect(table.getByRole('row', { name: new RegExp(age) }).textContent).toMatch(/distemper, parvovirus and leptospirosis/i);
    }
    const row = table.getByRole('row', { name: /16 weeks/i });
    expect(row.textContent).toMatch(/distemper and parvovirus/i);
    expect(row.textContent).not.toMatch(/lepto/i);
    expect(screen.getByText(/planning to cross a border/i).textContent).toMatch(/21 days after completion of the primary rabies vaccination/i);
});

it('labels the annualised Hesse estimate and distinguishes net vet fees from the bill', () => {
    openGuide();
    const estimate = screen.getByText(/€1,200 to €3,600/).textContent;
    expect(estimate).toMatch(/running costs/i);
    expect(estimate).toMatch(/12 months/i);
    expect(screen.getByText(/€35\.12 before VAT/).textContent).toMatch(/vaccine/i);
    expect(screen.getByRole('link', { name: /Hesse.*cost checklist/i }).getAttribute('href')).toContain('tierschutz.hessen.de');
});

it('counts from birth, gives a dated example and links to the full dog schedule', () => {
    openGuide();
    const example = screen.getByText(/puppy born on 1 March/i, { selector: 'p' });
    expect(example.textContent).toMatch(/12 weeks on 24 May/);
    expect(example.textContent).toMatch(/17 May.*one week/);
    expect(example.textContent).toMatch(/ask the vet/i);
    const schedule = screen.getByRole('link', { name: 'Full dog vaccination schedule and boosters' });
    expect(schedule.getAttribute('href')).toBe('/blog/pet-vaccination-costs-germany#dog-schedule');
});

it('sends general arrival tasks to the checklist and keeps the puppy visit first', () => {
    openGuide();
    const first = screen.getByRole('heading', { name: 'What to do in the first week' });
    const arrival = screen.getByRole('link', { name: 'First-month checklist for a new dog or cat' });
    expect(arrival.getAttribute('href')).toBe('/blog/new-pet-checklist-germany#checklist');
    const sessions = screen.getByRole('heading', { name: 'Which vaccinations are due, and when?' });
    expect(first.compareDocumentPosition(arrival) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(arrival.compareDocumentPosition(sessions) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(/which visits are still due/i).closest('li')).toBeTruthy();
});

it('carries the same birthday through the first year and the following June', () => {
    openGuide();
    const table = within(screen.getByRole('table', { name: /core vaccination/i }));
    expect(table.getByRole('columnheader', { name: 'Example for a puppy born on 1 March' })).toBeTruthy();
    for (const [age, date] of [
        ['8 weeks', '26 April'], ['12 weeks', '24 May'], ['16 weeks', '21 June'], ['15 months', '1 June the following year'],
    ]) {
        const row = table.getByRole('row', { name: new RegExp(age) });
        expect(within(row).getByRole('cell', { name: date })).toBeTruthy();
    }
    expect(screen.getByRole('link', { name: 'Dog liability rules in five states' }).getAttribute('href'))
        .toBe('/blog/dog-liability-insurance-germany#state-rules');
});
