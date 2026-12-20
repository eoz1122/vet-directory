import type { ReactNode } from 'react';
import { render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { trackAffiliateClick } from '../utils/analytics';
import DogLiabilityInsuranceGermany from './DogLiabilityInsuranceGermany';
import NewPetChecklistGermany from './NewPetChecklistGermany';
import PetFoodGermany from './PetFoodGermany';
import PetGpsTrackerGermany from './PetGpsTrackerGermany';
import PetInsuranceGermany from './PetInsuranceGermany';
import PetMedicationGermany from './PetMedicationGermany';
import PuppyFirstYearGermany from './PuppyFirstYearGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));
vi.mock('../utils/analytics', () => ({
    trackAffiliateClick: vi.fn(),
}));

const renderPage = (page: ReactNode) => render(
    <HelmetProvider>
        <MemoryRouter>{page}</MemoryRouter>
    </HelmetProvider>,
);

function getArticleSchema() {
    return Array.from(
        document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
    )
        .map((script) => JSON.parse(script.textContent || 'null'))
        .find((schema) => schema?.['@type'] === 'Article');
}

function expectAwinLink(link: HTMLElement, merchantId: string, clickref: string) {
    const url = new URL(link.getAttribute('href') || '');

    expect(url.hostname).toBe('www.awin1.com');
    expect(url.searchParams.get('awinmid')).toBe(merchantId);
    expect(url.searchParams.get('awinaffid')).toBe('2707844');
    expect(url.searchParams.get('clickref')).toBe(clickref);
    expect(link.getAttribute('rel')).toContain('sponsored');
}

describe('newly approved Awin programmes', () => {
    it('places one disclosed RumbleBox deep link after the first-week food note', () => {
        renderPage(<NewPetChecklistGermany />);

        const link = screen.getByRole('link', { name: 'Browse RumbleBox’s cat treats' });
        const foodNote = screen.getByText(/Ask what your pet ate before the move/i);
        const nextSection = screen.getByRole('heading', { name: 'Before the month is out' });
        const disclosure = screen.getByText('Affiliate link. We may earn a commission if you buy through it.');

        expect(foodNote.compareDocumentPosition(disclosure) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(disclosure.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(link.compareDocumentPosition(nextSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(link.getAttribute('aria-describedby')).toBe(disclosure.id);
        expectAwinLink(link, '119345', 'first_30_days_rumblebox');
        expect(new URL(link.getAttribute('href') || '').searchParams.get('ued'))
            .toBe('https://rumble-box.com/collections/gefrietrockenete-katzensnacks');
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toContain('noopener');
        expect(link.getAttribute('rel')).toContain('noreferrer');
        expect(document.querySelectorAll('a[href*="awinmid=119345"]')).toHaveLength(1);

        link.addEventListener('click', event => event.preventDefault());
        link.click();
        expect(trackAffiliateClick).toHaveBeenCalledWith('RumbleBox', 'First30Days_Week1');
    });

    it('uses unique placement identifiers for Kippy and AGILA', () => {
        const placementUrls = [
            AFFILIATE_LINKS.kippy.gpsGuide,
            AFFILIATE_LINKS.agila.insuranceCommercialLinks,
            AFFILIATE_LINKS.agila.liabilityGuide,
        ];
        const clickrefs = placementUrls.map((href) => new URL(href).searchParams.get('clickref'));

        expect(new Set(clickrefs).size).toBe(placementUrls.length);
    });

    it('replaces the direct Kippy destination with a disclosed Awin placement', () => {
        renderPage(<PetGpsTrackerGermany />);

        const callout = screen.getByRole('region', {
            name: 'Sponsored Kippy GPS tracker option',
        });
        expect(within(callout).getByText(/not a ranking or endorsement/i)).toBeTruthy();
        expectAwinLink(
            within(callout).getByRole('link', { name: 'Check the current Kippy offer' }),
            '29093',
            'pet_gps_kippy_offer',
        );
        expect(document.querySelector('a[href^="https://www.kippy.eu"]')).toBeNull();
        expect(screen.getByText(/affiliate links updated 10 September 2026/i)).toBeTruthy();
        expect(getArticleSchema().dateModified).toBe('2026-12-06');
    });

    it('adds AGILA as a disclosed comparison destination on the insurance guide', () => {
        renderPage(<PetInsuranceGermany />);

        const commercialLinks = screen.getByRole('region', {
            name: 'Commercial insurance links',
        });
        expect(within(commercialLinks).getByText(/not provider rankings/i)).toBeTruthy();
        expectAwinLink(
            within(commercialLinks).getByRole('link', {
                name: 'AGILA commercial pet insurance link',
            }),
            '9295',
            'pet_insurance_agila_commercial_links',
        );
        for (const [name, merchantId, clickref] of [
            ['Helden commercial dog liability link', '14361', 'pet_insurance_helden_commercial_links'],
            ['Feather commercial pet health link', null, null],
            ['Figo commercial pet health link', '13775', 'pet_insurance_commercial_links'],
            ['AGILA commercial pet insurance link', '9295', 'pet_insurance_agila_commercial_links'],
        ] as const) {
            const link = within(commercialLinks).getByRole('link', { name });
            expect(link.getAttribute('rel')).toContain('sponsored');
            if (merchantId) expect(new URL(link.getAttribute('href') || '').searchParams.get('awinmid')).toBe(merchantId);
            if (clickref) expect(new URL(link.getAttribute('href') || '').searchParams.get('clickref')).toBe(clickref);
            link.click();
        }
        expect(trackAffiliateClick).toHaveBeenCalledWith('Helden', 'PetInsurance_CommercialLinks');
        expect(trackAffiliateClick).toHaveBeenCalledWith('Feather', 'PetInsurance_CommercialLinks');
        expect(trackAffiliateClick).toHaveBeenCalledWith('Figo', 'PetInsurance_CommercialLinks');
        expect(trackAffiliateClick).toHaveBeenCalledWith('AGILA', 'PetInsurance_CommercialLinks');
        expect(screen.getByText(/affiliate links updated 29 November 2026/i)).toBeTruthy();
        expect(getArticleSchema().dateModified).toBe('2026-11-29');
    });

    it('adds one disclosed AGILA option after the liability comparison checklist', () => {
        renderPage(<DogLiabilityInsuranceGermany />);

        const callout = screen.getByRole('region', {
            name: 'Sponsored AGILA dog-liability option',
        });
        expect(within(callout).getByText(/not a ranking or endorsement/i)).toBeTruthy();
        expectAwinLink(
            within(callout).getByRole('link', { name: 'Review AGILA dog-liability cover' }),
            '9295',
            'dog_liability_agila',
        );
        expect(new URL(
            within(callout)
                .getByRole('link', { name: 'Review AGILA dog-liability cover' })
                .getAttribute('href') || '',
        ).searchParams.get('ued')).toBe(
            'https://www.agila.de/versicherungen/hundeversicherung/hundehaftpflicht/haftpflicht',
        );
        expect(
            (screen.getByRole('heading', { name: 'What to compare in a policy' })
                .compareDocumentPosition(callout)) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(screen.getByText(/affiliate links updated 10 September 2026/i)).toBeTruthy();
        expect(getArticleSchema().dateModified).toBe('2026-09-10');
    });

    it('uses a disclosed Awin placement for Dinner for Dogs', () => {
        renderPage(<PetFoodGermany />);

        const dinnerLink = screen.getByRole('link', {
            name: 'Check Dinner for Dogs details (affiliate link)',
        });
        expectAwinLink(dinnerLink, '11945', 'dog_food_dinner_for_dogs');
        expect(new URL(dinnerLink.getAttribute('href') || '').searchParams.get('ued'))
            .toBe('https://www.dinner-for-dogs.com');
    });

    it('uses the approved Medpets link with disclosure and preserved analytics', () => {
        renderPage(<PetMedicationGermany />);
        const link = screen.getByRole('heading', { name: 'Medpets.de' }).closest('a');
        expect(link).not.toBeNull();
        expectAwinLink(link!, '14419', 'pet_medication_medpets');
        expect(link!.getAttribute('target')).toBe('_blank');
        expect(link!.getAttribute('rel')).toContain('noopener');
        expect(link!.getAttribute('rel')).toContain('noreferrer');
        expect(within(link!).getByText('Affiliate link')).toBeTruthy();
        expect(document.querySelector('a[href^="https://www.medpets.de"]')).toBeNull();
        link!.addEventListener('click', event => event.preventDefault());
        link!.click();
        expect(trackAffiliateClick).toHaveBeenCalledWith('Medpets', 'PetMedication_Page');
    });

    it('gives the puppy helden.de placement its own clickref without changing its destination', () => {
        renderPage(<PuppyFirstYearGermany />);
        const link = screen.getByRole('link', { name: /Compare Dog Liability Cover at helden.de/i });
        expectAwinLink(link, '14361', 'puppy_first_year_helden_liability');
        expect(new URL(link.getAttribute('href') || '').searchParams.get('ued'))
            .toBe('https://helden.de/produkte/tierversicherung/hundehaftpflicht/');
        link.addEventListener('click', event => event.preventDefault());
        link.click();
        expect(trackAffiliateClick).toHaveBeenCalledWith('Helden', 'PuppyFirstYear_Week1');
    });

    it('uses Figo default tracking without an unverified campaign parameter', () => {
        for (const href of Object.values(AFFILIATE_LINKS.figo)) {
            const url = new URL(href);
            expect(url.searchParams.get('awinmid')).toBe('13775');
            expect(url.searchParams.get('awinaffid')).toBe('2707844');
            expect(url.searchParams.has('campaign')).toBe(false);
            expect(url.searchParams.get('clickref')).toBeTruthy();
        }
    });

    it('keeps placement identifiers unique across every configured Awin link', () => {
        const urls = Object.values(AFFILIATE_LINKS).flatMap(group => Object.values(group));
        const refs = urls.map(href => new URL(href).searchParams.get('clickref'));
        expect(refs.every(Boolean)).toBe(true);
        expect(new Set(refs).size).toBe(urls.length);
    });

    it('does not claim an unverified Figo discount in the insurance callout', () => {
        renderPage(<PetInsuranceGermany />);
        const callout = screen.getByRole('region', { name: 'Sponsored pet-insurance option' });
        expect(callout.textContent).not.toMatch(/€\s*30|30\s*€/);
        expect(callout.textContent).toMatch(/policy wording/i);
    });
});
