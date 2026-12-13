import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import App from './App';

vi.mock('./components/CookieConsent', () => ({ default: () => null }));
vi.mock('./components/GoogleAnalyticsTracker', () => ({ default: () => null }));
vi.mock('./components/ScrollToTop', () => ({ default: () => null }));
vi.mock('./components/Header', () => ({ default: () => <header /> }));
vi.mock('./components/Footer', () => ({ default: () => <footer /> }));
vi.mock('./components/BlogSidebar', () => ({ default: () => <aside /> }));
vi.mock('./components/TableOfContents', () => ({ default: () => <nav /> }));
vi.mock('./components/RelatedPosts', () => ({ default: () => null }));

describe('guide routes', () => {
    beforeEach(() => {
        window.history.pushState({}, '', '/blog/dog-liability-insurance-germany');
    });

    it('routes the dog liability guide', async () => {
        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Dog Liability Insurance in Germany: Rules and Checklist (2026)',
        })).toBeTruthy();
    });

    it('routes the Cologne emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-cologne');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Cologne: Official Numbers and 24/7 Help (2026)',
        })).toBeTruthy();
    });

    it('routes the Ruhr emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-ruhr');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vets in Essen and Dortmund: Who to Call at Night',
        })).toBeTruthy();
    });

    it('routes the Düsseldorf emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-duesseldorf');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Düsseldorf: 24/7 Clinic Help (2026)',
        })).toBeTruthy();
    });

    it('routes the Stuttgart emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-stuttgart');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Stuttgart: Official Numbers & 24/7 Help (2026)',
        })).toBeTruthy();
    });

    it('routes the Hannover emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-hannover');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Hannover: TiHo 24-Hour Help (2026)',
        })).toBeTruthy();
    });

    it('routes the Bremen emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-bremen');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Bremen: Official Duty Number & Hours (2026)',
        })).toBeTruthy();
    });

    it('routes the Leipzig emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-leipzig');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Leipzig: Night & Weekend Help (2026)',
        })).toBeTruthy();
    });

    it('routes the Dresden emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-dresden');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Dresden: Official Duty Service (2026)',
        })).toBeTruthy();
    });

    it('routes the Nuremberg emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-nuremberg');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Nuremberg: 24/7 Critical Care (2026)',
        })).toBeTruthy();
    });

    it('routes the Karlsruhe emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-karlsruhe');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Karlsruhe: Official 24-Hour Duty Line (2026)',
        })).toBeTruthy();
    });

    it('routes the Bonn emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-bonn');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Bonn: Official Duty Rota and Hours (2026)',
        })).toBeTruthy();
    });

    it('routes the Münster emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-muenster');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Münster: Official 2026 Duty Rota',
        })).toBeTruthy();
    });

    it('routes the Mainz emergency guide', async () => {
        window.history.pushState({}, '', '/guides/emergency-vets-mainz');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Emergency Vet Mainz: Who to Call and When to Go to Hofheim',
        })).toBeTruthy();
    });

    it('routes the restricted-dog relocation guide', async () => {
        window.history.pushState({}, '', '/blog/moving-to-germany-with-restricted-dog');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Moving to Germany With a Pit Bull or Restricted Dog (2026)',
        })).toBeTruthy();
    });

    it('routes the international restricted-dog laws guide', async () => {
        window.history.pushState({}, '', '/blog/restricted-dog-laws-by-country');

        render(<App />);

        expect(await screen.findByRole('heading', {
            level: 1,
            name: 'Restricted Dog Laws by Country: Germany, UK and US (2026)',
        })).toBeTruthy();
    });
});
