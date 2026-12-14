import { reviewedVisitor } from '../../tests/reviewedVisitor';
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Vet } from '../types/vet';
import AppMap from './Map';

const sdk = vi.hoisted(() => ({ map: { fitBounds: vi.fn(), panTo: vi.fn(), setZoom: vi.fn(), moveCamera: vi.fn() }, instances: [] as Array<Record<string, unknown>> }));
vi.mock('@googlemaps/markerclusterer', () => ({
    MarkerClusterer: class {
        clearMarkers = vi.fn(); addMarkers = vi.fn(); setMap = vi.fn();
        constructor(options: Record<string, unknown>) { Object.assign(this, options); sdk.instances.push(this as unknown as Record<string, unknown>); }
    },
}));
vi.mock('../utils/analytics', () => ({ trackMapPinClick: vi.fn() }));
vi.mock('@vis.gl/react-google-maps', () => ({
    Map: ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <div><button onClick={onClick}>Map background</button>{children}</div>,
    AdvancedMarker: ({ title, onClick, ref, children }: { title: string; onClick: () => void; ref: Ref<object>; children: ReactNode }) => {
        const marker = useRef({});
        useEffect(() => { if (typeof ref === 'function') { ref(marker.current); return () => ref(null); } }, [ref]);
        return <button onClick={onClick} aria-label={title}>{children}</button>;
    },
    InfoWindow: ({ children, shouldFocus }: { children: ReactNode; shouldFocus?: boolean }) => <section aria-label="Map practice details" data-focus-requested={String(shouldFocus)}>{children}</section>,
    useMap: () => sdk.map,
}));
const vet = (id: string, lat = 52.5): Vet => ({ id, practice_name: `Practice ${id}`, city: 'Berlin', district: 'Mitte', address: `Street ${id}`, coordinates: { lat, lng: 13.4 }, contact: { website: null, phone: null }, community_status: 'Verified', verification: { status: 'Verified', last_scanned: '', english_signals: [], ...reviewedVisitor } });
afterEach(() => { cleanup(); sdk.instances.length = 0; vi.clearAllMocks(); vi.unstubAllGlobals(); });

describe('clustered directory map', () => {
    it('assigns stable focus on keyboard selection and explicitly requests focus in the selected details', () => {
        function Controlled() {
            const [selected, setSelected] = useState<Vet | null>(null);
            return <AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={selected} onSelectVet={setSelected} />;
        }
        render(<Controlled />);
        const focusTarget = screen.getByLabelText('Practice map and location picker');
        fireEvent.click(screen.getByRole('button', { name: '2 practices at this location' }));
        const choice = screen.getByRole('button', { name: 'Select Practice b' });
        choice.focus(); fireEvent.click(choice);
        expect(document.activeElement).toBe(focusTarget);
        expect(focusTarget.getAttribute('aria-label')).toBe('Practice map and location picker, selected Practice b');
        expect(screen.getByRole('region', { name: 'Map practice details' }).getAttribute('data-focus-requested')).toBe('true');
    });
    it('opens a shared-location picker and selects the actual listing, not an arbitrary overlapping pin', () => {
        const onSelect = vi.fn();
        render(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={onSelect} />);
        const pin = screen.getByRole('button', { name: '2 practices at this location' });
        pin.focus(); fireEvent.click(pin);
        expect(screen.getByRole('dialog', { name: 'Practices at this location' })).toBeTruthy();
        expect(screen.getAllByText('Community evidence')).toHaveLength(2);
        fireEvent.click(screen.getByRole('button', { name: 'Select Practice b' }));
        expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'b' }));
        expect(screen.queryByRole('dialog')).toBeNull();
    });
    it('supports Escape and returns focus to the shared-location pin', () => {
        render(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        const pin = screen.getByRole('button', { name: '2 practices at this location' });
        pin.focus(); fireEvent.click(pin);
        fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
        expect(screen.queryByRole('dialog')).toBeNull(); expect(document.activeElement).toBe(pin);
    });
    it('does not retain a picker after filters change its membership', () => {
        const onSelect = vi.fn();
        const view = render(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={onSelect} />);
        fireEvent.click(screen.getByRole('button', { name: '2 practices at this location' }));
        view.rerender(<AppMap vets={[vet('a')]} selectedCity="Berlin" selectedVet={null} onSelectVet={onSelect} />);
        expect(screen.queryByRole('dialog')).toBeNull();
        expect(screen.getByRole('button', { name: 'Practice a, Berlin' })).toBeTruthy();
    });
    it('registers one marker per location and cleans the clusterer up on unmount', () => {
        const view = render(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        const clusterer = sdk.instances.at(-1)!;
        expect(clusterer).toBeTruthy();
        expect(clusterer.markers).toHaveLength(2);
        expect(clusterer.algorithmOptions).toMatchObject({ maxZoom: 20, radius: 96 });
        view.unmount(); expect(clusterer.setMap).toHaveBeenCalledWith(null);
    });
    it('opens an area cluster as a listing picker with an optional zoom action', () => {
        render(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        const instance = sdk.instances.at(-1)!;
        act(() => (instance.onClusterClick as (...args: unknown[]) => void)({}, { markers: instance.markers, bounds: 'bounds' }, sdk.map));
        expect(screen.getByRole('dialog', { name: 'Practices in this area' })).toBeTruthy();
        expect(screen.getAllByRole('button', { name: /^Select Practice/ })).toHaveLength(3);
        fireEvent.click(screen.getByRole('button', { name: 'Zoom to area' }));
        expect(sdk.map.fitBounds).toHaveBeenCalled(); expect(screen.queryByRole('dialog')).toBeNull();
    });
    it('stops a marker touch from clicking through a newly opened picker and allows a deliberate selection', () => {
        const onSelect = vi.fn();
        render(<AppMap vets={[vet('a'), vet('b', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={onSelect} />);
        const map = screen.getByLabelText('Practice map and location picker');
        const marker = document.createElement('gmp-advanced-marker');
        const badge = document.createElement('div');
        marker.append(badge);
        map.append(marker);
        expect(fireEvent.touchEnd(badge, { cancelable: true })).toBe(true);

        const cluster = sdk.instances.at(-1)!;
        act(() => (cluster.onClusterClick as (...args: unknown[]) => void)({}, { markers: cluster.markers }, sdk.map));
        expect(fireEvent.touchEnd(badge, { cancelable: true })).toBe(false);
        expect(onSelect).not.toHaveBeenCalled();
        const choice = screen.getByRole('button', { name: 'Select Practice b' });
        expect(fireEvent.touchEnd(choice, { cancelable: true })).toBe(true);
        expect(fireEvent.touchEnd(map, { cancelable: true })).toBe(true);
        fireEvent.click(choice);
        expect(onSelect).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ id: 'b' }));
        expect(fireEvent.touchEnd(badge, { cancelable: true })).toBe(true);
    });
    it('does not resurrect a dismissed-by-filter picker after browser Back restores the old results', async () => {
        const callback = vi.fn();
        const view = render(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={callback} />);
        fireEvent.click(screen.getByRole('button', { name: '2 practices at this location' }));
        await act(async () => view.rerender(<AppMap vets={[vet('a')]} selectedCity="Berlin" selectedVet={null} onSelectVet={callback} />));
        view.rerender(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={callback} />);
        expect(screen.queryByRole('dialog')).toBeNull();
    });
    it('ignores late cluster clicks after its owner was cleaned up', () => {
        const view = render(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        const instance = sdk.instances.at(-1)!;
        view.rerender(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        act(() => (instance.onClusterClick as (...args: unknown[]) => void)({}, { markers: instance.markers, bounds: 'old bounds' }, sdk.map));
        expect(screen.queryByRole('dialog')).toBeNull();
    });
    it('counts practices rather than location pins and highlights a cluster containing the selected listing', () => {
        vi.stubGlobal('google', { maps: { marker: { AdvancedMarkerElement: class { constructor(options: object) { Object.assign(this, options); } } } } });
        render(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={vet('b')} onSelectVet={vi.fn()} />);
        const instance = sdk.instances.at(-1)!;
        const rendered = (instance.renderer as { render: (cluster: object) => { title: string; content: HTMLElement; gmpClickable: boolean } }).render({ markers: instance.markers, position: {} });
        expect(rendered.title).toBe('3 practices in this area, includes selected practice');
        expect(rendered.content.textContent).toBe('3');
        expect(rendered.content.className).toContain('ring-4');
        expect(rendered.gmpClickable).toBe(true);
    });
    it('snapshots zoom bounds before a cluster can be recalculated', () => {
        render(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        const instance = sdk.instances.at(-1)!;
        let bounds: string | undefined = 'original bounds';
        const cluster = { markers: instance.markers, get bounds() { return bounds; } };
        act(() => (instance.onClusterClick as (...args: unknown[]) => void)({}, cluster, sdk.map));
        bounds = undefined;
        fireEvent.click(screen.getByRole('button', { name: 'Zoom to area' }));
        expect(sdk.map.fitBounds).toHaveBeenCalledWith('original bounds', {
            top: 106, right: 82, bottom: 32, left: 32,
        });
    });
    it('does not rebuild clusters on unrelated rerenders and uses the current selection callback', () => {
        const oldCallback = vi.fn(); const currentCallback = vi.fn();
        const view = render(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={oldCallback} />);
        const count = sdk.instances.length;
        view.rerender(<AppMap vets={[vet('a'), vet('b'), vet('c', 53)]} selectedCity="Berlin" selectedVet={null} onSelectVet={currentCallback} />);
        expect(sdk.instances).toHaveLength(count);
        fireEvent.click(screen.getByRole('button', { name: '2 practices at this location' }));
        fireEvent.click(screen.getByRole('button', { name: 'Select Practice b' }));
        expect(currentCallback).toHaveBeenCalledWith(expect.objectContaining({ id: 'b' })); expect(oldCallback).not.toHaveBeenCalled();
    });
    it('closes the picker on external list selection and preserves the actual detail evidence', async () => {
        const callback = vi.fn();
        const view = render(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={null} onSelectVet={callback} />);
        fireEvent.click(screen.getByRole('button', { name: '2 practices at this location' }));
        await act(async () => view.rerender(<AppMap vets={[vet('a'), vet('b')]} selectedCity="Berlin" selectedVet={vet('b')} selectionRevision={1} onSelectVet={callback} />));
        expect(screen.queryByRole('dialog')).toBeNull(); expect(screen.getByRole('heading', { name: 'Practice b' })).toBeTruthy();
    });
    it('keeps single-pin selection and background dismissal connected to the parent', () => {
        const callback = vi.fn();
        render(<AppMap vets={[vet('a')]} selectedCity="Berlin" selectedVet={null} onSelectVet={callback} />);
        fireEvent.click(screen.getByRole('button', { name: 'Practice a, Berlin' }));
        expect(callback).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'a' }));
        fireEvent.click(screen.getByRole('button', { name: 'Map background' })); expect(callback).toHaveBeenLastCalledWith(null);
    });
    it('does not promote pending English evidence in the shared-location picker', () => {
        const pending = { ...vet('b'), community_status: 'Pending' as const, verification: { ...vet('b').verification, status: 'Pending', emergency_services: '24/7 emergency clinic' } };
        render(<AppMap vets={[vet('a'), pending]} selectedCity="Berlin" selectedVet={null} onSelectVet={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: '2 practices at this location' }));
        expect(screen.getByText('Awaiting directory review')).toBeTruthy(); expect(screen.getByText('24h Emergency Service')).toBeTruthy();
        expect(screen.queryByText('English Verified')).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Practices at this location' }));
        expect(screen.getByRole('dialog').getAttribute('aria-modal')).toBe('false');
    });
});
