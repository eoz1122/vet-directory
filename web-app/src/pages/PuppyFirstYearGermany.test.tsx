import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import PuppyFirstYearGermany from './PuppyFirstYearGermany';

function openGuide() {
    render(<HelmetProvider><MemoryRouter><PuppyFirstYearGermany /></MemoryRouter></HelmetProvider>);
}

it('keeps the first-week and vaccination shortcuts above the responsive cover', () => {
    openGuide();
    const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
    const cover = screen.getByRole('img', { name: 'A chocolate-and-cream spaniel puppy beside a growth chart marked with a coral paw print.' });
    const checklist = screen.getByRole('heading', { name: 'What to do in the first week' });

    expect(within(contents).getByRole('link', { name: 'The first week' }).getAttribute('href')).toBe('#first-week');
    expect(within(contents).getByRole('link', { name: 'Vaccinations by age' }).getAttribute('href')).toBe('#timeline');
    expect(contents.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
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
