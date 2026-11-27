import { useCallback, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import type { LocationPoint } from '../utils/directoryFilters';
import { useRequestTimers } from '../hooks/useRequestTimers';

interface Props {
    onPlaceSelect: (location: LocationPoint | null, address: string) => void;
    onTextSearch?: (text: string) => void;
    value?: string;
    apiError?: boolean;
    draftValue?: string;
    onDraftChange?: (text: string) => void;
    inputId?: string;
    labelledBy?: string;
}
interface PlaceWidget extends HTMLElement { description: string; placeholder: string; value: string }
interface PlacesLibrary { PlaceAutocompleteElement: new (options: { includedRegionCodes: string[] }) => PlaceWidget }
interface SelectionEvent extends Event {
    placePrediction: { toPlace: () => {
        formattedAddress?: string; location?: { lat: () => number; lng: () => number };
        fetchFields: (options: { fields: string[] }) => Promise<void>;
    } };
}

function LocationSearch({ places, ...props }: Props & { places: PlacesLibrary | null }) {
    const { value = '', onPlaceSelect, onTextSearch, draftValue, onDraftChange, inputId, labelledBy } = props;
    const [edit, setEdit] = useState({ source: value, draft: value });
    const inputValue = draftValue ?? (edit.source === value ? edit.draft : value);
    const [error, setError] = useState<string | null>(null);
    const [sdkFailed, setSdkFailed] = useState(false);
    const [activity, setActivity] = useState<'gps' | 'place' | null>(null);
    const busy = activity !== null;
    const { start, stop } = useRequestTimers();
    const host = useRef<HTMLDivElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const widget = useRef<PlaceWidget | null>(null);
    const callbacks = useRef({ onPlaceSelect, onTextSearch, value, inputValue, onDraftChange });
    const generation = useRef(0);
    const selectionPending = useRef<number | null>(null);
    const gpsRequest = useRef<number | null>(null);
    const invalidateSelection = useCallback(() => { generation.current++; }, []);
    const live = useRef(true);
    const enterTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const useWidget = Boolean(places && !sdkFailed);
    const cancelRequests = useCallback(() => {
        invalidateSelection();
        selectionPending.current = null;
        gpsRequest.current = null;
        stop('gps'); stop('selection');
        clearTimeout(enterTimer.current);
        setActivity(null);
    }, [invalidateSelection, stop]);
    const switchToManualSearch = useCallback(() => {
        const cb = callbacks.current;
        const draft = (widget.current?.value || cb.inputValue).slice(0, 200);
        cancelRequests();
        setEdit({ source: cb.value, draft });
        cb.onDraftChange?.(draft);
        setError(null);
        setSdkFailed(true);
    }, [cancelRequests]);

    useEffect(() => { callbacks.current = { onPlaceSelect, onTextSearch, value, inputValue, onDraftChange }; }, [onPlaceSelect, onTextSearch, value, inputValue, onDraftChange]);
    useEffect(() => {
        const revision = ++generation.current;
        selectionPending.current = null; gpsRequest.current = null;
        stop('gps'); stop('selection');
        queueMicrotask(() => {
            if (live.current && generation.current === revision) { setActivity(null); setError(null); }
        });
        if (widget.current && widget.current.value !== value) widget.current.value = value;
    }, [value, stop]);
    useEffect(() => {
        live.current = true;
        return () => { live.current = false; invalidateSelection(); clearTimeout(enterTimer.current); };
    }, [invalidateSelection]);

    useEffect(() => {
        if (places || props.apiError || sdkFailed) return;
        start('library', () => { if (live.current) setSdkFailed(true); });
        return () => stop('library');
    }, [places, props.apiError, sdkFailed, start, stop]);

    useEffect(() => {
        if (!places || !host.current || sdkFailed) return;
        let element: PlaceWidget;
        try { element = new places.PlaceAutocompleteElement({ includedRegionCodes: ['de'] }); }
        catch { queueMicrotask(() => { if (live.current) setSdkFailed(true); }); return; }
        element.description = 'Search by location';
        element.placeholder = 'Search by city, zip, or street...';
        element.setAttribute('aria-label', 'Search by location');
        if (inputId) element.id = inputId;
        if (labelledBy) element.setAttribute('aria-labelledby', labelledBy);
        element.setAttribute('maxlength', '200');
        element.className = 'w-full';
        element.value = callbacks.current.inputValue;
        host.current.replaceChildren(element);
        widget.current = element;
        const handleInput = () => {
            cancelRequests();
            setEdit({ source: callbacks.current.value, draft: element.value ?? '' });
            callbacks.current.onDraftChange?.((element.value ?? '').slice(0, 200));
            setError(null);
        };
        const handleSelection = async (event: Event) => {
            cancelRequests();
            const request = generation.current;
            selectionPending.current = request;
            setActivity('place');
            setError(null);
            try {
                const place = (event as SelectionEvent).placePrediction.toPlace();
                await Promise.race([
                    place.fetchFields({ fields: ['formattedAddress', 'location'] }),
                    new Promise<never>((_, reject) => { start('selection', () => reject(new Error('timeout'))); }),
                ]);
                if (!live.current || request !== generation.current) return;
                if (!place.location) throw new Error('missing coordinates');
                const address = place.formattedAddress || element.value || '';
                element.value = address;
                setEdit({ source: callbacks.current.value, draft: address });
                callbacks.current.onPlaceSelect({ lat: place.location.lat(), lng: place.location.lng() }, address);
            } catch {
                if (live.current && request === generation.current) setError('Suggestions could not resolve this location. Press Search to match directory cities, districts or postal codes.');
            } finally {
                if (selectionPending.current === request) {
                    stop('selection');
                    selectionPending.current = null;
                    if (live.current) setActivity(null);
                }
            }
        };
        const handleKey = (event: KeyboardEvent) => {
            if (event.key !== 'Enter' || event.isComposing) return;
            event.preventDefault();
            if (selectionPending.current !== null) return;
            clearTimeout(enterTimer.current);
            const request = generation.current;
            enterTimer.current = setTimeout(() => {
                if (selectionPending.current !== null || request !== generation.current) return;
                const cb = callbacks.current;
                const text = (element.value || cb.inputValue).trim().slice(0, 200);
                if (cb.onTextSearch) cb.onTextSearch(text);
                else cb.onPlaceSelect(null, text);
            }, 0);
        };
        const handleFailure = switchToManualSearch;
        element.addEventListener('input', handleInput);
        element.addEventListener('gmp-select', handleSelection);
        element.addEventListener('gmp-error', handleFailure);
        element.addEventListener('keydown', handleKey);
        start('widget', () => {
            if (!live.current || widget.current !== element) return;
            const bounds = element.getBoundingClientRect();
            if (bounds.width <= 0 || bounds.height <= 0) switchToManualSearch();
        });
        return () => {
            cancelRequests();
            stop('widget');
            clearTimeout(enterTimer.current);
            element.removeEventListener('input', handleInput);
            element.removeEventListener('gmp-select', handleSelection);
            element.removeEventListener('gmp-error', handleFailure);
            element.removeEventListener('keydown', handleKey);
            element.remove(); widget.current = null;
        };
    }, [places, sdkFailed, invalidateSelection, inputId, labelledBy, cancelRequests, switchToManualSearch, start, stop]);

    const submitText = () => {
        cancelRequests();
        setError(null);
        const text = (widget.current?.value || inputValue).trim().slice(0, 200);
        if (onTextSearch) onTextSearch(text);
        else onPlaceSelect(null, text);
    };
    const clear = () => {
        cancelRequests();
        setEdit({ source: value, draft: '' });
        onDraftChange?.('');
        setError(null);
        if (widget.current) { widget.current.value = ''; widget.current.focus(); }
        else input.current?.focus();
        onPlaceSelect(null, '');
    };
    const currentLocation = () => {
        if (busy || gpsRequest.current !== null || selectionPending.current !== null) return;
        if (!navigator.geolocation) { setError('Location is not supported by this browser.'); return; }
        cancelRequests();
        const request = generation.current;
        gpsRequest.current = request;
        setActivity('gps'); setError(null);
        const fail = (code = 2) => {
            if (!live.current || gpsRequest.current !== request || generation.current !== request) return;
            stop('gps');
            gpsRequest.current = null;
            setActivity(null);
            setError(code === 1 ? 'Location access was denied. Enter a city or postal code instead.'
                : code === 3 ? 'Location request timed out. Enter a city or postal code, or try again.'
                : 'Unable to retrieve your location. Enter a city or postal code, or try again.');
        };
        start('gps', () => fail(3));
        try {
            navigator.geolocation.getCurrentPosition(position => {
                if (!live.current || gpsRequest.current !== request || request !== generation.current) return;
                stop('gps'); gpsRequest.current = null; setActivity(null);
                setEdit({ source: callbacks.current.value, draft: 'Current location' });
                callbacks.current.onPlaceSelect({ lat: position.coords.latitude, lng: position.coords.longitude }, 'Current location');
            }, error => fail(error.code), { timeout: 10000, maximumAge: 60000 });
        } catch { fail(); }
    };

    return <div className="w-full space-y-2">
        <form role="search" aria-label="Search directory locations" aria-busy={busy} onSubmit={event => { event.preventDefault(); submitText(); }} className="grid grid-cols-[minmax(0,1fr)_2.75rem] gap-2 sm:flex sm:flex-wrap">
            <div className="col-span-2 min-w-0 sm:flex-1 sm:basis-48 rounded-xl border border-primary/15 bg-white">
                {useWidget ? <div ref={host} className="min-h-12 w-full" /> : <input
                    ref={input} id={inputId} aria-labelledby={labelledBy} type="text" aria-label="Search by location" maxLength={200} value={inputValue}
                    placeholder="City, district or postal code"
                    onChange={event => { cancelRequests(); setError(null); setEdit({ source: value, draft: event.target.value }); onDraftChange?.(event.target.value.slice(0, 200)); }}
                    className="min-h-12 w-full rounded-xl bg-white px-3 text-sm text-primary" />}
            </div>
            <button type="submit" className="min-h-11 rounded-xl bg-primary px-4 text-sm font-bold text-secondary">Search</button>
            <button type="button" onClick={currentLocation} aria-label="Use my current location" aria-disabled={busy} aria-busy={activity === 'gps'} className="min-h-11 min-w-11 rounded-xl bg-white text-primary border border-primary/15"><span aria-hidden="true">{activity === 'gps' ? '…' : '◎'}</span></button>
        </form>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-xs text-primary/80">{useWidget ? 'Press Search to apply typed text, or choose a Google suggestion.' : 'Search cities, districts and postal codes in the directory.'}</p>
            {useWidget && <button type="button" onClick={switchToManualSearch} className="min-h-11 text-xs font-bold underline text-primary">Use directory text search</button>}
            {!useWidget && sdkFailed && places && !props.apiError && <button type="button" onClick={() => { cancelRequests(); setError(null); setSdkFailed(false); }} className="min-h-11 text-xs font-bold underline text-primary">Try Google suggestions again</button>}
            {inputValue && <button type="button" onClick={clear} aria-label="Clear location search" className="min-h-11 min-w-11 text-xs font-bold underline text-primary">Clear location</button>}
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="min-h-5 break-words text-xs leading-relaxed text-primary/80">
            {activity === 'gps' ? 'Finding your location...' : activity === 'place' ? 'Checking selected location...'
                : !useWidget && (props.apiError || sdkFailed) ? 'Google suggestions are unavailable. Directory search still works.'
                    : !places ? 'Google suggestions are loading. Directory search is ready.' : ''}
        </p>
        {error && <p role="alert" className="break-words text-xs leading-relaxed font-bold text-red-700">{error}</p>}
    </div>;
}

function SDKLibrary({ onChange }: { onChange: (places: PlacesLibrary | null) => void }) {
    const places = useMapsLibrary('places') as PlacesLibrary | null;
    const constructor = places?.PlaceAutocompleteElement;
    useEffect(() => onChange(constructor ? { PlaceAutocompleteElement: constructor } : null), [constructor, onChange]);
    return null;
}
export default function PlaceAutocomplete(props: Props) {
    const [places, setPlaces] = useState<PlacesLibrary | null>(null);
    return <>{!props.apiError && <SDKLibrary onChange={setPlaces} />}<LocationSearch {...props} places={props.apiError ? null : places} /></>;
}
