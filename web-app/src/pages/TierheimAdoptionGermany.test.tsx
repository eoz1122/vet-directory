import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import TierheimAdoptionGermany from './TierheimAdoptionGermany';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><TierheimAdoptionGermany /></MemoryRouter></HelmetProvider>);
}

it('keeps fees attached to their shelter and animal category', () => {
    openGuide();
    const table = within(screen.getByRole('table', { name: /adoption fees/i }));
    const munich = table.getByRole('row', { name: /Munich/ });
    expect(munich.textContent).toMatch(/€350/);
    expect(munich.textContent).toMatch(/€450/);
    const hannover = table.getByRole('row', { name: /Hannover/ });
    expect(hannover.textContent).toMatch(/€120.*under six months/i);
    expect(hannover.textContent).toMatch(/€180.*under one year/i);
});

it('links the two appointment procedures, local paperwork and the handover checklist', () => {
    openGuide();
    expect(screen.getByRole('link', { name: 'Munich adoption appointments' }).getAttribute('href')).toContain('tierschutzverein-muenchen.de/');
    expect(screen.getByRole('link', { name: 'Hannover adoption appointments' }).getAttribute('href')).toContain('tierheim-hannover.de/');
    expect(screen.getByText(/written permission from your landlord/i).textContent).toMatch(/Munich/i);
    expect(screen.getByRole('link', { name: /first 30 days checklist/i }).getAttribute('href')).toBe('/blog/new-pet-checklist-germany');
});
