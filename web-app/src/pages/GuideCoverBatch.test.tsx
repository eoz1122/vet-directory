import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';

import BestDogParksBerlin from './BestDogParksBerlin';
import CatFoodGermany from './CatFoodGermany';
import CatRegistrationGermany from './CatRegistrationGermany';
import GermanDogEtiquette from './GermanDogEtiquette';
import NeuteringCostsGermany from './NeuteringCostsGermany';
import PetFoodGermany from './PetFoodGermany';
import PetMedicationGermany from './PetMedicationGermany';
import PublicTransportMunich from './PublicTransportMunich';

const contents = 'nav[aria-label="Table of Contents"]';

it.each([
    {
        name: 'cat registration',
        Page: CatRegistrationGermany,
        before: contents,
        after: '#city-rules',
        image: 'cat-registration-charcoal-cat-form',
        alt: 'A charcoal longhaired cat holding a registration form with a coral check mark.',
    },
    {
        name: 'pet medication',
        Page: PetMedicationGermany,
        before: contents,
        after: '#vet-dispensed',
        image: 'pet-medication-beagle-carton',
        alt: 'A tricolour beagle beside a teal medicine carton with a coral paw seal.',
    },
    {
        name: 'neutering costs',
        Page: NeuteringCostsGermany,
        before: contents,
        after: '#prices',
        image: 'neutering-costs-cat-recovery-cone',
        alt: 'A grey-and-cream cat wearing a sage recovery cone.',
    },
    {
        name: 'cat food',
        Page: CatFoodGermany,
        before: '#quick-answer',
        after: '#label',
        image: 'cat-food-siamese-tin',
        alt: 'A Siamese cat beside an open tin of cat food.',
    },
    {
        name: 'dog food',
        Page: PetFoodGermany,
        before: '#how-to-choose',
        after: '#label',
        image: 'dog-food-labrador-kibble-bag',
        alt: 'A brown dog beside a cream bag of dog food.',
    },
    {
        name: 'dog etiquette',
        Page: GermanDogEtiquette,
        before: '#quick-phrase',
        after: '#law-map',
        image: 'dog-etiquette-sheltie-lead',
        alt: 'A tricolour Sheltie beside a coiled blue lead.',
    },
    {
        name: 'Berlin dog parks',
        Page: BestDogParksBerlin,
        before: contents,
        after: '#parks',
        image: 'berlin-dog-parks-terrier-disc',
        alt: 'A black-and-tan terrier running towards a coral flying disc.',
    },
    {
        name: 'Munich dog transport',
        Page: PublicTransportMunich,
        before: '.guide-note',
        after: '#ticket-rules',
        image: 'munich-dog-transport-dachshund-tram',
        alt: 'A dachshund beside a blue-and-cream tram.',
    },
])('renders the $name cover after the opening guidance', ({ Page, before, after, image, alt }) => {
    render(
        <HelmetProvider>
            <MemoryRouter>
                <Page />
            </MemoryRouter>
        </HelmetProvider>,
    );

    const article = screen.getByRole('article');
    const lead = article.querySelector(before);
    const nextSection = article.querySelector(after);
    if (!lead || !nextSection) throw new Error('Expected the guide sections around the cover');

    const cover = within(article).getByRole('img', { name: alt, exact: true });
    expect(lead.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.compareDocumentPosition(nextSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toBe(
        [480, 768, 1024].map((width) => `/images/${image}-${width}.webp ${width}w`).join(', '),
    );
    expect(cover.getAttribute('loading')).toBe('lazy');
    expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
});
