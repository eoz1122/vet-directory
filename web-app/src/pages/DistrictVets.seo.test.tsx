import { render, screen, waitFor, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { DistrictVetsFixture as DistrictVets } from '../../tests/CityVetsFixture';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));
vi.mock('../components/vet/ConfirmEnglish', () => ({ ConfirmEnglish: () => null }));
vi.mock('../components/vet/ReportIssueLink', () => ({ default: () => null }));

function renderDistrict(path: string) {
    return render(
        <HelmetProvider>
            <MemoryRouter initialEntries={[path]}>
                <Routes>
                    <Route path="/vets/:city/:district" element={<DistrictVets />} />
                </Routes>
            </MemoryRouter>
        </HelmetProvider>,
    );
}

function getStructuredData(type: string) {
    return Array.from(
        document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
    )
        .map((script) => JSON.parse(script.textContent || 'null'))
        .find((schema) => schema?.['@type'] === type);
}

describe('DistrictVets search and trust contract', () => {
    it('uses the first-party evidence label for the Leutzsch practice', () => {
        renderDistrict('/vets/leipzig/leutzsch');

        expect(screen.getByText('Practice website')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'View source' }).getAttribute('href')).toBe('https://tierarztpraxis-leutzsch.de/pages/team.php');
        expect(screen.queryByText('Community Verified')).toBeNull();
    });

    it('uses count, district, and city in the title with listing-derived copy', async () => {
        renderDistrict('/vets/berlin/prenzlauer-berg');

        await waitFor(() => {
            expect(document.title).toBe(
                '3 English-Speaking Vets in Prenzlauer Berg, Berlin',
            );
        });

        expect(screen.getByRole('heading', {
            level: 1,
            name: '3 English-Speaking Vets in Prenzlauer Berg, Berlin',
        })).toBeTruthy();
        expect(screen.getAllByText('English support checked by EnglishSpeakingVets')).toHaveLength(3);
        expect(screen.queryByText(/3 are community-confirmed/i)).toBeNull();
        expect(screen.queryByText(/community-Verified/i)).toBeNull();
        expect(screen.queryByText(/without any language barriers/i)).toBeNull();
        expect(
            document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
        ).toContain('Prenzlauer Berg, Berlin');
    });

    it('keeps the evidence-rich district detail in a collapsed mobile disclosure', () => {
        renderDistrict('/vets/frankfurt/bockenheim');

        const disclosure = screen.getByText('About vet care in Bockenheim')
            .closest('details');
        expect(disclosure).toBeTruthy();
        expect(disclosure?.hasAttribute('open')).toBe(false);
        expect(disclosure?.textContent).toMatch(/English/i);
    });

    it('does not describe every listed practice as verified', () => {
        renderDistrict('/vets/hamburg/bramfeld');

        expect(screen.getByRole('heading', {
            level: 2,
            name: 'Practice in Bramfeld',
        })).toBeTruthy();
        expect(screen.getAllByRole('article')).toHaveLength(1);
        expect(screen.getAllByText('English support checked by EnglishSpeakingVets')).toHaveLength(1);
        expect(screen.queryByText(/awaiting directory review/i)).toBeNull();
    });

    it('gives an online consultation booking advice that also works without a visit', () => {
        renderDistrict('/vets/berlin/mitte');
        expect(screen.getByText('Online consultations')).toBeTruthy();
        const planning = screen.getByRole('region', { name: 'Prepare for your appointment' });
        expect(within(planning).getByText('Check how to book and which records to have ready.')).toBeTruthy();
    });

    it('keeps a single-practice district out of the index until it has more local depth', async () => {
        renderDistrict('/vets/leipzig/gohlis');

        await waitFor(() => {
            expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content'))
                .toBe('noindex');
        });

        expect(getStructuredData('CollectionPage')).toBeUndefined();
        expect(screen.getByRole('region', { name: 'Prepare for your appointment' })).toBeTruthy();
        const booking = screen.getByRole('complementary', { name: 'Before you book' });
        expect(within(booking).getByText(/Ask who can see your pet in English/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Compare practices across Leipzig' }).getAttribute('href'))
            .toBe('/vets/leipzig');
    });

    it('does not publish a practice collection for an empty district', async () => {
        renderDistrict('/vets/leipzig/plagwitz');

        await waitFor(() => {
            expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content'))
                .toBe('noindex');
        });

        expect(getStructuredData('CollectionPage')).toBeUndefined();
        expect(screen.getByRole('heading', { level: 1, name: 'No practices listed in Plagwitz, Leipzig' })).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Compare practices across Leipzig' }).getAttribute('href'))
            .toBe('/vets/leipzig');
        expect(document.querySelector('meta[name="description"]')?.getAttribute('content'))
            .toMatch(/No practices are currently listed in Plagwitz, Leipzig/);
        expect(screen.queryByText(/trendy|canals|top-rated/i)).toBeNull();
    });
});
