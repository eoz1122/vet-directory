import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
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
