import { Map as GoogleMap, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import { trackMapPinClick } from '../utils/analytics';
import type { Vet } from '../types/vet';
import { MapCameraController } from './map/MapCameraController';
import { MapPracticeDetails } from './map/MapPracticeDetails';
import { getMapSearchTarget, isMappableCoordinates, type MapSearchTarget } from '../utils/mapCamera';

interface MapProps {
    vets: Vet[];
    selectedCity: string;
    searchTarget?: MapSearchTarget;
    selectionRevision?: number;
    selectedVet: Vet | null;
    onSelectVet: (vet: Vet | null) => void;
}

export default function AppMap({ vets, selectedCity, selectedVet, onSelectVet, searchTarget, selectionRevision = 0 }: MapProps) {
    const target = searchTarget ?? getMapSearchTarget({ city: selectedCity, where: '', location: null, radius: null }, vets);

    const validVets = vets.filter(v => isMappableCoordinates(v.coordinates));

    return (
        <div className="h-full w-full">
            <GoogleMap
                mapId={'bf9e34e7'}
                defaultCenter={target.center}
                defaultZoom={target.zoom}
                gestureHandling={'cooperative'}
                disableDefaultUI={false}
                className="h-full w-full"
                onClick={() => onSelectVet(null)}
            >
                <MapCameraController target={target} selectedVet={selectedVet} selectionRevision={selectionRevision} />

                {validVets.map(vet => (
                    <AdvancedMarker
                        key={vet.id}
                        position={vet.coordinates}
                        title={`${vet.practice_name}, ${vet.city}`}
                        onClick={() => {
                            trackMapPinClick(vet.id, vet.city);
                            onSelectVet(vet);
                        }}
                    >
                        <div className={`relative transition-all duration-300 ${selectedVet?.id === vet.id ? 'scale-125 z-50' : 'scale-100 opacity-90 hover:scale-110 hover:opacity-100 hover:z-40'}`}>
                            {/* Selected Indicator Ring */}
                            {selectedVet?.id === vet.id && (
                                <div className="absolute -inset-2 bg-accent/20 rounded-full animate-ping"></div>
                            )}

                            {/* Paw Icon Marker */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 transform transition-colors ${selectedVet?.id === vet.id
                                ? 'bg-accent border-white text-white shadow-accent/40'
                                : 'bg-white border-accent text-accent shadow-black/20'
                                }`}>
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M4.5,11C5.32,11 6,10.33 6,9.5C6,8.67 5.32,8 4.5,8C3.68,8 3,8.67 3,9.5C3,10.33 3.68,11 4.5,11M19.5,11C20.32,11 21,10.33 21,9.5C21,8.67 20.32,8 19.5,8C18.68,8 18,8.67 18,9.5C18,10.33 18.68,11 19.5,11M9,8C10.1,8 11,7.1 11,6C11,4.9 10.1,4 9,4C7.9,4 7,4.9 7,6C7,7.1 7.9,8 9,8M15,8C16.1,8 17,7.1 17,6C17,4.9 16.1,4 15,4C13.9,4 13,4.9 13,6C13,7.1 13.9,8 15,8M12,9C9.5,9 7.5,11.01 7.5,13.5C7.5,15.99 9.5,18 12,18C14.5,18 16.5,15.99 16.5,13.5C16.5,11.01 14.5,9 12,9Z" />
                                </svg>
                            </div>
                        </div>
                    </AdvancedMarker>
                ))}

                {selectedVet && validVets.some(vet => vet.id === selectedVet.id) && (
                    <InfoWindow
                        position={selectedVet.coordinates}
                        onCloseClick={() => onSelectVet(null)}
                    >
                        <MapPracticeDetails vet={selectedVet} />
                    </InfoWindow>
                )}
            </GoogleMap>
        </div>
    );
}
