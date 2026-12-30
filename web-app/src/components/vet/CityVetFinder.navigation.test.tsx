import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, Link, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CityVetFinder } from './CityVetFinder';
import type { Vet } from '../../types/vet';

vi.mock('./VetCard', () => ({ VetCard: ({ vet }: { vet: Vet }) => <article>{vet.practice_name}</article> }));
const vet = (city: string, district: string) => ({ id: city, city, district, practice_name: `${city} Practice`, address: 'Example', verification: { evidence_type: 'community' } } as Vet);
const berlin = [vet('Berlin', 'Mitte'), { ...vet('Berlin', 'Pankow'), id: 'pankow', practice_name: 'Pankow Practice' }];
const hamburg = [vet('Hamburg', 'Altona'), { ...vet('Hamburg', 'Eimsbüttel'), id: 'eimsbuettel', practice_name: 'Eimsbüttel Practice' }];
function Query() { return <output aria-label="Query">{useLocation().search}</output>; }

describe('city filter navigation', () => {
    beforeEach(() => { window.scrollTo = vi.fn(); });
    it('shares filters in URLs and does not leak districts across cities', () => {
        render(<MemoryRouter initialEntries={['/berlin']}><Query /><Link to="/hamburg">Next city</Link><Routes>
            <Route path="/berlin" element={<CityVetFinder city="Berlin" vets={berlin} />} />
            <Route path="/hamburg" element={<CityVetFinder city="Hamburg" vets={hamburg} />} />
        </Routes></MemoryRouter>);
        fireEvent.change(screen.getByLabelText('Filter by district'), { target: { value: 'Mitte' } });
        expect(screen.getByLabelText('Query').textContent).toContain('district=Mitte');
        expect(screen.queryByText('Pankow Practice')).toBeNull();
        fireEvent.click(screen.getByRole('link', { name: 'Next city' }));
        expect(screen.getByText('Hamburg Practice')).toBeTruthy();
        expect((screen.getByLabelText('Filter by district') as HTMLSelectElement).value).toBe('all');
    });
    it('ignores district URL values that do not belong to the current city', () => {
        render(<MemoryRouter initialEntries={['/hamburg?district=Mitte']}><CityVetFinder city="Hamburg" vets={hamburg} /></MemoryRouter>);
        expect(screen.getByText('Hamburg Practice')).toBeTruthy();
        expect((screen.getByLabelText('Filter by district') as HTMLSelectElement).value).toBe('all');
    });
    it('bounds a pasted city search consistently in the URL and input', () => {
        render(<MemoryRouter><Query /><CityVetFinder city="Berlin" vets={berlin} /></MemoryRouter>);
        fireEvent.change(screen.getByRole('searchbox', { name: 'Search Berlin vets' }), { target: { value: 'x'.repeat(10000) } });
        const params = new URLSearchParams(screen.getByLabelText('Query').textContent!);
        expect(params.get('s')).toHaveLength(200);
        expect((screen.getByRole('searchbox', { name: 'Search Berlin vets' }) as HTMLInputElement).value).toHaveLength(200);
    });
});
