import { render, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import VaccinationCostsGermany from './VaccinationCostsGermany';
import NeuteringCostsGermany from './NeuteringCostsGermany';

function guide(Page: typeof VaccinationCostsGermany, slug: string) {
    const { container } = render(<HelmetProvider><MemoryRouter initialEntries={['/blog/' + slug]}><Page /></MemoryRouter></HelmetProvider>);
    return within(container.querySelector('article')!);
}

it('distinguishes the 16-week puppy visit from kitten and later puppy visits', () => {
    const article = guide(VaccinationCostsGermany, 'pet-vaccination-costs-germany');
    const puppy = within(article.getByRole('table', { name: /puppy/i }));
    const kitten = within(article.getByRole('table', { name: /kitten/i }));
    const puppyVisit = puppy.getByRole('row', { name: /16 weeks/i }).textContent;
    expect(puppyVisit).toMatch(/distemper/i);
    expect(puppyVisit).toMatch(/parvovirus/i);
    expect(puppyVisit).not.toMatch(/lepto|hepatitis/i);
    expect(puppy.getByRole('row', { name: /15 months/i }).textContent).toMatch(/leptospirosis/i);
    expect(kitten.getByRole('row', { name: /16 weeks/i }).textContent).toMatch(/RCP/);
});

it('labels the surgery-only fees for both spay procedures by species', () => {
    const article = guide(NeuteringCostsGermany, 'neutering-cost-germany');
    const table = article.getByRole('table', { name: /surgery.*before VAT/i });
    for (const [item, fee] of [['377','70.60'],['378','30.32'],['600','128.27'],['601','56.48'],['604','192.00'],['605','89.00']]) {
        const cell = within(table).getByText(item, { exact: true });
        expect(cell.closest('tr')?.textContent).toContain('€' + fee);
    }
});

it('explains the entry and re-entry timelines where a rabies antibody test is required', () => {
    const article = guide(VaccinationCostsGermany, 'pet-vaccination-costs-germany');
    const section = article.getByRole('heading', { name: /returning.*outside the EU/i }).nextElementSibling!;
    expect(section.textContent).toMatch(/30 days.*primary/i);
    expect(section.textContent).toMatch(/90 days.*certificate/i);
    expect(section.nextElementSibling?.textContent).toMatch(/before.*leaves the EU/i);
});
