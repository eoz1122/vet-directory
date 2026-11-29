import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import About from './About';
import Admin from './Admin';
import CityVets from './CityVets';
import Contact from './Contact';
import Impressum from './Impressum';
import NotFound from './NotFound';
import Privacy from './Privacy';
import QualityPromise from './QualityPromise';

describe('shared site pages', () => {
    const pages = [
        ['/about', About], ['/quality-promise', QualityPromise], ['/contact', Contact],
        ['/privacy', Privacy], ['/impressum', Impressum], ['/404', NotFound],
        ['/admin', Admin], ['/vets/missing-city', CityVets],
    ] as const;

    it.each(pages)('uses the directory masthead and one main heading on %s', (path, Page) => {
        const { container } = render(<HelmetProvider><MemoryRouter initialEntries={[path]}>
            <Routes><Route path={Page === CityVets ? '/vets/:city' : path} element={<Page />} /></Routes>
        </MemoryRouter></HelmetProvider>);
        expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy();
        expect(container.querySelectorAll('main h1')).toHaveLength(1);
        expect(screen.getByRole('main').classList.contains('info-frame')).toBe(true);
        const sections = [...container.querySelectorAll('.info-body > section[id]')];
        if ([About, Privacy, Impressum, QualityPromise].some(component => component === Page)) {
            expect(sections.length).toBeGreaterThan(2);
            for (const section of sections) {
                expect(container.querySelector('.info-contents a[href="#' + section.id + '"]')).toBeTruthy();
            }
        }
    });
});
