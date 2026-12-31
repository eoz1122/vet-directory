import { render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import vetsData from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { getVerificationPresentation } from '../utils/verifiedLabel';
import VetAccessReport from './VetAccessReport';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));

describe('VetAccessReport', () => {
    it('explains listed and community-verified totals together', async () => {
        const displayable = filterDisplayableVets(vetsData as Vet[]);
        const verified = ['Frankfurt-51', 'Frankfurt-61', 'darmstadt-kniese-weber'];
        expect(displayable.filter(vet => getVerificationPresentation(vet).badge === 'Community Confirmed')
            .map(vet => vet.id).sort()).toEqual(verified);

        render(
            <HelmetProvider>
                <MemoryRouter>
                    <VetAccessReport />
                </MemoryRouter>
            </HelmetProvider>,
        );

        const title = 'Mapping English-Speaking Vets Across Germany';
        await waitFor(() => expect(document.title).toBe(title + ' | EnglishSpeakingVets'));
        expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(title);
        expect(screen.getByRole('heading', { level: 1, name: title })).toBeTruthy();

        expect(screen.getByText(new RegExp(
            `${displayable.length} listed practices, including ${verified.length} community-verified listings`,
            'i',
        ))).toBeTruthy();
        expect(screen.getByText('Directory research')).toBeTruthy();
        expect(screen.getAllByText('Practices listed')).toHaveLength(2);
        expect(screen.queryByText(/Last updated June/i)).toBeNull();
        const latest = displayable.map(v => v.verification.last_scanned).sort().at(-1);
        expect(screen.getByText(/Latest listing scan/).querySelector('time')?.dateTime).toBe(latest);
        expect(screen.getByText(/Report reviewed/).querySelector('time')?.dateTime).toBe('2026-12-31');
        expect(screen.getByText(/home visits without map pins/).textContent)
            .toContain(String(displayable.filter(v => v.home_visits_only).length));

    });
});
