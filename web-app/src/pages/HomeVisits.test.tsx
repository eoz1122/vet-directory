import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VetCard } from '../components/vet/VetCard';
import type { Vet } from '../types/vet';
import { buildCityPages } from '../utils/cityPageData';
import { getMapSearchTarget, GERMANY_CAMERA } from '../utils/mapCamera';
import { groupMapPractices } from '../utils/mapGroups';
import { generateListingSchema } from '../utils/schema';
import Home from './Home';
import CityVets from './CityVets';
import records from '../data/vets.json';

vi.mock('../components/Footer', () => ({ default: () => null }));
vi.mock('../components/vet/ConfirmEnglish', () => ({ ConfirmEnglish: () => null }));
vi.mock('../hooks/useGoogleMapsActivation', () => ({
    useGoogleMapsActivation: () => ({ mapsEnabled: false, placesEnabled: false, desktopMapVisible: false, enableMapView: vi.fn() }),
}));

const mobile: Vet = {
    id: 'house-calls', practice_name: 'House calls', city: 'Potsdam', district: 'Unknown',
    home_visits_only: true, coordinates: null, address: 'Home visits in Potsdam',
    contact: { phone: '+49 331 0000', website: 'https://example.test/', google_maps: 'https://maps.example.test/' },
    verification: { status: 'Verified', last_scanned: '2026-12-13', english_signals: ['Offers English'], evidence_type: 'official_website' },
};
const stale = { ...mobile, coordinates: { lat: 52.38, lng: 13.12 } };
const clinic = { ...stale, home_visits_only: false, id: 'clinic', address: 'Street 1', coordinates: { lat: 52.4, lng: 13.1 } };

function home(query: string) {
    return render(<HelmetProvider><MemoryRouter initialEntries={['/?' + query]}><Home /></MemoryRouter></HelmetProvider>);
}

beforeEach(() => {
    vi.stubGlobal('scrollTo', vi.fn());
    HTMLElement.prototype.scrollIntoView = vi.fn();
});
afterEach(() => vi.unstubAllGlobals());

describe('home visits without public premises', () => {
    it('hides navigation, selection and proximity even with stale map data', () => {
        const select = vi.fn();
        render(<MemoryRouter><VetCard directoryLayout vet={{ ...stale, distance: 1.2 }} onSelect={select} /></MemoryRouter>);
        expect(screen.getByText('Home visits only')).toBeTruthy();
        expect(screen.getByRole('link', { name: /Call House calls/ }).getAttribute('href')).toBe('tel:+49 331 0000');
        expect(screen.queryByText(/1.2 km/)).toBeNull();
        expect(screen.queryByRole('link', { name: /map/i })).toBeNull();
        expect(screen.queryByRole('button', { name: /map/i })).toBeNull();
        fireEvent.click(screen.getByRole('article'));
        expect(select).not.toHaveBeenCalled();
    });

    it('ignores a stale coordinate in a mixed map and in city bounds', () => {
        expect(groupMapPractices([stale, clinic]).flatMap(g => g.vets)).toEqual([clinic]);
        const criteria = { city: mobile.city, where: '', radius: null, location: null };
        expect(getMapSearchTarget(criteria, [stale, clinic]).center).toEqual(clinic.coordinates);
        expect(getMapSearchTarget(criteria, [stale]).center).toEqual(GERMANY_CAMERA.center);
    });

    it('uses areaServed without a street, pin or distance for a mobile-only city', () => {
        const entity = generateListingSchema([mobile], 'Directory', '').itemListElement[0].item;
        expect(entity).toMatchObject({ areaServed: 'Potsdam', telephone: mobile.contact.phone });
        expect(entity).not.toHaveProperty('geo');
        expect(entity).not.toHaveProperty('address');
        const otherCity = Array.from({ length: 5 }, (_, i) => ({ ...clinic, id: 'b' + i, city: 'Berlin' }));
        const page = buildCityPages([stale, ...otherCity]).get('potsdam')!;
        expect(page.nearbyCities).toEqual([]);
        expect(page.summary.content).not.toMatch(/km away|straight line/);
    });

    it('publishes the service area and no postal address in city metadata', async () => {
        const data = buildCityPages([mobile]).get('potsdam');
        render(<HelmetProvider><MemoryRouter initialEntries={['/vets/potsdam']}><Routes>
            <Route path="/vets/:city" element={<CityVets data={data} />} />
        </Routes></MemoryRouter></HelmetProvider>);
        await waitFor(() => {
            const schema = [...document.querySelectorAll('script[type="application/ld+json"]')]
                .map(el => JSON.parse(el.textContent!)).find(entry => entry['@type'] === 'CollectionPage');
            const item = schema?.mainEntity.itemListElement[0].item;
            expect(item?.areaServed).toBe('Potsdam');
            expect(item).not.toHaveProperty('address');
            expect(item).not.toHaveProperty('geo');
        });
    });

    it('lists home services with public phone links and no premises', () => {
        const services = (records as Vet[]).filter(v => v.home_visits_only);
        expect(services.map(v => v.id).sort()).toEqual([
            'Berlin-108', 'Frankfurt-68', 'Hamburg-94', 'Munich-133', 'Stuttgart-138',
            'berlin-urbanvet', 'gladenbach-heidrich', 'grevenbroich-graefenstedt', 'potsdam-pampa', 'sinsheim-ambrosi',
        ]);
        for (const vet of services) {
            expect(vet.coordinates).toBeNull();
            expect(vet.contact.google_maps).toBeNull();
            expect(vet.address).not.toMatch(/\d/);
            if (vet.id === 'gladenbach-heidrich') {
                expect(vet.contact.phone).toBe('+496462926090');
                expect(vet.verification.directory_review?.source_url).toBe('https://www.spatz.vet/de/tierarzt/tierarzt-mobil');
                expect(vet.verification.evidence_type).toBeUndefined();
            } else if (vet.practice_name.startsWith('Felmo ')) {
                const phones: Record<string, string> = {
                    'Berlin-108': '0800 0010347', 'Frankfurt-68': '+49 69 96759124',
                    'Hamburg-94': '+49 40 306988508', 'Munich-133': '+49 89 21093270',
                    'Stuttgart-138': '+49 711 21843183',
                };
                expect(vet.contact.phone).toBe(phones[vet.id]);
                const url = new URL(vet.contact.website!);
                const page = url.origin + url.pathname.replace(/\/$/, '');
                if (vet.id === 'Frankfurt-68') {
                    expect(vet.contact.website).toBe('https://felmo.de/tierarzt/frankfurt-am-main');
                } else {
                    expect(vet.home_visit_source?.url).toBe(page);
                    expect(vet.home_visit_source?.checked_on).toBe('2027-01-01');
                }
                expect(vet.verification.evidence_type).toBeUndefined();
                expect(vet.verification.directory_review?.attested_on).toBe('2026-12-05');
            } else {
                expect(vet.contact.phone).toMatch(/^\+49 /);
                expect(vet.verification.evidence_type).toBe('official_website');
            }
        }
    });

    it.each([
        ['Frankfurt', /Call .*Felmo/],
        ['Gladenbach', /Call .*Heidrich/],
        ['Grevenbroich', /Call .*Graefenstedt/],
        ['Sinsheim', /Call .*Ambrosi/],
    ] as const)('explains why %s has no pins and keeps the list accessible', (city, callLabel) => {
        home('city=' + city + '&mobile=1');
        expect(screen.getByRole('link', { name: callLabel })).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: 'Map', exact: true }));
        expect(screen.getByText(/Home visits have no public map location/)).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: 'List', exact: true }));
        expect(screen.getByText('Home visits only')).toBeTruthy();
    });

    it('excludes home-only listings from geographic radius results', () => {
        const all = home('city=Potsdam');
        expect(screen.getByRole('link', { name: /Call .*PAMPA/ })).toBeTruthy();
        all.unmount();
        home('city=Potsdam&lat=52.38&lng=13.12&radius=10');
        expect(screen.getByRole('link', { name: /Call .*Activet/ })).toBeTruthy();
        expect(screen.queryByText(/PAMPA/)).toBeNull();
    });
});
