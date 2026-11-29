import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it } from 'vitest';

import { GUIDE_CATALOG } from '../content/guideCatalog';
import PetMedicationGermany from './PetMedicationGermany';

beforeEach(() => {
    render(<HelmetProvider><MemoryRouter><PetMedicationGermany /></MemoryRouter></HelmetProvider>);
});

it('directs readers from the prescription overview to the shipping rules without a blanket ban', () => {
    const card = screen.getByRole('heading', { name: 'Prescription-Only' }).parentElement!;
    expect(within(card).getByRole('link', { name: /shipping/i }).getAttribute('href')).toBe('#categories');
    expect(document.body.textContent).not.toMatch(/shipping is prohibited|must be picked up in person|prohibited to ship|antibiotics \(all types\)|1% exception|ich möchte es online bestellen/i);
    expect(screen.getByRole('link', { name: /section 44a/i }).getAttribute('href')).toMatch(/gesetze-im-internet\.de\/tamg\//);
});

it('explains the pharmacy permit and the product restriction separately from the vet exception', () => {
    const table = screen.getByRole('table', { name: /shipping.*veterinary medicines/i });
    const pharmacy = within(table).getByRole('row', { name: /prescription medicine from a pharmacy/i });
    expect(pharmacy.textContent).toMatch(/shipping permit/i);
    expect(pharmacy.textContent).toMatch(/authorised exclusively for non-food-producing animals/i);
    expect(pharmacy.textContent).toMatch(/veterinary prescription/i);
    expect(pharmacy.textContent).not.toMatch(/short-term/i);
    const otc = within(table).getByRole('row', { name: /non-prescription medicine/i });
    expect(otc.textContent).toMatch(/pharmacy-only/i);
});

it('limits practice delivery to the treating prescriber, their patient and a short continuation', () => {
    const table = screen.getByRole('table', { name: /shipping.*veterinary medicines/i });
    const vet = within(table).getByRole('row', { name: /prescription medicine from your treating vet/i });
    for (const condition of [/individual case/i, /non-food-producing animal/i, /already treated/i,
        /personally prescribed/i, /short-term continuation/i]) {
        expect(vet.textContent).toMatch(condition);
    }
    expect(within(table).getAllByRole('columnheader')).toHaveLength(2);
    expect(within(table).getAllByRole('rowheader')).toHaveLength(3);
    expect(document.body.textContent).toMatch(/track.*temperature/i);
});

it('describes the same shipping options in the guide index', () => {
    const guide = GUIDE_CATALOG.find(entry => entry.url === '/blog/pet-medication-germany-guide');
    expect(guide?.desc).toMatch(/pharmacy.*treating vet/i);
    expect(guide?.desc).not.toMatch(/can't have antibiotics shipped/i);
});
