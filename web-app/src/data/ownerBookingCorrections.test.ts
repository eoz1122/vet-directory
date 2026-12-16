import { describe, expect, it } from 'vitest';
import { filterDisplayableVets } from '../utils/activeVets';
import { is24HourEmergency } from '../utils/emergency';
import type { Vet } from '../types/vet';
import vets from './vets.json';
import heldPractices from '../../../data/held_practices.json';
import { groupMapPractices } from '../utils/mapGroups';

const active = filterDisplayableVets(vets as Vet[]);
const byId = new Map(active.map(vet => [vet.id, vet]));

describe('reviewed owner contact and location corrections', () => {
    it('places Dr. Corinne Martin in Heidelberg with the official booking contact', () => {
        expect(byId.get('Frankfurt-80')).toMatchObject({
            city: 'Heidelberg',
            address: 'Häusserstraße 36, 69115 Heidelberg',
            coordinates: { lat: 49.4000822, lng: 8.6886929 },
            contact: { phone: '06221 6730600', website: 'https://kleintierpraxis-martin.de/kontakt.html' },
        });
    });

    it('places the AniCura clinic in Reutlingen without duplicating the city as a district', () => {
        expect(byId.get('Stuttgart-144')).toMatchObject({
            city: 'Reutlingen',
            district: 'Unknown',
            address: 'August-Lämmle-Straße 51, 72766 Reutlingen',
            coordinates: { lat: 48.4862937, lng: 9.2332983 },
            contact: { phone: '+49 7121 93210' },
        });
    });

    it('keeps the existing Alleencenter record in Asperg with the practice map destination', () => {
        const matches = active.filter(vet => vet.contact.phone?.replace(/\D/g, '').replace(/^49/, '0') === '071412993299');
        expect(matches.map(vet => vet.id)).toEqual(['Stuttgart-140']);
        expect(matches[0]).toMatchObject({
            practice_name: 'Tierarztpraxis Alleencenter',
            city: 'Asperg',
            address: 'Südliche Alleenstraße 6, 71679 Asperg',
            coordinates: { lat: 48.9041876, lng: 9.1470556 },
            contact: { google_maps: 'https://www.google.com/maps/search/?api=1&query=48.9041876%2C9.1470556' },
        });
    });

    it.each([
        ['Internal-Potsdam-1', 'Am Wildpark 1', '03315057560', 52.3934163, 13.0108485],
        ['Internal-Regensburg-1', 'Hofer Straße 11', '09414629690', 49.0602388, 12.1320139],
        ['Stuttgart-144', 'August-Lämmle-Straße 51', '0712193210', 48.4862937, 9.2332983],
    ] as const)('uses the owner appointment number and the provider’s map destination for %s', (id, street, phone, lat, lng) => {
        const vet = byId.get(id);
        expect(vet?.address).toContain(street);
        expect(vet?.contact.phone?.replace(/\D/g, '').replace(/^49/, '0')).toBe(phone);
        expect(vet?.coordinates).toEqual({ lat, lng });
    });

    it('lists the shared reception for appointments at the Berlin centre’s Kufsteiner Straße rooms', () => {
        expect(byId.get('Berlin-24')?.contact.phone).toBe('+49 30 8542050');
    });

    it('holds the unresolved Sachsenhausen practice while preserving the Berger listing', () => {
        expect(heldPractices.find(vet => vet.id === 'Frankfurt-55')?.address).toContain('Textorstraße 93');
        expect(byId.get('Frankfurt-61')?.contact.phone).toBe('+49 69 618451');
    });

    it('omits held practices from the active directory and marker groups', () => {
        const markers = new Set(groupMapPractices(active).flatMap(group => group.vets.map(vet => vet.id)));
        for (const practice of heldPractices) {
            expect(byId.has(practice.id)).toBe(false);
            expect(markers.has(practice.id)).toBe(false);
        }
    });

    it.each(['Hamburg-104', 'Hamburg-106', 'Munich-136', 'Stuttgart-143'])(
        'preserves the emergency claim correction for %s', id => {
            const practice = byId.get(id) ?? heldPractices.find(row => row.id === id) as Vet | undefined;
            expect(practice).toBeDefined();
            expect(practice?.verification.emergency_services).toBeFalsy();
            expect(practice?.verification.english_signals.join(' ')).not.toMatch(/emergency service/i);
        },
    );

    it.each(['Hamburg-105', 'Nuremberg-New-6'])('does not advertise continuous emergency intake for %s', id => {
        const practice = byId.get(id);
        expect(practice).toBeDefined();
        expect(is24HourEmergency(practice?.verification.emergency_services)).toBe(false);
    });

    it('shows the Munich university clinic once and keeps its public appointments number', () => {
        expect(byId.has('munich-lmu-kleintierklinik')).toBe(false);
        expect(byId.get('Internal-1')?.contact.phone?.replace(/\D/g, '').replace(/^49/, '0')).toBe('08921802650');
    });

    it('keeps the practices at Sülldorfer Kirchenweg 2 and Rodigallee 85 associated with their own contacts', () => {
        expect(byId.get('Hamburg-84')?.practice_name).toContain('Blankeneser Bahnhof');
        expect(byId.get('Hamburg-84')?.contact.phone?.replace(/\D/g, '').replace(/^49/, '0')).toBe('04086642428');
        expect(byId.get('Hamburg-80')?.contact.website).toContain('tierarztliche-spezialisten-hamburg');
        expect(byId.get('Hamburg-104')?.contact.website ?? heldPractices.find(row => row.id === 'Hamburg-104')?.contact.website).toBeFalsy();
    });
});
