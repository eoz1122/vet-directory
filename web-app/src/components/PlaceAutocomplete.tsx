import { useCallback, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import type { LocationPoint } from '../utils/directoryFilters';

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
    const [busy, setBusy] = useState(false);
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

    useEffect(() => { callbacks.current = { onPlaceSelect, onTextSearch, value, inputValue, onDraftChange }; }, [onPlaceSelect, onTextSearch, value, inputValue, onDraftChange]);
    useEffect(() => {
        generation.current++;
        if (widget.current && widget.current.value !== value) widget.current.value = value;
    }, [value]);
    useEffect(() => {
        live.current = true;
        return () => { live.current = false; invalidateSelection(); clearTimeout(enterTimer.current); };
    }, [invalidateSelection]);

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
            generation.current++;
            selectionPending.current = null;
            gpsRequest.current = null; setBusy(false);
            setEdit({ source: callbacks.current.value, draft: element.value ?? '' });
            callbacks.current.onDraftChange?.((element.value ?? '').slice(0, 200));
            setError(null);
        };
        const handleSelection = async (event: Event) => {
            clearTimeout(enterTimer.current);
            const request = ++generation.current;
            selectionPending.current = request;
            setError(null);
            let timeout: ReturnType<typeof setTimeout> | undefined;
            try {
                const place = (event as SelectionEvent).placePrediction.toPlace();
                await Promise.race([
                    place.fetchFields({ fields: ['formattedAddress', 'location'] }),
                    new Promise<never>((_, reject) => { timeout = setTimeout(() => reject(new Error('timeout')), 10000); }),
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
                clearTimeout(timeout);
                if (selectionPending.current === request) selectionPending.current = null;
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
        const handleFailure = () => setSdkFailed(true);
        element.addEventListener('input', handleInput);
        element.addEventListener('gmp-select', handleSelection);
        element.addEventListener('gmp-error', handleFailure);
        element.addEventListener('keydown', handleKey);
        return () => {
            invalidateSelection();
            clearTimeout(enterTimer.current);
            element.removeEventListener('input', handleInput);
            element.removeEventListener('gmp-select', handleSelection);
            element.removeEventListener('gmp-error', handleFailure);
            element.removeEventListener('keydown', handleKey);
            element.remove(); widget.current = null;
        };
    }, [places, sdkFailed, invalidateSelection, inputId, labelledBy]);

    const submitText = () => {
        generation.current++;
        selectionPending.current = null;
        gpsRequest.current = null; setBusy(false);
        clearTimeout(enterTimer.current);
        setError(null);
        const text = (widget.current?.value || inputValue).trim().slice(0, 200);
        if (onTextSearch) onTextSearch(text);
        else onPlaceSelect(null, text);
    };
    const clear = () => {
        generation.current++;
        selectionPending.current = null;
        gpsRequest.current = null; setBusy(false);
        setEdit({ source: value, draft: '' });
        onDraftChange?.('');
        setError(null);
        if (widget.current) { widget.current.value = ''; widget.current.focus(); }
        else input.current?.focus();
        onPlaceSelect(null, '');
    };
    const currentLocation = () => {
        if (busy) return;
        if (!navigator.geolocation) { setError('Location is not supported by this browser.'); return; }
        const request = ++generation.current;
        gpsRequest.current = request;
        setBusy(true); setError(null);
        navigator.geolocation.getCurrentPosition(position => {
            if (!live.current || gpsRequest.current !== request) return;
            gpsRequest.current = null;
            setBusy(false);
            if (request !== generation.current) return;
            setEdit({ source: callbacks.current.value, draft: 'Current location' });
            callbacks.current.onPlaceSelect({ lat: position.coords.latitude, lng: position.coords.longitude }, 'Current location');
        }, () => {
            if (!live.current || gpsRequest.current !== request) return;
            gpsRequest.current = null;
            setBusy(false);
            if (request === generation.current) setError('Unable to retrieve your location. Check browser permissions or enter a city or postal code.');
        }, { timeout: 10000, maximumAge: 60000 });
    };

    return <div className="w-full space-y-2">
        <form role="search" aria-label="Search directory locations" onSubmit={event => { event.preventDefault(); submitText(); }} className="flex flex-wrap gap-2">
            <div className="min-w-0 flex-1 basis-48 rounded-xl border border-primary/15 bg-white">
                {useWidget ? <div ref={host} className="min-h-12 w-full" /> : <input
                    ref={input} id={inputId} aria-labelledby={labelledBy} type="text" aria-label="Search by location" maxLength={200} value={inputValue}
                    placeholder="City, district or postal code"
                    onChange={event => { generation.current++; gpsRequest.current = null; setBusy(false); setEdit({ source: value, draft: event.target.value }); onDraftChange?.(event.target.value.slice(0, 200)); }}
                    className="min-h-12 w-full rounded-xl bg-white px-3 text-sm text-primary" />}
            </div>
            <button type="submit" className="min-h-11 rounded-xl bg-primary px-4 text-sm font-bold text-secondary">Search</button>
            <button type="button" onClick={currentLocation} aria-label="Use my current location" aria-disabled={busy} aria-busy={busy} className="min-h-11 min-w-11 rounded-xl bg-white text-primary border border-primary/15"><span aria-hidden="true">{busy ? '…' : '◎'}</span></button>
        </form>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-xs text-primary/80">{useWidget ? 'Press Search to apply typed text, or choose a Google suggestion.' : 'Search cities, districts and postal codes in the directory.'}</p>
            {useWidget && <button type="button" onClick={() => setSdkFailed(true)} className="min-h-11 text-xs font-bold underline text-primary">Use directory text search</button>}
            {inputValue && <button type="button" onClick={clear} aria-label="Clear location search" className="min-h-11 min-w-11 text-xs font-bold underline text-primary">Clear location</button>}
        </div>
        {!useWidget && (props.apiError || sdkFailed) && <p className="text-xs text-primary/80">Directory text search is active without Google suggestions.</p>}
        {error && <p role="alert" className="text-xs font-bold text-red-700">{error}</p>}
    </div>;
}

function SDKSearch(props: Props) {
    const places = useMapsLibrary('places');
    return <LocationSearch {...props} places={places as PlacesLibrary | null} />;
}
export default function PlaceAutocomplete(props: Props) {
    return props.apiError ? <LocationSearch {...props} places={null} /> : <SDKSearch {...props} />;
}
