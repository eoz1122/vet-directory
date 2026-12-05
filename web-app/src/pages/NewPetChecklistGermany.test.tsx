import { cleanup, render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import NewPetChecklistGermany from './NewPetChecklistGermany';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><NewPetChecklistGermany /></MemoryRouter></HelmetProvider>);
}

it('ties deadlines and possible fines to the correct municipal procedure', () => {
    openGuide();
    const berlin = screen.getByRole('link', { name: 'Berlin dog register' }).closest('p')!.textContent;
    expect(berlin).toMatch(/permanent home/i);
    expect(berlin).toMatch(/as soon as/i);
    expect(berlin).toMatch(/also registers.*dog tax/i);
    expect(berlin).toMatch(/up to €10,000/i);
    const munich = screen.getByRole('link', { name: 'Munich dog tax registration' }).closest('p')!.textContent;
    expect(munich).toMatch(/within two weeks/i);
    expect(munich).toMatch(/can.*fine/i);
});

it('explains which vaccination starts a waiting period for private EU travel', () => {
    openGuide();
    const first = screen.getByText(/21 days after completion of the primary rabies vaccination/i);
    expect(first.textContent).toMatch(/12 weeks/);
    const booster = screen.getByText(/while the previous vaccination is still valid/i);
    expect(booster.textContent).toMatch(/without a new wait/i);
    expect(booster.textContent).toMatch(/expires.*primary/i);
    expect(screen.getByRole('link', { name: 'EU pet travel rules and destination exceptions' }).getAttribute('href')).toContain('europa.eu/');
});
