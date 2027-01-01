import { DirectorySearchInput } from './DirectorySearchInput';
import React, { lazy, Suspense, useId, useState } from 'react';
import { MoreCitiesDropdown } from './MoreCitiesDropdown';
import type { Vet } from '../../types/vet';
import { directoryEvidence, evidenceFilterLabels } from '../../utils/directoryEvidence';
import MapsErrorBoundary from '../MapsErrorBoundary';

const PlaceAutocomplete = lazy(() => import('../PlaceAutocomplete'));

interface VetFiltersProps {
    vets: Vet[];
    selectedCity: string;
    setSelectedCity: (city: string) => void;
    evidence?: string;
    onEvidenceChange?: (value: string) => void;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    showVerifiedOnly: boolean;
    setShowVerifiedOnly: (show: boolean) => void;
    showMobileOnly: boolean;
    setShowMobileOnly: (show: boolean) => void;
    showEmergencyOnly: boolean;
    setShowEmergencyOnly: (show: boolean) => void;
    userLocation: { lat: number; lng: number } | null;
    setUserLocation: (loc: { lat: number; lng: number } | null) => void;
    searchRadius: number | null;
    setSearchRadius: (radius: number | null) => void;
    onPlaceSelect: (location: { lat: number; lng: number } | null, address?: string) => void;
    onResetPagination: () => void;
    mapApiError?: boolean;
    onMapsError?: () => void;
    mapsEnabled?: boolean;
    onEnableMaps?: () => void;
    locationText?: string;
    onTextSearch?: (text: string) => void;
    searchResetVersion?: number;
    locationDraft?: string;
    onLocationDraftChange?: (text: string) => void;
}

export const VetFilters: React.FC<VetFiltersProps> = ({
    vets,
    selectedCity, setSelectedCity,
    searchTerm, setSearchTerm, evidence = '', onEvidenceChange,
    showVerifiedOnly, setShowVerifiedOnly,
    showMobileOnly, setShowMobileOnly,
    showEmergencyOnly, setShowEmergencyOnly,
    userLocation, setUserLocation,
    searchRadius, setSearchRadius,
    onPlaceSelect,
    onResetPagination,
    mapApiError = false,
    onMapsError,
    mapsEnabled = true,
    onEnableMaps = () => {},
    locationText = '',
    onTextSearch,
    searchResetVersion = 0,
    locationDraft,
    onLocationDraftChange,
}) => {
    const [showRefine, setShowRefine] = useState(false);
    const activeRefinements = [showVerifiedOnly, showMobileOnly, showEmergencyOnly,
        Boolean(userLocation || (selectedCity === 'All' && locationText)), Boolean(searchRadius)].filter(Boolean).length;
    const instanceId = useId();
    const locationInputId = `${instanceId}-location`;
    const locationLabelId = `${instanceId}-location-label`;
    const refineInputId = `${instanceId}-refine`;
    const refineLabelId = `${instanceId}-refine-label`;
    const refinePanelId = `${instanceId}-refine-panel`;
    // Dynamic city list derived from data
    const allCities = Array.from(new Set(vets.map(v => v.city || 'Unknown'))).sort();

    // Priority cities to show as immediate buttons
    const priorityCities = ['Berlin', 'Hamburg', 'Frankfurt', 'Munich', 'Stuttgart', 'Cologne', 'Leipzig', 'Nuremberg', 'Dresden'];

    // Split into priority and others
    const mainCities = priorityCities.filter(c => allCities.includes(c));
    const otherCities = allCities.filter(c => !priorityCities.includes(c) && c !== 'Unknown');

    const hasPendingReview = evidence === 'unspecified' || vets.some(vet => directoryEvidence(vet) === 'unspecified');

    const handleCityChange = (city: string) => {
        setSelectedCity(city);
        onResetPagination();
    };

    const handleSearchChange = (val: string) => {
        setSearchTerm(val);
        onResetPagination();
    };

    const directoryTextSearch = (
        <form role="search" aria-label="Search directory locations" onSubmit={event => {
            event.preventDefault();
            const text = new FormData(event.currentTarget).get('location')?.toString() ?? '';
            onTextSearch?.(text);
        }} className="flex gap-2">
            <input key={`${locationText}:${searchResetVersion}`} id={locationInputId} aria-labelledby={locationLabelId} name="location" type="text" aria-label="Search by location" defaultValue={locationDraft === undefined ? locationText : undefined} value={locationDraft} onChange={event => onLocationDraftChange?.(event.target.value)} maxLength={200} placeholder="City, district or postal code" className="min-h-12 min-w-0 flex-1 rounded-xl border border-primary/15 bg-white px-3 text-sm" />
            <button type="submit" className="min-h-12 shrink-0 rounded-xl bg-primary px-4 text-sm font-bold text-secondary">Search</button>
        </form>
    );

    return (
        <section aria-label="Filter practices" className="directory-filters">
            <div className="directory-fields">
                <div>
                    <label id={refineLabelId} htmlFor={refineInputId}>Practice or place</label>
                    <DirectorySearchInput id={refineInputId} aria-labelledby={refineLabelId} type="text"
                        placeholder="Name, district or postcode" value={searchTerm}
                        onChange={event => handleSearchChange(event.target.value)} />
                </div>
                <label>City
                    <select data-directory-field="city" value={selectedCity} onChange={event => handleCityChange(event.target.value)}>
                        <option value="All">All cities</option>
                        {allCities.filter(city => city !== 'Unknown').map(city => <option key={city}>{city}</option>)}
                    </select>
                </label>
                {onEvidenceChange && <label>English evidence
                    <select data-directory-field="evidence" value={evidence} onChange={event => onEvidenceChange(event.target.value)}>
                        <option value="">All evidence</option>
                        {Object.entries(evidenceFilterLabels).filter(([value]) => value !== 'unspecified' || hasPendingReview).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                </label>}
            </div>
            <div className="directory-shortcuts">
                <button
                    onClick={() => setShowRefine(show => !show)}
                    className="directory-more flex items-center justify-between px-4 py-3 bg-white border border-primary/5 rounded-2xl text-xs font-bold text-primary/80 shadow-sm"
                    aria-expanded={showRefine}
                    aria-controls={refinePanelId}
                >
                    <span>Refine results</span>
                    {activeRefinements > 0 && <span>({activeRefinements} active)</span>}
                    <span className={`transition-transform ${showRefine ? 'rotate-180' : ''}`}>▾</span>
                </button>
            </div>
            <div id={refinePanelId} role="group" aria-label="Refine results" className={showRefine ? 'directory-advanced' : 'hidden'}>
                {!userLocation && (
                    <div className="directory-city-options">
                        <div role="group" aria-label="Filter by city" className="flex flex-wrap gap-2">
                            {/* "All" Button */}
                            <button
                                aria-pressed={selectedCity === 'All'}
                                onClick={() => handleCityChange('All')}
                                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 border shadow-sm inline-flex items-center justify-center text-center active:scale-90 ${selectedCity === 'All'
                                    ? 'bg-primary text-secondary border-primary shadow-primary/20 scale-105'
                                    : 'bg-white border-primary/5 text-primary/80 hover:border-primary/20 hover:text-primary hover:bg-white/80'
                                    }`}
                            >
                                All
                            </button>

                            {/* Priority Cities */}
                            {mainCities.map((city, index) => (
                                <button
                                    key={city}
                                    aria-pressed={selectedCity === city}
                                    onClick={() => handleCityChange(city)}
                                    className={`min-h-11 px-3 py-1 ${index > 2 ? "hidden lg:inline-flex" : "inline-flex"} items-center ${selectedCity === city
                                        ? 'bg-primary text-secondary border-primary shadow-primary/20 scale-105'
                                        : 'bg-white border-primary/5 text-primary/80 hover:border-primary/20 hover:text-primary hover:bg-white/80'
                                        }`}
                                >
                                    {city}
                                </button>
                            ))}

                            {/* Other cities */}
                            {otherCities.length > 0 && (
                                <MoreCitiesDropdown
                                    cities={otherCities}
                                    selectedCity={selectedCity}
                                    onSelect={handleCityChange}
                                />
                            )}
                        </div>
                    </div>
                )}
            {/* Location Section */}
            <div className="space-y-3">
                <label id={locationLabelId} htmlFor={locationInputId} className="text-[10px] font-bold text-primary/80 uppercase tracking-widest px-1">
                    Search by location
                </label>
                <div data-directory-search className="group/search relative z-50 min-h-12">
                    {mapsEnabled ? (
                        <MapsErrorBoundary onError={onMapsError} fallback={<div className="space-y-2">
                            {directoryTextSearch}
                            <p role="status" className="text-xs text-primary/80">Google suggestions are unavailable. Directory text search still works.</p>
                        </div>}>
                        <Suspense fallback={directoryTextSearch}>
                            <PlaceAutocomplete key={searchResetVersion} inputId={locationInputId} labelledBy={locationLabelId} onPlaceSelect={onPlaceSelect} onTextSearch={onTextSearch} value={locationText} draftValue={locationDraft} onDraftChange={onLocationDraftChange} apiError={mapApiError} />
                        </Suspense>
                        </MapsErrorBoundary>
                    ) : (
                        <>
                        {directoryTextSearch}
                        <button
                            type="button"
                            aria-label="Activate location search"
                            onClick={onEnableMaps}
                            className="relative w-full rounded-xl bg-white border border-primary/10 px-4 py-3 text-left text-sm font-medium text-primary/70 shadow-sm hover:border-primary/20 hover:shadow-md transition-all"
                        >
                            <span className="pl-7">Enable Google location suggestions</span>
                            <svg className="w-4 h-4 text-primary/70 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </button>
                        </>
                    )}
                </div>
                {!userLocation && locationText && <p role="status" className="text-xs text-primary/80">Directory location search: <strong>{locationText}</strong></p>}

                {userLocation && (
                    <div className="flex flex-col gap-3 p-4 bg-white/50 backdrop-blur rounded-2xl border border-primary/5">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary/80">
                                    {searchRadius ? `Within ${searchRadius}km` : 'Sorted by Proximity'}
                                </span>
                            </div>
                            <button onClick={() => { setUserLocation(null); onResetPagination(); }} className="min-h-11 min-w-11 px-2 text-[10px] font-black uppercase tracking-widest text-accent-ink hover:underline">Change Location</button>
                        </div>
                        <div role="group" aria-label="Distance from selected location" className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-widest">
                            {[1, 3, 5, 10, 25, 50].map(km => (
                                <button
                                    key={km}
                                    aria-pressed={searchRadius === km}
                                    onClick={() => { setSearchRadius(km); onResetPagination(); }}
                                    className={`min-h-11 min-w-11 px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap ${searchRadius === km
                                        ? 'bg-primary text-white border-primary'
                                        : 'bg-white border-primary/10 text-primary/80 hover:border-primary/30 hover:bg-white/80'
                                        }`}
                                >
                                    {km} km
                                </button>
                            ))}
                            <button
                                aria-pressed={searchRadius === null}
                                onClick={() => { setSearchRadius(null); onResetPagination(); }}
                                className={`min-h-11 min-w-11 px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap ${searchRadius === null
                                    ? 'bg-primary text-white border-primary'
                                    : 'bg-white border-primary/10 text-primary/80 hover:border-primary/30 hover:bg-white/80'
                                    }`}
                            >
                                Any Distance
                            </button>
                        </div>
                    </div>
                )}
            </div>

                <div className="flex gap-2 flex-wrap lg:flex-nowrap overflow-x-hidden pb-1 no-scrollbar">
                    <button
                        aria-pressed={showVerifiedOnly}
                        onClick={() => { setShowVerifiedOnly(!showVerifiedOnly); onResetPagination(); }}
                        className={`min-h-11 flex-1 md:flex-none px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 border shadow-sm flex items-center justify-center gap-2 active:scale-95 ${showVerifiedOnly
                            ? 'bg-primary text-secondary border-primary shadow-primary/20'
                            : 'bg-white border-primary/5 text-primary/80 hover:border-primary/30 hover:text-primary hover:bg-green-50/50'
                            }`}
                    >
                        <span aria-hidden="true">✓</span> Practice, government or verified visitor report
                    </button>
                    <button
                        aria-pressed={showEmergencyOnly}
                        onClick={() => { setShowEmergencyOnly(!showEmergencyOnly); onResetPagination(); }}
                        className={`min-h-11 flex-1 md:flex-none px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 border shadow-sm flex items-center justify-center gap-2 active:scale-95 ${showEmergencyOnly
                            ? 'bg-status-emergency text-white border-status-emergency shadow-red-700/20'
                            : 'bg-white border-primary/5 text-primary/80 hover:border-red-700/30 hover:text-red-700 hover:bg-red-50/50'
                            }`}
                    >
                        <span>🚑</span> 24h Emergency
                    </button>
                    <button
                        aria-pressed={showMobileOnly}
                        onClick={() => { setShowMobileOnly(!showMobileOnly); onResetPagination(); }}
                        className={`min-h-11 flex-1 md:flex-none px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 border shadow-sm flex items-center justify-center gap-2 active:scale-95 ${showMobileOnly
                            ? 'bg-status-mobile text-primary border-amber-700 shadow-amber-700/20'
                            : 'bg-white border-primary/5 text-primary/80 hover:border-amber-700/30 hover:text-amber-800 hover:bg-amber-50/50'
                            }`}
                    >
                        <span>🚐</span> Mobile
                    </button>
                </div>
            </div>
        </section>
    );
};
