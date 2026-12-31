import { cleanup, render, screen, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import GermanDogEtiquette from './GermanDogEtiquette';

afterEach(cleanup);

function openGuide() {
    render(<HelmetProvider><MemoryRouter><GermanDogEtiquette /></MemoryRouter></HelmetProvider>);
    return within(screen.getByRole('article'));
}

it('keeps German requests and their meanings together in the shared guide table', () => {
    const article = openGuide();
    const table = article.getByRole('table', { name: 'What to say when you meet another dog' });
    expect(table.hasAttribute('class')).toBe(false);
    const request = within(table).getByRole('rowheader', { name: 'Könnten Sie Ihren Hund bitte anleinen?' });
    expect(request.lang).toBe('de');
    expect(request.closest('tr')?.textContent).toContain('Could you put your dog on a lead, please?');
    expect(article.getByText('Bitte nicht, mein Hund braucht Abstand.').lang).toBe('de');
    expect(article.getByText('Please don’t. My dog needs space.')).toBeTruthy();
});

it('links readers to the six city ticket guides and the Berlin dog run map section', () => {
    const article = openGuide();
    const links = article.getAllByRole('link').filter(a => a.closest('.prose'));
    const destinations = links.map(a => a.getAttribute('href'));
    expect(destinations).toContain('/blog/best-dog-parks-berlin#parks');
    for (const city of ['berlin', 'cologne', 'frankfurt', 'hamburg', 'munich', 'stuttgart']) {
        expect(destinations).toContain('/blog/public-transport-with-dogs-' + city);
    }
});
