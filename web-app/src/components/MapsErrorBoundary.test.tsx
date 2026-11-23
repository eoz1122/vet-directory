import { lazy, Suspense } from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MapsErrorBoundary from './MapsErrorBoundary';
import MapUnavailable from './MapUnavailable';

afterEach(() => { vi.restoreAllMocks(); });

describe('optional Maps error boundary', () => {
    it('contains a rejected lazy module and does not retry on ordinary rerenders', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
        const loader = vi.fn(() => Promise.reject(new Error('PRIVATE_CHUNK_DIAGNOSTIC')));
        const Widget = lazy(loader);
        const onError = vi.fn();
        const tree = () => <><input aria-label="Directory draft" /><MapsErrorBoundary onError={onError} fallback={<MapUnavailable />}>
            <Suspense fallback={<p>Loading map</p>}><Widget /></Suspense>
        </MapsErrorBoundary></>;
        const { rerender } = render(tree());
        const draft = screen.getByRole('textbox');
        expect(await screen.findByRole('heading', { name: 'Map unavailable' })).toBeTruthy();
        rerender(tree());
        expect(screen.getByRole('textbox')).toBe(draft);
        expect(loader).toHaveBeenCalledTimes(1);
        expect(onError).toHaveBeenCalledTimes(1);
        expect(document.body.textContent).not.toContain('PRIVATE_');
        const link = screen.getByRole('link', { name: 'Open Google Maps (opens in a new tab)' });
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
        expect(link.className).toContain('min-h-11');
    });
});
