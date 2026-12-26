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

it('puts the shelter appointment advice before the responsive cover and practical details after it', () => {
    openGuide();

    const opening = screen.getByText(/In Munich, call to book an adoption appointment/i);
    const munich = screen.getByRole('link', { name: 'Munich adoption appointments' });
    const hannover = screen.getByRole('link', { name: 'Hannover adoption appointments' });
    const fees = screen.getByRole('table', { name: /adoption fees/i });
    const cover = screen.getByRole('img', { name: 'A tortoiseshell cat sits beside a half-open sage-green door.' });
    const meeting = screen.getByRole('heading', { name: 'What happens when we meet?' });

    expect(opening.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    for (const visitInformation of [munich, hannover, fees]) {
        expect(cover.compareDocumentPosition(visitInformation) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(cover.compareDocumentPosition(meeting) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toContain('tierheim-adoption-cat-door-480.webp 480w');
    expect(cover.getAttribute('loading')).toBe('lazy');
    expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
});

it('links the two appointment procedures, local paperwork and the handover checklist', () => {
    openGuide();
    expect(screen.getByRole('link', { name: 'Munich adoption appointments' }).getAttribute('href')).toContain('tierschutzverein-muenchen.de/');
    expect(screen.getByRole('link', { name: 'Hannover adoption appointments' }).getAttribute('href')).toContain('tierheim-hannover.de/');
    expect(screen.getByText(/written permission from your landlord/i).textContent).toMatch(/Munich/i);
    expect(screen.getByRole('link', { name: /first 30 days checklist/i }).getAttribute('href')).toBe('/blog/new-pet-checklist-germany');
});
