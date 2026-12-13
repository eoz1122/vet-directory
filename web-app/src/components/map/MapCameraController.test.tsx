import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Vet } from '../../types/vet';
import { MapCameraController } from './MapCameraController';

const sdk = vi.hoisted(() => ({ current: null as object | null }));
vi.mock('@vis.gl/react-google-maps', () => ({ useMap: () => sdk.current }));
const target = { key: 'Cologne', center: { lat: 50.94, lng: 6.96 }, zoom: 12 };
const vet = { id: 'test', coordinates: { lat: 50.95, lng: 6.99 } } as Vet;
function fakeMap() { return { moveCamera: vi.fn(), fitBounds: vi.fn(), panTo: vi.fn(), setZoom: vi.fn() }; }
describe('imperative map camera synchronization', () => {
    beforeEach(() => { sdk.current = fakeMap(); });
    it('applies the initial city when the map becomes available', () => {
        const map = fakeMap();
        sdk.current = null;
        const view = render(<MapCameraController target={target} selectedVet={null} selectionRevision={0} />);
        sdk.current = map;
        view.rerender(<MapCameraController target={target} selectedVet={null} selectionRevision={0} />);
        expect(map.moveCamera).toHaveBeenCalledWith({ center: target.center, zoom: 12 });
    });
    it('does not override manual movement on rerender or window close', () => {
        const map = sdk.current as ReturnType<typeof fakeMap>;
        const view = render(<MapCameraController target={target} selectedVet={null} selectionRevision={0} />);
        view.rerender(<MapCameraController target={{ ...target }} selectedVet={null} selectionRevision={0} />);
        expect(map.moveCamera).toHaveBeenCalledTimes(1);
        view.rerender(<MapCameraController target={target} selectedVet={vet} selectionRevision={1} />);
        expect(map.panTo).toHaveBeenCalledTimes(1);
        view.rerender(<MapCameraController target={{ ...target }} selectedVet={{ ...vet }} selectionRevision={1} />);
        expect(map.panTo).toHaveBeenCalledTimes(1);
        view.rerender(<MapCameraController target={target} selectedVet={null} selectionRevision={2} />);
        expect(map.moveCamera).toHaveBeenCalledTimes(1);
        expect(map.panTo).toHaveBeenCalledTimes(1);
    });
    it('reframes on explicit search/radius change and explicit same-card reselection', () => {
        const map = sdk.current as ReturnType<typeof fakeMap>;
        const view = render(<MapCameraController target={target} selectedVet={vet} selectionRevision={1} />);
        view.rerender(<MapCameraController target={target} selectedVet={vet} selectionRevision={2} />);
        expect(map.panTo).toHaveBeenCalledTimes(2);
        const bounds = { north: 51, south: 50, east: 7, west: 6 };
        view.rerender(<MapCameraController target={{ ...target, key: 'radius25', bounds }} selectedVet={vet} selectionRevision={2} />);
        expect(map.fitBounds).toHaveBeenCalledWith(bounds, {
            top: 106, right: 32, bottom: 32, left: 32,
        });
    });
});
