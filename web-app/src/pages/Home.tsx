import { useState, useRef, useEffect, useLayoutEffect, useCallback, lazy, Suspense } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { is24HourEmergency } from '../utils/emergency';
// import AppMap from '../components/Map'; // Removed direct import
import Footer from '../components/Footer';
import BrandLogo from '../components/BrandLogo';
import type { Vet, VetWithDistance } from '../types/vet';
import vetsData from '../data/vets.json';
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
import { getMapSearchTarget } from '../utils/mapCamera';
import { getVetDirectoryCounts } from '../utils/vetDirectoryStats';
import {
    trackDirectoryFilterChange,
    trackDirectoryNoResults,
    trackGuideDiscoveryClick,
} from '../utils/analytics';
import { readDirectoryFilters, patchDirectoryParams, matchDirectoryLocation, resolveDirectoryCity, type DirectoryPatch } from '../utils/directoryFilters';

// Lazy load the Map component to reduce initial bundle size causing TBT
const AppMap = lazy(() => import('../components/Map'));
const GoogleMapsProvider = lazy(() => import('../components/GoogleMapsProvider'));

// Cast the JSON data to our Vet type
const vets = filterDisplayableVets(vetsData as Vet[]);
const directoryCounts = getVetDirectoryCounts(vetsData as Vet[]);
const ITEMS_PER_PAGE = 10;
const HOME_TITLE = 'English-Speaking Vets in Berlin & Germany | Verified Directory';
const HOME_DESCRIPTION = 'Find a community-verified English-speaking vet in Berlin, Hamburg, Munich, Frankfurt and 30+ German cities. Filter local practices and emergency care before booking.';
const verifiedVets = vets.filter((vet) => vet.community_status === 'Verified');
const filterableCityNames = Array.from(new Set(vets.map((vet) => vet.city)));
const cityDirectoryNames = Array.from(new Set(verifiedVets.map((vet) => vet.city)))
    .sort((left, right) => left.localeCompare(right, 'en'));
const popularCities = [
    { name: 'Berlin', path: '/vets/berlin' },
    { name: 'Hamburg', path: '/vets/hamburg' },
    { name: 'Munich', path: '/vets/munich' },
    { name: 'Frankfurt', path: '/vets/frankfurt' },
    { name: 'Cologne', path: '/vets/cologne' },
];
const essentialGuideLinks = [
    { emoji: '🩺', title: 'English-Speaking Vets in Berlin', link: '/blog/english-speaking-vet-berlin' },
    { emoji: '🩺', title: 'English-Speaking Vets in Hamburg', link: '/blog/english-speaking-vet-hamburg' },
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
        setSearchParams(patchDirectoryParams(searchParams, { verified: '0' }, true), { preventScrollReset: true });
    };
    const setSelectedCity = (city: string) => updateFilters({ city: city === 'All' ? null : city, lat: null, lng: null, radius: null, where: null });
    const setSearchTerm = (text: string) => updateFilters({ s: text }, true);
    const setShowVerifiedOnly = (value: boolean) => updateFilters({ verified: value ? null : '0' });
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
    const filteredVets = vets.filter(vet => {
        const matchesCity = selectedCity === 'All' || vet.city === selectedCity;
        const matchesText = (vet.practice_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (vet.address || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (vet.district || "").toLowerCase().includes(searchTerm.toLowerCase());
        const matchesVerification = !showVerifiedOnly || (vet.community_status === 'Verified');
        const matchesMobile = !showMobileOnly || (vet.address && (vet.address.includes("Mobile Service") || vet.address.includes("Home Visits") || vet.address === 'Unknown'));
        const matchesEmergency = !showEmergencyOnly || is24HourEmergency(vet.verification?.emergency_services);

        // Distance filter
        let matchesDistance = true;
        if (userLocation && searchRadius) {
            if (vet.coordinates && vet.coordinates.lat !== 0) {
                const dist = calculateDistance(userLocation.lat, userLocation.lng, vet.coordinates.lat, vet.coordinates.lng);
                if (dist > searchRadius) matchesDistance = false;
            } else {
                matchesDistance = false; // Filter out if no coords and radius constraint active
            }
        }

        const matchesLocationText = userLocation || matchDirectoryLocation(vet, locationText);
        return matchesCity && matchesText && matchesVerification && matchesDistance && matchesMobile && matchesEmergency && matchesLocationText;
    });

    // Sort logic
    const sortedVets: VetWithDistance[] = (() => {
        if (!userLocation) return filteredVets as VetWithDistance[];

        return [...filteredVets].map(vet => {
            const dist = (vet.coordinates && vet.coordinates.lat !== 0)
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
    const mapSearchTarget = getMapSearchTarget({ city: selectedCity, where: locationText, location: userLocation, radius: searchRadius }, vets);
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
        "Verified English-Speaking Vets in Germany",
        "A directory of verified English-speaking veterinarians in Berlin, Hamburg, Frankfurt, Munich, and Stuttgart."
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

            <div className="min-h-dvh bg-secondary">
                    <header className="bg-secondary border-b border-primary/5 p-4 space-y-3 xl:grid xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:items-center xl:gap-x-8 xl:gap-y-1 xl:space-y-0 xl:px-8 xl:py-4">
                        <Link to="/" className="flex items-center gap-3 group xl:row-span-2">
                            <div className="relative">
                                <BrandLogo
                                    alt="EnglishSpeakingVets"
                                    priority
                                    className="h-10 w-auto drop-shadow-sm transition-transform group-hover:scale-105"
                                />
                                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-white animate-pulse"></div>
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-primary font-black text-sm xl:text-base uppercase tracking-tight">English Speaking</span>
                                <span className="text-accent-ink font-black text-xl xl:text-2xl uppercase tracking-tighter">Vets</span>
                            </div>
                        </Link>

                        <h1 id="directory-title" className="text-lg xl:text-xl font-black text-primary leading-tight xl:col-start-2 xl:row-start-1">
                            Find an English-Speaking Vet in Germany
                        </h1>

                        <p className="text-sm text-primary/80 font-medium leading-relaxed xl:col-start-2 xl:row-start-2 xl:max-w-3xl">
                            Browse {directoryCounts.communityVerified} community-verified practices across {directoryCounts.cities} German cities. Confirm English availability when booking.{' '}
                            <Link to="/quality-promise" className="font-bold text-accent-ink hover:underline">
                                How we verify listings
                            </Link>
                        </p>

                        <nav className="flex flex-wrap gap-x-4 text-xs font-bold uppercase tracking-widest text-primary xl:col-start-3 xl:row-start-1 xl:row-span-2">
                            <Link to="/blog" className="min-h-11 inline-flex items-center hover:text-accent-ink transition-colors">Guides</Link>
                            <Link to="/about" className="min-h-11 inline-flex items-center hover:text-accent-ink transition-colors">About</Link>
                            <Link to="/quality-promise" className="min-h-11 inline-flex items-center hover:text-accent-ink transition-colors">Quality</Link>
                            <Link to="/contact" className="min-h-11 inline-flex items-center hover:text-accent-ink transition-colors">Contact</Link>
                        </nav>
                    </header>

                <main aria-labelledby="directory-title" className="min-w-0 xl:grid xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:gap-6 xl:px-6">
                    <DirectoryViewSwitch view={compactView} onChange={changeView} containerRef={viewSwitchRef}
                        focusRequest={viewFocusRequest} focusReady={mapFeaturesEnabled} />
                    <div id="directory-list-view" data-directory-shell ref={setScrollContainer}
                        className={`min-w-0 p-4 space-y-5 bg-secondary/30 xl:p-0 xl:py-6 ${compactView === 'map' ? 'hidden xl:block' : ''}`}>
                        <VetFilters
                            vets={vets}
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

                        <div className="flex justify-between items-end px-2 pt-4">
                            <div className="flex flex-col">
                                <span className="text-[24px] font-black text-primary leading-none">{sortedVets.length}</span>
                                <span className="text-[10px] font-bold text-primary/80 uppercase tracking-widest">Practices available</span>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-bold text-primary/80 uppercase tracking-widest leading-none mb-1">Page</span>
                                <span className="text-[14px] font-black text-primary/80">{sortedVets.length ? currentPage : 0} <span className="text-[10px] text-primary/70 font-bold uppercase mx-1">of</span> {totalPages}</span>
                            </div>
                        </div>

                        <div data-directory-results className="space-y-4 pt-2">
                            {sortedVets.length === 0 && (
                                <section aria-label="Search recovery" className="rounded-2xl border border-primary/15 bg-white p-5 space-y-3">
                                    <h2 className="text-lg font-bold">No practices match these filters.</h2>
                                    <p className="text-sm text-primary/80">Try a city, district or postal code from the directory, widen the distance, or clear all filters. Listings may not cover every area.</p>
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


                            <section
                                aria-labelledby="essential-guides-heading"
                                className="bg-secondary p-6 rounded-[2rem] border border-primary/10"
                            >
                                <h2 id="essential-guides-heading" className="text-lg font-bold text-primary mb-2">Essential pet guides</h2>
                                <p className="text-xs text-primary/80 mb-4 leading-relaxed">
                                    Practical next steps for urgent care, costs, paperwork, and everyday life with a pet in Germany.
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
                                        ⊕ Add to the Directory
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
                    {prerendering ? (
                        <div data-prerender-map className="h-full min-h-80 flex items-center justify-center p-8 text-center text-sm text-primary/80">
                            Browse practices in the list. The interactive map loads on desktop.
                        </div>
                    ) : !mapVisible ? null : !mapFeaturesEnabled ? (
                        <MapLoadingState />
                    ) : mapApiError ? (
                        <MapUnavailable />
                    ) : (
                        <Suspense fallback={<MapLoadingState />}>
                            <AppMap vets={sortedVets} selectedCity={selectedCity} searchTarget={mapSearchTarget} selectedVet={selectedVet} selectionRevision={selection?.revision ?? 0} onSelectVet={handleMarkerSelect} />
                        </Suspense>
                    )}
                    </MapsErrorBoundary>
                </aside>
                </main>

                <div className="p-4 pt-0 pb-[calc(7rem+env(safe-area-inset-bottom))] xl:p-0">
                    <Footer />
                </div>

                {/* Mobile Navigation */}
                <nav aria-label="Mobile directory navigation" className="xl:hidden fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 bg-primary/95 backdrop-blur-xl border border-white/10 px-6 py-2 flex gap-6 rounded-full z-50 shadow-2xl text-secondary">
                    <Link to="/" aria-label="Directory home" className="min-h-11 min-w-11 flex flex-col items-center justify-center hover:text-white transition-colors">
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span className="text-[9px] font-bold uppercase tracking-widest">Home</span>
                    </Link>
                    <Link to="/blog" aria-label="Guides" className="min-h-11 min-w-11 flex flex-col items-center justify-center hover:text-white transition-colors">
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg><span className="text-[9px] font-bold uppercase tracking-widest">Guides</span>
                    </Link>
                    <Link to="/contact?topic=submit_vet" aria-label="Submit a vet" className="min-h-11 min-w-11 flex flex-col items-center justify-center hover:text-white transition-colors">
                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg><span className="text-[9px] font-bold uppercase tracking-widest">Add Vet</span>
                    </Link>
                </nav>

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
