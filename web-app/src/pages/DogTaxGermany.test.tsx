import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import DogTaxGermany from './DogTaxGermany';

afterEach(cleanup);

it('pairs each official registration route with its deadline and standard annual tax', () => {
    render(<HelmetProvider><MemoryRouter><DogTaxGermany /></MemoryRouter></HelmetProvider>);
    const guide = within(screen.getByRole('article'));
    const cities = [
        ['Berlin', 'service.berlin.de', /immediately/i, '€120'],
        ['Hamburg', 'www.hamburg.de', /two weeks/i, '€90'],
        ['Munich', 'stadt.muenchen.de', /two weeks/i, '€100'],
        ['Frankfurt', 'verwaltung-online.frankfurt.de', /two weeks/i, '€102'],
        ['Cologne', 'www.stadt-koeln.de', /four weeks/i, '€174'],
    ] as const;
    for (const [city, host, deadline, rate] of cities) {
        const section = guide.getByRole('region', { name: city });
        const link = within(section).getByRole('link', { name: /register your dog/i });
        expect(new URL(link.getAttribute('href')!).hostname).toBe(host);
        expect(section.textContent).toMatch(deadline);
        expect(section.textContent).toContain(rate);
    }
    const berlin = guide.getByRole('region', { name: 'Berlin' });
    expect(berlin.textContent).toMatch(/one month/i);
    const cologne = guide.getByRole('region', { name: 'Cologne' });
    expect(cologne.textContent).toMatch(/40 cm.*or.*20 kg/i);
});
