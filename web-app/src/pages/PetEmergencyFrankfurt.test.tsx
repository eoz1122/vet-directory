import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import listings from '../data/vets.json';
import expanded from '../data/high_confidence_vets_expanded.json';
import PetEmergencyFrankfurt from './PetEmergencyFrankfurt';

function renderGuide(Page: typeof PetEmergencyFrankfurt, path: string) {
    const { container } = render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Page /></MemoryRouter></HelmetProvider>);
    return container.querySelector('article')!;
}

describe('Frankfurt emergency directions', () => {
    const address = 'Max-Holder-Straße 37, 60437 Frankfurt am Main';

    it('agrees across the canonical listing, its alias and the source record', () => {
        expect(listings.find(vet => vet.id === 'Frankfurt-60')?.address).toBe(address);
        expect(listings.find(vet => vet.id === 'Internal-Frankfurt-1')).toMatchObject({
            canonical_listing_id: 'Frankfurt-60', address,
        });
        expect(expanded.find(vet => vet.id === 'Internal-Frankfurt-1')?.address).toBe(address);
    });

    it('points the map pin and both alias directions at the clinic address', () => {
        const records = [
            listings.find(vet => vet.id === 'Frankfurt-60'),
            listings.find(vet => vet.id === 'Internal-Frankfurt-1'),
            expanded.find(vet => vet.id === 'Internal-Frankfurt-1'),
        ];
        for (const vet of records) {
            expect(vet?.coordinates).toEqual({ lat: 50.1919, lng: 8.6449 });
        }
        for (const alias of records.slice(1)) {
            const query = new URL(alias!.contact.google_maps!).searchParams.get('query');
            expect(query).toContain(address);
        }
    });

    it('gives each clinic its own arrival instructions alongside the correct call link', () => {
        const article = renderGuide(PetEmergencyFrankfurt, '/guides/emergency-vets-frankfurt');
        const kalbach = article.querySelector('a[href="tel:+4969300651550"]')!.closest('.guide-entry')!;
        expect(kalbach.textContent).toContain(address);
        expect(kalbach.textContent).toMatch(/call before/i);
        expect(kalbach.querySelector('a[href="https://www.tierklinik-kalbach.de/kontakt"]')).toBeTruthy();
        const hofheim = article.querySelector('a[href="tel:+496192290290"]')!.closest('.guide-entry')!;
        expect(hofheim.textContent).toMatch(/go directly/i);
        expect(hofheim.textContent).toMatch(/written referral/i);
    });
});

it.each([
    { path: '/guides/emergency-vets-frankfurt', Page: PetEmergencyFrankfurt },
])('carries the catalogue headline through to the article and search metadata for $path', ({ path, Page }) => {
    const article = renderGuide(Page, path);
    const title = GUIDE_CATALOG.find(guide => guide.url === path)!.title;
    expect(article.querySelector('h1')?.textContent?.trim()).toBe(title);
    expect(document.title).toBe(title + ' | EnglishSpeakingVets');
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(title);
    const schema = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .map(script => JSON.parse(script.textContent!))
        .find(data => data['@type'] === 'Article');
    expect(schema.headline).toBe(title);
});
