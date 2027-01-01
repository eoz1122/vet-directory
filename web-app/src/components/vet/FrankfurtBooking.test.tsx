import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import records from '../../data/vets.json';
import type { Vet } from '../../types/vet';
import { filterDisplayableVets } from '../../utils/activeVets';
import { VetCard } from './VetCard';

const practices = filterDisplayableVets(records as Vet[]).filter(v => v.city === 'Frankfurt');
const practice = (id: number) => practices.find(v => v.id === 'Frankfurt-' + id)!;

describe('First visits in Frankfurt', () => {
    it('covers exactly the active practices and records when and where each route was checked', () => {
        expect(practices).toHaveLength(14);
        expect((records as Vet[]).filter(v => v.city === 'Frankfurt' && v.booking).map(v => v.id).sort())
            .toEqual(practices.map(v => v.id).sort());
        for (const vet of practices) {
            expect(vet.booking?.source_url).toMatch(/^https?:\/\//);
            expect(vet.booking?.checked_on).toMatch(/^\d{4}-\d{2}-\d{2}$/);
            expect(vet.booking?.first_visit).toBeTruthy();
            expect(vet.contact.website).not.toContain('google.com/maps');
        }
        expect(practice(93).practice_name).toBe('Tierärzte im Holzhausenviertel');
        expect(practice(93).contact.website).toBe('https://www.tierarzt-ffm.de/');
        expect(practice(63).practice_name).toContain('Moundrianakis');
    });

    it.each([
        [46, 'Book online', 'my.filu.vet/book/?lang=de&clinic_id=11', /Nordend/],
        [47, 'Book online', 'my.rex.app/en?clinic_id=b450b5da-0bf4-4ab6-945a-96fcaebbb095', /sign in/i],
        [48, 'Request an appointment', 'tierarzt-kraemer.de/termin-buchung/', /Neukunde/],
        [49, 'Book online', 'www.dr-hoech.de/onlinetermine', /Ich bin ein neuer Kunde/],
        [51, 'Book online', 'app.petsxl.com//#/signin/appointment-registration-start/82d9621f-0aed-4659-8ce3-e33d12d67d3a', /I am new here/],
        [54, 'Book online', 'www.eTermin.net/tierarzt-firle', /Hundesprechstunde/],
        [60, 'Register as a new patient', 'app.petsxl.com/#/signin/online-check-in-start/bc06af8e-197f-40fe-af33-4c8790c661d1', /does not reserve/],
        [64, 'Book online', 'app.petsxl.com/#/signin/appointment-registration-start/ce1b7a45-3bc1-4b0a-9541-4ac551916127', /I am new here/],
        [68, 'Book a home visit', 'felmo.de/termin/buchen?step=animals', /address/],
        [93, 'Book online', 'www.termin.vet/ffm/termin_buchen', /existing patients/],
    ] as const)('keeps the correct destination and intake instructions on %i', (id, label, url, advice) => {
        const vet = practice(id);
        const onSelect = vi.fn();
        render(<MemoryRouter><VetCard vet={vet} localDirectory onSelect={onSelect} /></MemoryRouter>);
        const card = within(screen.getByRole('article'));
        const link = card.getByRole('link', { name: label + ' at ' + vet.practice_name });
        expect(link.getAttribute('href')).toBe('https://' + url);
        expect(link.getAttribute('rel')).toContain('noopener');
        expect(card.getByText('First visit').parentElement?.textContent).toMatch(advice);
        if (id === 60) {
            expect(card.getByText(/Call before you travel so the emergency team/)).toBeTruthy();
            const phone = card.getByRole('link', { name: /Call before you travel/ });
            expect(phone.getAttribute('href')).toBe('tel:+49 69 300651550');
            expect(phone.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        }
        if (id === 68) expect(card.queryByRole('link', { name: /map/i })).toBeNull();
        fireEvent.click(link);
        expect(onSelect).not.toHaveBeenCalled();
    });

    it.each([61, 63, 79, 96])('keeps %i phone-first without implying open intake', id => {
        const vet = practice(id);
        render(<MemoryRouter><VetCard vet={vet} directoryLayout /></MemoryRouter>);
        const card = within(screen.getByRole('article'));
        expect(card.getByText('First visit').parentElement?.textContent).toMatch(/call|phone/i);
        expect(card.getByRole('link', { name: 'Call ' + vet.practice_name }).getAttribute('href')).toBe('tel:' + vet.contact.phone);
        expect(card.queryByRole('link', { name: /^(Book|Request|Register)/ })).toBeNull();
    });
});
