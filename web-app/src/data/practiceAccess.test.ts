import { describe, expect, it } from 'vitest';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { directoryEvidence } from '../utils/directoryEvidence';
import { groupMapPractices } from '../utils/mapGroups';
import records from './vets.json';

const active = filterDisplayableVets(records as Vet[]);
const byId = new Map(active.map(vet => [vet.id, vet]));

describe('practice access and language sources', () => {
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
    ] as const)('shows the restriction for %s on cards and in map details', (id, service) => {
        const vet = byId.get(id);
        expect(vet?.practice_focus).toMatch(service);
        expect(vet?.verification.directory_review?.source_note).toMatch(service);
    });
});
