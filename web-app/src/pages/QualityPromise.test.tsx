import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { afterEach, describe, expect, it } from 'vitest';
import { evidenceLabels } from '../utils/directoryEvidence';
import QualityPromise from './QualityPromise';

afterEach(cleanup);

describe('QualityPromise freshness language', () => {
    it('describes periodic reviews without promising a monthly cadence', () => {
        render(
            <HelmetProvider>
                <MemoryRouter>
                    <QualityPromise />
                </MemoryRouter>
            </HelmetProvider>,
        );

        expect(screen.getByText(/review listings periodically/i)).toBeTruthy();
        expect(screen.getByText(/when the editor confirmed the research/i).textContent).toMatch(/record scan/i);
        expect(screen.getByRole('link', { name: 'See directory coverage by city' }).getAttribute('href'))
            .toBe('/english-speaking-vet-access-germany');
        expect(screen.queryByText(/monthly freshness check/i)).toBeNull();
        expect(screen.queryByText(/every 30 days/i)).toBeNull();
    });
    it('explains the public evidence labels and gives readers a working correction route', () => {
        render(<HelmetProvider><MemoryRouter><QualityPromise /></MemoryRouter></HelmetProvider>);
        const section = within(screen.getByRole('region', { name: 'What the labels mean' }));
        for (const label of Object.values(evidenceLabels)) {
            expect(section.getByRole('heading', { name: label, exact: true })).toBeTruthy();
        }
        expect(screen.getByRole('link', { name: 'See the Leipzig example' }).getAttribute('href')).toBe('/about#sources');
        expect(screen.getByRole('link', { name: 'Send a correction' }).getAttribute('href')).toBe('/contact?topic=report_issue');
    });
});
