import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import Header from './Header';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it.each([['/quality-promise', 'Our method'], ['/contact', 'Contact']])('marks the current destination on %s', (path, label) => {
    render(<MemoryRouter initialEntries={[path]}><Header /></MemoryRouter>);
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(navigation).getByRole('link', { name: label }).getAttribute('aria-current')).toBe('page');
    expect(within(navigation).getByRole('link', { name: 'Guides' }).getAttribute('href')).toBe('/blog');
    expect(screen.getByRole('link', { name: 'EnglishSpeakingVets home' }).getAttribute('href')).toBe('/');
});

it('measures wrapped header clearance and cleans up its observer and owned CSS value', () => {
    let height = 184;
    let resize: (() => void) | undefined;
    const disconnect = vi.fn();
    vi.stubGlobal('ResizeObserver', class {
        constructor(callback: () => void) { resize = callback; }
        observe = vi.fn();
        disconnect = disconnect;
    });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
        return { height: this.tagName === 'HEADER' ? height : 0 } as DOMRect;
    });
    const { unmount } = render(<MemoryRouter><Header /></MemoryRouter>);
    expect(screen.getByRole('banner').hasAttribute('data-sticky-site-header')).toBe(true);
    expect(document.documentElement.style.getPropertyValue('--site-header-height')).toBe('184px');
    height = 264;
    resize?.();
    expect(document.documentElement.style.getPropertyValue('--site-header-height')).toBe('264px');
    unmount();
    expect(disconnect).toHaveBeenCalledOnce();
    expect(document.documentElement.style.getPropertyValue('--site-header-height')).toBe('');
});
