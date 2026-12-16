import { describe, expect, it } from 'vitest';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { directoryEvidence } from '../utils/directoryEvidence';
import { groupMapPractices } from '../utils/mapGroups';
import records from './vets.json';

const active = filterDisplayableVets(records as Vet[]);
const byId = new Map(active.map(vet => [vet.id, vet]));

describe('practice access and language sources', () => {
    it('sets clear booking limits for the Chemnitz specialist', () => {
        const vet = byId.get('chemnitz-kleintierzentrum')!;
        expect(vet).toMatchObject({
            city: 'Chemnitz',
            district: 'Röhrsdorf',
            address: 'Röhrsdorfer Allee 31, 09247 Chemnitz',
            practice_focus: 'Specialist care only',
            contact: { phone: '+493722620420' },
            coordinates: { lat: 50.867217, lng: 12.850418 },
        });
        expect(directoryEvidence(vet)).toBe('directory_research');
        expect(vet.verification.directory_review?.source_url).toBe('https://www.xing.com/profile/Doreen_Meyer28');
        expect(vet.verification.directory_review?.source_note).toMatch(/Doreen Meyer.*English.*booking/i);
        expect(vet.verification.directory_review?.source_note).toContain('For routine care, contact a general practice.');
        expect(vet.verification.emergency_services).toBeFalsy();
        expect(new URL(vet.contact.google_maps!).searchParams.get('query')).toBe('50.867217,12.850418');
    });

    it('lists the Chemnitz general practice at a separate location from the specialist', () => {
        const vet = byId.get('chemnitz-kassberg')!;
        expect(vet).toMatchObject({ city: 'Chemnitz', district: 'Kaßberg' });
        expect(vet.practice_focus).toBeUndefined();
        expect(vet.verification.directory_review?.source_url).toBe('https://maps.app.goo.gl/M5bVrXbabhRby9cBA');
        expect(vet.verification.directory_review?.source_note).toMatch(/older review/i);
        expect(groupMapPractices(active.filter(record => record.city === 'Chemnitz'))).toHaveLength(2);
    });

    it.each([
        ['lichtenau-tiergesundheitszentrum', 'Lichtenau', 'https://petla.app/tierarzt-finden/lichtenau/evidensia-ivc-vet-tiergesundheitszentrum'],
        ['alt-tucheband-scholz', 'Alt Tucheband', 'https://petla.app/tierarzt-finden/alt-tucheband/tieraerztliche-gemeinschaftspraxis-alt-tucheband'],
    ] as const)('uses the practice municipality and the booking evidence for %s', (id, city, sourceUrl) => {
        const vet = byId.get(id)!;
        expect(vet?.city).toBe(city);
        expect(vet.verification.directory_review?.source_url).toBe(sourceUrl);
        expect(vet.verification.emergency_services).toBeFalsy();
    });

    it.each([
        ['chemnitz-kassberg', 'Ahornstraße 42, 09112 Chemnitz', '+49371304973', 50.8271729, 12.9033878, 'directory_research'],
        ['lichtenau-tiergesundheitszentrum', 'Thomas-Müntzer-Straße 2, 09244 Lichtenau', '+4937206894099', 50.907529, 13.00036, 'directory_research'],
        ['alt-tucheband-scholz', 'Seelower Straße 11, 15328 Alt Tucheband', '+4933472314', 52.5281593, 14.4696782, 'directory_research'],
        ['werder-havel-werderpark', 'Marktstraße 1b/c, 14542 Werder (Havel)', '+4933275745002', 52.3637781, 12.9361425, 'official_website'],
        ['dahlenburg-kleintierzentrum', 'Dannenberger Straße 9, 21368 Dahlenburg', '+4958511073', 53.1860942, 10.7436308, 'directory_research'],
        ['graefelfing-frischmann', 'Lochhamer Straße 75, 82166 Gräfelfing', '+4989853035', 48.1287777, 11.4323731, 'directory_research'],
        ['idstein-tiergesundheitszentrum', 'Walramstraße 22, 65510 Idstein', '+496126229880', 50.22565, 8.2588408, 'directory_research'],
        ['lahr-braun', 'Johann-Sebastian-Bach-Straße 1, 77933 Lahr', '+497821920690', 48.3328176, 7.8628851, 'directory_research'],
        ['wesseln-lavendelhof', 'Hochfeld 1, 25746 Wesseln', '+494817750502', 54.2059833, 9.0607333, 'directory_research'],
        ['bremen-donner', 'Waller Heerstraße 88, 28219 Bremen', '+494213808868', 53.1006412, 8.7862152, 'official_website'],
        ['ludwigshafen-koelle-zoo', 'Oderstraße 3b, 67071 Ludwigshafen am Rhein', '+496216295577', 49.4878747, 8.3527101, 'directory_research'],
    ] as const)('keeps the checked location, booking line and language evidence for %s', (id, address, phone, lat, lng, evidence) => {
        const vet = byId.get(id)!;
        expect(vet).toBeDefined();
        expect(vet.address).toBe(address);
        expect(vet.contact.phone).toBe(phone);
        expect(vet.coordinates).toEqual({ lat, lng });
        expect(new URL(vet.contact.google_maps!).searchParams.get('query')).toBe(`${lat},${lng}`);
        expect(directoryEvidence(vet)).toBe(evidence);
        if (evidence === 'directory_research') {
            const review = vet.verification.directory_review;
            expect(review?.source_url).toBe(vet.verification.source_urls?.[0]);
            expect(review?.source_note).toMatch(/English.*book/i);
        }
    });

    it('distinguishes the named English-speaking vet and current contact channels', () => {
        expect(byId.get('bremen-donner')?.verification.english_signals?.[0]).toContain('Nina Weber');
        expect(byId.get('wesseln-lavendelhof')?.contact.website).toBeNull();
        expect(byId.get('werder-havel-werderpark')?.city).toBe('Werder (Havel)');
        expect(byId.get('idstein-tiergesundheitszentrum')?.verification.directory_review?.source_note).toMatch(/small animals/i);
    });

    it.each([
        ['waiblingen-filu', 'www.filu.vet'],
        ['berg-plochmann', 'www.tierarzt-berg.de'],
        ['dreieich-schneider', 'www.tierarzt-dreieich.de'],
    ])('links to the practice language statement for %s', (id, host) => {
        const vet = byId.get(id)!;
        expect(vet).toBeDefined();
        expect(directoryEvidence(vet)).toBe('official_website');
        expect(new URL(vet.verification.source_urls![0]).hostname).toBe(host);
    });

    it.each([
        ['bitburg-vetmed', 'Rautenberg 1b, 54634 Bitburg', 49.9734782, 6.5204765],
        ['herne-bartholome', 'Mont-Cenis-Straße 576a, 44627 Herne', 51.5405615, 7.2889291],
        ['herrieden-eichelberger', 'Fritz-Baumgärtner-Straße 39, 91567 Herrieden', 49.2393161, 10.5061347],
        ['bad-zwischenahn-brugmans', 'Diekweg 4, 26160 Bad Zwischenahn', 53.1815434, 7.9962322],
        ['greifswald-quandt-bracke', 'An den Wurthen 26, 17489 Greifswald', 54.0971455, 13.3971116],
    ] as const)('uses the checked premises when sources disagree for %s', (id, address, lat, lng) => {
        const vet = byId.get(id)!;
        expect(vet?.address).toBe(address);
        expect(vet.coordinates).toEqual({ lat, lng });
        expect(new URL(vet.contact.google_maps!).searchParams.get('query')).toBe(`${lat},${lng}`);
        expect(directoryEvidence(vet)).toBe('directory_research');
    });

    it('keeps the two Melle locations and their booking options distinct', () => {
        const general = byId.get('melle-sauerbrey')!;
        const specialist = byId.get('melle-petermann')!;
        expect(general?.contact).toMatchObject({ phone: '+4952269825660', website: null });
        expect(specialist?.contact.phone).toBe('+49542893003');
        expect(groupMapPractices([general, specialist])).toHaveLength(2);
    });

    it('links to the Buxtehude site on the host covered by its TLS certificate', () => {
        const vet = byId.get('buxtehude-madeisky');
        expect(vet?.contact.website).toBe('https://kleintierpraxis-madeisky.de/');
        expect(vet?.verification.source_urls?.some(url => new URL(url).hostname === 'www.kleintierpraxis-madeisky.de')).toBe(false);
    });

    it('keeps Gladenbach callable without publishing a destination', () => {
        const vet = byId.get('gladenbach-heidrich');
        expect(vet).toMatchObject({
            city: 'Gladenbach',
            home_visits_only: true,
            coordinates: null,
            contact: { phone: '+496462926090', google_maps: null },
        });
        expect(groupMapPractices(active).flatMap(group => group.vets)).not.toContain(vet);
    });

    it.each([
        ['altendiez-ehrenberg', 'Bökelmannstraße 1, 65624 Altendiez'],
        ['kassel-anicura', 'Lilienthalstraße 33, 34123 Kassel'],
        ['naundorf-moebius', 'Salbitzer Straße 13a, 04769 Naundorf'],
        ['st-leon-rot-fay', 'Hauptstraße 198, 68789 St. Leon-Rot'],
        ['guetersloh-kruppke', 'Neuenkirchener Straße 335, 33334 Gütersloh'],
        ['neuruppin-hoftieraerzte', 'Junckerstraße 2, 16816 Neuruppin'],
    ])('uses the current booking address for %s', (id, address) => {
        const vet = byId.get(id)!;
        expect(vet?.address).toContain(address);
        expect(directoryEvidence(vet)).toBe('directory_research');
        expect(vet.verification.directory_review?.source_url).toBe(vet.verification.source_urls?.[0]);
        const point = vet.coordinates!;
        expect(new URL(vet.contact.google_maps!).searchParams.get('query')).toBe(`${point.lat},${point.lng}`);
    });

    it.each([
        ['achern-buerkle', /birds/i],
        ['bosau-tack', /chiropractic/i],
        ['marburg-sportvet', /rehabilitation/i],
        ['rennau-tappenbeck', /chiropractic/i],
        ['salzatal-boehme', /reptiles/i],
        ['dueren-durka', /cats only/i],
        ['karlsruhe-britsch', /birds/i],
        ['melle-petermann', /acupuncture/i],
        ['sittensen-moffatt', /orthopaedics/i],
    ] as const)('shows the restriction for %s on cards and in map details', (id, service) => {
        const vet = byId.get(id);
        expect(vet?.practice_focus).toMatch(service);
        expect(vet?.verification.directory_review?.source_note).toMatch(service);
    });
});
