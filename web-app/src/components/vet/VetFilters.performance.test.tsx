import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { VetFilters } from './VetFilters';

vi.mock('../PlaceAutocomplete', () => ({
    default: () => <div>SDK location search</div>,
}));

const baseProps = {
    vets: [],
    selectedCity: 'All',
    setSelectedCity: vi.fn(),
    searchTerm: '',
    setSearchTerm: vi.fn(),
    showVerifiedOnly: true,
    setShowVerifiedOnly: vi.fn(),
    showMobileOnly: false,
    setShowMobileOnly: vi.fn(),
    showEmergencyOnly: false,
    setShowEmergencyOnly: vi.fn(),
    userLocation: null,
    setUserLocation: vi.fn(),
    searchRadius: null,
    setSearchRadius: vi.fn(),
    onPlaceSelect: vi.fn(),
    onResetPagination: vi.fn(),
    mapApiError: false,
};

describe('VetFilters map loading', () => {
    it('uses high-contrast selected filter surfaces instead of pale fills with white text', () => {
        render(<VetFilters {...baseProps} showVerifiedOnly showEmergencyOnly showMobileOnly mapsEnabled={false} />);
        expect(screen.getByRole('button', { name: 'Practice, government or verified visitor report' }).className).toContain('bg-primary text-secondary');
        expect(screen.getByRole('button', { name: '🚑 24h Emergency' }).className).toContain('bg-status-emergency text-white');
        expect(screen.getByRole('button', { name: '🚐 Mobile' }).className).toContain('bg-status-mobile text-primary');
    });
    it('keeps radius and location controls touch-sized without a horizontal strip', () => {
        render(<VetFilters {...baseProps} userLocation={{ lat: 52.5, lng: 13.4 }} mapsEnabled={false} />);
        for (const name of ['Change Location', '1 km', '50 km', 'Any Distance', 'Practice, government or verified visitor report', '🚑 24h Emergency', '🚐 Mobile']) {
            const button = screen.getByRole('button', { name });
            expect(button.className).toContain('min-h-11');
        }
        expect(screen.getByRole('button', { name: '1 km' }).parentElement?.className).toContain('flex-wrap');
    });
    it('wraps city filters and preserves touch-friendly sizing at narrow widths', () => {
        render(
            <VetFilters
                {...baseProps}
                vets={[
                    ...['Berlin', 'Hamburg', 'Frankfurt', 'Munich', 'Stuttgart', 'Cologne', 'Leipzig', 'Nuremberg', 'Dresden']
                        .map((city) => ({ city })),
                ] as never}
                mapsEnabled={false}
                onEnableMaps={vi.fn()}
            />,
        );

        const berlinButton = screen.getByRole('button', { name: 'Berlin' });
        expect(berlinButton.parentElement?.className).toContain('flex-wrap');
        expect(berlinButton.parentElement?.className).not.toContain('flex-nowrap');
        expect(berlinButton.className).toContain('min-h-11');
    });

    it('uses an activation control instead of mounting the Maps SDK on mobile', () => {
        const onEnableMaps = vi.fn();

        render(
            <VetFilters
                {...baseProps}
                mapsEnabled={false}
                onEnableMaps={onEnableMaps}
            />,
        );

        expect(screen.queryByText('SDK location search')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'Activate location search' }));
        expect(onEnableMaps).toHaveBeenCalledOnce();
    });

    it('mounts the Maps-backed location search after activation', async () => {
        render(
            <VetFilters
                {...baseProps}
                mapsEnabled
                onEnableMaps={vi.fn()}
            />,
        );

        expect(await screen.findByText('SDK location search')).toBeTruthy();
    });

    it('uses readable contrast for mobile filter labels', () => {
        render(
            <VetFilters
                {...baseProps}
                mapsEnabled={false}
                onEnableMaps={vi.fn()}
            />,
        );

        expect(screen.getByText('Search by location').className).toContain('text-primary/80');
        expect(screen.getByText('Refine results').parentElement?.className).toContain('text-primary/80');
        expect(screen.getByRole('button', { name: 'Activate location search' }).className).toContain('text-primary/70');
    });
});
