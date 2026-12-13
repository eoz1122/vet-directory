import { useMap } from '@vis.gl/react-google-maps';
import { PRACTICE_MAP_PADDING, type MapSearchTarget } from '../../utils/mapCamera';

export function DirectoryMapToolbar({ title, target }: { title: string; target: MapSearchTarget }) {
    const map = useMap();

    function zoomBy(step: number) {
        const current = map?.getZoom();
        if (current !== undefined) map?.setZoom(current + step);
    }

    function reset() {
        if (target.bounds) map?.fitBounds(target.bounds, PRACTICE_MAP_PADDING);
        else map?.moveCamera({ center: target.center, zoom: target.zoom });
    }

    return <div className="directory-map-tools">
        <div><p className="directory-kicker">Practice locations</p><h2>{title}</h2></div>
        <div role="group" aria-label="Map zoom controls">
            <button type="button" disabled={!map} aria-label="Zoom in" onClick={() => zoomBy(1)}>+</button>
            <button type="button" disabled={!map} aria-label="Zoom out" onClick={() => zoomBy(-1)}>−</button>
            <button type="button" disabled={!map} aria-label="Reset map zoom" onClick={reset}>Reset</button>
        </div>
    </div>;
}
