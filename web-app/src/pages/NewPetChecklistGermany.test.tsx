import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import NewPetChecklistGermany from './NewPetChecklistGermany';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><NewPetChecklistGermany /></MemoryRouter></HelmetProvider>);
}

it('puts the responsive cover above the first-month checklist shortcut', () => {
    openGuide();
    const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
    const cover = screen.getByRole('img', { name: 'A cream-and-caramel dog resting its paws on a mat with a coral paw print.' });
    const checklist = screen.getByRole('heading', { name: 'What to do in the first month' });

    expect(within(contents).getByRole('link', { name: 'Your first-month checklist' }).getAttribute('href')).toBe('#checklist');
    expect(within(contents).getByRole('link', { name: 'Which paperwork applies?' }).getAttribute('href')).toBe('#dog-vs-cat');
    expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.compareDocumentPosition(checklist) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toContain('new-pet-checklist-dog-welcome-mat-480.webp 480w');
});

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

it('separates shelter decisions from the handover for an adult dog or cat', () => {
    openGuide();
    const shelter = screen.getByRole('link', { name: 'How to apply and what adoption costs' });
    expect(shelter.getAttribute('href')).toBe('/blog/adopting-pet-tierheim-germany');
    const handover = screen.getByRole('heading', { name: 'Before you leave with your pet' });
    const day = screen.getByRole('heading', { name: 'The day your pet comes home' });
    expect(shelter.compareDocumentPosition(handover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const example = screen.getByText(/adult cat comes with a chip number/i);
    expect(example.textContent).toMatch(/change of keeper/i);
    expect(handover.compareDocumentPosition(example) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(example.compareDocumentPosition(day) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it('links to puppy milestones on arrival, before the first week has passed', () => {
    openGuide();
    const puppy = screen.getByRole('link', { name: 'Check the next visit by your puppy’s age' });
    expect(puppy.getAttribute('href')).toBe('/blog/puppy-first-year-germany#timeline');
    const day = screen.getByRole('heading', { name: 'The day your pet comes home' });
    const week = screen.getByRole('heading', { name: 'During the first week' });
    expect(day.compareDocumentPosition(puppy) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(puppy.compareDocumentPosition(week) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
