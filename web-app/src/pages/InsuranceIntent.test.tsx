import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import DogLiabilityInsuranceGermany from './DogLiabilityInsuranceGermany';
import PetInsuranceGermany from './PetInsuranceGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => null }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const health = '/blog/pet-insurance-germany';
const liability = '/blog/dog-liability-insurance-germany';
function openGuide(path: string) {
    render(
        <HelmetProvider>
            <MemoryRouter initialEntries={[path]}>
                {path === health ? <PetInsuranceGermany /> : <DogLiabilityInsuranceGermany />}
            </MemoryRouter>
        </HelmetProvider>,
    );
    return screen.getByRole('article');
}

describe('Insurance guide destinations', () => {
    it('leads with a treatment decision and keeps state law in the separate liability guide', async () => {
        const article = openGuide(health);
        const entry = GUIDE_CATALOG.find(guide => guide.url === health)!;
        await waitFor(() => expect(document.title).toMatch(/pet health insurance.*surgery/i));
        const meta = Array.from(document.head.querySelectorAll('meta[property^="og:"], meta[name="description"]'))
            .map(node => node.getAttribute('content')).join(' ');
        expect([meta, entry.title, entry.desc, document.title].join(' ')).not.toMatch(/liability|pflicht/i);
        expect(entry.desc).toMatch(/surgery.*reimbursement/i);
        const lead = article.querySelector('header .cost-lead')!;
        expect(lead.textContent).toMatch(/scan.*surgery/i);
        expect(article.querySelectorAll('a[href*="berlin.de"], a[href*="hamburg.de"]')).toHaveLength(0);
        const handoff = article.querySelector('#liability')!;
        expect(handoff.querySelector('a')?.getAttribute('href')).toBe(liability);
        expect(handoff.textContent!.length).toBeLessThan(400);
        expect(article.querySelector('#health')!.compareDocumentPosition(handoff) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(article.textContent).toMatch(/€500.*€400.*80%.*€320.*€180/);
    });

    it('routes owners from the liability introduction to vet bills and labels the five examples', () => {
        const article = openGuide(liability);
        const link = within(article).getByRole('link', {name: 'Check cover for your own vet bill'});
        expect(link.getAttribute('href')).toBe(health + '#got');
        expect(link.compareDocumentPosition(article.querySelector('img')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(article.querySelectorAll('tbody th[scope="row"]')).toHaveLength(5);
        expect(article.querySelector('table caption')?.textContent).toMatch(/five states/i);
        expect(article.querySelector('a[href*="hundg.pdf"]')?.getAttribute('href')).toContain('#page=8');
        expect(article.querySelector('a[href*="anmeldung-89208"]')).toBeTruthy();
    });

    it.each([health, liability])('lists the destinations for %s in reading order', path => {
        const article = openGuide(path);
        const nav = within(article).getByRole('navigation', { name: 'Table of Contents' });
        const ids = Array.from(nav.querySelectorAll('a'), link => link.hash.slice(1));
        const destinations = Array.from(article.querySelectorAll('[id]'), node => node.id);
        expect(ids).toContain('faq');
        expect(ids).toEqual(destinations.filter(id => ids.includes(id)));
    });

    it.each([health, liability])('shows the same four answers in the guide and FAQ metadata for %s', async path => {
        const article = openGuide(path);
        await waitFor(() => expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href'))
            .toBe('https://englishspeakinggermany.online' + path));
        const schemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'),
            node => JSON.parse(node.textContent || '{}'));
        expect(schemas.filter(schema => schema['@type'] === 'Article')).toHaveLength(1);
        const faq = schemas.filter(schema => schema['@type'] === 'FAQPage');
        expect(faq).toHaveLength(1);
        const visible = Array.from(article.querySelectorAll('details.guide-faq'), node => ({
            question: node.querySelector('summary')?.textContent?.replace(/\+$/, '').trim(),
            answer: node.querySelector('p')?.textContent,
        }));
        expect(visible).toHaveLength(4);
        visible.forEach(({ question, answer }, i) => {
            expect(faq[0].mainEntity[i].name).toBe(question);
            expect(faq[0].mainEntity[i].acceptedAnswer.text).toBe(answer);
        });
        expect(faq[0].mainEntity).toHaveLength(visible.length);
        if (path === health) expect(JSON.stringify(visible)).not.toMatch(/liability|pflicht/i);
    });
});
