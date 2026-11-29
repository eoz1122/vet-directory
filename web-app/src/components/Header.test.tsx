import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import Header from './Header';

it.each([['/quality-promise', 'Our method'], ['/contact', 'Contact']])('marks the current destination on %s', (path, label) => {
    render(<MemoryRouter initialEntries={[path]}><Header /></MemoryRouter>);
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(navigation).getByRole('link', { name: label }).getAttribute('aria-current')).toBe('page');
    expect(within(navigation).getByRole('link', { name: 'Guides' }).getAttribute('href')).toBe('/blog');
    expect(screen.getByRole('link', { name: 'EnglishSpeakingVets home' }).getAttribute('href')).toBe('/');
});
