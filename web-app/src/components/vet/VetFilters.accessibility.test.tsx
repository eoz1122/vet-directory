import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Vet } from '../../types/vet';
import { VetFilters } from './VetFilters';

vi.mock('@vis.gl/react-google-maps', () => ({ useMapsLibrary: () => null }));
const props = {
    vets: [{ city: 'Berlin' }, { city: 'Hamburg' }] as Vet[], selectedCity: 'All', setSelectedCity: vi.fn(),
    searchTerm: '', setSearchTerm: vi.fn(), showVerifiedOnly: false, setShowVerifiedOnly: vi.fn(),
    showMobileOnly: false, setShowMobileOnly: vi.fn(), showEmergencyOnly: false, setShowEmergencyOnly: vi.fn(),
    userLocation: null, setUserLocation: vi.fn(), searchRadius: null, setSearchRadius: vi.fn(),
    onPlaceSelect: vi.fn(), onResetPagination: vi.fn(), mapsEnabled: false,
};
beforeEach(() => vi.clearAllMocks());

describe('directory filter label and panel relationships', () => {
    it('associates visible labels with their native text inputs', () => {
        render(<VetFilters {...props} />);
        const location = screen.getByLabelText('Search by location');
        const refine = screen.getByLabelText('Practice or place');
        for (const input of [location, refine]) {
            expect(input.id).toBeTruthy();
            expect(document.querySelector(`label[for="${input.id}"]`)).toBeTruthy();
        }
        expect(location.getAttribute('aria-labelledby')).toBeTruthy();
        expect(refine.getAttribute('aria-labelledby')).toBeTruthy();
    });
    it('keeps the visible location label connected after Google failure falls back to native search', async () => {
        render(<VetFilters {...props} mapsEnabled mapApiError />);
        const input = await screen.findByRole('textbox', { name: 'Search by location' });
        expect(input.id).toBeTruthy();
        const label = document.getElementById(input.getAttribute('aria-labelledby') || '');
        expect(label?.textContent?.trim()).toBe('Search by location');
        expect(label?.getAttribute('for')).toBe(input.id);
    });
    it('shows when a saved search has an advanced filter applied', () => {
        render(<VetFilters {...props} showEmergencyOnly />);
        expect(screen.getByRole('button', { name: /Refine results.*1 active/i })).toBeTruthy();
    });
    it('connects the refine toggle to its stable panel across opening and closing', () => {
        render(<VetFilters {...props} />);
        const toggle = screen.getByRole('button', { name: /Refine results/i });
        const panelId = toggle.getAttribute('aria-controls');
        expect(panelId).toBeTruthy();
        const panel = document.getElementById(panelId!);
        expect(panel?.getAttribute('role')).toBe('group');
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
        expect(panel?.className).toContain('hidden');
        fireEvent.click(toggle);
        expect(toggle.getAttribute('aria-expanded')).toBe('true');
        expect(panel?.className).not.toContain('hidden');
        expect(document.getElementById(panelId!)).toBe(panel);
        fireEvent.click(toggle);
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
        expect(panel?.className).toContain('hidden');
    });
    it('uses separate IDs for multiple filter instances', () => {
        const { container } = render(<><VetFilters {...props} /><VetFilters {...props} /></>);
        const ids = Array.from(container.querySelectorAll('[id]'), element => element.id);
        expect(ids.length).toBeGreaterThanOrEqual(8);
        expect(new Set(ids).size).toBe(ids.length);
    });
    it('announces the selected city and keeps selection callbacks unchanged', () => {
        render(<VetFilters {...props} selectedCity="Berlin" />);
        expect(screen.getByRole('group', { name: 'Filter by city' })).toBeTruthy();
        expect(screen.getByRole('button', { name: 'All', exact: true }).getAttribute('aria-pressed')).toBe('false');
        expect(screen.getByRole('button', { name: 'Berlin', exact: true }).getAttribute('aria-pressed')).toBe('true');
        fireEvent.click(screen.getByRole('button', { name: 'Hamburg', exact: true }));
        expect(props.setSelectedCity).toHaveBeenCalledWith('Hamburg');
        expect(props.onResetPagination).toHaveBeenCalledOnce();
    });
    it('announces the selected distance and the unrestricted option', () => {
        const { rerender } = render(<VetFilters {...props} userLocation={{ lat: 52.5, lng: 13.4 }} searchRadius={5} />);
        expect(screen.getByRole('group', { name: 'Distance from selected location' })).toBeTruthy();
        expect(screen.getByRole('button', { name: '5 km' }).getAttribute('aria-pressed')).toBe('true');
        expect(screen.getByRole('button', { name: '1 km' }).getAttribute('aria-pressed')).toBe('false');
        expect(screen.getByRole('button', { name: 'Any Distance' }).getAttribute('aria-pressed')).toBe('false');
        fireEvent.click(screen.getByRole('button', { name: 'Any Distance' }));
        expect(props.setSearchRadius).toHaveBeenCalledWith(null);
        rerender(<VetFilters {...props} userLocation={{ lat: 52.5, lng: 13.4 }} searchRadius={null} />);
        expect(screen.getByRole('button', { name: 'Any Distance' }).getAttribute('aria-pressed')).toBe('true');
    });
});

it('keeps rapid input while a URL update is pending and follows subsequent history and reset', () => {
    const { rerender } = render(<VetFilters {...props} />);
    const field = screen.getByLabelText('Practice or place') as HTMLInputElement;
    for (const letter of 'brunow') {
        fireEvent.input(field, { target: { value: field.value + letter } });
    }
    expect(props.setSearchTerm).toHaveBeenLastCalledWith('brunow');
    expect(field.value).toBe('brunow');
    // A previous route render can finish after the next keypress.
    rerender(<VetFilters {...props} searchTerm="bru" />);
    expect(field.value).toBe('brunow');
    rerender(<VetFilters {...props} searchTerm="brunow" />);
    rerender(<VetFilters {...props} searchTerm="Tegel" />);
    expect(field.value).toBe('Tegel');
    rerender(<VetFilters {...props} />);
    expect(field.value).toBe('');
});
