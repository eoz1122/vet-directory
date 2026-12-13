import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DirectoryMapToolbar } from './DirectoryMapToolbar';

const map = vi.hoisted(() => ({ getZoom: () => 6, setZoom: vi.fn(), fitBounds: vi.fn(), moveCamera: vi.fn() }));
vi.mock('@vis.gl/react-google-maps', () => ({ useMap: () => map }));

describe('directory map controls', () => {
    it('changes the Google camera and resets to the current filtered extent', () => {
        const target = { key: 'Berlin', center: { lat: 52.5, lng: 13.4 }, zoom: 12 };
        const view = render(<DirectoryMapToolbar title="Berlin" target={target} />);
        fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
        fireEvent.click(screen.getByRole('button', { name: 'Zoom out' }));
        expect(map.setZoom.mock.calls).toEqual([[7], [5]]);
        fireEvent.click(screen.getByRole('button', { name: 'Reset map zoom' }));
        expect(map.moveCamera).toHaveBeenCalledWith({ center: target.center, zoom: 12 });
        const bounds = { north: 53, south: 52, east: 14, west: 13 };
        view.rerender(<DirectoryMapToolbar title="Berlin" target={{ ...target, bounds }} />);
        fireEvent.click(screen.getByRole('button', { name: 'Reset map zoom' }));
        expect(map.fitBounds).toHaveBeenCalledWith(bounds, {
            top: 106, right: 32, bottom: 32, left: 32,
        });
    });
});
