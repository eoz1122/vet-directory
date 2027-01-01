import type { ReactNode } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import BreedRestrictionsGermany from './BreedRestrictionsGermany';
import BestDogParksBerlin from './BestDogParksBerlin';
import DogTaxGermany from './DogTaxGermany';
import EUPetPassport from './EUPetPassport';
import GermanVetPhrases from './GermanVetPhrases';
import PetGpsTrackerGermany from './PetGpsTrackerGermany';
import Blog from './Blog';
import CatFoodGermany from './CatFoodGermany';
import CatRegistrationGermany from './CatRegistrationGermany';
import CatMicrochippingGermany from './CatMicrochippingGermany';
import EmergencyVetBerlinGuide from './EmergencyVetBerlinGuide';
import EmergencyVetCologneGuide from './EmergencyVetCologneGuide';
import EmergencyVetHamburgGuide from './EmergencyVetHamburgGuide';
import FirstVetVisitGermany from './FirstVetVisitGermany';
import GermanDogEtiquette from './GermanDogEtiquette';
import MovingWithPetChecklist from './MovingWithPetChecklist';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import PetEmergencyGermany from './PetEmergencyGermany';
import PetEmergencyMunich from './PetEmergencyMunich';
import PetFriendlyApartments from './PetFriendlyApartments';
import PetFoodGermany from './PetFoodGermany';
import PetInsuranceGermany from './PetInsuranceGermany';
import PublicTransportCologne from './PublicTransportCologne';
import PublicTransportMunich from './PublicTransportMunich';
import RestrictedDogMoveGermany from './RestrictedDogMoveGermany';
import RestrictedDogLawsByCountry from './RestrictedDogLawsByCountry';
import TickSeasonGermanyPets from './TickSeasonGermanyPets';
import VetCostsGermany from './VetCostsGermany';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('../components/TableOfContents', () => ({ default: () => <nav aria-label="Table of Contents" /> }));
vi.mock('../components/RelatedPosts', () => ({ default: () => null }));

const renderPage = (page: ReactNode) => render(
    <HelmetProvider>
        <MemoryRouter>{page}</MemoryRouter>
    </HelmetProvider>,
);

const getMetaContent = (name: string) => document.head
    .querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
    ?.getAttribute('content');

const getArticleSchema = () => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === 'Article');

const getStructuredData = (type: string) => Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
)
    .map((script) => JSON.parse(script.textContent || 'null'))
    .find((schema) => schema?.['@type'] === type);

const expectAwinPlacement = (
    link: HTMLElement,
    merchantId: string,
    clickref: string,
) => {
    const url = new URL(link.getAttribute('href') || '');

    expect(url.hostname).toBe('www.awin1.com');
    expect(url.searchParams.get('awinmid')).toBe(merchantId);
    expect(url.searchParams.get('awinaffid')).toBe('2707844');
    expect(url.searchParams.get('clickref')).toBe(clickref);
    expect(link.getAttribute('rel')).toContain('sponsored');
};

describe('traffic-focused search metadata', () => {
    beforeEach(() => {
        document.title = '';
    });

    it.each([
        { Page: EUPetPassport, title: 'EU pet passport or health certificate for your next trip?' },
        { Page: BestDogParksBerlin, title: 'Berlin dog parks, forest walks and a dog beach' },
        { Page: DogTaxGermany, title: 'How to register for dog tax (Hundesteuer) in Germany' },
        { Page: PetGpsTrackerGermany, title: 'What does a pet GPS tracker cost in Germany?' },
        { Page: GermanVetPhrases, title: 'German vet phrases for a phone call' },
    ])('names the guide topic consistently for $title', async ({ Page, title }) => {
        const article = renderPage(<Page />);
        await waitFor(() => expect(document.title).toBe(title + ' | EnglishSpeakingVets'));
        expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(title);
        expect(getArticleSchema()?.headline).toBe(title);
        expect(screen.getByRole('heading', { level: 1, name: title })).toBeTruthy();

        const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')!;
        const path = new URL(canonical.href).pathname;
        article.unmount();
        renderPage(<Blog />);
        expect(document.querySelector(`a[data-guide-url="${path}"] h3`)?.textContent?.trim()).toBe(title);
    });

    it('describes every visible blog guide in display order', async () => {
        renderPage(<Blog />);

        await waitFor(() => {
            expect(getStructuredData('Blog')).toBeTruthy();
        });

        const visibleGuides = Array.from(
            document.querySelectorAll<HTMLAnchorElement>('main a[data-guide-url]'),
        ).map((link) => ({
            name: link.querySelector('h3')?.textContent?.trim(),
            description: link.querySelector('p')?.textContent?.trim(),
            url: `https://englishspeakinggermany.online${link.getAttribute('href')}`,
        }));
        const itemList = getStructuredData('Blog').mainEntity;

        expect(visibleGuides.length).toBeGreaterThan(0);
        expect(itemList['@type']).toBe('ItemList');
        expect(itemList.numberOfItems).toBe(visibleGuides.length);
        expect(itemList.itemListElement).toEqual(
            visibleGuides.map((guide, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                    '@type': 'Article',
                    ...guide,
                },
            })),
        );
    });

    it('targets Berlin apartment demand and links readers to relevant city directories', async () => {
        renderPage(<PetFriendlyApartments />);

        await waitFor(() => {
            expect(document.title).toBe('Pet-Friendly Apartments in Berlin: Search and Landlord Consent');
        });

        expect(getMetaContent('description')).toBe(
            'Looking for a pet-friendly apartment in Berlin? Find official listings, understand landlord consent, prepare a pet resume, and check German lease rules.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Pet-Friendly Apartments in Berlin: Search and Landlord Consent',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: 'Where to search for apartments in Berlin',
        })).toBeTruthy();
        const cover = screen.getByRole('img', { name: 'A tuxedo cat on a teal apartment windowsill with a coral heart in the glass.' });
        const openingAdvice = screen.getByText(/Ask about your own dog or cat/i);
        const searchSteps = screen.getByRole('heading', { name: 'How to find a pet-friendly apartment in Berlin' });
        expect(openingAdvice.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(searchSteps) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('pet-friendly-apartment-tuxedo-window-480.webp 480w');
        expect(screen.getByRole('link', {
            name: 'Search Berlin state-owned apartment listings',
        }).getAttribute('href')).toBe('https://www.inberlinwohnen.de/wohnungsfinder');
        expect(screen.getByRole('link', {
            name: 'Check Berlin WBS eligibility',
        }).getAttribute('href')).toBe(
            'https://www.berlin.de/sen/wohnen/service/wohnberechtigungsschein/',
        );
        expect(screen.getByRole('link', { name: 'Browse English-speaking vets in Berlin' }).getAttribute('href'))
            .toBe('/vets/berlin');
        expect(screen.getByRole('link', { name: 'Federal Court summary of VIII ZR 168/12' }).getAttribute('href'))
            .toBe('https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2013/2013047.html');
        expect(screen.getByRole('link', { name: 'Official Berlin apartment-search guidance' }).getAttribute('href'))
            .toBe('https://willkommenszentrum.berlin.de/wohnen/wohnungssuche');
        expect(screen.getByRole('link', { name: 'Official Berlin rental-contract guidance' }).getAttribute('href'))
            .toBe('https://willkommenszentrum.berlin.de/en/housing/rental-contract');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/does not create an automatic right to keep any dog or cat/i);
        expect(articleText).toMatch(/read the exact lease clause/i);
        expect(articleText).toMatch(/get the answer in writing/i);
        expect(articleText).toMatch(/not individualized legal advice/i);
        expect(articleText).not.toMatch(/Small Pets \\(No Permission Needed\\)/i);
        expect(articleText).not.toMatch(/you need written permission for dogs and cats/i);
        expect(articleText).not.toMatch(/Pet Rent Trap/i);
        expect(articleText).not.toMatch(/40.?60 people apply/i);
        expect(articleText).not.toMatch(/known to be more accepting/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('gives Berlin applicants and existing tenants separate German requests with matching translations', () => {
        renderPage(<PetFriendlyApartments />);
        const jump = screen.getByRole('link', { name: 'Two messages in German and English' });
        expect(jump.getAttribute('href')).toBe('#quick-answer');
        expect(jump.compareDocumentPosition(screen.getByRole('img', { name: /tuxedo cat/i })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(document.getElementById('quick-answer')?.textContent).toContain('What to ask your landlord');
        const applicant = screen.getByRole('region', { name: 'Before a viewing' });
        const tenant = screen.getByRole('region', { name: 'If you already rent the flat' });
        expect(applicant.querySelector('[lang="de"]')?.textContent).toContain('Mein Hund ist vier Jahre alt und wiegt zwölf Kilo.');
        expect(applicant.textContent).toContain('My dog is four years old and weighs 12 kg.');
        expect(tenant.querySelector('[lang="de"]')?.textContent).toContain('eine Katze aus dem Tierheim aufnehmen');
        expect(tenant.textContent).toContain('adopt a cat from a shelter');
        expect(tenant.textContent).toContain('confirm in writing');
        expect(screen.getByRole('link', { name: 'first month at home' }).getAttribute('href'))
            .toBe('/blog/new-pet-checklist-germany');
    });

    it('separates a pending property management check from the tenant’s translated request', () => {
        renderPage(<PetFriendlyApartments />);
        const tenant = screen.getByRole('region', { name: 'If you already rent the flat' });
        const reply = screen.getByRole('heading', { level: 3, name: 'Has the landlord agreed?' });
        expect(tenant.nextElementSibling).toBe(reply);
        const explanation = reply.nextElementSibling;
        expect(explanation?.querySelector('[lang="de"]')?.textContent)
            .toBe('Das müssen wir erst mit der Hausverwaltung klären.');
        expect(explanation?.textContent).toContain('still needs to check with the property manager');
    });

    it('keeps both Berlin housing and court links consistent from the text to the source list', () => {
        renderPage(<PetFriendlyApartments />);
        const links = screen.getAllByRole('link').map(a => a.getAttribute('href') || '');
        expect(links.filter(href => href === 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2013/2013047.html')).toHaveLength(2);
        expect(links.filter(href => href === 'https://www.inberlinwohnen.de/wohnungsfinder').length).toBeGreaterThanOrEqual(2);
        expect(links.some(href => href.includes('juris.bundesgerichtshof.de'))).toBe(false);
        const faq = screen.getByRole('region', { name: /frequently asked questions/i });
        expect(faq.querySelectorAll('details.guide-faq')).toHaveLength(5);
        expect(faq.querySelector('h2')?.id).toBe('faq');
    });

    it('keeps the housing discovery card aligned with the verified guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Pet-Friendly Apartments in Berlin/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/pet-friendly-apartments-germany');
        expect(screen.getByText(
            'Official Berlin listings, WBS guidance, search steps, landlord consent, lease checks and a practical pet resume.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/convince a German landlord/i);
    });

    it('uses Hamburgs official rotating duty service without unsupported 24-hour clinics', async () => {
        renderPage(<EmergencyVetHamburgGuide />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Hamburg: Duty Number, Hours and English Help',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Need an emergency vet in Hamburg? Call the official duty number, check current hours, GOT fees, warning signs and English phrases.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Hamburg: Duty Number, Hours and English Help',
        })).toBeTruthy();
        expect(screen.getByText(/call the assigned practice before travelling/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Call Hamburg veterinary duty service' }).getAttribute('href'))
            .toBe('tel:+4940434379');
        expect(screen.getByRole('link', { name: 'Official Hamburg duty schedule' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-hamburg.de/aktueller-notdienstplan');
        expect(screen.getByRole('link', { name: 'Official Hamburg emergency and fee information' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-hamburg.de/was-ist-ein-notfall');
        expect(screen.getByRole('link', { name: 'Browse English-speaking vets in Hamburg' }).getAttribute('href'))
            .toBe('/vets/hamburg');
        expect(screen.getByText(/Monday to Friday: 20:00 to 08:00 the following morning/i)).toBeTruthy();
        expect(screen.getByText(/Weekends and public holidays: 08:00 to 08:00 the following morning/i)).toBeTruthy();
        expect(screen.getByText(/Do not use this page to decide whether a symptom can safely wait/i)).toBeTruthy();
        expect(screen.queryByText(/Can wait until morning/i)).toBeNull();
        expect(screen.queryByText('Kleintierklinik im Mühlenfeld')).toBeNull();
        expect(screen.queryByText('Tierklinik Fuhlsbüttel')).toBeNull();
        expect(screen.queryByText('Tierklinik Lademannbogen')).toBeNull();
        expect(screen.getByText(/€59\.50 gross emergency-service fee/i)).toBeTruthy();
        expect(screen.getByText(/two to four times the GOT rate/i)).toBeTruthy();

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-06-02');
        expect(schema.dateModified).toBe('2026-12-09');
    });

    it('publishes verified Berlin emergency contacts without unsafe wait advice', async () => {
        renderPage(<EmergencyVetBerlinGuide />);

        await waitFor(() => {
            expect(document.title).toBe(
                '24-Hour Emergency Vet Berlin: Clinic Numbers and Entrances',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Need an emergency vet in Berlin? Find verified 24-hour clinics, phone numbers, warning signs, GOT fees and English call phrases.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: '24-Hour Emergency Vet Berlin: Clinic Numbers and Entrances',
        })).toBeTruthy();
        expect(getStructuredData('BreadcrumbList').itemListElement[2]).toEqual({
            '@type': 'ListItem',
            position: 3,
            name: 'Emergency Vet Berlin',
            item: 'https://englishspeakinggermany.online/guides/emergency-vets-berlin',
        });
        expect(screen.getByText(/Follow each clinic’s arrival instructions below/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Official Berlin 24-hour emergency list' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-berlin.de/notdienst/');
        expect(screen.getByRole('link', { name: 'Official Berlin GOT information' }).getAttribute('href'))
            .toBe('https://tieraerztekammer-berlin.de/gebuehrenordnung-fuer-tieraerztinnen-und-tieraerzte-got/');
        expect(screen.getByRole('link', { name: 'Browse English-speaking vets in Berlin' }).getAttribute('href'))
            .toBe('/vets/berlin');
        expect(screen.getByText(/Do not use this page to decide whether a symptom can safely wait/i))
            .toBeTruthy();
        expect(screen.queryByText(/Can wait until morning/i)).toBeNull();
        const fu = screen.getByRole('region', { name: /FU Berlin.*overnight/i });
        expect(fu.textContent).toMatch(/life-threatening.*08:00.*18:00.*10:00.*18:00/i);
        expect(fu.textContent).toMatch(/call.*register before travelling/i);
        expect(fu.querySelector('a[href="tel:+491603758447"]')).toBeTruthy();
        expect(fu.querySelector('a[href*="destination=52.4302981,13.2373596"]')).toBeTruthy();
        expect(fu.textContent).toContain('veterinary library');
        expect(fu.closest('.guide-entry')).toBeNull();
        const biesdorf = screen.getByRole('heading', { name: /AniCura Tierklinik Berlin-Biesdorf/ }).closest('.guide-entry')!;
        expect(biesdorf.textContent).toMatch(/ring.*brown door.*main road.*reptiles.*exotic.*in advance/i);
        expect(biesdorf.querySelector('a[href*="destination=52.5087886,13.5556391"]')).toBeTruthy();

        const valera = screen.getByRole('heading', { name: 'Valera Tierklinik Berlin' }).closest('.guide-entry')!;
        expect(valera.textContent).toContain('Potsdamer Straße 23/24, 14163 Berlin');
        expect(valera.textContent).toContain('Zehlendorf');
        expect(valera.textContent).toMatch(/dog or cat.*come straight.*weekend.*main entrance/i);
        expect(valera.querySelector('a[href*="destination=52.433666,13.247005"]')).toBeTruthy();
        const baerenwiese = screen.getByRole('heading', { name: 'Tierarztpraxis Bärenwiese' }).closest('.guide-entry')!;
        expect(baerenwiese.textContent).toContain('Uhlandstraße 151');
        expect(baerenwiese.querySelector('a[href*="destination=52.4974137,13.3248514"]')).toBeTruthy();
        expect(baerenwiese.textContent).toMatch(/night.*weekends.*public holidays/i);
        expect(baerenwiese.querySelector('a[href="https://tierarzt-baerenwiese.de/kontakt/"]')).toBeTruthy();
        expect(baerenwiese.querySelector('a[href="tel:+493023362627"]')).toBeNull();

        const expectedPhones = [
            ['030 51 43 760', 'tel:+49305143760'],
            ['030 20 1805 750', 'tel:+4930201805750'],
            ['0174 160 160 6', 'tel:+491741601606'],
            ['030 412 73 57', 'tel:+49304127357'],
            ['030 93 22 093', 'tel:+49309322093'],
        ];
        for (const [phone, href] of expectedPhones) {
            expect(screen.getByRole('link', { name: new RegExp(phone) }).getAttribute('href'))
                .toBe(href);
        }

        expect(screen.getByText(/€59\.50 gross emergency-service fee/i)).toBeTruthy();
        expect(screen.getByText(/two to four times the GOT rate/i)).toBeTruthy();

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-04-21');
        expect(schema.dateModified).toBe('2026-12-09');
    });

    it('publishes official Cologne emergency routes without promising English-speaking staff', async () => {
        renderPage(<EmergencyVetCologneGuide />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Cologne: Duty Line and 24-Hour Clinics',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Need an emergency vet in Cologne? Call the official duty line, compare two 24/7 clinics, check current hours, GOT fees, warning signs and English call phrases.',
        );
        expect(
            document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
        ).toBe('https://englishspeakinggermany.online/guides/emergency-vets-cologne');
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Cologne: Duty Line and 24-Hour Clinics',
        })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Call Cologne veterinary duty service' }).getAttribute('href'))
            .toBe('tel:+492203962339');
        expect(screen.getByRole('link', { name: /Vet Zentrum Köln weekday phone.*07:00.*19:00/i }).getAttribute('href'))
            .toBe('tel:+49221545764');
        expect(screen.getByRole('link', { name: /Call Tierklinik Köln-Süd emergency line/i }).getAttribute('href'))
            .toBe('tel:+49221474543911');
        expect(screen.getByRole('link', { name: 'Official Cologne veterinary duty service' }).getAttribute('href'))
            .toBe('https://koelner-tieraerztenotdienst.de/');
        expect(screen.getByRole('link', { name: 'Official Nordrhein emergency and fee information' }).getAttribute('href'))
            .toBe('https://www.tieraerztekammer-nordrhein.de/informationen-zum-tieraerztlichen-notdienst/');
        expect(screen.getByRole('link', { name: 'Official Vet Zentrum Köln emergency information' }).getAttribute('href'))
            .toBe('https://www.vetzentrum-koeln.de/notfaelle/');
        expect(screen.getByRole('link', { name: 'Official Tierklinik Köln-Süd emergency information' }).getAttribute('href'))
            .toBe('https://koelner-tierklinik.de/leistungen/notfallmedizin');
        expect(screen.getByRole('link', { name: 'Browse English-speaking vets in Cologne' }).getAttribute('href'))
            .toBe('/vets/cologne');
        expect(screen.getByText(/checked against official sources on 12 December 2026/i)).toBeTruthy();
        expect(screen.getByText(/English availability is not guaranteed/i)).toBeTruthy();
        expect(screen.getByText(/€59\.50 gross emergency-service fee/i)).toBeTruthy();
        expect(screen.getByText(/two to four times the GOT rate/i)).toBeTruthy();

        const articleText = document.body.textContent || '';
        expect(screen.getByRole('link', { name: 'Check current clinic capacity' }).getAttribute('href')).toBe('https://www.vetzentrum-koeln.de/klinikauslastung/');
        expect(articleText).toMatch(/phone is unanswered.*weekends/i);
        expect(articleText).toMatch(/life-threatening emergency.*come directly/i);
        expect(articleText).toMatch(/whether the dog and cat wards have space/i);
        expect(articleText).toMatch(/Monday to Friday: 18:00 to 22:00/i);
        expect(articleText).toMatch(/Weekends and public holidays: 08:00 to 22:00/i);
        expect(articleText).toMatch(/call before (you )?travel/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);

        const schema = getArticleSchema();
        expect(schema.url).toBe(
            'https://englishspeakinggermany.online/guides/emergency-vets-cologne',
        );
        expect(schema.datePublished).toBe('2026-07-25');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('lists every regional emergency guide once and distinguishes different arrival rules', () => {
        renderPage(<PetEmergencyGermany />);
        const guides = screen.getByRole('navigation', { name: 'Regional emergency guides' });
        const links = within(guides).getAllByRole('link');
        const regional = GUIDE_CATALOG.filter(({ category, url }) =>
            category === 'Emergency' && url !== '/guides/pet-emergency-germany');
        expect(links.map(link => link.getAttribute('href')).sort()).toEqual(regional.map(g => g.url).sort());
        const instructions = (slug: string) => guides.querySelector(`a[href$="-${slug}"]`)?.textContent;
        expect(instructions('frankfurt')).toMatch(/call Kalbach.*Hofheim.*night/i);
        expect(instructions('munich')).toMatch(/LMU.*go directly/i);
        expect(instructions('bremen')).toMatch(/Posthausen.*leave immediately/i);
        expect(instructions('dresden')).toMatch(/stay on the line/i);
        expect(instructions('karlsruhe')).toMatch(/call the practice named/i);
        expect(instructions('muenster')).toMatch(/start times.*call/i);
        expect(instructions('ruhr')).toMatch(/Essen.*Dortmund.*Recklinghausen/i);
        expect(document.querySelector('.guide-urgent')?.textContent).toMatch(/go straight in.*do not wait/i);
    });

    it('keeps the emergency call script and help links ahead of the responsive cover', () => {
        renderPage(<PetEmergencyGermany />);

        const findHelp = screen.getByRole('link', { name: 'Find emergency help near you' });
        const regionalGuides = screen.getByRole('navigation', { name: 'Regional emergency guides' });
        const warningSigns = screen.getByRole('heading', { name: 'Warning signs in the official veterinary guide' });
        const callScript = screen.getByText(/My pet has an emergency\. Can we come to you now\?/);
        const cover = screen.getByRole('img', { name: 'A greyhound rests a paw on a phone showing a call symbol.' });
        const fees = screen.getByRole('heading', { name: 'What does an emergency visit cost?' });

        for (const urgentContent of [findHelp, regionalGuides, warningSigns, callScript]) {
            expect(urgentContent.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        }
        expect(cover.compareDocumentPosition(fees) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('emergency-vet-greyhound-phone-480.webp 480w');
        expect(cover.getAttribute('loading')).toBe('lazy');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('separates emergency fee periods from opening hours and explains the fixed charge', () => {
        renderPage(<PetEmergencyGermany />);
        const text = document.body.textContent || '';
        expect(text).toMatch(/18:00 to 08:00.*Friday 18:00 to Monday 08:00.*public holidays.*all day/i);
        expect(text).toMatch(/regular consultation.*evening or weekend/i);
        expect(text).toMatch(/only once.*same matter/i);
        expect(screen.getByRole('link', { name: 'Federal GOT section 2' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/__2.html');
        expect(screen.getByRole('link', { name: 'VAT Act section 12' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/ustg_1980/__12.html');
    });

    it('answers national night and weekend emergency intent without unsafe triage or hotline claims', async () => {
        renderPage(<PetEmergencyGermany />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Emergency Vet Germany: Night, Weekend and 24-Hour Help',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Find an emergency vet in Germany. Check when to call or go directly, what to say in German and how much the night or weekend fee adds to your bill.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Emergency Vet Germany: Night, Weekend and 24-Hour Help',
        })).toBeTruthy();
        expect(screen.getByText(/Where should you go for emergency vet care in Germany\?/i)).toBeTruthy();
        expect(getStructuredData('BreadcrumbList').itemListElement[2]).toEqual({
            '@type': 'ListItem',
            position: 3,
            name: 'Emergency Vet Germany',
            item: 'https://englishspeakinggermany.online/guides/pet-emergency-germany',
        });
        expect(screen.getByRole('link', { name: 'Official German veterinary emergency guide' }).getAttribute('href'))
            .toBe('https://www.bundestieraerztekammer.de/tierhalter/');
        expect(screen.getByRole('link', { name: 'Federal GOT section 4' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/__4.html');
        expect(screen.getByRole('link', { name: 'German state veterinary chambers' }).getAttribute('href'))
            .toBe('https://bundestieraerztekammer.de/btk/mitglieder/');
        expect(screen.getByRole('link', { name: 'Berlin emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-berlin');
        expect(screen.getByRole('link', { name: 'Hamburg emergency vet guide' }).getAttribute('href'))
            .toBe('/blog/emergency-vet-hamburg-english');
        expect(screen.getByRole('link', { name: 'Munich emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-munich');
        expect(screen.getByRole('link', { name: 'Cologne emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-cologne');
        expect(screen.getByRole('link', { name: 'Essen and Dortmund (Ruhr) emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-ruhr');
        expect(screen.getByRole('link', { name: 'Düsseldorf emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-duesseldorf');
        expect(screen.getByRole('link', { name: 'Stuttgart emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-stuttgart');
        expect(screen.getByRole('link', { name: 'Hannover emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-hannover');
        expect(screen.getByRole('link', { name: 'Bremen emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-bremen');
        expect(screen.getByRole('link', { name: 'Leipzig emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-leipzig');
        expect(screen.getByRole('link', { name: 'Dresden emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-dresden');
        expect(screen.getByRole('link', { name: 'Nuremberg emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-nuremberg');
        expect(screen.getByRole('link', { name: 'Karlsruhe emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-karlsruhe');
        expect(screen.getByRole('link', { name: 'Bonn emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-bonn');
        expect(screen.getByRole('link', { name: 'Münster emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-muenster');
        expect(screen.getByRole('link', { name: 'Mainz emergency vet guide' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-mainz');
        expect(screen.getByRole('link', { name: 'Find a regular English-speaking vet' }).getAttribute('href'))
            .toBe('/');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/no single nationwide veterinary emergency number/i);
        expect(articleText).toMatch(/same-day appointment/i);
        expect(articleText).toMatch(/call the duty practice before travelling/i);
        expect(articleText).not.toContain('Call the receiving practice before you travel.');
        expect(articleText).not.toContain('before visiting or booking');
        expect(articleText).toContain('details can change between reviews. Follow the emergency service’s arrival instructions');
        expect(articleText).toMatch(/€50 net.*€59\.50 gross/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/can wait.*morning/i);
        expect(articleText).not.toMatch(/24\/7 in every major city/i);
        expect(articleText).not.toMatch(/€100.?€150/i);
        expect(articleText).not.toMatch(/Poison Control \(Göttingen\)/i);
        expect(articleText).not.toMatch(/at least €500/i);
        expect(articleText).not.toMatch(/Feather Insurance/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(articleText).not.toContain('paid duty line');
        expect(articleText).toContain('Dr Apelt in Essen');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('keeps the emergency discovery card aligned with the verified national guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', {
            name: /Emergency Vet Germany: Night & Weekend Help/i,
        });
        expect(guideLink.getAttribute('href')).toBe('/guides/pet-emergency-germany');
        expect(screen.getByText(
            'Find your local emergency vet, check when to call or go straight in, and see how night and weekend fees work.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/emergency numbers/i);
    });

    it('publishes the current LMU Munich emergency workflow without unsupported service claims', async () => {
        renderPage(<PetEmergencyMunich />);

        await waitFor(() => {
            expect(document.title).toBe(
                '24-Hour Emergency Vet Munich: LMU Phone and Arrival Guide',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Need an emergency vet in Munich? Find the LMU 24-hour route, phone, service limits, GOT fees and English information.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: '24-Hour Emergency Vet Munich: LMU Phone and Arrival Guide',
        })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Official LMU emergency information in English' }).getAttribute('href'))
            .toBe('https://www.vetmed.lmu.de/kleintierklinik/en/for-pet-owners/emergency/');
        expect(screen.getByRole('link', { name: 'Official LMU emergency information in German' }).getAttribute('href'))
            .toBe('https://www.vetmed.lmu.de/kleintierklinik/de/fuer-tierhalterinnen-und-tierhalter/notfaelle/');
        expect(screen.getByRole('link', { name: /LMU routine appointments/i }).getAttribute('href'))
            .toBe('tel:+498921802650');
        expect(screen.getByRole('link', { name: 'Browse English-speaking vets in Munich' }).getAttribute('href'))
            .toBe('/vets/munich');
        expect(screen.getByRole('link', { name: 'Emergency vet help in Stuttgart' }).getAttribute('href'))
            .toBe('/guides/emergency-vets-stuttgart');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/dogs and cats only/i);
        expect(articleText).toMatch(/dental and eye emergency care/i);
        expect(articleText).toMatch(/cannot take emergency calls/i);
        expect(articleText).not.toMatch(/give short notice/i);
        expect(screen.getByRole('link', { name: /directions to the LMU small animal clinic/i }).getAttribute('href')).toContain('48.1520803,11.5870728');
        expect(articleText).toMatch(/€50 net.*€59\.50 gross/i);
        expect(articleText).toMatch(/two to four times the GOT rate/i);
        expect(articleText).not.toMatch(/English-speaking staff/i);
        expect(articleText).not.toMatch(/Highest level of trauma care/i);
        expect(articleText).not.toMatch(/Specialists on call 24\/7/i);
        expect(articleText).not.toMatch(/Full diagnostic imaging/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2026-12-10');
    });

    it('keeps the Munich emergency discovery card aligned with the LMU guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', {
            name: /24-Hour Emergency Vet Munich: LMU Guide/i,
        });
        expect(guideLink.getAttribute('href')).toBe('/guides/emergency-vets-munich');
        expect(screen.getByText(
            'Official LMU dog-and-cat emergency access, current service limits, location, phone guidance and GOT fees.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/English-speaking staff/i);
    });

    it('targets banned-breed intent with concise metadata and official state sources', async () => {
        renderPage(<BreedRestrictionsGermany />);

        await waitFor(() => {
            expect(document.title).toBe('Are Pit Bulls Banned in Germany? Pit Bull and Rottweiler Rules');
        });

        expect(getMetaContent('description')).toBe(
            'Are Pit Bulls allowed in Germany? Check import restrictions, Rottweiler rules, state permits, exceptions and the official steps before travel.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Banned Dog Breeds in Germany: Pit Bull, Rottweiler and State Rules',
        })).toBeTruthy();
        expect(screen.getByText('Federal and state sources checked 31 December 2026')).toBeTruthy();
        const directAnswer = screen.getByText(
            /Federal law generally prohibits bringing Pit Bull Terriers.*into Germany/i,
        );
        const tableOfContents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(directAnswer.compareDocumentPosition(tableOfContents) & Node.DOCUMENT_POSITION_FOLLOWING)
            .toBeTruthy();
        expect(screen.getByText('Are Rottweilers banned in Germany?')).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '2. Federal import rules and state keeping rules are separate',
        })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Federal import restriction law' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/hundverbreinfg/__2.html');
        expect(screen.getByRole('link', { name: 'Federal exceptions regulation' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/hundverbreinfvo/__2.html');
        expect(screen.getByRole('link', { name: 'German Customs guidance' }).getAttribute('href'))
            .toBe('https://www.zoll.de/DE/Privatpersonen/Reisen/Rueckkehr-aus-einem-Nicht-EU-Staat/Einschraenkungen/Gefaehrliche-Hunde/gefaehrliche_hunde.html');
        expect(screen.getByRole('link', { name: 'Berlin dangerous-dog rules' }).getAttribute('href'))
            .toBe('https://www.berlin.de/sen/verbraucherschutz/aufgaben/hundehaltung/artikel.1485419.php');
        expect(screen.getByRole('link', { name: 'Hamburg dangerous-dog permit' }).getAttribute('href'))
            .toBe('https://www.hamburg.de/service/info/11256423/n0/');
        expect(screen.getByRole('link', { name: 'Bavaria breed regulation' }).getAttribute('href'))
            .toBe('https://www.gesetze-bayern.de/Content/Document/BayHundAgressV/True');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Hamburg' }).getAttribute('href'))
            .toBe('/vets/hamburg');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Munich' }).getAttribute('href'))
            .toBe('/vets/munich');
        expect(screen.getByRole('link', { name: 'Moving a restricted dog to Germany' }).getAttribute('href'))
            .toBe('/blog/moving-to-germany-with-restricted-dog');
        expect(screen.getAllByRole('link', { name: 'Compare restricted-dog laws by country' })[0].getAttribute('href'))
            .toBe('/blog/restricted-dog-laws-by-country');

        const articleText = document.body.textContent ?? '';
        expect(articleText).toMatch(/Staffordshire Bull Terrier is covered by the federal import restriction/i);
        expect(articleText).toMatch(/does not automatically make a federally restricted import legal/i);
        expect(articleText).not.toMatch(/bans apply to new acquisitions in most states/i);
        expect(articleText).not.toMatch(/usually grandfathered in/i);
        expect(articleText).not.toMatch(/officials are not looking to confiscate/i);
        expect(articleText).not.toMatch(/typically €50-150/i);
        expect(articleText).not.toMatch(/Baden-Wurttemberg.*size\/weight threshold/is);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-04-28');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('aligns the breed-restrictions discovery card with the federal and state guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', {
            name: /Are Pit Bulls Banned in Germany\? Breed Rules/i,
        });
        expect(guideLink.getAttribute('href')).toBe('/blog/breed-restrictions-germany');
        expect(screen.getByText(
            'Check the federal import ban, its limited exceptions, and verified Berlin, Hamburg and Bavaria keeping rules before travelling.',
        )).toBeTruthy();
    });

    it('separates the legal and travel gates for moving a restricted dog to Germany', async () => {
        renderPage(<RestrictedDogMoveGermany />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Moving a Restricted Dog to Germany | Travel Checklist',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Before you book transport to Germany, get written answers about your dog, check the travel documents for your route and confirm each stop with the carrier.',
        );
        expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
            'https://englishspeakinggermany.online/blog/moving-to-germany-with-restricted-dog',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Moving to Germany with a restricted dog',
        })).toBeTruthy();
        const verificationMetadata = screen.getByText('Travel sources checked 31 December 2026');
        expect(verificationMetadata).toBeTruthy();
        expect(verificationMetadata.className).toContain('text-primary/80');
        expect(screen.getByRole('link', { name: 'How we review guides' })).toBeTruthy();

        const directAnswer = screen.getByText(
            /Germany generally prohibits bringing a Pit Bull Terrier or its crosses into the country/i,
        );
        const tableOfContents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(directAnswer.compareDocumentPosition(tableOfContents) & Node.DOCUMENT_POSITION_FOLLOWING)
            .toBeTruthy();

        expect(screen.getByRole('heading', {
            level: 2,
            name: "1. Ask about your dog and your destination",
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '2. Match your origin to the animal-health route',
        })).toBeTruthy();
        expect(screen.getByText('EU country or Northern Ireland')).toBeTruthy();
        expect(screen.getByText('Great Britain')).toBeTruthy();
        expect(screen.getByText('United States')).toBeTruthy();
        expect(screen.getByText('Other non-EU country')).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '3. Check every transit country and carrier separately',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '4. Check the written reply against your plans',
        })).toBeTruthy();

        expect(screen.getByRole('link', { name: 'Federal import restriction law' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/hundverbreinfg/__2.html');
        expect(screen.getByRole('link', { name: 'Federal exceptions regulation' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/hundverbreinfvo/__2.html');
        expect(screen.getByRole('link', { name: 'German Customs breed guidance' }).getAttribute('href'))
            .toBe('https://www.zoll.de/DE/Privatpersonen/Reisen/Rueckkehr-aus-einem-Nicht-EU-Staat/Einschraenkungen/Gefaehrliche-Hunde/gefaehrliche_hunde.html');
        expect(screen.getByRole('link', { name: 'EU pet travel rules' }).getAttribute('href'))
            .toBe('https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm');
        expect(screen.getByRole('link', { name: 'Great Britain animal health certificate' }).getAttribute('href'))
            .toBe('https://www.gov.uk/taking-your-pet-abroad/getting-an-animal-health-certificate');
        expect(screen.getByRole('link', { name: 'USDA Germany pet travel steps' }).getAttribute('href'))
            .toBe('https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-germany');
        expect(screen.getByRole('link', { name: 'EU travellers’ points of entry' }).getAttribute('href'))
            .toBe('https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travellers-points-entry_en');
        expect(screen.getByRole('link', { name: 'Germany pet entry checklist' }).getAttribute('href'))
            .toBe('/blog/moving-to-germany-with-pet');
        expect(screen.getByRole('link', { name: 'German breed rules explained' }).getAttribute('href'))
            .toBe('/blog/breed-restrictions-germany');

        const pageText = document.body.textContent ?? '';
        expect(pageText).toMatch(/four-week visitor exception cannot cover a permanent move/i);
        expect(pageText).toMatch(/airline acceptance does not make the import legal/i);
        expect(pageText).toMatch(/do not book non-refundable transport/i);
        expect(pageText).toMatch(/Rottweiler.*outside the four named breeds.*destination state/is);

        const articleSchema = getArticleSchema();
        expect(articleSchema.datePublished).toBe('2026-09-10');
        expect(articleSchema.dateModified).toBe('2026-12-31');
        expect(getStructuredData('FAQPage').mainEntity).toHaveLength(5);
    });

    it('compares restricted-dog law checks for Germany, the UK and the US', async () => {
        renderPage(<RestrictedDogLawsByCountry />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Restricted Dog Laws by Country | Germany, UK and US',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Compare German import restrictions, UK dog types and US entry checks. Find the authority to ask about your destination and any stop on the way.',
        );
        expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
            'https://englishspeakinggermany.online/blog/restricted-dog-laws-by-country',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Restricted Dog Laws by Country',
        })).toBeTruthy();
        expect(screen.getByText(/Choose where your dog will enter/i)).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '2. What happens at a stopover?',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '3. Germany: federal import law plus state keeping rules',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '4. Great Britain: banned types and exemption evidence',
        })).toBeTruthy();
        expect(screen.getByText(/Northern Ireland follows separate guidance/i)).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '5. United States: health entry plus state and local checks',
        })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'UK banned-dog rules' }).getAttribute('href'))
            .toBe('https://www.gov.uk/control-dog-public/banned-dogs');
        expect(screen.getByRole('link', { name: 'UK pet-entry steps' }).getAttribute('href'))
            .toBe('https://www.gov.uk/bring-pet-to-great-britain');
        expect(screen.getByRole('link', { name: 'Northern Ireland pet travel guidance' }).getAttribute('href'))
            .toBe('https://www.gov.uk/taking-your-pet-abroad/travelling-to-northern-ireland');
        expect(screen.getByRole('link', { name: 'CDC dog-entry requirements' }).getAttribute('href'))
            .toBe('https://www.cdc.gov/importation/dogs/index.html');
        expect(screen.getByRole('link', { name: 'USDA travel from the US to Germany' }).getAttribute('href'))
            .toBe('https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-germany');
        expect(screen.getByRole('link', { name: 'Germany federal import law' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/hundverbreinfg/__2.html');
        expect(screen.getByRole('link', { name: 'Germany restricted-dog relocation checklist' }).getAttribute('href'))
            .toBe('/blog/moving-to-germany-with-restricted-dog');

        const directAnswer = screen.getByText(/Choose where your dog will enter/i);
        const tableOfContents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(directAnswer.compareDocumentPosition(tableOfContents) & Node.DOCUMENT_POSITION_FOLLOWING)
            .toBeTruthy();
        expect(screen.getByText('Country guidance checked 31 December 2026')).toBeTruthy();

        const pageText = document.body.textContent ?? '';
        expect(pageText).toMatch(/XL Bully/i);
        expect(pageText).toMatch(/CDC.*health.*microchip.*documentation/is);
        expect(pageText).toMatch(/state or local rules/i);
        expect(pageText).not.toMatch(/all pit bulls are legal in the United States/i);

        const articleSchema = getArticleSchema();
        expect(articleSchema.datePublished).toBe('2026-09-10');
        expect(articleSchema.dateModified).toBe('2026-12-31');
        expect(getStructuredData('FAQPage').mainEntity).toHaveLength(4);
    });

    it('separates the current EU, listed-country and titration routes for moving pets', async () => {
        renderPage(<MovingWithPetChecklist />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Moving to Germany With a Dog or Cat: Entry Rules',
            );
        });

        expect(screen.getByText('Pet Entry Guide')).toBeTruthy();
        expect(screen.getByText('Entry documents and travel rules checked 31 December 2026')).toBeTruthy();
        expect(getMetaContent('description')).toBe(
            'Bringing a dog or cat to Germany? Check microchip and rabies timing, EU passport or health certificate, blood-test rules, owner travel and breed restrictions.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Moving to Germany With a Dog or Cat: Entry Rules',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: '1. Start with the country your journey begins in',
        })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Restricted-dog relocation checklist' }).getAttribute('href'))
            .toBe('/blog/moving-to-germany-with-restricted-dog');
        expect(screen.getByRole('link', { name: 'Compare restricted-dog laws by country' }).getAttribute('href'))
            .toBe('/blog/restricted-dog-laws-by-country');
        expect(screen.getByText('EU country or Northern Ireland')).toBeTruthy();
        expect(screen.getByText('Listed non-EU country or territory')).toBeTruthy();
        expect(screen.getByText('Other non-EU country or territory')).toBeTruthy();

        expect(screen.getByRole('link', { name: 'Official EU pet travel rules' }).getAttribute('href'))
            .toBe('https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm');
        expect(screen.getByRole('link', { name: 'European Commission non-EU entry guide' }).getAttribute('href'))
            .toBe('https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/bringing-pet-eu-non-eu-country_en');
        expect(screen.getByRole('link', { name: 'Official non-EU country list' }).getAttribute('href'))
            .toBe('https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/listing-territories-and-non-eu-countries_en');
        expect(screen.getByRole('link', { name: 'German federal entry guidance' }).getAttribute('href'))
            .toBe('https://www.bmel.de/EN/topics/animals/pets-and-zoo-animals/pets-entry-regulation.html');
        expect(screen.getByRole('link', { name: 'Germany breed-restriction guide' }).getAttribute('href'))
            .toBe('/blog/breed-restrictions-germany');
        expect(screen.getByRole('link', {
            name: 'Pet-friendly apartments in Berlin guide',
        }).getAttribute('href')).toBe('/blog/pet-friendly-apartments-germany');

        const articleText = document.body.textContent ?? '';
        expect(articleText).toMatch(/Germany does not accept a young dog, cat or ferret that is not yet fully protected against rabies/i);
        expect(articleText).toMatch(/For a certificate issued now, use the current model/i);
        expect(articleText).toMatch(/does not automatically make the movement commercial/i);
        expect(articleText).not.toMatch(/This waiting period is non-negotiable/i);
        expect(articleText).not.toMatch(/Arrive even one day early/i);
        expect(articleText).not.toMatch(/usually means pets cannot enter Germany until they are around 7 months/i);
        expect(articleText).not.toMatch(/officials? government veterinarian \\(USDA in the US, CFIA in Canada, APHA in the UK\\)/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('aligns the moving-pet discovery card with the current entry guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', {
            name: /Moving to Germany With a Dog or Cat/i,
        });
        expect(guideLink.getAttribute('href')).toBe('/blog/moving-to-germany-with-pet');
        expect(screen.getByText(
            'Choose the correct EU or non-EU route, then check microchip, rabies, certificate, owner-travel and breed requirements.',
        )).toBeTruthy();
    });

    it('answers the Bürgeramt question first and directs outdoor-cat owners to the applicable register', async () => {
        renderPage(<CatRegistrationGermany />);
        expect(screen.getByText(/You do not list your cat/).compareDocumentPosition(
            screen.getByRole('navigation', {name: 'Table of Contents'})
        ) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        const cityForm = screen.getByRole('link', {name: 'Düsseldorf outdoor-cat registration form'});
        expect(cityForm.getAttribute('href')).toBe('https://www.duesseldorf.de/formulare/anmeldung-einer-freigaenger-katze');
        expect(screen.getByText(/Frankfurt am Main/, {selector: 'strong'}).parentElement?.textContent)
            .toMatch(/five months.*tattoo or microchip/i);
        expect(screen.getByRole('link', { name: 'What to ask at the microchip appointment' }).getAttribute('href'))
            .toBe('/blog/cat-microchipping-germany#what-it-involves');
        expect(screen.getByRole('link', {name: 'Register with FINDEFIX'}).getAttribute('href'))
            .toBe('https://www.findefix.com/haustier-online-registrieren/');
        expect(screen.getByRole('link', {name: 'Register with TASSO'}).getAttribute('href'))
            .toBe('https://www.tasso.net/Tierregister/Tier-registrieren');
        await waitFor(() => expect(getArticleSchema()?.dateModified).toBe('2026-12-06'));
    });

    it('targets cat microchipping intent with current city rules and official sources', async () => {
        renderPage(<CatMicrochippingGermany />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Cat Microchipping in Germany: What to Ask the Vet',
            );
        });

        expect(getMetaContent('description')).toBe(
            'What to ask a German vet about scanning or fitting a microchip, how to check the registry record and which documents to bring for EU travel.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Cat Microchipping in Germany: What to Ask the Vet',
        })).toBeTruthy();
        expect(screen.getByRole('link', {name: 'Check the registration rule where you live'}).getAttribute('href'))
            .toBe('/blog/cat-registration-germany#city-rules');
        const scanFirst = screen.getByText(/scan your cat/i);
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
        const cover = screen.getByRole('img', { name: 'A ginger tabby sitting beside a teal microchip reader.' });
        const appointment = screen.getByRole('heading', { name: 'What should I ask at the appointment?' });
        expect(scanFirst.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(appointment) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('cat-microchipping-ginger-tabby-reader-480.webp 480w');
        expect(document.body.textContent).not.toContain('German Kennel Club');
        expect(screen.getByRole('link', { name: 'Federal cat-protection law' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/tierschg/__13b.html');
        expect(screen.getByRole('link', { name: 'Official Berlin cat rules' }).getAttribute('href'))
            .toBe('https://www.berlin.de/sen/verbraucherschutz/aufgaben/tierschutz/katzenschutzverordnung/artikel.1206331.php');
        expect(screen.getByRole('link', { name: 'Official Hamburg cat rules' }).getAttribute('href'))
            .toBe('https://www.hamburg.de/go/katzenschutzverordnung');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Berlin' }).getAttribute('href'))
            .toBe('/vets/berlin');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Hamburg' }).getAttribute('href'))
            .toBe('/vets/hamburg');

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-05-19');
        expect(schema.dateModified).toBe('2026-12-06');
    });

    it('separates German dog etiquette from federal, state and local dog rules', async () => {
        renderPage(<GermanDogEtiquette />);

        await waitFor(() => {
            expect(document.title).toBe(
                'German Dog Etiquette: Leash Rules & Phrases',
            );
        });

        expect(getMetaContent('description')).toBe(
            "Learn how to ask 'Can I pet your dog?' in German, plus current leash, off-leash, certificate, waste and venue rules for dog owners in Germany.",
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'German Dog Etiquette: Leash Rules and Useful Phrases',
        })).toBeTruthy();
        expect(screen.getAllByText('Darf ich Ihren Hund streicheln?')).toHaveLength(2);
        expect(screen.getByText(/Germany does not have one nationwide public-space leash rule/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Federal dog-welfare requirements' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/tierschhuv/__2.html');
        expect(screen.getByRole('link', { name: 'Official Berlin dog-law FAQ' }).getAttribute('href'))
            .toBe('https://www.berlin.de/sen/verbraucherschutz/aufgaben/hundehaltung/artikel.1485419.php');
        expect(screen.getByRole('link', { name: 'Official Hamburg leash guidance' }).getAttribute('href'))
            .toBe('https://www.hamburg.de/politik-und-verwaltung/behoerden/bjv/themen/verbraucherschutz/tiere/hundegesetz/anleinpflicht-89206');
        expect(screen.getByRole('link', { name: 'Official Lower Saxony dog-law guidance' }).getAttribute('href'))
            .toBe('https://www.ml.niedersachsen.de/startseite/themen/tiergesundheit_tierschutz/tierschutz_allgemein/informationen-zum-hundegesetz-93854.html');
        expect(screen.getByRole('link', { name: 'Check German breed restrictions' }).getAttribute('href'))
            .toBe('/blog/breed-restrictions-germany');
        expect(screen.getByRole('link', { name: 'Find an English-speaking vet' }).getAttribute('href'))
            .toBe('/');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/check the current rule for the exact place/i);
        expect(articleText).toMatch(/venue decides whether pet dogs may enter/i);
        expect(articleText).not.toMatch(/regardless of the state, leashes are typically mandatory/i);
        expect(articleText).not.toMatch(/Fine for ignoring: €20/i);
        expect(articleText).not.toMatch(/Beer Gardens\\s*ALWAYS/i);
        expect(articleText).not.toMatch(/Expect a bowl of water to arrive before your drink does/i);
        expect(articleText).not.toMatch(/Dogs must be leashed in all public spaces unless/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('aligns the dog-etiquette discovery card with the verified guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', {
            name: /German Dog Etiquette and Useful Phrases/i,
        });
        expect(guideLink.getAttribute('href')).toBe('/blog/german-dog-etiquette-rules');
        expect(screen.getByText(
            'How to greet dogs politely, read local leash signs, compare Berlin, Hamburg and Lower Saxony rules, and ask before entering venues.',
        )).toBeTruthy();
    });

    it('keeps assistance dogs out of the Munich pet fare and muzzle example on the first screen', () => {
        renderPage(<PublicTransportMunich />);
        const lead = document.querySelector('p.guide-note.text-xl')?.textContent;
        expect(lead).toMatch(/both are pets on leads/i);
        expect(lead).toMatch(/guide dogs and disability assistance dogs travel free and are exempt from the muzzle rule/i);
    });

    it('prices a second Munich dog and distinguishes the regional train rule', async () => {
        renderPage(<PublicTransportMunich />);
        expect(document.querySelector('p.guide-note')?.textContent).toMatch(/two dogs.*€2\.10.*regional train.*muzzle/i);
        expect(screen.getByRole('table').textContent).toMatch(/child single.*€2\.10.*small dog.*suitable/i);
        expect(document.body.textContent).toMatch(/€1\.95.*digital Streifenkarte/i);
        expect(document.body.textContent).not.toMatch(/child fare for the zones/i);
        expect(document.body.textContent).toMatch(/guide dogs.*assistance dogs.*exempt/i);
        for (const page of [21, 66]) {
            expect(document.querySelector(`a[href="https://www.mvv-muenchen.de/fileadmin/mediapool/downloads/tickets/tarif/261126_MVV-Gemeinschaftstarif_2027_Bek_1_Neuausgabe.pdf#page=${page}"]`)).toBeTruthy();
        }
        expect(document.querySelector('a[href="/blog/german-dog-etiquette-rules#phrases"]')).toBeTruthy();
        await waitFor(() => expect(getStructuredData('FAQPage')?.mainEntity[1].acceptedAnswer.text)
            .toMatch(/regional train.*outside.*carrier.*short lead.*muzzle/i));
    });

    it('publishes the current MVV dog rules without unsupported local advice', async () => {
        renderPage(<PublicTransportMunich />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Dogs on Munich Public Transport: MVV Tickets and Rules',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Taking two dogs on the Munich U-Bahn? Check the MVV child fare for a second dog, the regional train muzzle rule and the exceptions on MVV FLEX.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Dogs on Munich Public Transport: MVV Tickets and Rules',
        })).toBeTruthy();
        expect(screen.getByText(/one dog travels free when you have a valid MVV ticket or Deutschlandticket/i))
            .toBeTruthy();
        expect(screen.getByText(/each additional dog on a lead needs a child ticket/i))
            .toBeTruthy();
        expect(screen.getByText(/dogs must be kept on a lead/i)).toBeTruthy();
        expect(screen.getByText(/muzzle if there is a risk to passengers/i)).toBeTruthy();
        expect(screen.getByText(/MVV FLEX.*dogs are generally not permitted/i)).toBeTruthy();

        expect(screen.getByRole('link', { name: 'Official MVV dog carriage rules' }).getAttribute('href'))
            .toBe('https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/all-about-tickets/tariff-structure/carry-on-baggage-rules/');
        expect(screen.getByRole('link', { name: 'Official MVV fare conditions' }).getAttribute('href'))
            .toBe('https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/all-about-tickets/tariff-structure/conditions-of-carriage-and-fare-rules/');
        expect(screen.getByRole('link', { name: 'Official MVV FLEX dog rules' }).getAttribute('href'))
            .toBe('https://www.mvv-muenchen.de/en/vernetzte-mobilitaet/on-demand-services-ods/flex-line-1/');
        expect(screen.getByRole('link', { name: 'Deutsche Bahn dog travel rules' }).getAttribute('href'))
            .toBe('https://www.bahn.de/angebot/zusatzticket/hund');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Munich' }).getAttribute('href'))
            .toBe('/vets/munich');

        expect(screen.queryByText(/large dogs.*generally expected to wear muzzles/i)).toBeNull();
        expect(screen.queryByText(/rush hour.*inspectors may ask/i)).toBeNull();
        expect(screen.queryByText(/IsarCard perk/i)).toBeNull();
        expect(screen.queryByText(/MVV Bergbus allows dogs/i)).toBeNull();

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2027-01-01');
    });

    it('keeps the Munich transport discovery card aligned with the verified guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Dogs on Munich Public Transport/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/public-transport-with-dogs-munich');
        expect(screen.getByText(
            'Taking two dogs on the U-Bahn? See what the second dog costs and what changes on a regional train or MVV FLEX.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/muzzle gray zone/i);
        expect(guideLink.textContent).not.toMatch(/Germany's financial hub/i);
    });

    it('answers dog-food search intent with evidence-based selection guidance', async () => {
        renderPage(<PetFoodGermany />);

        await waitFor(() => {
            expect(document.title).toBe('Best Dog Food in Germany: How to Compare Labels and Prices');
        });

        expect(getMetaContent('description')).toBe(
            'Find the best dog food in Germany for your dog: compare complete-food labels, dry and wet formats, prices, manufacturer checks and raw-diet risks.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Best Dog Food in Germany: How to Compare Labels and Prices',
        })).toBeTruthy();
        expect(screen.getByText('Food labels and shopping examples checked 31 December 2026', { exact: false })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: 'Choose Dog Food in 60 Seconds',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 3,
            name: 'Value check: compare daily feeding cost',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 3,
            name: 'Germany shopping checklist',
        })).toBeTruthy();
        expect(screen.getByRole('heading', {
            level: 2,
            name: 'Practical pet updates for Germany',
        })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'vet-cost guide' }).getAttribute('href'))
            .toBe('/blog/vet-costs-germany');
        const directAnswer = screen.getByText(/There is no single best dog food or best format/i);
        const tableOfContents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect((directAnswer.compareDocumentPosition(tableOfContents)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/Alleinfuttermittel.*complete food/i);
        expect(articleText).toMatch(/Ergänzungsfuttermittel.*complementary food/i);
        expect(articleText).toMatch(/ingredient list alone does not determine/i);
        expect(articleText).toMatch(/no single best format/i);
        expect(articleText).toMatch(/no evidence of health benefits/i);
        expect(articleText).toMatch(/not independently laboratory-tested/i);
        expect(articleText).toMatch(/pack price.*number of days the pack lasts/i);

        expect(document.getElementById('labels')).toBeTruthy();
        expect(document.getElementById('types')).toBeTruthy();
        expect(document.getElementById('how-to-choose')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'How we review guides' }).getAttribute('href'))
            .toBe('/quality-promise');

        expect(screen.getByRole('link', { name: 'EU pet-food labelling regulation' }).getAttribute('href'))
            .toBe('https://eur-lex.europa.eu/eli/reg/2009/767/oj/eng');
        expect(screen.getByRole('link', { name: 'FEDIAF 2025 nutritional guidelines' }).getAttribute('href'))
            .toBe('https://europeanpetfood.org/self-regulation/nutritional-guidelines/');
        expect(screen.getByRole('link', { name: 'WSAVA pet-food selection checklist' }).getAttribute('href'))
            .toBe('https://wsava.org/wp-content/uploads/2021/04/Selecting-a-pet-food-for-your-pet-updated-2021_WSAVA-Global-Nutrition-Toolkit.pdf');
        expect(screen.getByRole('link', { name: 'WSAVA raw-diet guidance' }).getAttribute('href'))
            .toBe('https://wsava.org/wp-content/uploads/2021/04/Raw-Meat-Based-Diets-for-Pets_WSAVA-Global-Nutrition-Toolkit.pdf');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Germany' }).getAttribute('href'))
            .toBe('/');

        const dinnerForDogs = screen.getByRole('link', {
            name: 'Check Dinner for Dogs details (affiliate link)',
        });
        expectAwinPlacement(dinnerForDogs, '11945', 'dog_food_dinner_for_dogs');
        expect(new URL(dinnerForDogs.getAttribute('href') || '').searchParams.get('ued'))
            .toBe('https://www.dinner-for-dogs.com');
        const zooplus = screen.getByRole('link', {
            name: 'Compare complete dog food at Zooplus (affiliate link)',
        });
        expectAwinPlacement(zooplus, '11330', 'dog_food_where_to_buy');

        const midArticleCallout = screen.getByRole('region', {
            name: 'Sponsored dog-food option',
        });
        expect(within(midArticleCallout).getByText(/advertising link/i)).toBeTruthy();
        const midArticleZooplus = within(midArticleCallout).getByRole('link', {
            name: 'Review Zooplus dog-food options',
        });
        expectAwinPlacement(midArticleZooplus, '11330', 'dog_food_mid_article');
        expect(
            (midArticleCallout.compareDocumentPosition(
                screen.getByRole('heading', { level: 2, name: '3. Ask Who Formulates and Tests the Food' }),
            )) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();

        expect(articleText).not.toMatch(/good for the teeth/i);
        expect(articleText).not.toMatch(/Germany is a European leader in BARF/i);
        expect(articleText).not.toMatch(/named meat as the first ingredient/i);
        expect(articleText).not.toMatch(/often show visible improvements/i);
        expect(articleText).not.toMatch(/fed more than 2 million dogs/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('keeps the dog-food discovery card aligned with the refreshed guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Best Dog Food in Germany/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/best-dog-food-germany');
        expect(screen.getByText(
            'How to compare complete foods, German label terms, dry and wet formats, raw-diet risks and manufacturer quality checks.',
        )).toBeTruthy();
    });

    it('answers cat-food search intent without unsupported format or ingredient claims', async () => {
        renderPage(<CatFoodGermany />);

        await waitFor(() => {
            expect(document.title).toBe('Best Cat Food in Germany: Wet vs Dry and Food Labels');
        });

        expect(getMetaContent('description')).toBe(
            'Best cat food in Germany? Compare complete-food labels, wet vs dry formats, kitten needs, taurine and quality checks.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Best Cat Food in Germany: Wet vs Dry and Food Labels',
        })).toBeTruthy();
        expect(screen.getByText('Food labels and shopping examples checked 31 December 2026', { exact: false })).toBeTruthy();
        const catNewsletter = screen.getByRole('heading', { name: 'Practical pet updates for Germany' });
        const catContents = screen.getByRole('navigation', { name: /table of contents/i });
        expect(catNewsletter).toBeTruthy();
        expect(catNewsletter.compareDocumentPosition(catContents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/Alleinfuttermittel.*complete food/i);
        expect(articleText).toMatch(/Ergänzungsfuttermittel.*complementary food/i);
        expect(articleText).toMatch(/both wet and dry foods can be nutritionally complete/i);
        expect(articleText).toMatch(/complete diets must provide enough taurine/i);
        expect(articleText).toMatch(/ingredient list alone does not determine/i);
        expect(articleText).toMatch(/urethral obstruction is a medical emergency/i);
        expect(articleText).toMatch(/not independently laboratory-tested/i);

        expect(screen.getByRole('link', { name: 'EU pet-food labelling regulation for cats' }).getAttribute('href'))
            .toBe('https://eur-lex.europa.eu/eli/reg/2009/767/oj/eng');
        expect(screen.getByRole('link', { name: 'FEDIAF 2025 cat nutrition guidelines' }).getAttribute('href'))
            .toBe('https://europeanpetfood.org/self-regulation/nutritional-guidelines/');
        expect(screen.getByRole('link', { name: 'WSAVA cat-food selection checklist' }).getAttribute('href'))
            .toBe('https://wsava.org/wp-content/uploads/2021/04/Selecting-a-pet-food-for-your-pet-updated-2021_WSAVA-Global-Nutrition-Toolkit.pdf');
        expect(screen.getByRole('link', { name: 'Cornell cat-feeding guidance' }).getAttribute('href'))
            .toBe('https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feeding-your-cat');
        expect(screen.getByRole('link', { name: 'Cornell feline urinary guidance' }).getAttribute('href'))
            .toBe('https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-lower-urinary-tract-disease');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Germany for cat nutrition advice' }).getAttribute('href'))
            .toBe('/');

        const zooplus = screen.getByRole('link', { name: 'Zooplus cat-food affiliate link' });
        expectAwinPlacement(zooplus, '11330', 'cat_food_where_to_buy');

        const midArticleCallout = screen.getByRole('region', {
            name: 'Sponsored cat-food option',
        });
        expect(within(midArticleCallout).getByText(/advertising link/i)).toBeTruthy();
        const midArticleZooplus = within(midArticleCallout).getByRole('link', {
            name: 'Review Zooplus cat-food options',
        });
        expectAwinPlacement(midArticleZooplus, '11330', 'cat_food_mid_article');
        expect(
            (midArticleCallout.compareDocumentPosition(
                screen.getByRole('heading', { level: 2, name: '4. Choose the Correct Life Stage' }),
            )) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();

        expect(articleText).not.toMatch(/wet food is generally better/i);
        expect(articleText).not.toMatch(/recommended staple for most cats/i);
        expect(articleText).not.toMatch(/named meat as the first ingredient/i);
        expect(articleText).not.toMatch(/dry-only diet raises the risk/i);
        expect(articleText).not.toMatch(/skip foods that lead with grains/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-06-23');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('keeps the cat-food discovery card aligned with the refreshed guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Best Cat Food in Germany/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/best-cat-food-germany');
        expect(screen.getByText(
            'How to compare complete foods, wet and dry formats, taurine needs, kitten nutrition and manufacturer quality checks.',
        )).toBeTruthy();
    });

    it('publishes risk-based tick guidance without unsafe product or timing claims', async () => {
        renderPage(<TickSeasonGermanyPets />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Tick Season in Germany: Protecting Dogs and Cats',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Learn when ticks are active in Germany, how to check and remove them safely, choose species-appropriate prevention, and recognize warning signs in pets.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Tick Season in Germany: Protecting Dogs and Cats',
        })).toBeTruthy();
        const introduction = screen.getByText(/^This guide follows German and European veterinary parasite guidance/i);
        const cover = screen.getByRole('img', { name: 'A fawn whippet beside a coral tick-removal hook.' });
        const firstSection = screen.getByRole('heading', { name: /When and Where Ticks Are Active/i });
        expect(introduction.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(firstSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('tick-season-whippet-hook-480.webp 480w');

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/no single nationwide tick season/i);
        expect(articleText).toMatch(/risk varies with weather, region, habitat, travel, and the individual animal/i);
        expect(articleText).toMatch(/inspect.*after outdoor exposure/i);
        expect(articleText).toMatch(/remove visible ticks as soon as possible/i);
        expect(articleText).toMatch(/do not use oil, alcohol, or ether/i);
        expect(articleText).toMatch(/only a product authorised for the animal species/i);
        expect(articleText).toMatch(/never combine or layer parasite products unless/i);
        expect(articleText).toMatch(/permethrin.*severe.*poisoning.*cats/i);
        expect(articleText).toMatch(/RKI.*human TBE risk.*not.*pet tick-density map/i);
        expect(articleText).toMatch(/transmission timing varies by pathogen/i);

        expect(screen.getByRole('link', { name: 'ESCCAP Germany ectoparasite guideline' }).getAttribute('href'))
            .toBe('https://www.esccap.de/empfehlung/neue-ektoparasiten/');
        expect(screen.getByRole('link', { name: 'German BVL tick-product safety warning' }).getAttribute('href'))
            .toBe('https://www.bvl.bund.de/SharedDocs/Pressemitteilungen/05_tierarzneimittel/2021/2021_04_09_PI_Auwaldzecke.html?nn=10418114');
        expect(screen.getByRole('link', { name: 'ESCCAP vector-borne disease guideline' }).getAttribute('href'))
            .toBe('https://www.esccap.de/empfehlung/vbds/');
        expect(screen.getByRole('link', { name: 'RKI 2026 human TBE risk areas' }).getAttribute('href'))
            .toBe('https://edoc.rki.de/handle/176904/13432');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Germany for tick prevention' }).getAttribute('href'))
            .toBe('/');

        expect(articleText).not.toMatch(/one of the most tick-intensive countries/i);
        expect(articleText).not.toMatch(/March through November/i);
        expect(articleText).not.toMatch(/7 to 8°C/i);
        expect(articleText).not.toMatch(/year-round prevention is increasingly the standard recommendation/i);
        expect(articleText).not.toMatch(/prescription products.*stronger and safer/i);
        expect(articleText).not.toMatch(/Frontline|Advantix|NexGard|Bravecto|Simparica|Seresto/i);
        expect(articleText).not.toMatch(/best used as a supplement to spot-ons or pills/i);
        expect(articleText).not.toMatch(/Lyme disease transmission typically requires.*24 to 48 hours/i);
        expect(articleText).not.toMatch(/Do not:.*Twist/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-05-26');
        expect(schema.dateModified).toBe('2026-07-23');
    });

    it('keeps the tick-season discovery card aligned with the verified guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Tick Season in Germany/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/tick-season-germany-pets');
        expect(screen.getByText(
            'When ticks are active, how to check and remove them safely, species-specific prevention and urgent warning signs.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/highest tick burdens/i);
    });

    it('distinguishes scheduled KVB services from a VRS shared taxi before the cover', async () => {
        renderPage(<PublicTransportCologne />);
        expect(document.querySelector('p.guide-note')?.textContent).toMatch(/scheduled.*AST.*pet dogs/i);
        expect(document.body.textContent).toMatch(/Anruf-Sammel-Taxi.*guide dogs.*blind/i);
        expect(document.body.textContent).not.toMatch(/free on KVB and throughout the VRS/i);
        expect(document.querySelector('a[href="https://www.vrs.de/tickets/ticketwissen/mitnahmeregeln-und-services"]')).toBeTruthy();
        expect(document.querySelector('a[href="/blog/german-dog-etiquette-rules#phrases"]')).toBeTruthy();
        await waitFor(() => expect(JSON.stringify(getStructuredData('FAQPage')?.mainEntity))
            .toMatch(/AST.*pet dogs/i));
    });

    it('publishes the current KVB and VRS dog rules without false ticket or muzzle advice', async () => {
        renderPage(<PublicTransportCologne />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Dogs on Cologne Public Transport: KVB and VRS Rules',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Dogs ride free on scheduled KVB buses and Stadtbahn trains in Cologne. Check the VRS shared taxi exception, short leash rules and when a muzzle is required.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Dogs on Cologne Public Transport: KVB and VRS Rules',
        })).toBeTruthy();

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/dogs travel free.*KVB.*VRS/i);
        expect(articleText).toMatch(/no separate dog ticket/i);
        expect(articleText).toMatch(/no automatic right to take an animal/i);
        expect(articleText).toMatch(/short leash.*suitable person/i);
        expect(articleText).toMatch(/muzzle.*dog.*could endanger other passengers/i);
        expect(articleText).toMatch(/size alone does not create a KVB muzzle requirement/i);
        expect(articleText).toMatch(/dangerous dogs and dogs of specified breeds.*official exemption/i);
        expect(articleText).toMatch(/dogs must not occupy seats/i);
        expect(articleText).toMatch(/other animals.*suitable containers/i);
        expect(articleText).toMatch(/assistance dogs.*always admitted/i);
        expect(articleText).toMatch(/outside NRW.*local rules may differ/i);

        expect(screen.getByRole('link', { name: 'Official KVB dog-travel FAQ' }).getAttribute('href'))
            .toBe('https://www.kvb.koeln/tickets/faq.html');
        expect(screen.getByRole('link', { name: 'Official NRW transport conditions effective July 2026' }).getAttribute('href'))
            .toBe('https://www.vrs.de/fileadmin/01_Tickets/Downloads_und_Informationen/NRW_Befoerderungsbedingungen_01072026.pdf');
        expect(screen.getByRole('link', { name: 'Official VRS tariff information' }).getAttribute('href'))
            .toBe('https://www.vrs.de/tickets/tarifbestimmungen-rheinlandtarif');
        expect(screen.getByRole('link', { name: 'Official Cologne dog and muzzle rules' }).getAttribute('href'))
            .toBe('https://www.stadt-koeln.de/leben-in-koeln/umwelt-tiere/74472/index.html');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Cologne' }).getAttribute('href'))
            .toBe('/vets/cologne');

        expect(articleText).not.toMatch(/dogs need a Kinderticket or Kurzstrecke ticket/i);
        expect(articleText).not.toMatch(/standard dog ticket/i);
        expect(articleText).not.toMatch(/muzzle required for large and restricted breeds/i);
        expect(articleText).not.toMatch(/inspectors rarely enforce/i);
        expect(articleText).not.toMatch(/inspectors tend to be fussier/i);
        expect(articleText).not.toMatch(/fine for travelling without a valid dog ticket/i);
        expect(articleText).not.toMatch(/Kurzstrecke ticket is €2\.20/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-05-05');
        expect(schema.dateModified).toBe('2027-01-01');
    });

    it('keeps the Cologne transport discovery card aligned with the current rules', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Dogs on Cologne Public Transport/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/public-transport-with-dogs-cologne');
        expect(screen.getByText(
            'Check which KVB journeys are free for your dog and how to spot a shared taxi connection that excludes pets.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/peak hour tips/i);
    });

    it('keeps the insurance summary ahead of the responsive cover', () => {
        renderPage(<PetInsuranceGermany />);

        const summary = screen.getByText(/Your cat needs a scan/i, { selector: 'p.cost-lead' });
        const cover = screen.getByRole('img', { name: 'A ginger cat sits beneath a sage-green umbrella.' });
        const example = screen.getByRole('heading', { name: 'How much of the bill would you get back?', exact: true });

        expect(summary.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(example) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('pet-insurance-cat-umbrella-480.webp 480w');
        expect(cover.getAttribute('loading')).toBe('lazy');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('publishes a sourced dog and cat insurance comparison without invented prices or rankings', async () => {
        renderPage(<PetInsuranceGermany />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Pet Health Insurance in Germany: Vet Bills and Surgery',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Compare pet health and surgery insurance for dogs and cats in Germany. See how GOT limits, exclusions and deductibles affect what you pay at the vet.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'Pet Health Insurance in Germany: Vet Bills and Surgery',
        })).toBeTruthy();
        expect(screen.getByText(/Updated 31 December 2026/i)).toBeTruthy();

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/Your cat needs a scan.*surgery.*premium/i);
        const answer = screen.getByText(/Your cat needs a scan/i);
        const tableOfContents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(answer.compareDocumentPosition(tableOfContents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(articleText).toMatch(/dog liability insurance.*separate.*pet health insurance/i);
        expect(articleText).toMatch(/check the rules for your state.*Dog liability insurance guide/i);
        expect(articleText).toMatch(/health insurance.*optional/i);
        expect(articleText).toMatch(/cats.*usually covered.*private liability/i);
        expect(articleText).toMatch(/OP-only.*fuller health/i);
        expect(articleText).toMatch(/pre-existing conditions.*waiting periods.*age limits/i);
        expect(articleText).toMatch(/GOT fee rate affects reimbursement.*[eE]mergency/i);
        expect(articleText).toMatch(/annual limit.*deductible/i);
        expect(articleText).toMatch(/insurer.*cancel.*after a claim/i);
        expect(articleText).toMatch(/no universal best policy/i);
        expect(articleText).toMatch(/not independently audited.*policy wording.*claim outcomes/i);

        expect(screen.queryByRole('link', { name: 'German Civil Code section 833' })).toBeNull();
        expect(screen.getAllByRole('link', { name: 'Verbraucherzentrale pet health insurance guide' })
            .some((link) => link.getAttribute('href') === 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/krankenversicherungen-fuer-haustiere-sinnvoll-oder-ueberfluessig-10781'))
            .toBe(true);
        expect(screen.getAllByRole('link', { name: 'Official German veterinary fee regulation' })
            .some((link) => link.getAttribute('href') === 'https://www.gesetze-im-internet.de/got_2022/'))
            .toBe(true);
        expect(screen.getByRole('link', { name: 'Dog liability insurance guide' }).getAttribute('href'))
            .toBe('/blog/dog-liability-insurance-germany');
        expect(screen.getByRole('link', { name: 'German vet costs and GOT guide' }).getAttribute('href'))
            .toBe('/blog/vet-costs-germany');
        expect(screen.getByRole('link', { name: 'Read the vet-cost guide' }).getAttribute('href'))
            .toBe('/blog/vet-costs-germany');
        expect(screen.getByRole('link', { name: 'Review dog liability rules' }).getAttribute('href'))
            .toBe('/blog/dog-liability-insurance-germany');
        expect(screen.getByRole('link', { name: 'Browse the Germany vet directory' }).getAttribute('href'))
            .toBe('/');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Germany' }).getAttribute('href'))
            .toBe('/');

        expect(screen.getByRole('heading', { level: 2, name: 'Frequently asked questions' }).id).toBe('faq');
        expect(screen.getByRole('region', { name: 'GOT reimbursement comparison' })).toBeTruthy();
        const breadcrumb = getStructuredData('BreadcrumbList');
        expect(breadcrumb.itemListElement).toEqual([
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishspeakinggermany.online/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://englishspeakinggermany.online/blog' },
            { '@type': 'ListItem', position: 3, name: 'Pet health insurance in Germany', item: 'https://englishspeakinggermany.online/blog/pet-insurance-germany' },
        ]);

        const midArticleCallout = screen.getByRole('region', {
            name: 'Sponsored pet-insurance option',
        });
        expect(within(midArticleCallout).getByText(/advertising link/i)).toBeTruthy();
        const midArticleFigo = within(midArticleCallout).getByRole('link', {
            name: 'Review Figo policy details',
        });
        expectAwinPlacement(midArticleFigo, '13775', 'pet_insurance_mid_article');
        expect(
            (midArticleCallout.compareDocumentPosition(
                screen.getByRole('heading', { level: 2, name: 'How the GOT fee rate affects reimbursement' }),
            )) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();

        const bottomFigo = screen.getByRole('link', {
            name: 'Figo commercial pet health link',
        });
        expectAwinPlacement(bottomFigo, '13775', 'pet_insurance_commercial_links');
        expect(new URL(midArticleFigo.getAttribute('href') || '').searchParams.get('clickref'))
            .not.toBe(new URL(bottomFigo.getAttribute('href') || '').searchParams.get('clickref'));

        expect(articleText).not.toMatch(/Yes, you need pet insurance/i);
        expect(articleText).not.toMatch(/100% liable/i);
        expect(articleText).not.toMatch(/mandatory for ALL dogs in/i);
        expect(articleText).not.toMatch(/€40.*€150/i);
        expect(articleText).not.toMatch(/€10.*€25/i);
        expect(articleText).not.toMatch(/€30.*€80/i);
        expect(articleText).not.toMatch(/€50,000\+|€100,000\+|€200,000\+/i);
        expect(articleText).not.toMatch(/premiums are locked in lower/i);
        expect(articleText).not.toMatch(/Best Pet Insurance Providers for Expats/i);
        expect(articleText).not.toMatch(/100% English support/i);
        expect(articleText).not.toMatch(/Extremely reliable coverage/i);
        expect(articleText).not.toMatch(/single emergency vet visit can bankrupt you/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2025-01-01');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('keeps the pet-insurance discovery card aligned with the comparison guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Pet health insurance in Germany/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/pet-insurance-germany');
        expect(screen.getByText(
            'Compare surgery-only and broader cover for dogs and cats. See how exclusions and reimbursement limits affect a vet bill.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/Do you really need it/i);
    });

    it('explains GOT billing without presenting base fees as typical total prices', async () => {
        renderPage(<VetCostsGermany />);

        await waitFor(() => {
            expect(document.title).toBe(
                'Vet Costs in Germany: GOT Fees, Prices and Estimates',
            );
        });

        expect(getMetaContent('description')).toBe(
            'How much does a vet cost in Germany? Understand GOT 1x-3x fees, emergency billing, VAT, invoice items and estimates.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'What does a vet visit cost in Germany?',
        })).toBeTruthy();

        const articleText = document.body.textContent || '';
        expect(articleText).toMatch(/What does a vet visit cost in Germany\?.*€23\.62 net.*selected rate.*VAT/i);
        const answer = screen.getByText(/A general examination has a GOT 1x base fee/i);
        const tableOfContents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(answer.compareDocumentPosition(tableOfContents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(articleText).toMatch(/base fees.*not fixed total prices/i);
        expect(articleText).toMatch(/ordinary.*one to three times.*GOT/i);
        expect(articleText).toMatch(/difficulty.*time.*timing.*value of the animal.*local circumstances/i);
        expect(articleText).toMatch(/listed GOT amounts exclude VAT/i);
        expect(articleText).toMatch(/general examination with consultation.*dog, cat, or ferret.*€23\.62 net/i);
        expect(articleText).toMatch(/not a typical or guaranteed total/i);
        expect(articleText).toMatch(/qualifying emergency service.*two to four times.*€50 net/i);
        expect(articleText).toMatch(/regular scheduled consultation.*not.*emergency service/i);
        expect(articleText).toMatch(/medicine.*materials.*laboratory.*travel.*separate/i);
        expect(articleText).toMatch(/date.*species.*diagnosis or reason.*service number.*amount.*VAT/i);
        expect(articleText).toMatch(/request.*itemised invoice/i);
        expect(articleText).toMatch(/below the 1x rate or above the 3x rate.*agreed in text.*before treatment/i);
        expect(articleText).toMatch(/estimate.*not binding/i);
        expect(articleText).toMatch(/no universal average vet bill/i);

        expect(screen.getByRole('link', { name: 'Official German veterinary fee regulation' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/');
        expect(screen.getByRole('link', { name: 'Official GOT section 2 on ordinary fees' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/__2.html');
        expect(screen.getByRole('link', { name: 'Official GOT section 4 on emergency fees' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/__4.html');
        expect(screen.getByRole('link', { name: 'Official GOT section 7 on invoices' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/__7.html');
        expect(screen.getByRole('link', { name: 'Bundestierärztekammer GOT guide for pet owners' }).getAttribute('href'))
            .toBe('https://www.bundestieraerztekammer.de/tieraerzte/beruf/got/');
        expect(screen.getByRole('link', { name: 'Pet insurance comparison guide' }).getAttribute('href'))
            .toBe('/blog/pet-insurance-germany');
        expect(screen.getByRole('link', { name: 'Pet emergency guide' }).getAttribute('href'))
            .toBe('/guides/pet-emergency-germany');
        const relatedGuidesNavigation = screen.getByRole('navigation', { name: 'Related vet-cost guides' });
        expect(within(relatedGuidesNavigation).getByRole('link', { name: 'Compare pet insurance' }).getAttribute('href'))
            .toBe('/blog/pet-insurance-germany');
        expect(within(relatedGuidesNavigation).getByRole('link', { name: 'Prepare for a pet emergency' }).getAttribute('href'))
            .toBe('/guides/pet-emergency-germany');
        expect(screen.getByRole('link', { name: 'Browse the Germany vet directory' }).getAttribute('href'))
            .toBe('/');
        expect(screen.getByRole('link', { name: 'English-speaking vets in Germany' }).getAttribute('href'))
            .toBe('/');

        expect(screen.getByRole('heading', { level: 2, name: 'Frequently asked questions' }).id).toBe('faq');
        const breadcrumb = getStructuredData('BreadcrumbList');
        expect(breadcrumb.itemListElement).toEqual([
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishspeakinggermany.online/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://englishspeakinggermany.online/blog' },
            { '@type': 'ListItem', position: 3, name: 'Vet Costs in Germany', item: 'https://englishspeakinggermany.online/blog/vet-costs-germany' },
        ]);

        expect(articleText).not.toMatch(/1x-4x multiplier system/i);
        expect(articleText).not.toMatch(/routine visits at 1x to 2x/i);
        expect(articleText).not.toMatch(/Big-city practices often bill closer to 2x/i);
        expect(articleText).not.toMatch(/Realistic all-in ranges/i);
        expect(articleText).not.toMatch(/Cruciate ligament.*1,500/i);
        expect(articleText).not.toMatch(/Poisoning emergency/i);
        expect(articleText).not.toMatch(/catches the 2,000 EUR problem/i);
        expect(articleText).not.toMatch(/video-vet triage call first can save/i);
        expect(articleText).not.toMatch(/over 1,000 individual services/i);
        expect(articleText).not.toMatch(/Why You Cannot Negotiate/i);
        expect(articleText).not.toMatch(/Reputable practices provide one without fuss/i);
        expect(articleText).not.toMatch(/Premiums lock in lower/i);
        expect(articleText).not.toMatch(/single biggest lever is insurance/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-07-11');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('keeps the vet-cost discovery card aligned with the statutory billing guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /Vet Costs in Germany/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/vet-costs-germany');
        expect(screen.getByText(
            'Understand GOT base fees, ordinary 1x-3x rates, emergency 2x-4x billing, invoice items, VAT and estimates.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/1x-4x/i);
    });

    it('prepares owners for a first German vet appointment without fixed prices or universal practice claims', async () => {
        renderPage(<FirstVetVisitGermany />);

        await waitFor(() => {
            expect(document.title).toBe(
                'First Vet Visit in Germany: What to Bring and Ask',
            );
        });

        expect(getMetaContent('description')).toBe(
            'Prepare for your first vet visit in Germany. Bring records and medicines, confirm language and payment, understand GOT fees, and request an itemised invoice.',
        );
        expect(screen.getByRole('heading', {
            level: 1,
            name: 'First Vet Visit in Germany: What to Bring and Ask',
        })).toBeTruthy();

        const articleText = document.body.textContent || '';
        const bookingLine = screen.getByText(/Guten Tag, ich möchte einen Termin für meinen Hund/);
        expect(bookingLine.getAttribute('lang')).toBe('de');
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });
        expect(bookingLine.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Pet emergency guide' }).compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getAllByRole('heading', { level: 2 }).map(heading => heading.id).filter(Boolean)).toEqual(['choose', 'bring', 'costs']);
        expect(articleText).toMatch(/listing status.*quality promise/i);
        expect(articleText).toMatch(/vaccination.*medical records.*medicines/i);
        expect(articleText).toMatch(/symptom.*timeline/i);
        expect(articleText).toMatch(/ask before bringing.*sample/i);
        expect(articleText).toMatch(/benefits.*risks.*alternatives/i);
        expect(articleText).toMatch(/expected costs.*not a fixed quote/i);
        expect(articleText).toMatch(/ordinary services.*one to three times.*GOT/i);
        expect(articleText).toMatch(/date.*species.*diagnosis or reason.*service number.*amount.*VAT/i);
        expect(articleText).toMatch(/itemised invoice.*on request/i);
        expect(articleText).toMatch(/authorised veterinarian.*EU resident/i);
        expect(articleText).toMatch(/microchip.*before.*rabies vaccination/i);
        expect(articleText).toMatch(/payment methods.*before the appointment/i);
        expect(articleText).toMatch(/policy.*claim process/i);
        expect(articleText).toMatch(/urgent.*pet emergency guide/i);

        expect(screen.getByRole('link', { name: 'Directory quality promise' }).getAttribute('href'))
            .toBe('/quality-promise');
        expect(screen.getByRole('link', { name: 'German vet costs and GOT guide' }).getAttribute('href'))
            .toBe('/blog/vet-costs-germany');
        expect(screen.getByRole('link', { name: 'Pet emergency guide' }).getAttribute('href'))
            .toBe('/guides/pet-emergency-germany');
        expect(screen.getByRole('link', { name: 'EU pet passport guide' }).getAttribute('href'))
            .toBe('/blog/eu-pet-passport-germany#how-to');
        expect(screen.getByRole('link', { name: 'Official GOT guide for pet owners' }).getAttribute('href'))
            .toBe('https://www.bundestieraerztekammer.de/tieraerzte/beruf/got/');
        expect(screen.getByRole('link', { name: 'Official GOT invoice rules' }).getAttribute('href'))
            .toBe('https://www.gesetze-im-internet.de/got_2022/__7.html');
        expect(screen.getByRole('link', { name: 'European Commission pet passport FAQ' }).getAttribute('href'))
            .toBe('https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/faqs_en');
        expect(screen.getByRole('link', { name: 'StIKo Vet vaccination guidance' }).getAttribute('href'))
            .toBe('https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00063989/Impfleitlinie_Kleintiere_2025-01-06.pdf');

        expect(articleText).not.toMatch(/every practice listed.*community-verified/i);
        expect(articleText).not.toMatch(/German veterinary care is genuinely excellent/i);
        expect(articleText).not.toMatch(/walk-ins are generally only accepted for emergencies/i);
        expect(articleText).not.toMatch(/email in English is almost always fine/i);
        expect(articleText).not.toMatch(/German vets can read English medical records/i);
        expect(articleText).not.toMatch(/waiting room.*usually shared/i);
        expect(articleText).not.toMatch(/more conservative with medication/i);
        expect(articleText).not.toMatch(/no automatic yearly reminders/i);
        expect(articleText).not.toMatch(/€15.?25|€40.?80/i);
        expect(articleText).not.toMatch(/prefer.*cash|surcharge for card/i);
        expect(articleText).not.toMatch(/almost always pay upfront/i);
        expect(articleText).not.toMatch(/reluctant to see animals.*never met/i);

        const schema = getArticleSchema();
        expect(schema.datePublished).toBe('2026-04-14');
        expect(schema.dateModified).toBe('2026-12-31');
    });

    it('shows a responsive booking illustration after the opening instructions', () => {
        renderPage(<FirstVetVisitGermany />);

        const cover = screen.getByRole('img', { name: 'A tabby cat rests a paw on a calendar marked with a speech bubble.' });
        const emergencyLink = screen.getByRole('link', { name: 'Pet emergency guide' });
        const contents = screen.getByRole('navigation', { name: 'Table of Contents' });

        expect(emergencyLink.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(cover.getAttribute('srcset')).toContain('vet-booking-calendar-480.webp 480w');
        expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
    });

    it('keeps the first-visit discovery card aligned with the verified appointment guide', () => {
        renderPage(<Blog />);

        const guideLink = screen.getByRole('link', { name: /First Vet Visit in Germany/i });
        expect(guideLink.getAttribute('href')).toBe('/blog/first-vet-visit-germany');
        expect(screen.getByText(
            'What to bring, what to ask, how GOT billing and invoices work, and when pet-passport rules matter.',
        )).toBeTruthy();
        expect(guideLink.textContent).not.toMatch(/What to Expect/i);
    });
});
