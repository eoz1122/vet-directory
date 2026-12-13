import { render, screen } from '@testing-library/react';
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
    it('explains mapped and community-verified totals together', () => {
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

        expect(screen.getByText(new RegExp(
            `${displayable.length} mapped practices, including ${verified.length} community-verified listings`,
            'i',
        ))).toBeTruthy();
        expect(screen.getByText('Directory research')).toBeTruthy();
    });
});
