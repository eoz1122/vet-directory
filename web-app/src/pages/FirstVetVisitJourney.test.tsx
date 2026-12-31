import { cleanup, render, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import FirstVetVisitGermany from './FirstVetVisitGermany';

const path = '/blog/first-vet-visit-germany';
const phone = '/blog/german-vet-survival-kit-phrases';
const bill = '/blog/vet-costs-germany';
const vaccinations = '/blog/pet-vaccination-costs-germany';
const passport = '/blog/eu-pet-passport-germany';

function guide() {
    const { container } = render(
        <HelmetProvider>
            <MemoryRouter initialEntries={[path]}><FirstVetVisitGermany /></MemoryRouter>
        </HelmetProvider>,
    );
    return container.querySelector('article')!;
}

afterEach(cleanup);

it('suggests the four appointment resources and keeps urgent help before the cover', () => {
    const article = guide();
    const menu = within(article).getByRole('navigation', { name: 'More guides for expats' });
    expect(within(menu).getAllByRole('link').map(a => a.getAttribute('href')).sort())
        .toEqual([phone, bill, vaccinations, passport].sort());
    const urgent = within(article).getByRole('link', { name: 'Pet emergency guide' });
    expect(urgent.getAttribute('href')).toBe('/guides/pet-emergency-germany');
    expect(urgent.compareDocumentPosition(article.querySelector('img')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it('links each step to the relevant section of the specialist guide', () => {
    const article = guide();
    const steps = [
        ['choose', 'bring', phone + '#making-appointments'],
        ['vaccination', 'costs', vaccinations + '#who-decides'],
        ['vaccination', 'costs', passport + '#how-to'],
        ['costs', 'payment', bill + '#invoice'],
    ];
    for (const [start, end, href] of steps) {
        const link = article.querySelector('a[href="' + href + '"]');
        expect(link, href).toBeTruthy();
        expect(article.querySelector('#' + start)!.compareDocumentPosition(link!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(article.querySelector('#' + end)!.compareDocumentPosition(link!) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    }
});

it('keeps all six spoken questions and translations together, reachable from the contents', () => {
    const article = guide();
    const contents = within(article).getByRole('navigation', { name: 'Table of Contents' });
    expect(contents.querySelector('a[href="#phrases"]')).toBeTruthy();
    const pairs = article.querySelectorAll('#phrases + dl dt[lang="de"]');
    expect(pairs).toHaveLength(6);
    for (const term of pairs) {
        expect(term.nextElementSibling?.tagName).toBe('DD');
        expect(term.nextElementSibling?.textContent?.trim()).toBeTruthy();
    }
    expect(pairs[5].textContent).toContain('detaillierte Rechnung');
    expect(pairs[5].nextElementSibling?.textContent).toContain('itemised invoice');
});
