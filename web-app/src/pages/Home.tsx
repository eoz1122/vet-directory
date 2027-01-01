import { useState, useRef, useEffect, useLayoutEffect, useCallback, lazy, Suspense } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { is24HourEmergency } from '../utils/emergency';
// import AppMap from '../components/Map'; // Removed direct import
import Footer from '../components/Footer';
import { DirectoryMasthead } from '../components/DirectoryMasthead';
import { directoryEvidence } from '../utils/directoryEvidence';
import type { Vet, VetWithDistance } from '../types/vet';
import vetsData from '../data/vets.json';
import { isVetVerified } from '../utils/verifiedLabel';
import { filterDisplayableVets } from '../utils/activeVets';
import { calculateDistance } from '../utils/distance';
import { generateListingSchema } from '../utils/schema';
import { VetCard } from '../components/vet/VetCard';
import { VetFilters } from '../components/vet/VetFilters';
import { CityDirectoryLinks } from '../components/vet/CityDirectoryLinks';
import DirectoryViewSwitch, { type DirectoryView } from '../components/vet/DirectoryViewSwitch';
import ReportIssueDialog from '../components/vet/ReportIssueDialog';
import { Pagination } from '../components/ui/Pagination';
import { useGoogleMapsActivation } from '../hooks/useGoogleMapsActivation';
import MapLoadingState from '../components/MapLoadingState';
import MapUnavailable from '../components/MapUnavailable';
import MapsErrorBoundary from '../components/MapsErrorBoundary';
import { useDirectoryScrollRestore } from '../hooks/useDirectoryScrollRestore';
import { getMapSearchTarget, hasPracticeLocation } from '../utils/mapCamera';
import { getVetDirectoryCounts } from '../utils/vetDirectoryStats';
import {
    trackDirectoryFilterChange,
    trackDirectoryNoResults,
    trackGuideDiscoveryClick,
} from '../utils/analytics';
import { cityFilterPatch, isMobileService, readDirectoryFilters, patchDirectoryParams, matchDirectoryLocation, resolveDirectoryCity, type DirectoryPatch } from '../utils/directoryFilters';

// Lazy load the Map component to reduce initial bundle size causing TBT
const AppMap = lazy(() => import('../components/Map'));
const GoogleMapsProvider = lazy(() => import('../components/GoogleMapsProvider'));

// Cast the JSON data to our Vet type
const vets = filterDisplayableVets(vetsData as Vet[], { preserveMissingEvidence: true });
const directoryCounts = getVetDirectoryCounts(vetsData as Vet[]);
const ITEMS_PER_PAGE = 10;
const HOME_TITLE = 'English-Speaking Vets in Berlin & Germany | EnglishSpeakingVets';
const HOME_DESCRIPTION = `Find an English-speaking vet in ${directoryCounts.cities} German cities, including Berlin, Hamburg, Munich and Frankfurt. Check English support, contact details and emergency options.`;
const filterableCityNames = Array.from(new Set(vets.map((vet) => vet.city)));
const cityDirectoryNames = [...filterableCityNames]
    .sort((left, right) => left.localeCompare(right, 'en'));
const popularCities = [
    { name: 'Berlin', path: '/vets/berlin' },
    { name: 'Hamburg', path: '/vets/hamburg' },
    { name: 'Munich', path: '/vets/munich' },
    { name: 'Frankfurt', path: '/vets/frankfurt' },
    { name: 'Cologne', path: '/vets/cologne' },
];
const essentialGuideLinks = [
    { emoji: '🩺', title: 'Booking a vet online in Berlin', link: '/blog/english-speaking-vet-berlin' },
    { emoji: '🩺', title: 'Booking a vet by phone in Hamburg', link: '/blog/english-speaking-vet-hamburg' },
    { emoji: '🏠', title: 'Pet-Friendly Apartments Berlin', link: '/blog/pet-friendly-apartments-germany' },
    { emoji: '🧾', title: 'Vet Costs & GOT Fees', link: '/blog/vet-costs-germany' },
    { emoji: '🚑', title: 'Emergency Vets in Munich', link: '/guides/emergency-vets-munich' },
    { emoji: '💉', title: 'Pet Vaccination Costs', link: '/blog/pet-vaccination-costs-germany' },
    { emoji: '🏥', title: 'Neutering Costs', link: '/blog/neutering-cost-germany' },
    { emoji: '💶', title: 'Dog Tax (Hundesteuer)', link: '/blog/hundesteuer-dog-tax-germany' },
    { emoji: '🛂', title: 'EU Pet Passports', link: '/blog/eu-pet-passport-germany' },
    { emoji: '🏠', title: 'Adopting from a Tierheim', link: '/blog/adopting-pet-tierheim-germany' },
    { emoji: '🚌', title: 'Dogs on Hamburg Transport', link: '/blog/public-transport-with-dogs-hamburg' },
    { emoji: '🚆', title: 'Dogs on Frankfurt Transport', link: '/blog/public-transport-with-dogs-frankfurt' },
    { emoji: '💊', title: 'Pet Medication Guide', link: '/blog/pet-medication-germany-guide' },
    { emoji: '🐶', title: 'Your Puppy\'s First Year', link: '/blog/puppy-first-year-germany' },
];

const Home: React.FC = () => {
    const [mapApiError, setMapApiError] = useState(false);
    const handleMapsError = useCallback(() => setMapApiError(true), []);
    const { mapsEnabled, placesEnabled, desktopMapVisible, enableMaps, enableMapView, prerendering } = useGoogleMapsActivation();
    const [compactView, setCompactView] = useState<DirectoryView>('list');
    const viewSwitchRef = useRef<HTMLDivElement>(null);
    const viewFocusRequest = useRef<DirectoryView | null>(null);
    const listOffset = useRef(0);
    const pendingViewScroll = useRef<DirectoryView | null>(null);
    const compactMapOnly = compactView === 'map' && !desktopMapVisible;
    const mapVisible = desktopMapVisible || compactView === 'map';
    const changeView = (view: DirectoryView) => {
        if (view === compactView) return;
        viewFocusRequest.current = viewSwitchRef.current?.contains(document.activeElement) ? view : null;
        if (view === 'map') {
            listOffset.current = window.scrollY;
            enableMapView();
        }
        pendingViewScroll.current = view;
        setCompactView(view);
    };
    useLayoutEffect(() => {
        const view = pendingViewScroll.current;
        if (!view) return;
        pendingViewScroll.current = null;
        if (desktopMapVisible) return;
        if (view === 'list') window.scrollTo({ top: listOffset.current, behavior: 'instant' });
        else viewSwitchRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }, [compactView, desktopMapVisible]);
    const [searchParams, setSearchParams] = useSearchParams();
    const filters = readDirectoryFilters(searchParams, filterableCityNames);
    const [searchResetVersion, setSearchResetVersion] = useState(0);
    const [locationDraftState, setLocationDraftState] = useState<{ context: string; text: string } | null>(null);
    const { city: selectedCity, search: searchTerm, verified: showVerifiedOnly,
        mobile: showMobileOnly, emergency: showEmergencyOnly, location: userLocation,
        radius: searchRadius, where: locationText } = filters;
    const appliedLocationText = locationText || (userLocation ? 'Selected location' : selectedCity === 'All' ? '' : selectedCity);
    const draftContext = JSON.stringify([selectedCity, locationText, userLocation?.lat, userLocation?.lng, searchResetVersion]);
    const locationDraft = locationDraftState?.context === draftContext ? locationDraftState.text : appliedLocationText;
    const updateFilters = (patch: DirectoryPatch, replace = false) => {
        if (Object.keys(patch).some(key => key !== 'page')) setSelectedVet(null);
        setSearchParams(patchDirectoryParams(searchParams, patch), { replace, preventScrollReset: true });
    };
    const resetFilters = () => {
        setSearchResetVersion(version => version + 1);
        setSelectedVet(null);
        setSearchParams(patchDirectoryParams(searchParams, {}, true), { preventScrollReset: true });
    };
    const setSelectedCity = (city: string) => updateFilters(cityFilterPatch(city));
    const setSearchTerm = (text: string) => updateFilters({ s: text }, true);
    const setShowVerifiedOnly = (value: boolean) => updateFilters({ verified: value ? '1' : null });
    const setShowMobileOnly = (value: boolean) => updateFilters({ mobile: value ? '1' : null });
    const setShowEmergencyOnly = (value: boolean) => updateFilters({ emergency: value ? '1' : null });
    const setSearchRadius = (radius: number | null) => updateFilters({ radius });
    const [selection, setSelection] = useState<{ id: string; revision: number; reveal: boolean } | null>(null);
    const selectionCounter = useRef(0);
    const setSelectedVet = (vet: Vet | null) => setSelection(vet ? { id: vet.id, revision: ++selectionCounter.current, reveal: false } : null);
    const [reportingVet, setReportingVet] = useState<Vet | null>(null);
    const [reportDialogTrigger, setReportDialogTrigger] = useState<HTMLButtonElement | null>(null);
    const lastNoResultsSignatureRef = useRef<string | null>(null);

    // Filter logic
    const cityVets = selectedCity === 'All' ? vets : vets.filter(vet => vet.city === selectedCity);
    const filteredVets = cityVets.filter(vet => {
        const matchesText = (vet.practice_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (vet.address || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (vet.district || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            vet.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesVerification = !showVerifiedOnly || isVetVerified(vet);
        const matchesMobile = !showMobileOnly || isMobileService(vet);
        const matchesEmergency = !showEmergencyOnly || is24HourEmergency(vet.verification?.emergency_services);

        // Distance filter
        let matchesDistance = true;
        if (userLocation && searchRadius) {
            if (hasPracticeLocation(vet)) {
                const dist = calculateDistance(userLocation.lat, userLocation.lng, vet.coordinates.lat, vet.coordinates.lng);
                if (dist > searchRadius) matchesDistance = false;
            } else {
                matchesDistance = false; // Filter out if no coords and radius constraint active
            }
        }

        const matchesLocationText = userLocation || matchDirectoryLocation(vet, locationText);
        return (!filters.evidence || directoryEvidence(vet) === filters.evidence) && matchesText && matchesVerification && matchesDistance && matchesMobile && matchesEmergency && matchesLocationText;
    });

    // Sort logic
    const sortedVets: VetWithDistance[] = (() => {
        if (!userLocation) return filteredVets as VetWithDistance[];

        return [...filteredVets].map(vet => {
            const dist = hasPracticeLocation(vet)
                ? calculateDistance(userLocation.lat, userLocation.lng, vet.coordinates.lat, vet.coordinates.lng)
                : 9999;
            return { ...vet, distance: dist };
        }).sort((a, b) => (a.distance || 0) - (b.distance || 0));
    })();

    // Pagination logic
    const totalPages = Math.ceil(sortedVets.length / ITEMS_PER_PAGE);
    const currentPage = Math.min(filters.page, Math.max(1, totalPages));
    const setCurrentPage = (page: number) => updateFilters({ page: page === 1 ? null : page });
    const paginatedVets = sortedVets.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );
    const selectedVet = sortedVets.find(vet => vet.id === selection?.id) ?? null;
    const onlyHomeVisits = sortedVets.length > 0 && sortedVets.every(vet => vet.home_visits_only);
    const mapVets = sortedVets.filter(hasPracticeLocation);
    const mapSearchTarget = getMapSearchTarget(filters, vets, mapVets);
    const handleMarkerSelect = (vet: Vet | null) => {
        const index = vet ? sortedVets.findIndex(candidate => candidate.id === vet.id) : -1;
        if (index < 0) { setSelection(null); return; }
        const page = Math.floor(index / ITEMS_PER_PAGE) + 1;
        if (page !== currentPage) setCurrentPage(page);
        setSelection({ id: vet!.id, revision: ++selectionCounter.current, reveal: true });
    };

    // Event Handlers
    const handlePlaceSelect = (location: { lat: number; lng: number } | null, address = '') => {
        setLocationDraftState(null);
        setSelectedVet(null);
        updateFilters({ city: null, where: address, lat: location?.lat.toFixed(3) ?? null,
            lng: location?.lng.toFixed(3) ?? null, radius: location ? 25 : null });
    };
    const handleTextSearch = (text: string) => {
        setLocationDraftState(null);
        const city = resolveDirectoryCity(text, filterableCityNames);
        setSelectedVet(null);
        updateFilters({ city, where: city ? null : text.trim().slice(0, 200), lat: null, lng: null, radius: null });
    };

    const handleReportIssue = (vet: Vet, trigger: HTMLButtonElement) => {
        setReportDialogTrigger(trigger);
        setReportingVet(vet);
    };

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "The Pack: English-Speaking Vets",
        "url": "https://englishspeakinggermany.online"
    };

    const listingSchema = generateListingSchema(
        paginatedVets,
        "English-Speaking Vets in Germany",
        "A directory of veterinary practices with information on English support in Berlin, Hamburg, Frankfurt, Munich, and Stuttgart."
    );

    const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(null);
    const lastRevealedCard = useRef<{ node: HTMLElement; revision: number } | null>(null);
    const revealPageResults = useRef(false);

    useDirectoryScrollRestore();
    useEffect(() => {
        if (!revealPageResults.current || !scrollContainer) return;
        revealPageResults.current = false;
        scrollContainer.querySelector('[data-directory-results]')?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }, [currentPage, scrollContainer]);
    useEffect(() => {
        if (compactMapOnly || !selection?.reveal || !selectedVet || !scrollContainer) return;
        if (lastRevealedCard.current?.node === scrollContainer && lastRevealedCard.current.revision === selection.revision) return;
        const card = Array.from(scrollContainer.querySelectorAll<HTMLElement>('[data-directory-card]'))
            .find(element => element.dataset.directoryCard === selectedVet.id);
        if (card) {
            card.scrollIntoView({ block: 'nearest', behavior: 'instant' });
            lastRevealedCard.current = { node: scrollContainer, revision: selection.revision };
        }
    }, [selection, selectedVet, scrollContainer, currentPage, compactMapOnly]);

    // The lazy Maps provider replaces the initial directory on desktop.
    // Carry the selection over only if the visitor was still typing there.
    const searchSelection = useRef<[number, number] | null>(null);
    const keepSearchFocus = useCallback((main: HTMLElement | null) => {
        const input = main?.querySelector<HTMLInputElement>('[data-directory-field="s"]');
        if (!input) return;
        if (searchSelection.current) {
            input.focus({ preventScroll: true });
            input.setSelectionRange(...searchSelection.current);
            searchSelection.current = null;
        }
        return () => {
            if (document.activeElement === input) {
                searchSelection.current = [input.selectionStart ?? 0, input.selectionEnd ?? 0];
            }
        };
    }, []);

    const renderPage = (mapFeaturesEnabled: boolean) => (
        <>
            <Helmet>
                <title>{HOME_TITLE}</title>
                <meta name="description" content={HOME_DESCRIPTION} />
                <link rel="canonical" href="https://englishspeakinggermany.online" />
                <meta property="og:title" content={HOME_TITLE} />
                <meta property="og:description" content={HOME_DESCRIPTION} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://englishspeakinggermany.online" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={HOME_TITLE} />
                <meta name="twitter:description" content={HOME_DESCRIPTION} />
                <script type="application/ld+json">
                    {JSON.stringify([jsonLd, listingSchema])}
                </script>
            </Helmet>

            <div className="directory-page min-h-dvh bg-white text-primary">
                <DirectoryMasthead />
                <main ref={keepSearchFocus} aria-labelledby="directory-title" className="directory-frame min-w-0">
                    <header className="directory-intro">
                        <p className="directory-kicker">Veterinary directory</p>
                        <h1 id="directory-title">Find an English-Speaking Vet in Germany</h1>
                        <p>{`Search by practice, city or postcode across ${directoryCounts.cities} German cities. Ask who can see your pet in English when you book. `}<Link to="/quality-promise">How we check English support</Link>
                        </p>
                    </header>
                        <VetFilters
                            vets={vets}
                            evidence={filters.evidence}
                            onEvidenceChange={evidence => updateFilters({ evidence })}
                            selectedCity={selectedCity}
                            setSelectedCity={(city) => {
                                trackDirectoryFilterChange('city', city);
                                setSelectedCity(city);
                                setSelectedVet(null);
                            }}
                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                            showVerifiedOnly={showVerifiedOnly}
                            setShowVerifiedOnly={(show) => {
                                trackDirectoryFilterChange('verified', show);
                                setShowVerifiedOnly(show);
                            }}
                            showMobileOnly={showMobileOnly}
                            setShowMobileOnly={(show) => {
                                trackDirectoryFilterChange('mobile', show);
                                setShowMobileOnly(show);
                            }}
                            showEmergencyOnly={showEmergencyOnly}
                            setShowEmergencyOnly={(show) => {
                                trackDirectoryFilterChange('emergency', show);
                                setShowEmergencyOnly(show);
                            }}
                            userLocation={userLocation}
                            setUserLocation={() => handlePlaceSelect(null)}
                            locationText={appliedLocationText}
                            locationDraft={locationDraft}
                            onLocationDraftChange={text => setLocationDraftState({ context: draftContext, text: text.slice(0, 200) })}
                            searchResetVersion={searchResetVersion}
                            onTextSearch={handleTextSearch}
                            searchRadius={searchRadius}
                            setSearchRadius={(radius) => {
                                trackDirectoryFilterChange('radius', radius ?? 'any');
                                setSearchRadius(radius);
                            }}
                            onPlaceSelect={handlePlaceSelect}
                            onResetPagination={() => {}}
                            mapApiError={mapApiError}
                            onMapsError={handleMapsError}
                            mapsEnabled={mapFeaturesEnabled && placesEnabled}
                            onEnableMaps={enableMaps}
                        />

                    <div className="directory-tally" role="status">
                        <span>
                            <strong>{sortedVets.length}</strong>{sortedVets.length < cityVets.length && ` of ${cityVets.length}`}{' '}
                            {cityVets.length === 1 ? 'practice' : 'practices'} in {selectedCity === 'All' ? 'Germany' : selectedCity}
                        </span>
                        {totalPages > 0 && <span>Page {currentPage} of {totalPages}</span>}
                    </div>
                    <DirectoryViewSwitch view={compactView} onChange={changeView} containerRef={viewSwitchRef}
                        focusRequest={viewFocusRequest} focusReady={mapFeaturesEnabled} />
                    <div className="directory-columns">
                    <div id="directory-list-view" data-directory-shell ref={setScrollContainer}
                        className={`min-w-0 ${compactView === 'map' ? 'hidden xl:block' : ''}`}>
                        <div data-directory-results className="space-y-4 pt-2">
                            {sortedVets.length === 0 && (
                                <section aria-label="Search recovery" className="rounded-2xl border border-primary/15 bg-white p-5 space-y-3">
                                    <h2 className="text-lg font-bold">No practices match these filters.</h2>
                                    <p className="text-sm text-primary/80">Try a shorter search, choose a nearby city or clear the filters below.</p>
                                    {userLocation && searchRadius && <button onClick={() => setSearchRadius(null)} className="min-h-11 rounded-xl border border-primary/20 px-4 text-sm font-bold">Remove distance limit</button>}
                                    <button onClick={resetFilters} className="min-h-11 rounded-xl bg-primary text-secondary px-4 text-sm font-bold">Clear all filters</button>
                                    <nav aria-label="Other city directories" className="flex flex-wrap gap-3">
                                        {popularCities.slice(0, 3).map(city => <Link key={city.path} to={city.path} className="min-h-11 flex items-center text-sm font-bold underline">{city.name} directory</Link>)}
                                    </nav>
                                </section>
                            )}
                            {paginatedVets.map((vet: VetWithDistance) => (
                                <div key={vet.id} data-directory-card={vet.id}>
                                <VetCard
                                    directoryLayout
                                    vet={vet}
                                    isSelected={selectedVet?.id === vet.id}
                                    onSelect={setSelectedVet}
                                    onReportIssue={handleReportIssue}
                                />
                                </div>
                            ))}

                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={(page) => { revealPageResults.current = true; setCurrentPage(page); }}
                            />


                        <section aria-labelledby="popular-cities-heading" className="px-2">
                            <h2 id="popular-cities-heading" className="text-xs font-black uppercase tracking-widest text-primary/80 mb-3">
                                Browse vets by city
                            </h2>
                            <nav className="flex flex-wrap gap-2" aria-label="Popular city directories">
                                {popularCities.map((city) => (
                                    <Link
                                        key={city.path}
                                        to={city.path}
                                        aria-label={`English-speaking vets in ${city.name}`}
                                        className="min-h-11 inline-flex items-center rounded-full border border-primary/15 bg-white/60 px-4 text-xs font-bold text-primary hover:border-accent hover:text-accent-ink transition-colors"
                                    >
                                        {city.name}
                                    </Link>
                                ))}
                            </nav>
                        </section>

                        <CityDirectoryLinks cities={cityDirectoryNames} />

                            <section
                                aria-labelledby="essential-guides-heading"
                                className="bg-secondary p-6 rounded-[2rem] border border-primary/10"
                            >
                                <h2 id="essential-guides-heading" className="text-lg font-bold text-primary mb-2">Essential pet guides</h2>
                                <p className="text-xs text-primary/80 mb-4 leading-relaxed">
                                    Find out whom to call after hours, what a vet visit can cost and which paperwork you may need.
                                </p>
                                <nav className="space-y-2" aria-label="Essential pet guides">
                                    {essentialGuideLinks.map(item => (
                                        <Link
                                            key={item.link}
                                            to={item.link}
                                            onClick={() => trackGuideDiscoveryClick(item.link, 'Homepage_Essential_Guides')}
                                            className="min-h-11 flex items-center gap-3 text-primary group"
                                        >
                                            <span aria-hidden="true" className="text-lg grayscale group-hover:grayscale-0 transition-all">{item.emoji}</span>
                                            <p className="font-semibold text-xs group-hover:text-accent transition-colors">{item.title}</p>
                                        </Link>
                                    ))}
                                </nav>
                                <div className="pt-2">
                                    <Link to="/contact?topic=submit_vet" className="block w-full text-center py-3 bg-accent-ink text-white rounded-xl font-bold text-sm hover:translate-y-[-2px] hover:shadow-lg transition-all active:scale-95">
                                        Suggest a practice
                                    </Link>
                                </div>
                            </section>

                        </div>
                    </div>

                {compactMapOnly && sortedVets.length === 0 && <p role="status" className="px-4 pt-3 text-sm text-primary">
                    No practices match these filters. Switch to List to change or clear them.
                </p>}
                <aside id="directory-map-view" data-directory-map aria-label="Practice map"
                    className={`${compactView === 'map' ? 'block' : 'hidden'} mx-4 my-4 xl:block xl:sticky xl:top-4 xl:self-start xl:mx-0 xl:my-6 h-[calc(100dvh-14rem)] min-h-64 xl:h-[calc(100dvh-10rem)] xl:min-h-80 rounded-2xl overflow-hidden border border-primary/10 bg-secondary/10`}>
                    <MapsErrorBoundary fallback={<MapUnavailable />} onError={handleMapsError}>
                    {onlyHomeVisits ? (
                        <p role="status" className="p-6 text-primary">
                            Home visits have no public map location. {compactMapOnly ? 'Switch to List to see how to book.' : 'Use the list to see how to book.'}
                        </p>
                    ) : prerendering ? (
                        <div data-prerender-map className="h-full min-h-80 flex items-center justify-center p-8 text-center text-sm text-primary/80">
                            Browse practices in the list. The interactive map loads on desktop.
                        </div>
                    ) : !mapVisible ? null : !mapFeaturesEnabled ? (
                        <MapLoadingState />
                    ) : mapApiError ? (
                        <MapUnavailable />
                    ) : (
                        <Suspense fallback={<MapLoadingState />}>
                            <AppMap vets={mapVets} selectedCity={selectedCity} searchTarget={mapSearchTarget} selectedVet={selectedVet} selectionRevision={selection?.revision ?? 0} onSelectVet={handleMarkerSelect} />
                        </Suspense>
                    )}
                    </MapsErrorBoundary>
                </aside>
                    </div>
                </main>

                <Footer />
                {reportingVet && (
                    <ReportIssueDialog
                        vet={reportingVet}
                        onClose={() => setReportingVet(null)}
                        returnFocusTo={reportDialogTrigger}
                    />
                )}
            </div>
        </>
    );

    useEffect(() => {
        if (sortedVets.length > 0) {
            lastNoResultsSignatureRef.current = null;
            return;
        }

        const signature = [
            selectedCity,
            searchTerm.length,
            showVerifiedOnly,
            showEmergencyOnly,
            showMobileOnly,
            searchRadius ?? 'any',
        ].join('|');

        if (lastNoResultsSignatureRef.current === signature) return;

        lastNoResultsSignatureRef.current = signature;
        trackDirectoryNoResults({
            city: selectedCity,
            searchLength: searchTerm.length,
            verifiedOnly: showVerifiedOnly,
            emergencyOnly: showEmergencyOnly,
            mobileOnly: showMobileOnly,
            radius: searchRadius,
        });
    }, [
        searchRadius,
        searchTerm.length,
        selectedCity,
        showEmergencyOnly,
        showMobileOnly,
        showVerifiedOnly,
        sortedVets.length,
    ]);

    if (!mapsEnabled) return renderPage(false);

    return (
        <Suspense fallback={renderPage(false)}>
            <GoogleMapsProvider apiKey={apiKey} onError={handleMapsError}>
                {renderPage(true)}
            </GoogleMapsProvider>
        </Suspense>
    );
};

export default Home;
