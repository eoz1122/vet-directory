import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it, vi } from 'vitest';

import CityVets from '../../tests/CityVetsFixture';
import Home from './Home';

vi.mock('../data/vets.json', () => ({
    default: [
        ['Overnight Clinic', '24-hour emergency clinic'],
        ['Referral Desk', '24/7 emergency referral service'],
        ['Advice Line', '24/7 telephone advice only'],
        ['Weekend Closure', 'Closed on weekends'],
        ['Day Practice', 'Emergency treatment during opening hours'],
    ].map(([name, availability], index) => ({
        id: String(index), practice_name: name, city: 'Berlin', district: 'Mitte',
        address: 'Example Street, 10115 Berlin', coordinates: { lat: 52.52, lng: 13.4 },
        contact: {}, community_status: 'Verified',
        verification: { status: 'Verified', evidence_type: 'official_website', english_signals: [], emergency_services: availability },
    })),
}));

it.each(['/?city=Berlin&emergency=1', '/vets/berlin?emergency=1'])(
    'shows only on-site 24-hour care in the results at %s', (path) => {
        render(
            <HelmetProvider>
                <MemoryRouter initialEntries={[path]}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/vets/:city" element={<CityVets />} />
                    </Routes>
                </MemoryRouter>
            </HelmetProvider>,
        );
        expect(screen.getByRole('heading', { name: 'Overnight Clinic' })).toBeTruthy();
        for (const name of ['Referral Desk', 'Advice Line', 'Weekend Closure', 'Day Practice']) {
            expect(screen.queryByRole('heading', { name })).toBeNull();
        }
    },
);
