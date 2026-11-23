import { type ReactNode } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import GoogleMapsProvider from './GoogleMapsProvider';

const sdk = vi.hoisted(() => ({ status: 'LOADED' }));
vi.mock('@vis.gl/react-google-maps', () => ({
    APIProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
    useApiLoadingStatus: () => sdk.status,
    APILoadingStatus: { FAILED: 'FAILED', AUTH_FAILURE: 'AUTH_FAILURE' },
}));

describe('Google Maps failure status bridge', () => {
    it.each(['FAILED', 'AUTH_FAILURE'])('reports %s through the supported hook without replacing children', async (status) => {
        sdk.status = 'LOADED';
        const onError = vi.fn();
        const { rerender } = render(<GoogleMapsProvider apiKey="test-placeholder" onError={onError}><input aria-label="Retained child" /></GoogleMapsProvider>);
        const input = screen.getByRole('textbox');
        expect(onError).not.toHaveBeenCalled();
        sdk.status = status;
        rerender(<GoogleMapsProvider apiKey="test-placeholder" onError={onError}><input aria-label="Retained child" /></GoogleMapsProvider>);
        await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
        expect(screen.getByRole('textbox')).toBe(input);
        rerender(<GoogleMapsProvider apiKey="test-placeholder" onError={onError}><input aria-label="Retained child" /></GoogleMapsProvider>);
        expect(onError).toHaveBeenCalledTimes(1);
    });
});
