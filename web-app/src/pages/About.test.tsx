import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { afterEach, describe, expect, it } from 'vitest';
import About from './About';

afterEach(cleanup);
const show = () => render(<HelmetProvider><MemoryRouter><About /></MemoryRouter></HelmetProvider>);
describe('factual About page', () => {
    it('explains the actual directory rather than an unconfirmed personal origin story', () => {
        show();
        expect(screen.getByRole('heading', { level: 1, name: 'About EnglishSpeakingVets' })).toBeTruthy();
        expect(screen.queryByText(/very bad Tuesday|Born on a Sofa|Chief Happiness Officer|Tempelhofer Feld/i)).toBeNull();
        expect(screen.getByText(/not a veterinary practice/i)).toBeTruthy();
    });
    it('explains funding honestly and links to evidence standards and corrections', () => {
        show();
        expect(screen.getByRole('heading', { name: 'How the site is funded' })).toBeTruthy();
        expect(screen.getByText(/may receive a commission/i)).toBeTruthy();
        expect(screen.getByRole('link', { name: 'How we check listings' }).getAttribute('href')).toBe('/quality-promise');
        expect(screen.getByRole('link', { name: 'Send a correction' }).getAttribute('href')).toBe('/contact?topic=report_issue');
    });
    it('does not download unnecessary story or team photography', () => {
        const { container } = show();
        expect(container.querySelectorAll('main img')).toHaveLength(0);
        expect(container.querySelector('main')?.textContent).not.toContain('\u2014');
    });
});
