import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';

import BestDogParksBerlin from './BestDogParksBerlin';
import BreedRestrictionsGermany from './BreedRestrictionsGermany';
import CatFoodGermany from './CatFoodGermany';
import CatRegistrationGermany from './CatRegistrationGermany';
import EmergencyVetBerlinGuide from './EmergencyVetBerlinGuide';
import EmergencyVetBonnGuide from './EmergencyVetBonnGuide';
import EmergencyVetBremenGuide from './EmergencyVetBremenGuide';
import EmergencyVetCologneGuide from './EmergencyVetCologneGuide';
import EmergencyVetDresdenGuide from './EmergencyVetDresdenGuide';
import EmergencyVetDuesseldorfGuide from './EmergencyVetDuesseldorfGuide';
import EmergencyVetHamburgGuide from './EmergencyVetHamburgGuide';
import EmergencyVetHannoverGuide from './EmergencyVetHannoverGuide';
import EmergencyVetKarlsruheGuide from './EmergencyVetKarlsruheGuide';
import EmergencyVetLeipzigGuide from './EmergencyVetLeipzigGuide';
import EmergencyVetMainzGuide from './EmergencyVetMainzGuide';
import EmergencyVetMuensterGuide from './EmergencyVetMuensterGuide';
import EmergencyVetNurembergGuide from './EmergencyVetNurembergGuide';
import EmergencyVetRuhrGuide from './EmergencyVetRuhrGuide';
import EmergencyVetStuttgartGuide from './EmergencyVetStuttgartGuide';
import EnglishSpeakingVetHamburg from './EnglishSpeakingVetHamburg';
import GermanDogEtiquette from './GermanDogEtiquette';
import NeuteringCostsGermany from './NeuteringCostsGermany';
import PetEmergencyFrankfurt from './PetEmergencyFrankfurt';
import PetEmergencyMunich from './PetEmergencyMunich';
import PetFoodGermany from './PetFoodGermany';
import PetMedicationGermany from './PetMedicationGermany';
import PublicTransportCologne from './PublicTransportCologne';
import PublicTransportFrankfurt from './PublicTransportFrankfurt';
import PublicTransportHamburg from './PublicTransportHamburg';
import PublicTransportMunich from './PublicTransportMunich';
import PublicTransportStuttgart from './PublicTransportStuttgart';
import RestrictedDogLawsByCountry from './RestrictedDogLawsByCountry';
import RestrictedDogMoveGermany from './RestrictedDogMoveGermany';
import VetAccessReport from './VetAccessReport';

const urgentActions = 'a[href^="tel:"], a[href*="google.com/maps"], a[href*="maps.app.goo.gl"]';

const rotaAndEmergencyActions = `${urgentActions}, .guide-emphasis a[href]`;

it.each([
    {
        name: 'cat registration',
        Page: CatRegistrationGermany,
        before: '#no-tax',
        after: '#city-rules',
        image: 'cat-registration-charcoal-cat-form',
        alt: 'A charcoal longhaired cat holding a registration form with a coral check mark.',
    },
    {
        name: 'pet medication',
        Page: PetMedicationGermany,
        before: '#introduction',
        after: '#vet-dispensed',
        image: 'pet-medication-beagle-carton',
        alt: 'A tricolour beagle beside a teal medicine carton with a coral paw seal.',
    },
    {
        name: 'neutering costs',
        Page: NeuteringCostsGermany,
        before: 'header .cost-lead',
        after: '#prices',
        image: 'neutering-costs-cat-recovery-cone',
        alt: 'A grey-and-cream cat wearing a sage recovery cone.',
    },
    {
        name: 'cat food',
        Page: CatFoodGermany,
        before: 'p.guide-note.text-xl',
        after: '#label',
        image: 'cat-food-siamese-tin',
        alt: 'A Siamese cat beside an open tin of cat food.',
    },
    {
        name: 'dog food',
        Page: PetFoodGermany,
        before: 'p.guide-note.text-xl',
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
        before: '#rules',
        after: '#parks',
        image: 'berlin-dog-parks-terrier-disc',
        alt: 'A black-and-tan terrier running towards a coral flying disc.',
    },
    {
        name: 'Munich dog transport',
        Page: PublicTransportMunich,
        before: 'p.guide-note.text-xl',
        after: '#ticket-rules',
        image: 'munich-dog-transport-dachshund-tram',
        alt: 'A dachshund beside a blue-and-cream tram.',
    },
    {
        name: 'hamburg vet finder',
        Page: EnglishSpeakingVetHamburg,
        before: '#quick-answer',
        after: '#directory',
        image: 'hamburg-vet-poodle-stethoscope',
        alt: 'A silver poodle beside a teal stethoscope.',
    },
    {
        name: 'hamburg dog transport',
        Page: PublicTransportHamburg,
        before: 'header .cost-lead',
        after: '#ticket-rules',
        image: 'hamburg-dog-transport-spaniel-ferry',
        alt: 'A golden spaniel beside a harbour ferry.',
    },
    {
        name: 'frankfurt dog transport',
        Page: PublicTransportFrankfurt,
        before: 'header .cost-lead',
        after: '#ticket-rules',
        image: 'frankfurt-dog-transport-pug-ticket-machine',
        alt: 'A black pug beside a ticket machine.',
    },
    {
        name: 'stuttgart dog transport',
        Page: PublicTransportStuttgart,
        before: 'header .cost-lead',
        after: '#ticket-rules',
        image: 'stuttgart-dog-transport-collie-rack-train',
        alt: 'A border collie beside a yellow rack railway car.',
    },
    {
        name: 'cologne dog transport',
        Page: PublicTransportCologne,
        before: 'p.guide-note.text-xl',
        after: '#free-travel',
        image: 'cologne-dog-transport-saluki-basket-muzzle',
        alt: 'A fawn dog beside a blue basket muzzle.',
    },
    {
        name: 'germany breed restrictions',
        Page: BreedRestrictionsGermany,
        before: '.guide-urgent.not-prose',
        after: '#two-rule-layers',
        image: 'germany-breed-rules-staffie-rulebook',
        alt: 'A tan dog beside a teal rulebook.',
    },
    {
        name: 'moving with a restricted dog',
        Page: RestrictedDogMoveGermany,
        before: '.guide-urgent.not-prose',
        after: '#federal-gate',
        image: 'restricted-dog-move-brindle-moving-box',
        alt: 'A brindle dog beside a sealed moving box.',
    },
    {
        name: 'restricted dog laws by country',
        Page: RestrictedDogLawsByCountry,
        before: 'p.guide-note',
        after: '#start-with-destination',
        image: 'restricted-dog-laws-bull-terrier-globe',
        alt: 'A white bull terrier beside a desk globe.',
    },
    {
        name: 'berlin emergency vet',
        Page: EmergencyVetBerlinGuide,
        before: urgentActions,
        after: '#costs',
        image: 'berlin-emergency-dachshund-call',
        alt: 'A dachshund beside a phone with a coral call icon.',
    },
    {
        name: 'hamburg emergency vet',
        Page: EmergencyVetHamburgGuide,
        before: urgentActions,
        after: '#costs',
        image: 'hamburg-emergency-tuxedo-clock',
        alt: 'A tuxedo cat beside a cream desk clock.',
    },
    {
        name: 'munich emergency vet',
        Page: PetEmergencyMunich,
        before: urgentActions,
        after: '.guide-entry.my-10.not-prose',
        image: 'munich-emergency-schnauzer-map',
        alt: 'A grey schnauzer beside a folded map with a coral paw pin.',
    },
    {
        name: 'frankfurt emergency vet',
        Page: PetEmergencyFrankfurt,
        before: urgentActions,
        after: '.guide-entry.my-12.not-prose',
        image: 'frankfurt-emergency-tabby-clipboard',
        alt: 'A ginger tabby beside a veterinary clipboard.',
    },
    {
        name: 'cologne emergency vet',
        Page: EmergencyVetCologneGuide,
        before: urgentActions,
        after: '#fees',
        image: 'cologne-emergency-whippet-care-case',
        alt: 'A brown whippet beside a cream veterinary care case.',
    },
    {
        name: 'stuttgart emergency vet',
        Page: EmergencyVetStuttgartGuide,
        before: urgentActions,
        after: '#fees',
        image: 'stuttgart-emergency-collie-signpost',
        alt: 'A sable collie beside a two-way signpost.',
    },
    {
        name: 'duesseldorf emergency vet',
        Page: EmergencyVetDuesseldorfGuide,
        before: urgentActions,
        after: '#fees',
        image: 'duesseldorf-emergency-siamese-car-key',
        alt: 'A Siamese cat beside a car key with a coral button.',
    },
    {
        name: 'leipzig emergency vet',
        Page: EmergencyVetLeipzigGuide,
        before: urgentActions,
        after: '#fees',
        image: 'leipzig-emergency-budgerigar-carrier',
        alt: 'A green budgerigar beside a teal travel carrier.',
    },
    {
        name: 'ruhr emergency vet',
        Page: EmergencyVetRuhrGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'ruhr-emergency-grey-cat-torch',
        alt: 'A grey cat beside a torch with a soft amber beam.',
    },
    {
        name: 'hannover emergency vet',
        Page: EmergencyVetHannoverGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'hannover-emergency-bearded-dragon-door',
        alt: 'A bearded dragon beside a teal doorway.',
    },
    {
        name: 'bremen emergency vet',
        Page: EmergencyVetBremenGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'bremen-emergency-setter-compass',
        alt: 'A black-and-white setter beside a brass compass.',
    },
    {
        name: 'dresden emergency vet',
        Page: EmergencyVetDresdenGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'dresden-emergency-tortoiseshell-magnifier',
        alt: 'A tortoiseshell cat beside a magnifying glass with a paw in the lens.',
    },
    {
        name: 'nuremberg emergency vet',
        Page: EmergencyVetNurembergGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'nuremberg-emergency-labrador-hourglass',
        alt: 'A black Labrador beside an hourglass.',
    },
    {
        name: 'karlsruhe emergency vet',
        Page: EmergencyVetKarlsruheGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'karlsruhe-emergency-silver-tabby-telephone',
        alt: 'A silver tabby beside a teal rotary telephone.',
    },
    {
        name: 'bonn emergency vet',
        Page: EmergencyVetBonnGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'bonn-emergency-rabbit-calendar',
        alt: 'A lop-eared rabbit beside a desk calendar with one marked square.',
    },
    {
        name: 'muenster emergency vet',
        Page: EmergencyVetMuensterGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'muenster-emergency-spaniel-rota-leaflet',
        alt: 'A black-and-tan spaniel beside a folded rota leaflet.',
    },
    {
        name: 'mainz emergency vet',
        Page: EmergencyVetMainzGuide,
        before: rotaAndEmergencyActions,
        after: '#fees',
        image: 'mainz-emergency-golden-terrier-car',
        alt: 'A golden terrier beside a small teal car.',
    },
    {
        name: 'vet access report',
        Page: VetAccessReport,
        before: '.guide-caution, .guide-entry.text-center',
        after: '#coverage',
        image: 'vet-access-report-mixed-breed-germany-map',
        alt: 'A sandy dog beside an illustrated outline of Germany.',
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
    const guidance = article.querySelectorAll(before);
    const nextSection = article.querySelector(after);
    if (guidance.length === 0 || !nextSection) throw new Error('Expected the guide sections around the cover');

    const cover = within(article).getByRole('img', { name: alt, exact: true });
    for (const element of guidance) {
        expect(element.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(cover.compareDocumentPosition(nextSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toBe(
        [480, 768, 1024].map((width) => `/images/${image}-${width}.webp ${width}w`).join(', '),
    );
    expect(cover.getAttribute('loading')).toBe('lazy');
    expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
});
