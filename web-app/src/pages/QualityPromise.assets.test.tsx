import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { afterEach, describe, expect, it } from 'vitest';
import QualityPromise from './QualityPromise';

afterEach(cleanup);
describe('quality hero delivery', () => {
    it('reserves image geometry and prioritizes a responsive modern-format hero', () => {
        render(<HelmetProvider><MemoryRouter><QualityPromise /></MemoryRouter></HelmetProvider>);
        const image = screen.getByRole('img', { name: 'A calm, happy cat sitting on a sofa' });
        expect(image.getAttribute('width')).toBe('1024'); expect(image.getAttribute('height')).toBe('539');
        expect(image.getAttribute('src')).toBe('/images/quality-cat-768.webp');
        expect(image.getAttribute('srcset')).toBe('/images/quality-cat-480.webp 480w, /images/quality-cat-768.webp 768w, /images/quality-cat-1024.webp 1024w');
        expect(image.getAttribute('sizes')).toBe('(min-width: 1120px) 448px, (min-width: 800px) 38vw, calc(100vw - 32px)');
        expect(image.getAttribute('loading')).toBe('eager'); expect(image.getAttribute('fetchpriority')).toBe('high');
        expect(image.getAttribute('decoding')).toBe('async');
    });
});
