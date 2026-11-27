import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import PlaceAutocomplete from './PlaceAutocomplete';

const mapsLibrary = vi.hoisted(() => vi.fn());
vi.mock('@vis.gl/react-google-maps', () => ({ useMapsLibrary: mapsLibrary }));

function widgetLibrary(blank = false) {
    const widgets: Array<HTMLDivElement & { value: string }> = [];
    const library = { PlaceAutocompleteElement: vi.fn(function () {
        const element = document.createElement('div') as HTMLDivElement & { value: string };
        element.getBoundingClientRect = () => ({ width: blank ? 0 : 300, height: blank ? 0 : 48 } as DOMRect);
        widgets.push(element);
        return element;
    }) };
    mapsLibrary.mockReturnValue(library);
    return { library, widgets };
}

function select(widget: HTMLElement, fetchFields: () => Promise<void>) {
    const event = new Event('gmp-select');
    Object.assign(event, { placePrediction: { toPlace: () => ({ formattedAddress: 'Berlin', location: { lat: () => 52.5, lng: () => 13.4 }, fetchFields }) } });
    fireEvent(widget, event);
}

describe('PlaceAutocomplete bounded recovery', () => {
    beforeEach(() => { vi.useFakeTimers(); mapsLibrary.mockReturnValue(null); });
    afterEach(() => { cleanup(); vi.clearAllTimers(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

    it('times out GPS even when the browser never calls either callback, preserving the draft', () => {
        let success!: PositionCallback;
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: (callback: PositionCallback) => { success = callback; } } });
        const onPlaceSelect = vi.fn();
        render(<PlaceAutocomplete value="Mitte" onPlaceSelect={onPlaceSelect} />);
        const gps = screen.getByRole('button', { name: 'Use my current location' });
        fireEvent.click(gps);
        expect(screen.getByRole('status').textContent).toContain('Finding your location');
        act(() => vi.advanceTimersByTime(10_001));
        expect(gps.getAttribute('aria-busy')).toBe('false');
        expect(screen.getByRole('alert').textContent).toContain('Location request timed out');
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('Mitte');
        act(() => success({ coords: { latitude: 52.5, longitude: 13.4 } } as GeolocationPosition));
        expect(onPlaceSelect).not.toHaveBeenCalled();
    });

    it.each([[1, 'Location access was denied'], [2, 'Unable to retrieve your location'], [3, 'Location request timed out']])('explains GPS error %s and clears stale feedback when edited', (code, message) => {
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: (_: PositionCallback, error: PositionErrorCallback) => error({ code } as GeolocationPositionError) } });
        render(<PlaceAutocomplete value="Berlin" onPlaceSelect={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: 'Use my current location' }));
        expect(screen.getByRole('alert').textContent).toContain(message);
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: '10115' } });
        expect(screen.queryByRole('alert')).toBeNull();
    });

    it('recovers from a synchronous browser geolocation exception', () => {
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: () => { throw new Error('PRIVATE_GPS_ERROR'); } } });
        render(<PlaceAutocomplete value="Berlin" onPlaceSelect={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: 'Use my current location' }));
        expect(screen.getByRole('alert').textContent).toContain('Unable to retrieve your location');
        expect(document.body.textContent).not.toContain('PRIVATE_');
    });

    it('falls back from a zero-size widget after a bounded wait and retries locally without losing the draft', () => {
        const { library } = widgetLibrary(true);
        render(<PlaceAutocomplete value="10115" onPlaceSelect={vi.fn()} />);
        act(() => vi.advanceTimersByTime(10_001));
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('10115');
        expect(screen.getByRole('status').textContent).toContain('Directory search still works');
        fireEvent.click(screen.getByRole('button', { name: 'Try Google suggestions again' }));
        expect(library.PlaceAutocompleteElement).toHaveBeenCalledTimes(2);
    });

    it('keeps a rendered widget active after the readiness deadline', () => {
        const { widgets } = widgetLibrary();
        render(<PlaceAutocomplete value="Berlin" onPlaceSelect={vi.fn()} />);
        act(() => vi.advanceTimersByTime(10_001));
        expect(widgets[0].isConnected).toBe(true);
        expect(screen.getByRole('button', { name: 'Use directory text search' })).toBeTruthy();
    });

    it('announces selection progress and cancels pending work when switching to manual search', async () => {
        const { widgets } = widgetLibrary();
        const onPlaceSelect = vi.fn();
        render(<PlaceAutocomplete value="Mitte" onPlaceSelect={onPlaceSelect} />);
        let finish!: () => void;
        select(widgets[0], () => new Promise<void>(resolve => { finish = resolve; }));
        expect(screen.getByRole('status').textContent).toContain('Checking selected location');
        fireEvent.click(screen.getByRole('button', { name: 'Use directory text search' }));
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('Mitte');
        await act(async () => finish());
        expect(onPlaceSelect).not.toHaveBeenCalled();
        expect(screen.getByRole('status').textContent).not.toContain('Checking');
    });

    it('recovers from gmp-error with a preserved draft and a local retry control', () => {
        const { widgets } = widgetLibrary();
        render(<PlaceAutocomplete value="Mitte" onPlaceSelect={vi.fn()} />);
        fireEvent(widgets[0], new Event('gmp-error'));
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('Mitte');
        expect(screen.getByRole('button', { name: 'Try Google suggestions again' })).toBeTruthy();
    });

    it('does not offer a misleading local retry after a provider authentication failure', () => {
        render(<PlaceAutocomplete apiError value="10115" onPlaceSelect={vi.fn()} />);
        expect(screen.getByRole('status').textContent).toContain('Directory search still works');
        expect(screen.queryByRole('button', { name: 'Try Google suggestions again' })).toBeNull();
    });

    it('preserves an uncontrolled SDK draft when provider authentication fails', () => {
        const { widgets } = widgetLibrary();
        const callback = vi.fn();
        const { rerender } = render(<PlaceAutocomplete value="Berlin" onPlaceSelect={callback} />);
        widgets[0].value = '10115';
        fireEvent.input(widgets[0]);
        rerender(<PlaceAutocomplete apiError value="Berlin" onPlaceSelect={callback} />);
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('10115');
    });

    it.each(['selection', 'gps'])('cleans up in-flight %s timers when unmounted', kind => {
        const { widgets } = widgetLibrary();
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: vi.fn() } });
        const view = render(<PlaceAutocomplete value="Berlin" onPlaceSelect={vi.fn()} />);
        if (kind === 'selection') select(widgets[0], () => new Promise<void>(() => {}));
        else fireEvent.click(screen.getByRole('button', { name: 'Use my current location' }));
        expect(vi.getTimerCount()).toBeGreaterThan(0);
        view.unmount();
        expect(vi.getTimerCount()).toBe(0);
    });

    it.each(['reject', 'timeout'])('keeps the draft and offers manual search after selected-place %s', async kind => {
        const { widgets } = widgetLibrary();
        const onTextSearch = vi.fn();
        render(<PlaceAutocomplete value="Mitte" onPlaceSelect={vi.fn()} onTextSearch={onTextSearch} />);
        await act(async () => {
            select(widgets[0], () => kind === 'reject' ? Promise.reject(new Error('PRIVATE_PLACE_ERROR')) : new Promise<void>(() => {}));
            if (kind === 'timeout') vi.advanceTimersByTime(10_001);
        });
        expect(screen.getByRole('alert').textContent).toContain('Press Search');
        expect(screen.getByRole('search').getAttribute('aria-busy')).toBe('false');
        expect(document.body.textContent).not.toContain('PRIVATE_');
        fireEvent.click(screen.getByRole('button', { name: 'Search', exact: true }));
        expect(onTextSearch).toHaveBeenCalledWith('Mitte');
    });

    it('cancels a GPS deadline when the applied URL location changes', async () => {
        let success!: PositionCallback;
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: (callback: PositionCallback) => { success = callback; } } });
        const callback = vi.fn();
        const view = render(<PlaceAutocomplete value="Berlin" onPlaceSelect={callback} />);
        fireEvent.click(screen.getByRole('button', { name: 'Use my current location' }));
        await act(async () => view.rerender(<PlaceAutocomplete value="Hamburg" onPlaceSelect={callback} />));
        expect(screen.getByRole('button', { name: 'Use my current location' }).getAttribute('aria-busy')).toBe('false');
        act(() => { vi.advanceTimersByTime(10_001); success({ coords: { latitude: 52.5, longitude: 13.4 } } as GeolocationPosition); });
        expect(callback).not.toHaveBeenCalled();
        expect(screen.queryByRole('alert')).toBeNull();
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('Hamburg');
    });

    it.each(['selection', 'gps'])('clears a stale %s error when a new URL location is applied', async kind => {
        const { widgets } = widgetLibrary();
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: (_: PositionCallback, error: PositionErrorCallback) => error({ code: 1 } as GeolocationPositionError) } });
        const callback = vi.fn();
        const view = render(<PlaceAutocomplete value="Berlin" onPlaceSelect={callback} />);
        await act(async () => {
            if (kind === 'selection') select(widgets[0], () => Promise.reject(new Error('unavailable')));
            else fireEvent.click(screen.getByRole('button', { name: 'Use my current location' }));
        });
        expect(screen.getByRole('alert')).toBeTruthy();
        await act(async () => view.rerender(<PlaceAutocomplete value="Hamburg" onPlaceSelect={callback} />));
        expect(screen.queryByRole('alert')).toBeNull();
        expect(widgets[0].value).toBe('Hamburg');
    });

    it('does not start duplicate GPS work before React commits the busy state', () => {
        const locate = vi.fn();
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: locate } });
        render(<PlaceAutocomplete onPlaceSelect={vi.fn()} />);
        const gps = screen.getByRole('button', { name: 'Use my current location' });
        act(() => { fireEvent.click(gps); fireEvent.click(gps); });
        expect(locate).toHaveBeenCalledOnce();
    });

    it('bounds library loading and requires an explicit retry after a late library arrives', () => {
        const callback = vi.fn();
        const view = render(<PlaceAutocomplete value="Berlin" onPlaceSelect={callback} />);
        fireEvent.change(screen.getByRole('textbox', { name: 'Search by location' }), { target: { value: '10115' } });
        act(() => vi.advanceTimersByTime(10_001));
        expect(screen.getByRole('status').textContent).toContain('Directory search still works');
        const { library } = widgetLibrary();
        view.rerender(<PlaceAutocomplete value="Berlin" onPlaceSelect={callback} />);
        expect(library.PlaceAutocompleteElement).not.toHaveBeenCalled();
        expect((screen.getByRole('textbox', { name: 'Search by location' }) as HTMLInputElement).value).toBe('10115');
        fireEvent.click(screen.getByRole('button', { name: 'Try Google suggestions again' }));
        expect(library.PlaceAutocompleteElement).toHaveBeenCalledOnce();
    });

    it('gives the field a full mobile row and keeps Search and GPS together below it', () => {
        render(<PlaceAutocomplete apiError onPlaceSelect={vi.fn()} />);
        expect(screen.getByRole('search').className).toContain('grid');
        expect(screen.getByRole('textbox', { name: 'Search by location' }).parentElement?.className).toContain('col-span-2');
    });
});
