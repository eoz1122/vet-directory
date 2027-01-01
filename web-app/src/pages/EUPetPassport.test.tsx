import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import EUPetPassport from './EUPetPassport';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><EUPetPassport /></MemoryRouter></HelmetProvider>);
    return within(screen.getByRole('article'));
}

it('answers onward travel before the contents and ties the limit to entry checks and rabies expiry', () => {
    const guide = openGuide();
    const lead = guide.getByText(/up to six months/i, { selector: 'p' });
    expect(lead.textContent).toMatch(/entry check/i);
    expect(lead.textContent).toMatch(/rabies.*expires/i);
    const contents = guide.getByRole('navigation', { name: /table of contents/i });
    expect(lead.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(guide.getByText(/ten days/i, {selector: 'li'}).textContent).toMatch(/issue.*endorsement/i);
});

it('directs first arrivals to the entry guide before the cover without losing the onward travel answer', () => {
    const guide = openGuide();
    const lead = guide.getByText(/up to six months/i, { selector: 'p' });
    expect(lead.textContent).toMatch(/certificate.*within the EU/i);
    const link = guide.getByRole('link', { name: /bringing your pet to Germany/i });
    expect(link.getAttribute('href')).toBe('/blog/moving-to-germany-with-pet');
    const cover = guide.getByRole('img', { name: /terrier/i });
    expect(lead.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(link.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it('shows the responsive passport cover after the opening travel advice', () => {
    const guide = openGuide();
    const travelAdvice = guide.getByText(/^Driving from Berlin to Prague/);
    const cover = guide.getByRole('img', { name: 'A terrier peeks out of a teal carrier with a pet passport in its pocket.' });
    const contents = guide.getByRole('navigation', { name: 'Table of Contents' });

    expect(travelAdvice.compareDocumentPosition(cover) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.compareDocumentPosition(contents) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cover.getAttribute('srcset')).toContain('pet-passport-terrier-480.webp 480w');
    expect(Number(cover.getAttribute('width')) / Number(cover.getAttribute('height'))).toBeCloseTo(16 / 9);
});

it('flags the older certificate and distinguishes passport eligibility from a return across the EU border', () => {
    const guide = openGuide();
    expect(guide.getByText(/577\/2013/, {selector: 'p'}).textContent).toMatch(/1 October 2026.*31 March 2027/);
    expect(guide.getByText(/primary place of residence/i, {selector: 'p'})).toBeTruthy();
    expect(guide.getByText(/before leaving the EU/i, {selector: 'p'}).textContent).toMatch(/antibody/);
    expect(guide.getByRole('link',{name:/German passport appointment guidance/i}).getAttribute('href')).toContain('verwaltung.bund.de');
});
