import { cleanup, render, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import VetCostsGermany from './VetCostsGermany';
import NeuteringCostsGermany from './NeuteringCostsGermany';
import VaccinationCostsGermany from './VaccinationCostsGermany';
import PetDentalCareGermany from './PetDentalCareGermany';

const bill = '/blog/vet-costs-germany';
const treatments = [
    { path: '/blog/neutering-cost-germany', section: 'whats-included', Page: NeuteringCostsGermany, terms: /Narkose.*Nachkontrolle/, subtotal: '€115.04' },
    { path: '/blog/pet-vaccination-costs-germany', section: 'costs', Page: VaccinationCostsGermany, terms: /Impfstoff.*Mehrwertsteuer/, subtotal: '€35.12' },
    { path: '/blog/pet-dental-care-germany', section: 'worked-examples', Page: PetDentalCareGermany, terms: /anrufen.*Zahn/, subtotal: '€350.24' },
];

function article(Page: typeof VetCostsGermany, path: string) {
    const { container } = render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Page /></MemoryRouter></HelmetProvider>);
    return container.querySelector('article')!;
}

afterEach(cleanup);

it('keeps one examination table and links all three procedures before the contents', () => {
    const page = article(VetCostsGermany, bill);
    expect(page.querySelectorAll('table')).toHaveLength(1);
    const menu = within(page).getByRole('navigation', { name: 'Treatment costs' });
    expect(within(menu).getAllByRole('link').map(a => a.getAttribute('href')).sort())
        .toEqual(treatments.map(t => t.path + '#' + t.section).sort());
    expect(menu.compareDocumentPosition(within(page).getByRole('navigation', { name: 'Table of Contents' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(page.querySelector('#invoice')?.textContent).toMatch(/German veterinary invoice/i);
    expect(page.querySelectorAll('.guide-faq')).toHaveLength(3);
    expect(page.querySelector('[lang="de"]')?.textContent).toMatch(/Kostenvoranschlag/);
});

it.each(treatments)('$path gives a scoped example, a translated question and a direct route back to the invoice', ({ Page, path, section, terms, subtotal }) => {
    const page = article(Page, path);
    const target = page.querySelector('#' + section)!;
    expect(target.tagName).toBe('H2');
    const question = within(page).getByRole('complementary', { name: 'Ask the practice' });
    expect(question.querySelector('[lang="de"]')?.textContent).toMatch(terms);
    expect(question.querySelector('[lang="en"]')?.textContent).toMatch(/\?/);
    const range = document.createRange();
    range.setStartAfter(target);
    range.setEndBefore(question);
    expect(range.toString()).toContain(subtotal);
    expect(within(question).getByRole('link').getAttribute('href')).toBe(bill + '#invoice');
});

it.each([{ path: bill, Page: VetCostsGermany }, ...treatments])('$path recommends four relevant guides without unrelated city emergency pages', ({ Page, path }) => {
    const page = article(Page, path);
    const refs = Array.from(page.querySelectorAll('#related-guides a'), a => a.getAttribute('href'));
    expect(new Set(refs).size).toBe(4);
    expect(refs).not.toContain(path);
    expect(refs.every(href => href?.startsWith('/blog/'))).toBe(true);
    if (path === bill) expect(refs).toEqual(expect.arrayContaining(treatments.map(t => t.path)));
});

it('keeps German and English dental terms with their fees in a compact, labelled table', () => {
    const page = article(PetDentalCareGermany, treatments[2].path);
    const tables = Array.from(page.querySelectorAll('table'));
    expect(tables).toHaveLength(5);
    for (const table of tables) {
        expect(table.getAttribute('aria-label')).toBeTruthy();
        expect(table.querySelectorAll('th[scope="col"]').length).toBeGreaterThanOrEqual(2);
        expect(table.querySelectorAll('th[scope="col"]').length).toBeLessThanOrEqual(3);
        expect(table.className).not.toContain('min-w-');
    }
    const cleaning = within(tables[0]).getByRole('rowheader', { name: '932' }).closest('tr');
    expect(cleaning?.querySelector('[lang="de"]')?.textContent).toMatch(/Zahnstein/);
    expect(cleaning?.textContent).toMatch(/scaling/i);
    expect(cleaning?.textContent).toContain('€61.97');
});

it.each([treatments[0], treatments[2]])('$path keeps prices and GOT numbers together on narrow screens', ({ Page, path }) => {
    const page = article(Page, path);
    const amounts = Array.from(page.querySelectorAll('table :is(th, td)')).filter(
        cell => /^(?:€|\d{2,3}(?: x\d)?$)/.test(cell.textContent ?? ''),
    );
    expect(amounts.length).toBeGreaterThan(10);
    for (const cell of amounts) expect(cell.classList.contains('whitespace-nowrap')).toBe(true);
});
