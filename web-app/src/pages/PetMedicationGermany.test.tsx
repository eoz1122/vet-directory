import { fireEvent, render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';

import * as analytics from '../utils/analytics';
import PetMedicationGermany from './PetMedicationGermany';

it('opens with the German collection question and its English translation before the contents', () => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);

    const german = screen.getByText('Kann ich das Medikament heute mitnehmen, oder brauche ich ein Rezept für die Apotheke?');
    const english = screen.getByText('Can I take the medicine home today, or do I need a prescription for the pharmacy?');
    const contents = screen.getByRole('navigation', { name: /table of contents/i });
    expect(german.getAttribute('lang')).toBe('de');
    expect(german.nextElementSibling).toBe(english);
    expect(english.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(/refill/i, { selector: 'h2' })).toBeTruthy();
});

it('explains emergency service fees and separate medicine charges in the clinic advice', () => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);

    const heading = screen.getByRole('heading', { name: /emergency clinics/i });
    const advice = heading.nextElementSibling?.textContent;
    expect(advice).toMatch(/veterinary services.*two to four times/i);
    expect(advice).toMatch(/€50 before VAT.*€59\.50 including VAT/i);
    expect(advice).toMatch(/medicines are billed separately/i);
});

it('compares like-for-like medication costs without promising a saving', () => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);

    const introduction = document.getElementById('introduction')!.textContent;
    const vetComparison = document.getElementById('vet-dispensed')!.nextElementSibling!.textContent;
    const onlineAdvice = document.getElementById('online-ordering')!.nextElementSibling!.textContent;
    for (const passage of [introduction, vetComparison, onlineAdvice]) {
        expect(passage).not.toMatch(/\d\s*(?:%|per\s?cent)/i);
    }
    expect(vetComparison).toMatch(/price|cost/i);
    expect(onlineAdvice).toMatch(/strength/i);
    expect(onlineAdvice).toMatch(/pack size|quantity/i);
    expect(onlineAdvice).toMatch(/delivery/i);
    expect(document.body.textContent).toMatch(/prescription fee/i);
    expect(document.body.textContent).not.toMatch(/usually cheaper|massive discounts/i);
});

it('presents Shop-Apotheke as a direct editorial link and preserves the Medpets disclosure', () => {
    const spy = vi.spyOn(analytics, 'trackAffiliateClick').mockImplementation(() => undefined);
    try {
        render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);
        const ordinary = screen.getByRole('link', { name: /Shop-Apotheke/i });
        expect(ordinary.getAttribute('href')).toBe('https://www.shop-apotheke.com/');
        expect(ordinary.textContent).not.toMatch(/fastest delivery|affiliate/i);
        ordinary.addEventListener('click', event => event.preventDefault());
        fireEvent.click(ordinary);
        expect(spy).not.toHaveBeenCalled();
        expect(screen.getByRole('link', { name: /Medpets.de Affiliate link/i }).getAttribute('rel')).toContain('sponsored');
    } finally {
        spy.mockRestore();
    }
});

it('links each contents entry to a unique section heading', () => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);
    for (const link of screen.getByRole('navigation', { name: /table of contents/i }).querySelectorAll('a')) {
        const targets = document.querySelectorAll(link.hash);
        expect(targets, link.hash).toHaveLength(1);
        expect(targets[0].tagName).toMatch(/^H[1-6]$/);
    }
});
