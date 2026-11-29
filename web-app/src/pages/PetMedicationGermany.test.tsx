import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';

import PetMedicationGermany from './PetMedicationGermany';

it('explains emergency service fees and separate medicine charges in the clinic advice', () => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);

    const heading = screen.getByRole('heading', { name: /Emergency Clinics/ });
    const advice = heading.nextElementSibling?.textContent;
    expect(advice).toMatch(/veterinary services.*two to four times/i);
    expect(advice).toMatch(/€50 before VAT.*€59\.50 including VAT/i);
    expect(advice).toMatch(/medicines are billed separately/i);
});

it('compares like-for-like medication costs without promising a saving', () => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);

    const introduction = document.getElementById('introduction')!.textContent;
    const vetComparison = screen.getByRole('heading', { name: /the cons/i }).nextElementSibling!.textContent;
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
