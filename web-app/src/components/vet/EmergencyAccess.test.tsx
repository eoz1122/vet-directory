import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import vets from '../../data/vets.json';
import type { Vet } from '../../types/vet';
import { MapPracticeDetails } from '../map/MapPracticeDetails';
import { MapPracticePicker } from '../map/MapPracticePicker';
import { VetCard } from './VetCard';

const fu = vets.find(vet => vet.id === 'Berlin-5') as Vet;

it.each([
    ['Berlin directory', <VetCard vet={fu} localDirectory />],
    ['directory search', <VetCard vet={fu} directoryLayout />],
    ['map details', <MapPracticeDetails vet={fu} />],
])('distinguishes required after-hours registration from routine appointments on the %s', (_, view) => {
    render(<MemoryRouter>{view}</MemoryRouter>);
    const card = screen.getByText('24h Emergency Service', { exact: false }).parentElement!;
    expect(card.textContent).toMatch(/08:00.*18:00.*10:00.*18:00/);
    const emergency = screen.getByRole('link', { name: /call.*after.hours/i });
    expect(emergency.getAttribute('href')).toBe('tel:+491603758447');
    expect(screen.getByRole('link', { name: /appointment/i }).getAttribute('href')?.replace(/\s/g, '')).toMatch(/3083862422$/);
    expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toContain('/we20/tierhalter/notdienst/');
});

it('flags the after-hours call requirement before opening the FU map pin', () => {
    render(<MapPracticePicker vets={[fu]} area={false} onClose={() => {}} onSelect={() => {}} />);
    expect(screen.getByRole('button', { name: /Select Klinik/ }).textContent).toMatch(/call first after hours/i);
});

describe.each([
    { id: 'Berlin-5', lat: 52.4302981, lng: 13.2373596, note: /Potsdamer Chaussee.*Oertzenweg.*veterinary library/i, source: 'https://www.vetmed.fu-berlin.de/einrichtungen/kliniken/we20/tierhalter/notdienst/index.html' },
    { id: 'Berlin-32', lat: 52.5087886, lng: 13.5556391, note: /ring.*brown door.*main road.*reptiles.*exotic.*in advance/i, source: 'https://www.anicura.de/standorte/berlin-biesdorf/kontakt/' },
    { id: 'Berlin-9', lat: 52.4974137, lng: 13.3248514, note: /call.*before travelling/i, source: 'https://tierarzt-baerenwiese.de/kontakt/' },
    { id: 'Berlin-81', lat: 52.433666, lng: 13.247005, note: /dog or cat.*come straight.*weekend.*main entrance/i, source: 'https://www.valeratierklinikberlin.com/notfall/' },
])('verified emergency arrival for $id', ({ id, lat, lng, note, source }) => {
    const vet = vets.find(row => row.id === id) as Vet;
    const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng;
    it('positions the marker at the owner arrival destination', () => {
        expect(vet.coordinates).toEqual({ lat, lng });
    });
    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('gives the correct instructions and destination on the %s', (_, view) => {
        const { container } = render(<MemoryRouter>{view}</MemoryRouter>);
        expect(container.textContent).toMatch(note);
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe(source);
        const maps = screen.getAllByRole('link').filter(a => a.getAttribute('href')?.includes('google.com/maps/'));
        expect(maps.length).toBeGreaterThan(0);
        for (const link of maps) expect(link.getAttribute('href')).toBe(directions);
    });
});

describe('AniCura Niendorf daytime access', () => {
    const practice = vets.find(vet => vet.id === 'Hamburg-74') as Vet;

    it.each([
        ['city card', <VetCard vet={practice} localDirectory />],
        ['directory card', <VetCard vet={practice} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={practice} />],
    ])('separates routine appointments from the Hamburg duty service on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByRole('heading', { name: practice.practice_name })).toBeTruthy();
        expect(screen.queryByText('24h Emergency Service')).toBeNull();
        expect(screen.getByText(/Monday to Friday.*08:00.*18:30/)).toBeTruthy();
        expect(screen.getByRole('link', { name: /routine appointments/i }).getAttribute('href')?.replace(/\s/g, '')).toBe('tel:04055204088');
        expect(screen.getByRole('link', { name: /Hamburg veterinary duty service/i }).getAttribute('href')).toBe('tel:+4940434379');
        expect(screen.getByRole('link', { name: /duty roster/i }).getAttribute('href')).toBe('https://tieraerztekammer-hamburg.de/aktueller-notdienstplan');
    });
});

describe.each([
    { id: 'Internal-1', point: [48.1520803, 11.5870728], note: /come directly.*dogs and cats|dogs and cats.*come directly/i, phone: '08921802650' },
    { id: 'Munich-132', point: [48.0321973, 11.5817977], note: /12a.*left.*20:00.*08:00.*Bajuwarenring 10/i, phone: '08963893020' },
    { id: 'Munich-134', point: [48.1121654, 11.7159223], note: /small mammals.*reptiles.*birds/i, phone: '08946148510' },
])('Munich emergency access for $id', ({ id, point, note, phone }) => {
    const vet = vets.find(record => record.id === id) as Vet;
    it('uses the clinic location for the marker', () => {
        expect([vet.coordinates.lat, vet.coordinates.lng]).toEqual(point);
    });
    it.each([
        ['city', <VetCard vet={vet} localDirectory />],
        ['search', <VetCard vet={vet} directoryLayout />],
        ['map', <MapPracticeDetails vet={vet} />],
    ])('gives the correct arrival and phone action on the %s', (_, view) => {
        const { container } = render(<MemoryRouter>{view}</MemoryRouter>);
        expect(container.textContent).toMatch(note);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        const tel = screen.getByRole('link', { name: id === 'Internal-1' ? /routine appointments/i : /call/i });
        expect(tel.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:' + phone);
        if (id === 'Munich-132') {
            const day = screen.getByRole('link', { name: /day clinic directions/i });
            const night = screen.getByRole('link', { name: /night clinic directions/i });
            expect(new URL(day.getAttribute('href')!).searchParams.get('destination')).toBe('Bajuwarenring 12a, 82041 Oberhaching');
            expect(new URL(night.getAttribute('href')!).searchParams.get('destination')).toBe('48.0321973,11.5817977');
        }
    });
});

describe.each([
    { id: 'Hannover-New-1', point: [52.3275581, 9.7786537] },
    { id: 'Internal-6', point: [52.3553441, 9.8005454] },
])('Hannover emergency access for $id', ({ id, point }) => {
    const vet = vets.find(row => row.id === id) as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('shows the clinic’s published route and intake on the %s', (_, view) => {
        const { container } = render(<MemoryRouter>{view}</MemoryRouter>);
        expect([vet.coordinates.lat, vet.coordinates.lng]).toEqual(point);
        expect(screen.getByText(/24h Emergency Service/)).toBeTruthy();
        if (id === 'Internal-6') {
            expect(screen.getByRole('link', { name: /dogs and cats/i }).getAttribute('href')?.replace(/\s/g, '')).toBe('tel:05119536200');
            expect(screen.getByRole('link', { name: /rabbits.*birds/i }).getAttribute('href')).toBe('tel:+495119536800');
            expect(container.textContent).toMatch(/building 280.*building 282.*right-hand entrance/i);
        } else {
            expect(container.textContent).toMatch(/24-hour emergency care at Hildesheimer Str. 386/i);
            expect(container.textContent).not.toMatch(/nightly closure|19:00 to 08:00/);
            expect(container.querySelector('a[href^="tel:"]')?.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:051198634848');
            expect(screen.getByRole('heading', { name: vet.practice_name })).toBeTruthy();
        }
    });
});

describe('Vet Zentrum Köln weekend access', () => {
    const vet = vets.find(row => row.id === 'Cologne-New-3') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('distinguishes on-site intake from phone hours on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText(/24h Emergency Service/)).toBeTruthy();
        expect(screen.getByText(/phone is unanswered.*weekends/i)).toBeTruthy();
        expect(screen.getByText(/life-threatening emergency.*come directly/i)).toBeTruthy();
        expect(screen.getByText(/whether the dog and cat wards have space/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: /weekday phone.*07:00.*19:00/i }).getAttribute('href')?.replace(/\s/g, '')).toBe('tel:0221545764');
        expect(screen.getByRole('link', { name: /check current clinic capacity/i }).getAttribute('href')).toBe('https://www.vetzentrum-koeln.de/klinikauslastung/');
        expect([vet.coordinates.lat, vet.coordinates.lng]).toEqual([50.9384139, 6.9040555]);
    });
});

describe.each([
    { id: 'stuttgart-anicura-plieningen', destination: '48.69803,9.21901', phoneLabel: /limited after hours/i, instructions: /emergencies can come directly.*phone cover is limited/i, phone: 'tel:+49711637380' },
    { id: 'nuremberg-hafen-24h', destination: '49.4095742,11.0487749', phoneLabel: /regular hours/i, instructions: /life-threatening emergency.*come directly.*recorded message/i, phone: 'tel:+49911643110' },
])('emergency access for $id', ({ id, destination, phoneLabel, instructions, phone }) => {
    const vet = vets.find(row => row.id === id) as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('gives the clinic destination and the limits of phone access on the %s', (_, view) => {
        const { container } = render(<MemoryRouter>{view}</MemoryRouter>);
        expect([vet.coordinates.lat, vet.coordinates.lng].join(',')).toBe(destination);
        expect(container.querySelector('a[href*="destination="]')?.getAttribute('href')).toBe('https://www.google.com/maps/dir/?api=1&destination=' + destination);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(instructions)).toBeTruthy();
        expect(screen.getByRole('link', { name: phoneLabel }).getAttribute('href')?.replace(/\s/g, '')).toBe(phone);
    });
});

describe('Essen after-hours arrivals', () => {
    const vet = vets.find(row => row.id === 'essen-tierklinik-apelt') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('pairs the emergency phone with the clinic’s call-ahead request on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(/Monday to Friday.*08:30 to 18:00.*asks you to call before you travel/i)).toBeTruthy();
        const phone = screen.getByRole('link', { name: /call the clinic.*201 342604/i });
        expect(phone.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:+49201342604');
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe('https://tieraerztliche-klinik.de/kontakt/');
    });
});

describe('Hofheim overnight access', () => {
    const vet = vets.find(row => row.id === 'Frankfurt-50') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('distinguishes on-site emergency intake from weekday phone hours on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(/at night and on weekends.*go directly.*phone is unstaffed/i)).toBeTruthy();
        expect(screen.getByText(/life-threatening emergencies.*other acute cases.*written referral/i)).toBeTruthy();
        const phone = screen.getByRole('link', { name: /weekday phone.*08:00 to 19:00/i });
        expect(phone.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:+496192290290');
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe('https://www.tierklinik-hofheim.de/die-klinik/notfallambulanz.html');
    });
});

describe('Kalbach emergency access', () => {
    const vet = vets.find(row => row.id === 'Frankfurt-60') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('pairs the clinic’s call-before-travel instruction with its number on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(/life-threatening emergencies around the clock.*call before you travel/i)).toBeTruthy();
        const phone = screen.getByRole('link', { name: /call before you travel.*69 300651550/i });
        expect(phone.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:+4969300651550');
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe('https://www.tierklinik-kalbach.de/notdienst');
    });
});

describe('Bökelberg emergency access', () => {
    const vet = vets.find(row => row.id === 'moenchengladbach-anicura-boekelberg') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('distinguishes direct emergency arrival from the weekend duty service on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(/life-threatening emergency.*go straight to a nearby small-animal clinic/i)).toBeTruthy();
        expect(screen.getByText(/usual vet first.*call your local weekend duty service before travelling/i)).toBeTruthy();
        const phone = screen.getByRole('link', { name: /call AniCura Bökelberg.*2161 926020/i });
        expect(phone.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:+492161926020');
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe('https://www.anicura.de/standorte/tierarztliche-klinik-vom-bokelberg/kontakt/');
    });
});

describe('Ismaning emergency access', () => {
    const vet = vets.find(row => row.id === 'Internal-4') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('shows when to call and routes owners to the clinic on the %s', (_, view) => {
        const { container } = render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(/Monday to Friday.*08:00 to 20:00.*weekends and public holidays.*10:00 to 20:00/i)).toBeTruthy();
        expect(screen.getByText(/outside phone hours or if the lines are busy.*go directly/i)).toBeTruthy();
        const phone = screen.getByRole('link', { name: /call during phone hours.*089 54045640/i });
        expect(phone.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:08954045640');
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe('https://tierklinik-ismaning.de/24-7-notfallversorgung-und-op-bereitschaft/');
        expect([vet.coordinates.lat, vet.coordinates.lng]).toEqual([48.23101, 11.6797]);
        expect(container.querySelector('a[href*="destination="]')?.getAttribute('href')).toBe('https://www.google.com/maps/dir/?api=1&destination=48.23101,11.6797');
    });
});

describe('Leipzig University emergency access', () => {
    const vet = vets.find(row => row.id === 'leipzig-university-kleintierklinik') as Vet;

    it.each([
        ['city card', <VetCard vet={vet} localDirectory />],
        ['directory card', <VetCard vet={vet} directoryLayout />],
        ['map popup', <MapPracticeDetails vet={vet} />],
    ])('separates direct critical intake, reception and the duty service on the %s', (_, view) => {
        render(<MemoryRouter>{view}</MemoryRouter>);
        expect(screen.getByText('24h Emergency Service', { exact: false })).toBeTruthy();
        expect(screen.getByText(/life-threatening emergency.*go directly.*An den Tierkliniken 23/i)).toBeTruthy();
        expect(screen.getByText(/less urgent.*regular vet.*outside opening hours/i)).toBeTruthy();
        const reception = screen.getByRole('link', { name: /reception and appointments.*341 97 38711/i });
        expect(reception.getAttribute('href')?.replace(/\s/g, '')).toBe('tel:+493419738711');
        const duty = screen.getByRole('link', { name: /Saxon veterinary duty service.*1805 843736/i });
        expect(duty.getAttribute('href')).toBe('tel:+491805843736');
        expect(screen.getByRole('link', { name: 'Clinic emergency instructions' }).getAttribute('href')).toBe('https://kleintierklinik.uni-leipzig.de/');
        const maps = screen.getAllByRole('link').filter(a => a.getAttribute('href')?.includes('google.com/maps/'));
        expect(maps.length).toBeGreaterThan(0);
        for (const link of maps) expect(link.getAttribute('href')).toBe('https://www.google.com/maps/dir/?api=1&destination=51.318882,12.3926076');
    });

    it('places the marker at the small-animal clinic building in Zentrum-Südost', () => {
        expect(vet.district).toBe('Zentrum-Südost');
        expect(vet.coordinates).toEqual({ lat: 51.318882, lng: 12.3926076 });
    });
});
