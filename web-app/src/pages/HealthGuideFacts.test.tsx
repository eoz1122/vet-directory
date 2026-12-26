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

it('keeps vaccination schedule shortcuts above the responsive cover', () => {
    const article = guide(VaccinationCostsGermany, 'pet-vaccination-costs-germany');
    const contents = article.getByRole('navigation', { name: 'Table of Contents' });
    const cover = article.getByRole('img', { name: 'A grey kitten leaning on an open vaccination record with a coral vaccine sticker.' });
    const firstSection = article.getByRole('heading', { name: 'What to look for in the vaccination record' });

    expect(within(contents).getByRole('link', { name: 'Puppies and adult dogs' }).getAttribute('href')).toBe('#dog-schedule');
    expect(within(contents).getByRole('link', { name: 'Kittens and adult cats' }).getAttribute('href')).toBe('#cat-schedule');
    expect(contents.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.compareDocumentPosition(firstSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toContain('pet-vaccination-kitten-record-480.webp 480w');
});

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

it('explains when a primary or lapsed rabies vaccination becomes valid for entry into Germany', () => {
    const article = guide(VaccinationCostsGermany, 'pet-vaccination-costs-germany');
    const rules = article.getByText(/Have the vet read or implant the microchip/i).closest('ol')!;
    expect(rules.textContent).toMatch(/at least 12 weeks old/);
    expect(rules.textContent).toMatch(/at least 21 days after completion of the primary course/);
    expect(rules.textContent).toMatch(/Germany does not accept the young-animal exemption/);
    expect(rules.textContent).toMatch(/earliest age is normally 15 weeks/);
    expect(rules.textContent).toMatch(/expired.*primary vaccination.*waiting period starts again/);
});

it('prices the examination and injection separately from the vaccine, documents and VAT', () => {
    const article = guide(VaccinationCostsGermany, 'pet-vaccination-costs-germany');
    const example = article.getByText(/a general examination with advice/i).textContent;
    expect(example).toMatch(/item 16\) is €23\.62/);
    expect(example).toMatch(/item 221\) is €11\.50/);
    expect(example).toMatch(/€35\.12 before VAT.*€70\.24 at twice that rate/);
    expect(article.getByText(/vaccine, materials and any identification/i).textContent).toMatch(/additional.*item 87\).*€6\.16/);
});

it('explains the chamber’s spay subtotal and the scope of Berlin’s cat rule', () => {
    const article = guide(NeuteringCostsGermany, 'neutering-cost-germany');
    const subtotal = article.getByText(/illustrates a routine spay/i).textContent;
    expect(subtotal).toMatch(/€23\.62.*€11\.50.*€23\.44.*€56\.48.*€115\.04 before VAT/);
    expect(subtotal).toMatch(/Medicines and consumables still need to be added/);
    const localRule = article.getByText(/Section 13b of Germany/i).textContent;
    expect(localRule).toMatch(/restrictions in designated areas/);
    expect(localRule).toMatch(/In Berlin.*fertile cat aged five months or older.*kept from roaming beyond the handler’s control/);
});
