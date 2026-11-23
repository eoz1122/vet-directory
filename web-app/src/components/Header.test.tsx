import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import Header from './Header';

describe('Header', () => {
    afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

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

    it('provides 44 pixel navigation targets without bright-orange text', () => {
        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>,
        );

        const navigation = screen.getByRole('navigation');
        for (const link of within(navigation).getAllByRole('link')) {
            expect(link.className).toContain('min-h-11');
        }
        expect(within(navigation).getByRole('link', { name: /Directory/ }).className)
            .toContain('text-accent-ink');
    });
});
