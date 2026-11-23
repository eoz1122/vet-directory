import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import PlaceAutocomplete from './PlaceAutocomplete';

const mapsLibraryMock = vi.hoisted(() => vi.fn());

vi.mock('@vis.gl/react-google-maps', () => ({
    useMapsLibrary: mapsLibraryMock,
}));

describe('PlaceAutocomplete accessibility', () => {
    beforeEach(() => {
        mapsLibraryMock.mockReset();
        mapsLibraryMock.mockReturnValue(null);
    });
    it('passes a visible label relationship to the SDK host without recreating it on ordinary edits', async () => {
        const widget = document.createElement('div');
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockReturnValue(library);
        const { rerender } = render(<><label id="location-label" htmlFor="location-input">Search by location</label><PlaceAutocomplete inputId="location-input" labelledBy="location-label" onPlaceSelect={vi.fn()} /></>);
        await waitFor(() => expect(library.PlaceAutocompleteElement).toHaveBeenCalledOnce());
        expect(widget.id).toBe('location-input');
        expect(widget.getAttribute('aria-labelledby')).toBe('location-label');
        rerender(<><label id="location-label" htmlFor="location-input">Search by location</label><PlaceAutocomplete inputId="location-input" labelledBy="location-label" onPlaceSelect={vi.fn()} value="Berlin" /></>);
        expect(library.PlaceAutocompleteElement).toHaveBeenCalledOnce();
    });

    it('labels both active and unavailable location fields', () => {
        const { rerender } = render(<PlaceAutocomplete onPlaceSelect={vi.fn()} />);
        expect(screen.getByRole('textbox', { name: 'Search by location' })).toBeTruthy();

        rerender(<PlaceAutocomplete onPlaceSelect={vi.fn()} apiError />);
        expect(screen.getByRole('textbox', { name: 'Search by location' })).toBeTruthy();
    });

    it('uses named 44 pixel controls and an inline geolocation error', () => {
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
        render(<PlaceAutocomplete onPlaceSelect={vi.fn()} />);

        const input = screen.getByRole('textbox', { name: 'Search by location' });
        fireEvent.change(input, { target: { value: 'Berlin' } });

        const clearButton = screen.getByRole('button', { name: 'Clear location search' });
        const gpsButton = screen.getByRole('button', { name: 'Use my current location' });
        expect(clearButton.className).toContain('min-h-11');
        expect(gpsButton.className).toContain('min-h-11');

        fireEvent.click(gpsButton);
        expect(screen.getByRole('alert').textContent).toContain(
            'Location is not supported by this browser.',
        );
        expect(alertSpy).not.toHaveBeenCalled();
    });

    it('uses the new accessible Places widget restricted to Germany', async () => {
        const widget = document.createElement('div') as HTMLDivElement & {
            description?: string;
            includedRegionCodes?: string[];
            placeholder?: string;
            value?: string;
        };
        const PlaceAutocompleteElement = vi.fn(function placeAutocompleteElement() {
            return widget;
        });
        mapsLibraryMock.mockImplementation((name: string) => (
            name === 'places' ? { PlaceAutocompleteElement } : null
        ));

        render(<PlaceAutocomplete onPlaceSelect={vi.fn()} />);

        await waitFor(() => {
            expect(PlaceAutocompleteElement).toHaveBeenCalledTimes(1);
        });
        expect(PlaceAutocompleteElement).toHaveBeenCalledWith({
            includedRegionCodes: ['de'],
        });
        expect(widget.description).toBe('Search by location');
        expect(widget.placeholder).toBe('Search by city, zip, or street...');
        expect(widget.getAttribute('aria-label')).toBe('Search by location');
    });

    it('submits typed text even when suggestions are unavailable', () => {
        const onTextSearch = vi.fn();
        render(<PlaceAutocomplete apiError onPlaceSelect={vi.fn()} onTextSearch={onTextSearch} />);
        const input = screen.getByRole('textbox', { name: 'Search by location' });
        expect((input as HTMLInputElement).disabled).toBe(false);
        fireEvent.change(input, { target: { value: '10115' } });
        fireEvent.submit(input.closest('form')!);
        expect(onTextSearch).toHaveBeenCalledWith('10115');
    });

    it('does not recreate the widget when callback identity changes', async () => {
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        const PlaceAutocompleteElement = vi.fn(function () { return widget; });
        const library = { PlaceAutocompleteElement };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        const { rerender } = render(<PlaceAutocomplete onPlaceSelect={vi.fn()} value="Berlin" />);
        await waitFor(() => expect(PlaceAutocompleteElement).toHaveBeenCalledTimes(1));
        widget.value = 'Mitte';
        fireEvent.input(widget);
        rerender(<PlaceAutocomplete onPlaceSelect={vi.fn()} value="Berlin" />);
        expect(PlaceAutocompleteElement).toHaveBeenCalledTimes(1);
        expect(widget.value).toBe('Mitte');
    });

    it('uses Enter as a text-search fallback on the SDK widget', async () => {
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        const onTextSearch = vi.fn();
        render(<PlaceAutocomplete onPlaceSelect={vi.fn()} onTextSearch={onTextSearch} />);
        widget.value = 'Mitte';
        fireEvent.input(widget);
        fireEvent.keyDown(widget, { key: 'Enter' });
        await waitFor(() => expect(onTextSearch).toHaveBeenCalledWith('Mitte'));
    });

    it('still falls back when the SDK prevents Enter without selecting a prediction', async () => {
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        widget.addEventListener('keydown', event => event.preventDefault());
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        const onTextSearch = vi.fn();
        render(<PlaceAutocomplete onPlaceSelect={vi.fn()} onTextSearch={onTextSearch} />);
        widget.value = '10437';
        fireEvent.keyDown(widget, { key: 'Enter' });
        await waitFor(() => expect(onTextSearch).toHaveBeenCalledWith('10437'));
    });

    it('does not replace an SDK keyboard selection with the text fallback', async () => {
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        widget.addEventListener('keydown', () => {
            const selection = new Event('gmp-select');
            Object.assign(selection, { placePrediction: { toPlace: () => ({
                formattedAddress: 'Berlin, Germany', location: { lat: () => 52.52, lng: () => 13.4 },
                fetchFields: () => new Promise<void>(resolve => setTimeout(resolve, 5)),
            }) } });
            widget.dispatchEvent(selection);
        });
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        const onTextSearch = vi.fn();
        const onPlaceSelect = vi.fn();
        render(<PlaceAutocomplete onPlaceSelect={onPlaceSelect} onTextSearch={onTextSearch} />);
        widget.value = 'Berlin';
        await act(async () => { fireEvent.keyDown(widget, { key: 'Enter' }); await new Promise(resolve => setTimeout(resolve, 20)); });
        expect(onPlaceSelect).toHaveBeenCalledWith({ lat: 52.52, lng: 13.4 }, 'Berlin, Germany');
        expect(onTextSearch).not.toHaveBeenCalled();
    });

    it('ignores a late selected-place response after a URL reset', async () => {
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        let finish!: () => void;
        const onPlaceSelect = vi.fn();
        const { rerender } = render(<PlaceAutocomplete onPlaceSelect={onPlaceSelect} value="Berlin" />);
        const event = new Event('gmp-select');
        Object.assign(event, { placePrediction: { toPlace: () => ({ formattedAddress: 'Berlin', location: { lat: () => 52.52, lng: () => 13.4 }, fetchFields: () => new Promise<void>(resolve => { finish = resolve; }) }) } });
        fireEvent(widget, event);
        rerender(<PlaceAutocomplete onPlaceSelect={onPlaceSelect} value="" />);
        finish();
        await waitFor(() => expect(widget.value).toBe(''));
        expect(onPlaceSelect).not.toHaveBeenCalled();
    });

    it('cancels the busy state and ignores late GPS results when cleared', () => {
        let success!: PositionCallback;
        const previous = navigator.geolocation;
        Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition: (callback: PositionCallback) => { success = callback; } } });
        try {
            const onPlaceSelect = vi.fn();
            render(<PlaceAutocomplete onPlaceSelect={onPlaceSelect} />);
            fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: 'Berlin' } });
            const gps = screen.getByRole('button', { name: 'Use my current location' });
            fireEvent.click(gps);
            expect(gps.getAttribute('aria-busy')).toBe('true');
            fireEvent.click(screen.getByRole('button', { name: 'Clear location search' }));
            expect(gps.getAttribute('aria-busy')).toBe('false');
            success({ coords: { latitude: 52.52, longitude: 13.4 } } as GeolocationPosition);
            expect(onPlaceSelect).toHaveBeenCalledTimes(1);
            expect(onPlaceSelect).toHaveBeenCalledWith(null, '');
        } finally { Object.defineProperty(navigator, 'geolocation', { configurable: true, value: previous }); }
    });

    it('uses the latest callback when GPS resolves after a filter update', () => {
        let success!: PositionCallback;
        const previous = navigator.geolocation;
        Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition: (callback: PositionCallback) => { success = callback; } } });
        try {
            const first = vi.fn();
            const latest = vi.fn();
            const { rerender } = render(<PlaceAutocomplete onPlaceSelect={first} />);
            fireEvent.click(screen.getByRole('button', { name: 'Use my current location' }));
            rerender(<PlaceAutocomplete onPlaceSelect={latest} />);
            act(() => success({ coords: { latitude: 52.52, longitude: 13.4 } } as GeolocationPosition));
            expect(first).not.toHaveBeenCalled();
            expect(latest).toHaveBeenCalledWith({ lat: 52.52, lng: 13.4 }, 'Current location');
        } finally { Object.defineProperty(navigator, 'geolocation', { configurable: true, value: previous }); }
    });

    it('keeps a typed draft when the Places library finishes loading', async () => {
        const callback = vi.fn();
        const { rerender } = render(<PlaceAutocomplete onPlaceSelect={callback} />);
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: '10115' } });
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        rerender(<PlaceAutocomplete onPlaceSelect={callback} />);
        await waitFor(() => expect(library.PlaceAutocompleteElement).toHaveBeenCalledOnce());
        expect(widget.value).toBe('10115');
    });

    it('can recover the draft when the SDK silently leaves its field blank', async () => {
        const callback = vi.fn();
        const onTextSearch = vi.fn();
        const { rerender } = render(<PlaceAutocomplete onPlaceSelect={callback} onTextSearch={onTextSearch} />);
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: '10115' } });
        const widget = document.createElement('div') as HTMLDivElement & { value: string };
        const library = { PlaceAutocompleteElement: vi.fn(function () { return widget; }) };
        mapsLibraryMock.mockImplementation((name: string) => name === 'places' ? library : null);
        rerender(<PlaceAutocomplete onPlaceSelect={callback} onTextSearch={onTextSearch} />);
        widget.value = '';
        fireEvent.click(screen.getByRole('button', { name: 'Search', exact: true }));
        expect(onTextSearch).toHaveBeenCalledWith('10115');
        fireEvent.click(screen.getByRole('button', { name: 'Use directory text search' }));
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('10115');
    });
});
