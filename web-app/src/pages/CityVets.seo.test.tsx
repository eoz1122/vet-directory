import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import CityVets from '../../tests/CityVetsFixture';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/vet/ConfirmEnglish', () => ({ ConfirmEnglish: () => null }));
vi.mock('../components/vet/ReportIssueLink', () => ({ default: () => null }));

function renderCity(path: string) {
    return render(
        <HelmetProvider>
            <MemoryRouter initialEntries={[path]}>
                <Routes>
                    <Route path="/vets/:city" element={<CityVets />} />
                </Routes>
            </MemoryRouter>
        </HelmetProvider>,
    );
}

describe('CityVets search and trust contract', () => {
    beforeEach(() => { window.scrollTo = vi.fn(); });

    it('counts clinic calendars separately from home visits, requests and registration', () => {
        renderCity('/vets/frankfurt');
        expect(screen.getByText(/book a clinic visit online at 7 practices/i)).toBeTruthy();
        expect(screen.getAllByRole('link', { name: /^Book online at / })).toHaveLength(7);
        expect(screen.getAllByText('First visit')).toHaveLength(14);
    });

    it('separates Hamburg clinic calendars from enquiries, intake and mobile visits', () => {
        renderCity('/vets/hamburg');
        const results = within(screen.getByRole('region', { name: 'Hamburg vet results' }));
        const cards = results.getAllByRole('article');
        expect(cards).toHaveLength(30);
        for (const card of cards) {
            expect(within(card).getByText('First visit')).toBeTruthy();
        }
        expect(screen.getByText(/book a clinic visit online at 15 practices/i)).toBeTruthy();
        expect(results.getAllByRole('link', { name: /^Book (online|eye|return)/ })).toHaveLength(15);
        const cardFor = (name: RegExp) => results.getByRole('heading', { name }).closest('article')!;
        const vet = cardFor(/Die Hamburger Tierärzte/);
        expect(vet.textContent).toMatch(/paused.*new.*routine.*cardiology.*referrals/is);
        expect(within(vet).getByRole('link', { name: /^Book return/ }).getAttribute('href')).toContain('petleo.app/');
        expect(cardFor(/Tierarztpraxis Simon/).textContent).toMatch(/walk in.*20 minutes/i);
        expect(within(cardFor(/Tierarztpraxis Simon/)).getByRole('link', { name: /^Request an appointment/ }).getAttribute('href')).toBe('https://www.simon.hamburg/kontakt');
        for (const [name, id] of [[/filu Veterinary Hamburg Winterhuder Weg/, '6'], [/filu Veterinary Hamburg Hoheluft/, '10']] as const) {
            const link = within(cardFor(name)).getByRole('link', { name: /^Book online/ });
            expect(new URL(link.getAttribute('href')!).searchParams.get('clinic_id')).toBe(id);
        }
        expect(cardFor(/Tierarztpraxis St. Pauli/).textContent).toContain('Gebrüder-Wolf-Platz');
        expect(cardFor(/Kleintierpraxis Billstedt/).textContent).toContain('Dr. Eva Tutlies');
        expect(cardFor(/Kleintierpraxis Neugraben/).textContent).toContain('Polaszek');
        expect(cardFor(/Rex Hamburg Winterhude/).textContent).toContain('Winterhuder Marktplatz 1');
        for (const name of [/Hafencity/i, /von Manteuffel/, /Grünau/]) {
            expect(cardFor(name).querySelector('.directory-booking a')).toBeNull();
        }
        for (const name of [/Millerntor/, /ElbVet/, /Kotzian/]) {
            expect(within(cardFor(name)).getByRole('link', { name: /^Request an appointment/ })).toBeTruthy();
        }
        const mobile = cardFor(/Felmo Mobiler Tierarzt/);
        expect(within(mobile).getByRole('link', { name: /^Book a home visit/ }).getAttribute('href')).toBe('https://felmo.de/termin/buchen');
        expect(mobile.querySelector('a[href*="google.com/maps"]')).toBeNull();
    });

    it('points to the filter when each Düsseldorf district has one practice', () => {
        renderCity('/vets/düsseldorf');
        const section = within(screen.getByRole('heading', { name: 'Browse Düsseldorf by district' }).closest('section')!);
        expect(section.getByText(/Kaiserswerth \(1\).*Lohausen \(1\)/)).toBeTruthy();
        expect(section.getByText(/Use the district filter above/)).toBeTruthy();
        expect(section.queryByText(/Open a district with two or more/)).toBeNull();
    });

    it('keeps language evidence and first-visit instructions distinct for Fidelios and Pintar', () => {
        renderCity('/vets/düsseldorf');
        const cardText = (name: string) => screen.getByRole('heading', { name }).closest('article')!.textContent!;
        expect(cardText('AniCura Gerresheim Fidelios').match(/Hofmann/g)).toHaveLength(1);
        expect(cardText('Kleintierpraxis Dr. Pintar').match(/open consultation hours/gi)).toHaveLength(1);
    });

    it('counts Düsseldorf clinic calendars once, excluding intake forms, invitations and walk-ins', () => {
        renderCity('/vets/d%C3%BCsseldorf');
        const results = within(screen.getByRole('region', { name: 'Düsseldorf vet results' }));
        expect(results.getAllByRole('article')).toHaveLength(10);
        expect(results.getAllByText('First visit')).toHaveLength(10);
        expect(screen.getByText(/book a clinic visit online at 7 practices/i)).toBeTruthy();
        expect(results.getAllByRole('link', { name: /^Book online at / })).toHaveLength(5);
        expect(results.getAllByRole('link', { name: /^Book (return visits|vaccinations)/ })).toHaveLength(2);
    });

    it.each([
        ['Katzenpraxis Dr. med. vet. Katja Beyer', /call.*cat.*courtyard/i, 'Cat intake form (PDF)', 'katzenpraxis-duesseldorf.de/wp-content/uploads/2022/09/Aufnahmebogen-Katze.pdf'],
        ['Kleintierzentrum Oberkassel', /ask for English.*book/i, 'Book online', 'petleo.app/booking?branch=457'],
        ['Tierarztpraxis im Gutshof', /call.*invitation/i, 'PetsXL access instructions', 'tierarzt-kaiserswerth.de/petsxl-app/'],
        ['Morys Kleintierpraxis', /before.*visit.*form/i, 'Book online', 'petleo.app/booking?branch=1165'],
        ['Tierarztpraxis Düsselpfoten', /call.*first.*PetsXL.*return/i, 'Book return visits', 'app.petsxl.com/#/signin/appointment-registration-start/4a71116f-9de7-40de-bfa8-38fe027a9449'],
        ['Die Kleintierärzte Düsseldorf', /15 minutes early.*registration/i, 'Book online', 'petleo.app/booking?branch=715'],
        ['AniCura Tierklinik Düsseldorf', /only.*vaccinations.*physiotherapy.*call/i, 'Book vaccinations or physiotherapy', 'app.petsxl.com/#/signin/appointment-registration-start/20cf8ce4-f465-424b-9d90-e7c352ba267c'],
        ['filu Veterinary Düsseldorf Pempelfort', /Düsseldorf.*Pempelfort.*Duisburger Straße 32/i, 'Book online', 'my.filu.vet/book/?lang=de&clinic_id=5'],
        ['AniCura Gerresheim Fidelios', /Ich bin neu hier.*new here/i, 'Book online', 'app.petsxl.com/#/signin/appointment-registration-start/f1157da8-33f6-4f50-847e-2ae4be58253a'],
    ] as const)('uses the practice-specific first-visit route for %s', (name, advice, label, destination) => {
        renderCity('/vets/düsseldorf');
        const card = within(screen.getByRole('heading', { name }).closest('article')!);
        expect(card.getByText('First visit').parentElement?.textContent).toMatch(advice);
        const link = card.getByRole('link', { name: label + ' at ' + name });
        expect(link.getAttribute('href')).toBe('https://' + destination);
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toContain('noopener');
        if (name === 'Morys Kleintierpraxis') {
            expect(card.getByText('Lohausen')).toBeTruthy();
            expect(card.getByRole('link', { name: /New patient form/ }).getAttribute('href')).toContain('Neuanmeldung-DE-926.pdf');
        }
        if (name === 'Die Kleintierärzte Düsseldorf') {
            expect(card.getByRole('link', { name: /English registration form/ }).getAttribute('href')).toContain('registrationform_diekleintieraerzteduesseldorf.pdf');
        }
        if (name === 'Tierarztpraxis Düsselpfoten') {
            expect(card.getByRole('link', { name: /New patient form/ }).getAttribute('href')).toContain('/#anmeldung');
        }
    });

    it('keeps routine visits at Dr. Pintar walk-in and surgery by appointment', () => {
        renderCity('/vets/düsseldorf');
        const card = within(screen.getByRole('heading', { name: 'Kleintierpraxis Dr. Pintar' }).closest('article')!);
        expect(card.getByText('First visit').parentElement?.textContent).toMatch(/walk in.*surgery/i);
        expect(card.queryByRole('link', { name: /^Book / })).toBeNull();
        expect(card.getByRole('link', { name: /^Call / }).getAttribute('href')).toBe('tel:+49 211 787978');
    });

    it('shows the canonical Düsseldorf emergency clinic and its arrival instructions in the 24-hour filter', () => {
        renderCity('/vets/d%C3%BCsseldorf?emergency=1');

        expect(screen.getByText('1 practice shown')).toBeTruthy();
        const results = within(screen.getByRole('region', { name: 'Düsseldorf vet results' }));
        const card = results.getByRole('heading', { name: 'AniCura Tierklinik Düsseldorf' }).closest('article')!;
        expect(results.getAllByRole('article')).toHaveLength(1);
        expect(within(card).getByText(/come directly to the clinic/i)).toBeTruthy();
        expect(within(card).getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href'))
            .toBe('https://tierklinikduesseldorf.de/kontakt/');
        expect(within(card).getByRole('link', { name: /for routine appointments/i }).getAttribute('href'))
            .toBe('tel:+49211626868');
        const routine = within(card).getByRole('link', { name: /Book vaccinations or physiotherapy/ });
        expect(within(card).getByRole('link', { name: 'Clinic emergency instructions' }).compareDocumentPosition(routine)
            & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(within(card).getByRole('link', { name: /on Google Maps/i }).getAttribute('href'))
            .toBe('https://www.google.com/maps/dir/?api=1&destination=51.2534945,6.8028648');
    });

    it.each([
        ['berlin', 'Berlin', 13, 0, 54],
        ['hamburg', 'Hamburg', 5, 0, 25],
        ['munich', 'Munich', 6, 0, 17],
        ['cologne', 'Cologne', 2, 0, 4],
        ['frankfurt', 'Frankfurt', 4, 2, 8],
        ['stuttgart', 'Stuttgart', 3, 0, 8],
        ['leipzig', 'Leipzig', 4, 0, 5],
    ])(
        'shows a scannable evidence and booking guide for %s',
        (slug, city, officialCount, communityCount, researchedCount) => {
            renderCity(`/vets/${slug}`);

            const evidence = screen.getByRole('region', {
                name: `How we verify ${city} listings`,
            });
            expect(within(evidence).getByText('Official website')).toBeTruthy();
            expect(within(evidence).getByText(`${officialCount} ${officialCount === 1 ? 'listing' : 'listings'}`))
                .toBeTruthy();
            if (communityCount) {
                const tile = within(evidence).getByText('Community confirmed').closest('article')!;
                expect(within(tile).getByText(`${communityCount} listings`)).toBeTruthy();
            } else {
                expect(within(evidence).queryByText('Community confirmed')).toBeNull();
            }

            if (researchedCount) {
                expect(within(evidence).getByText('English support checked by EnglishSpeakingVets')).toBeTruthy();
                expect(within(evidence).getByText(`${researchedCount} listings`)).toBeTruthy();
            } else {
                expect(within(evidence).queryByText('English support checked by EnglishSpeakingVets')).toBeNull();
            }

            expect(within(evidence).getByRole('link', {
                name: 'Read our Quality Promise',
            }).getAttribute('href')).toBe('/quality-promise');

            const booking = screen.getByRole('region', {
                name: `Before booking a vet in ${city}`,
            });
            expect(within(booking).getByText('Check the evidence source')).toBeTruthy();
            expect(within(booking).getByText('Confirm English for your appointment')).toBeTruthy();
            expect(within(booking).getByText('Confirm services, hours and likely fees')).toBeTruthy();
            expect(booking.textContent).not.toMatch(/accepting new patients/i);
            const guideLink = booking.querySelector('a[href^="/blog/english-speaking-vet-"]');
            if (city === 'Berlin' || city === 'Hamburg') {
                expect(guideLink?.getAttribute('href')).toBe(`/blog/english-speaking-vet-${slug}`);
                expect(guideLink?.textContent).toContain(city);
            } else {
                expect(guideLink).toBeNull();
            }
        },
    );

    it('distinguishes official website evidence on the Leipzig page', () => {
        renderCity('/vets/leipzig');

        expect(screen.getAllByText('Practice website')).toHaveLength(4);
        expect(screen.getAllByRole('link', { name: 'View source' }).some(link => link.getAttribute('href') === 'https://tierarztpraxis-leutzsch.de/pages/team.php')).toBe(true);
        expect(screen.getByText(/4 practices list English on their own websites/i)).toBeTruthy();
        expect(screen.getByRole('region', {
            name: 'How we verify Leipzig listings',
        })).toBeTruthy();
    });

    it.each([
        ['stuttgart', 'Stuttgart', 'Kleintierpraxis Dr. Ernst', 'https://www.kleintierpraxis-ernst.de/en/home/'],
        ['leipzig', 'Leipzig', 'Tierarztpraxis Leutzsch', 'https://tierarztpraxis-leutzsch.de/pages/team.php'],
        ['cologne', 'Cologne', 'filu Cologne Rudolfplatz', 'https://www.filu.vet/en/standorte/koeln'],
    ])('adds sourced local booking guidance for %s without changing listing evidence', (slug, city, practice, source) => {
        renderCity(`/vets/${slug}`);
        const local = screen.getByRole('region', { name: `Local booking notes for ${city}` });
        expect(local.className).toContain('scroll-mt-40');
        expect(within(local).getByText(practice, { exact: true })).toBeTruthy();
        expect(within(local).getAllByRole('link').some(link => link.getAttribute('href') === source)).toBe(true);
        expect(local.textContent).toMatch(/9 November 2026/);
        expect(local.textContent).toMatch(/Open the practice’s own page for English and booking information/i);
        expect(within(local).getByRole('link', { name: `Emergency vet help in ${city}` }).getAttribute('href'))
            .toBe(`/guides/emergency-vets-${slug}`);
        expect(screen.getByRole('link', { name: 'Booking advice' }).getAttribute('href'))
            .toBe('#local-booking-notes');
        expect(document.getElementById('city-practices')).toBeTruthy();
        expect(local.compareDocumentPosition(document.getElementById('city-practices') as HTMLElement) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    });

    it('separates Cologne booking evidence from the changing emergency rota', () => {
        renderCity('/vets/cologne');
        const local = screen.getByRole('region', { name: 'Local booking notes for Cologne' });
        expect(local.textContent).toMatch(/Look for Köln on German practice websites and transport signs/);
        expect(local.textContent).toMatch(/Pilgrimstraße 6/);
        expect(local.textContent).toMatch(/online or by phone/);
        expect(local.textContent).toMatch(/card-only payment/);
        expect(within(local).getByRole('heading', { name: 'Urgent care in Cologne' })).toBeTruthy();
        const rota = within(local).getByRole('link', { name: 'Check the official Cologne emergency rota' });
        expect(rota.getAttribute('href')).toBe('https://koelner-tieraerztenotdienst.de/notdienste/');
        expect(rota.getAttribute('rel')).toBe('noopener noreferrer');
        expect(local.textContent).toMatch(/call the duty practice before travelling/i);
        expect(local.textContent).toMatch(/not a 24-hour service/i);
        expect(local.textContent).toMatch(/ask who can speak English on the current shift/i);
        expect(screen.getAllByText('Practice website')).toHaveLength(2);
        expect(screen.getAllByRole('article').filter(card =>
            within(card).queryAllByText('Community evidence').length > 0,
        )).toHaveLength(0);
    });

    it('uses a live listing count and leads with evidence-derived Berlin copy', async () => {
        renderCity('/vets/berlin');

        await waitFor(() => {
            expect(document.title).toBe(
                '67 English-Speaking Vets in Berlin | EnglishSpeakingVets',
            );
        });

        expect(screen.getByRole('heading', {
            level: 1,
            name: '67 English-Speaking Vets in Berlin',
        })).toBeTruthy();
        expect(screen.getByText(/We list 67 practices in Berlin/i))
            .toBeTruthy();
        expect(screen.getByText(/13 practices list English on their own websites/i)).toBeTruthy();
        expect(screen.queryByText(/Each listing has been carefully vetted/i)).toBeNull();
        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toContain('67 veterinary practices listed in Berlin');

        await waitFor(() => {
            const collectionSchema = [...document.querySelectorAll('script[type="application/ld+json"]')]
                .map((script) => JSON.parse(script.textContent || '{}'))
                .find((schema) => schema['@type'] === 'CollectionPage');

            expect(collectionSchema?.inLanguage).toBe('en');
            expect(collectionSchema?.mainEntity.numberOfItems).toBe(67);
            expect(collectionSchema?.mainEntity.itemListOrder)
                .toBe('https://schema.org/ItemListUnordered');
        });
    });

    it('separates three Bremen clinic calendars from two email enquiries', () => {
        renderCity('/vets/bremen');
        expect(screen.getByText(/book a clinic visit online at 3 practices/i)).toBeTruthy();
        const results = within(screen.getByRole('region', { name: 'Bremen vet results' }));
        expect(results.getAllByRole('article')).toHaveLength(5);
        expect(results.getAllByText('First visit')).toHaveLength(5);
        expect(results.getAllByRole('link', { name: /^Book online at / })).toHaveLength(3);
        expect(results.getAllByRole('link', { name: /^Email for an appointment at / })).toHaveLength(2);
    });

    it.each([
        ['Kleintierklinik Bremen', '0421 349509', 'mailto:kontakt@kleintierklinik-bremen.de', /call ahead/i],
        ['Medivet Bremen', '+49 421 6491514', 'https://petleo.app/?iframe=true&group=0&lang=de&redirect_url=/clinic/1d055f2ff0d88b3a8687edb52589417259a2af1d250d11d9a29c4c2be82dfa4d/branch/1/book-appointment/', /Ja, erstes Mal.*dental.*surgery.*emergencies/i],
        ['Tierarztpraxis Klein Mexiko', '+49 421 4915000', 'mailto:info@exotenpraxis-bremen.de', /species/i],
        ['Tierarztpraxis Dr. Andreas Seide', '+49 421 470777', 'https://petleo.app/booking?branch=2212', /appointment only.*Ja, erstes Mal.*Yes, first time/i],
        ['Kleintierpraxis Donner', '+494213808868', 'https://app.petsxl.com/#/signin/appointment-registration-start/7a742a38-3405-4e59-a922-ec70b83256e4', /Ich bin neu hier.*I am new here/i],
    ] as const)('shows the correct first-visit route for %s', (name, phone, url, advice) => {
        renderCity('/vets/bremen');
        const card = within(screen.getByRole('heading', { name }).closest('article')!);
        const email = url.startsWith('mailto:');
        const label = email ? 'Email for an appointment' : 'Book online';
        const link = card.getByRole('link', { name: label + ' at ' + name });
        expect(link.getAttribute('href')).toBe(url);
        expect(link.getAttribute('target')).toBe(email ? null : '_blank');
        expect(card.getByText('First visit').parentElement?.textContent).toMatch(advice);
        expect(card.getByRole('link', { name: 'Call ' + name + ' on ' + phone }).getAttribute('href')).toBe('tel:' + phone);
        if (name === 'Kleintierpraxis Donner') expect(card.getByText('Walle')).toBeTruthy();
    });

    it('labels the Bremen exotics listing as a specialist practice', () => {
        renderCity('/vets/bremen');

        expect(screen.getByText('Specialist practice')).toBeTruthy();
        expect(screen.getByText('Exotic pets, zoo animals and wildlife')).toBeTruthy();
    });

    it('keeps Wiesbaden government evidence visibly distinct', async () => {
        renderCity('/vets/wiesbaden');

        const source = within(screen.getByRole('region', { name: 'Wiesbaden vet results' })).getByText('Government source').closest('[role=group]') as HTMLElement;
        expect(within(source).getByRole('link', { name: 'View source' })).toBeTruthy();

        await waitFor(() => {
            const faqSchema = [...document.querySelectorAll('script[type="application/ld+json"]')]
                .map((script) => JSON.parse(script.textContent || '{}'))
                .find((schema) => schema['@type'] === 'FAQPage');
            const answers = faqSchema?.mainEntity
                .map((entry: { acceptedAnswer: { text: string } }) => entry.acceptedAnswer.text)
                .join(' ');

            expect(answers).toContain('A government veterinary source lists English for 1 practice');
            expect(answers).toContain(
                'Each card shows where the English information comes from and how to contact the practice.',
            );
        });
    });

    it('shows verified 24-hour emergency service on the Mönchengladbach listing', () => {
        renderCity('/vets/mönchengladbach');

        expect(screen.getByText('24h Emergency Service')).toBeTruthy();
    });

    it('does not label every Hamburg listing as verified', async () => {
        renderCity('/vets/hamburg');

        expect(screen.getByRole('heading', {
            level: 2,
            name: 'Find a practice',
        })).toBeTruthy();
        expect(screen.getByText('30 practices shown')).toBeTruthy();
        const cards = document.querySelectorAll('article[data-directory-row]');
        expect([...cards].filter(card => card.textContent?.includes('English support checked by EnglishSpeakingVets'))).toHaveLength(25);
        expect(screen.queryByText('Confirmation needed')).toBeNull();

        await waitFor(() => {
            const faqSchema = [...document.querySelectorAll('script[type="application/ld+json"]')]
                .map((script) => JSON.parse(script.textContent || '{}'))
                .find((schema) => schema['@type'] === 'FAQPage');
            const answers = faqSchema?.mainEntity
                .map((entry: { acceptedAnswer: { text: string } }) => entry.acceptedAnswer.text)
                .join(' ');

            expect(answers).toContain('5 practices list English on their own websites');
            expect(answers).toContain('EnglishSpeakingVets checked online evidence of English-speaking care for 25 practices.');
            expect(answers).not.toContain('community-Verified');
            expect(answers).not.toContain('Every listed vet has been confirmed');
        });
    });

    it('links Berlin to four nearby city directories with distances and practice counts', () => {
        renderCity('/vets/berlin');

        const nearbyNav = screen.getByRole('navigation', {
            name: 'Nearby English-speaking vets',
        });
        const links = within(nearbyNav).getAllByRole('link');

        expect(links).toHaveLength(4);
        expect(links[0].textContent).toMatch(/\d+ km · \d+ practices?/);
        expect(links.map((link) => link.getAttribute('href'))).toEqual([
            '/vets/kleinmachnow',
            '/vets/bernau-bei-berlin',
            '/vets/hoppegarten',
            '/vets/teltow',
        ]);
        expect(within(nearbyNav).getByRole('link', {
            name: /Hoppegarten.*[\d.]+ km/,
        })).toBeTruthy();
        expect(within(nearbyNav).getByRole('link', {
            name: /Bernau bei Berlin.*[\d.]+ km/,
        })).toBeTruthy();
    });

    it('links only to districts with enough listings for a useful district page', () => {
        renderCity('/vets/berlin');

        const districtSection = screen.getByRole('heading', {
            level: 2,
            name: 'Browse Berlin by district',
        }).closest('section');

        expect(districtSection).toBeTruthy();
        expect(within(districtSection as HTMLElement).getByRole('link', {
            name: /Charlottenburg \(7\)/i,
        })).toBeTruthy();
        expect(within(districtSection as HTMLElement).getByText(/Open a district with two or more/)).toBeTruthy();
        expect(within(districtSection as HTMLElement).getByText(/Single-practice areas/i)).toBeTruthy();
        expect(within(districtSection as HTMLElement).getByText(/Weißensee/i)).toBeTruthy();
        expect(within(districtSection as HTMLElement).queryByRole('link', {
            name: /Weißensee \(1\)/i,
        })).toBeNull();

        expect(screen.queryByRole('link', {
            name: /English-speaking vets in Weißensee/i,
        })).toBeNull();
    });

    it('links Cologne readers to both local practical guides', () => {
        renderCity('/vets/cologne');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Cologne',
        }).getAttribute('href')).toBe('/guides/emergency-vets-cologne');
        expect(screen.getByRole('link', {
            name: 'Public transport with dogs in Cologne',
        }).getAttribute('href')).toBe('/blog/public-transport-with-dogs-cologne');
    });

    it('links Essen readers to the Ruhr emergency guide', () => {
        renderCity('/vets/essen');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Essen and the Ruhr area',
        }).getAttribute('href')).toBe('/guides/emergency-vets-ruhr');
    });

    it('links Dortmund readers to the Ruhr emergency guide', () => {
        renderCity('/vets/dortmund');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Dortmund and the Ruhr area',
        }).getAttribute('href')).toBe('/guides/emergency-vets-ruhr');
    });

    it('links Düsseldorf readers to the Düsseldorf emergency guide', () => {
        renderCity('/vets/düsseldorf');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Düsseldorf',
        }).getAttribute('href')).toBe('/guides/emergency-vets-duesseldorf');
    });

    it('distinguishes the standalone Rutesheim and Esslingen directories from the Stuttgart area results', () => {
        renderCity('/vets/stuttgart');
        expect(screen.getByText(/Rutesheim and Esslingen am Neckar have their own city pages/)).toBeTruthy();
        expect(screen.queryByText(/Kleintierpraxis am Wasserturm/)).toBeNull();
    });

    it('links Stuttgart readers to emergency and public transport guides', () => {
        renderCity('/vets/stuttgart');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Stuttgart',
        }).getAttribute('href')).toBe('/guides/emergency-vets-stuttgart');
        expect(screen.getByRole('link', {
            name: 'Public transport with dogs in Stuttgart',
        }).getAttribute('href')).toBe('/blog/public-transport-with-dogs-stuttgart');
    });

    it('links Hannover readers to the local emergency guide', () => {
        renderCity('/vets/hannover');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Hannover',
        }).getAttribute('href')).toBe('/guides/emergency-vets-hannover');
    });

    it('links Bremen readers to the local emergency guide', () => {
        renderCity('/vets/bremen');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Bremen',
        }).getAttribute('href')).toBe('/guides/emergency-vets-bremen');
    });

    it('keeps the withdrawn Taucha listing out of Leipzig travel guidance', () => {
        renderCity('/vets/leipzig');

        expect(screen.queryByText(/Taucha/i)).toBeNull();
    });

    it('gives Leipzig owners the direct-arrival exception in the booking notes', () => {
        renderCity('/vets/leipzig');
        const local = screen.getByRole('region', { name: 'Local booking notes for Leipzig' });
        expect(local.textContent).toMatch(/life-threatening emergency.*go directly/i);
        expect(local.textContent).not.toMatch(/for urgent care, call ahead/i);
        expect(local.textContent).toMatch(/English-language sources checked 9 November 2026/i);
        expect(screen.queryByText('For urgent care, call the practice before travelling.')).toBeNull();
    });

    it('links Leipzig readers to the local emergency guide', () => {
        renderCity('/vets/leipzig');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Leipzig',
        }).getAttribute('href')).toBe('/guides/emergency-vets-leipzig');
    });

    it('links Dresden readers to the local emergency guide', () => {
        renderCity('/vets/dresden');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Dresden',
        }).getAttribute('href')).toBe('/guides/emergency-vets-dresden');
    });

    it('links Nuremberg readers to the local emergency guide', () => {
        renderCity('/vets/nuremberg');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Nuremberg',
        }).getAttribute('href')).toBe('/guides/emergency-vets-nuremberg');
    });

    it('links Karlsruhe readers to the local emergency guide', () => {
        renderCity('/vets/karlsruhe');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Karlsruhe',
        }).getAttribute('href')).toBe('/guides/emergency-vets-karlsruhe');
    });

    it('links Bonn readers to the local emergency guide', () => {
        renderCity('/vets/bonn');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Bonn',
        }).getAttribute('href')).toBe('/guides/emergency-vets-bonn');
    });

    it('links Münster readers to the local emergency guide', () => {
        renderCity('/vets/münster');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Münster',
        }).getAttribute('href')).toBe('/guides/emergency-vets-muenster');
    });

    it('links Mainz readers to the local emergency guide', () => {
        renderCity('/vets/mainz');

        expect(screen.getByRole('link', {
            name: 'Emergency vet help in Mainz',
        }).getAttribute('href')).toBe('/guides/emergency-vets-mainz');
    });
});

describe('one local practice', () => {
    it('puts the result first, with real neighbouring practices, a booking phrase and accurate metadata', async () => {
        renderCity('/vets/aschheim');
        expect(screen.queryByRole('search', { name: /Filter Aschheim/ })).toBeNull();
        const results = screen.getByRole('region', { name: 'Aschheim vet results' });
        expect(within(results).getAllByRole('article')).toHaveLength(1);
        expect(within(results).getByRole('link', { name: /call Kleintierpraxis Aschheim/i })).toBeTruthy();
        expect(document.querySelector('#aschheim-booking [lang=de]')?.textContent).toContain('Englisch');
        const panel = screen.getByRole('navigation', { name: 'Nearby English-speaking vets' });
        const first = within(panel).getAllByRole('link')[0];
        expect(first.getAttribute('href')).toBe('/vets/feldkirchen');
        expect(first.textContent).toMatch(/Tierarztpraxis Dr. Andre Synilo/);
        expect(document.querySelector('main')?.textContent).not.toContain('Our directory lists');
        await waitFor(() => {
            expect(document.head.querySelector('meta[name=description]')?.getAttribute('content')).toContain('Kleintierpraxis Aschheim');
            const types = [...document.querySelectorAll('script[type="application/ld+json"]')].map(e => JSON.parse(e.textContent!)['@type']);
            expect(types).toContain('CollectionPage');
            expect(types).not.toContain('FAQPage');
        });
    });

    it('links Bochum to Herne without replacing the call-only booking note', () => {
        renderCity('/vets/bochum');
        expect(screen.getByText(/does not accept bookings by email/i)).toBeTruthy();
        const nearby = screen.getByRole('navigation', { name: 'Nearby English-speaking vets' });
        const closest = within(nearby).getAllByRole('link')[0];
        expect(closest.getAttribute('href')).toBe('/vets/herne');
        expect(closest.textContent).toContain('2.1 km');
        expect(screen.queryByText(/check Düsseldorf/)).toBeNull();
    });

    it('preserves filtered visits and lets the owner restore the single listing', () => {
        renderCity('/vets/aschheim?emergency=1');
        expect(screen.getByText('No practices match these filters.')).toBeTruthy();
        expect(screen.queryByLabelText('Filter by district')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'Show all practices' }));
        expect(screen.getByRole('link', { name: /call Kleintierpraxis Aschheim/i })).toBeTruthy();
    });

    it('provides a wider search without presenting distant listings as nearby', () => {
        renderCity('/vets/rostock');
        expect(screen.queryByRole('navigation', { name: 'Nearby English-speaking vets' })).toBeNull();
        expect(screen.getByRole('link', { name: 'Search all cities' }).getAttribute('href')).toBe('/cities');
        expect(screen.getByRole('link', { name: /How we check English support/ }).getAttribute('href')).toBe('/quality-promise');
    });

    it('gives Gladenbach a home visit question with no distances or directions', () => {
        renderCity('/vets/gladenbach');
        expect(document.querySelector('#gladenbach-booking [lang=de]')?.textContent).toContain('Hausbesuch');
        expect(document.querySelector('main')?.textContent).not.toMatch(/\d+ km|straight.line/);
        expect(document.querySelector('main a[href*="google.com/maps"]')).toBeNull();
    });
});

it('includes the local phone and English booking request in ordinary one-practice descriptions', async () => {
    renderCity('/vets/bad-homburg');
    await waitFor(() => {
        expect(document.head.querySelector('meta[name=description]')?.getAttribute('content'))
            .toMatch(/VetPetCare.*Bad Homburg.*\+49 6172 1388044.*in English/);
    });
});

it('uses the Aschheim evening information in search while keeping the practice phone on its card', async () => {
    renderCity('/vets/aschheim');
    const call = screen.getByRole('link', { name: /call Kleintierpraxis Aschheim/i });
    expect(call.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:+49899033583');
    await waitFor(() => {
        expect(document.head.querySelector('meta[name=description]')?.getAttribute('content'))
            .toMatch(/Kleintierpraxis Aschheim.*Wednesday.*in English/);
    });
});

describe('practice-specific visit instructions', () => {
    it('distinguishes Kaiserberg referral rules from direct emergency arrival before the call action', () => {
        renderCity('/vets/duisburg');
        const result = screen.getByRole('article');
        const guidance = within(result).getByRole('region', { name: 'Do I need a referral?' });
        expect(guidance.textContent).toMatch(/new outpatients.*written referral/i);
        expect(guidance.textContent).toMatch(/returning patients/i);
        expect(guidance.textContent).toMatch(/emergency.*go straight to the clinic/i);
        expect(within(guidance).getByRole('link').getAttribute('href')).toBe('https://tierklinik-kaiserberg.de/');
        const call = within(result).getByRole('link', { name: /Call Tierklinik Kaiserberg/ });
        expect(guidance.compareDocumentPosition(call) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(document.querySelector('#duisburg-booking [lang=de]')?.textContent).toMatch(/Überweisung.*Englisch/);
        expect(screen.getByText('How we check English support')).toBeTruthy();
        expect(within(result).queryByText('View source')).toBeNull();
        expect(screen.queryByText(/24h Emergency Service/)).toBeNull();
    });

    it('keeps Aalen’s phone-only procedures separate from the English profile', () => {
        renderCity('/vets/aalen');
        const visit = document.querySelector('.local-visit')!;
        expect(visit.textContent).toMatch(/surgery.*dental.*by phone/i);
        expect(document.querySelector('.directory-evidence a')?.getAttribute('href')).toContain('petla.app/');
        expect(visit.querySelector('a')?.href).toBe('https://kleintierpraxis-wasseralfingen.de/');
        expect(screen.queryByText(/Ask for an English-speaking vet when booking/)).toBeNull();
        expect(document.querySelector('#aalen-booking [lang=de]')?.textContent).toContain('Zahn');
    });

    it.each([['bad-vilbel', /fluent English/], ['schutterwald', /French and English/]] as const)(
        'shows the existing language evidence on %s', (slug, phrase) => {
            renderCity('/vets/' + slug);
            expect(document.querySelector('.local-evidence-signal')?.textContent).toMatch(phrase);
        });

    it('links the team language list without repeating a generic sentence on Elmshorn', () => {
        renderCity('/vets/elmshorn');
        const source = screen.getByRole('link', { name: 'Team languages include English' });
        expect(source.getAttribute('href')).toBe('https://www.medivetgroup.com/de-de/tierarzt/elmshorn/');
        expect(screen.queryByText(/The official practice page lists English/)).toBeNull();
    });

    it('does not present a hidden practice’s access instructions as a matching result', () => {
        renderCity('/vets/duisburg?emergency=1');
        expect(screen.getByText('No practices match these filters.')).toBeTruthy();
        expect(document.querySelector('.local-visit')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'Show all practices' }));
        expect(document.querySelector('.local-visit')).toBeTruthy();
    });
});

describe('local care and wider search', () => {
    it.each([
        ['magdeburg', /Magdeburg/, /Rennau.*chiropractic/i, /Termin/],
        ['marburg', /canine rehabilitation/i, /Gießen.*surgery/i, /Befunde/],
        ['gladenbach', /home visits/i, /clinic/i, /Hausbesuch/],
        ['alt-tucheband', /Alt Tucheband/, /small.animal/i, /Kleintier/],
        ['bosau', /chiropractic/i, /routine/i, /Hund/],
        ['dettelbach', /neurology/i, /routine/i, /Überweisung/],
        ['greifswald', /Greifswald/, /another practice/i, /Zufahrt/],
        ['homburg', /dentistry/i, /Wallhalben.*cat/i, /Zahn/],
        ['mülheim-an-der-ruhr', /dentistry/i, /routine/i, /Zahn/],
        ['norden', /Norden/, /new patient/i, /Patient/],
        ['rennau', /chiropractic/i, /routine/i, /Chiropraktik/],
        ['sittensen', /orthopaedics/i, /routine/i, /Orthopädie/],
        ['wallhalben', /feline medicine/i, /dog/i, /Katze/],
        ['weissach', /dentistry/i, /routine/i, /Zahn/],
    ] as const)('explains the type of appointment and alternative in %s', async (slug, specialty, alternative, german) => {
        renderCity('/vets/' + slug);
        const heading = screen.getByRole('heading', { level: 1 }).textContent!;
        expect(heading).toMatch(specialty);
        await waitFor(() => expect(document.title).toBe(heading + ' | EnglishSpeakingVets'));
        expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(document.title);
        const collection = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
            .map(el => JSON.parse(el.textContent!)).find(item => item['@type'] === 'CollectionPage');
        expect(collection.dateModified).toBe('2026-12-31');
        const guidance = document.querySelector('article .local-visit')!;
        expect(guidance?.querySelector('a')?.href).toMatch(/^https:\/\//);
        const call = document.querySelector('article a[href^="tel:"]')!;
        expect(guidance.compareDocumentPosition(call) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(document.querySelector('.local-call-help [lang=de]')?.textContent).toMatch(german);
        const other = document.querySelector('.local-call-help .local-alternative')!;
        expect(other?.textContent).toMatch(alternative);
        expect(other?.querySelector('a')?.getAttribute('href')).toBe('/cities');
        if (slug === 'magdeburg') {
            expect(document.querySelector('.local-nearby-name')?.textContent).toMatch(/Chiropractic/);
            expect(document.querySelector('.local-nearby-link')?.getAttribute('href')).toBe('/vets/rennau');
        }
        if (slug === 'greifswald') expect(guidance.textContent).toMatch(/31 December 2026.*Marienstraße.*Hafenstraße/);
        if (slug === 'gladenbach') expect(guidance.textContent).toMatch(/postcode.*how far ahead/i);
    });
});

it('lets the browser load the static city index through both city links', () => {
    renderCity('/vets/gladenbach');
    const links = Array.from(document.querySelectorAll('main a[href="/cities"]'));
    expect(links).toHaveLength(2);
    for (const link of links) {
        let intercepted = false;
        document.addEventListener('click', event => {
            intercepted = event.defaultPrevented;
            event.preventDefault();
        }, { once: true });
        fireEvent.click(link);
        expect(intercepted).toBe(false);
    }
});

describe('booking a first visit with a named vet', () => {
    it('shows the local registration advice and an English request without adding an English guarantee', () => {
        renderCity('/vets/neuss');
        const visit = document.querySelector('article .local-visit');
        expect(visit?.textContent).toContain('10 minutes');
        expect(visit?.querySelector('a')?.href).toBe('https://www.kleintierpraxisneuss.de/erster-besuch');
        expect(document.querySelector('.local-call-help [lang=de]')?.textContent).toMatch(/Bohse.*Englisch/);
        expect(document.querySelector('.local-call-help')?.textContent).toContain('English');
    });

    it('shows the source of the telephone advice for a practice with no website', () => {
        renderCity('/vets/kolbermoor');
        const source = document.querySelector<HTMLAnchorElement>('article .local-visit a');
        expect(source?.href).toBe('https://www.jameda.de/profil/heinz-koehler');
        expect(source?.textContent).toContain('Jameda');
        expect(document.querySelector('article .local-visit p')?.textContent).toContain('phone');
        expect(document.querySelector('.local-call-help [lang=de]')?.textContent).toContain('Köhler');
    });
});

describe('one local alternative for a first appointment', () => {
    it.each([
        ['oranienbaum-wörlitz', 'Sandersdorf-Brehna', /rabbit|small pet/i],
        ['schwerin', 'Parchim', /travel|drive|journey/i],
    ] as const)('offers a wider search when %s has only one nearby option', (city, nearby, reason) => {
        renderCity('/vets/' + city);
        const choices = screen.getByRole('navigation', { name: 'Nearby English-speaking vets' });
        expect(within(choices).getAllByRole('link')).toHaveLength(1);
        expect(choices.textContent).toContain(nearby);
        const fallback = document.querySelector('.local-alternative');
        expect(fallback?.textContent).toMatch(reason);
        expect(fallback?.querySelector('a')?.getAttribute('href')).toBe('/cities');
    });
});
