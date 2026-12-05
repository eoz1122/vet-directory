import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import PuppyFirstYearGermany from './PuppyFirstYearGermany';

function openGuide() {
    render(<HelmetProvider><MemoryRouter><PuppyFirstYearGermany /></MemoryRouter></HelmetProvider>);
}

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
