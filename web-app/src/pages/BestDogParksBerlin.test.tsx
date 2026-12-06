import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import BestDogParksBerlin from './BestDogParksBerlin';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><BestDogParksBerlin /></MemoryRouter></HelmetProvider>);
    return within(screen.getByRole('article'));
}

it('directs owners to a fenced run before the contents and keeps the fountain exclusion attached to Friedrichshain', () => {
    const article = openGuide();
    const run = article.getByRole('link', { name: /Mauerpark rules and map/i });
    expect(run.compareDocumentPosition(article.getByRole('navigation', { name: /Table of Contents/i })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(run.getAttribute('href')).toContain('berlin.de/ba-pankow/');
    const mauerpark = article.getByRole('heading', { name: 'Mauerpark' }).parentElement!;
    expect(mauerpark.textContent).toMatch(/fenced run.*Bernauer Straße/i);
    expect(mauerpark.textContent).toMatch(/southern entrance.*Eberswalder Straße/i);
    const park = article.getByRole('heading', { name: 'Volkspark Friedrichshain' }).parentElement!;
    expect(park.textContent).toMatch(/fenced.*Virchowstraße/i);
    expect(park.textContent).toMatch(/dogs may not enter.*Märchenbrunnen/i);
});

it('distinguishes the dog beach from the two lakes with on-lead shoreline paths', () => {
    const article = openGuide();
    const beach = article.getByRole('heading', { name: 'Grunewaldsee' }).parentElement!;
    expect(beach.textContent).toMatch(/northwest shore/i);
    const lakes = article.getByRole('heading', { name: 'Schlachtensee and Krumme Lanke' }).parentElement!;
    expect(lakes.textContent).toMatch(/two metres/i);
    expect(lakes.textContent).toMatch(/public bathing sites/i);
    expect(within(lakes).getByRole('link', {name: /shoreline map/i}).getAttribute('href')).toContain('berlin.de/forsten/');
});
