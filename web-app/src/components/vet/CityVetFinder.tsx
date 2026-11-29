import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { patchDirectoryParams, type DirectoryPatch } from '../../utils/directoryFilters';
import { useDirectoryScrollRestore } from '../../hooks/useDirectoryScrollRestore';

import type { Vet } from '../../types/vet';
import { VetCard } from './VetCard';
import { shouldIndexDistrict } from '../../utils/directoryIndexPolicy';
import { slugify } from '../../utils/url';
import { is24HourEmergency } from '../../utils/emergency';

type EvidenceFilter = 'all' | 'official_website' | 'government_source' | 'practice_confirmed' | 'community';

interface CityVetFinderProps {
    city: string;
    vets: Vet[];
    localDirectory?: boolean;
}

const ALL_DISTRICTS = 'all';

function includesSearchTerm(vet: Vet, searchTerm: string): boolean {
    if (!searchTerm) return true;

    return [
        vet.practice_name,
        vet.address,
        vet.district,
    ].some((value) => value?.toLocaleLowerCase().includes(searchTerm));
}

function matchesEvidence(vet: Vet, evidence: EvidenceFilter): boolean {
    if (evidence === 'all') return true;

    return (vet.verification.evidence_type ?? 'community') === evidence;
}

export function CityVetFinder({ city, vets, localDirectory = false }: CityVetFinderProps) {
    useDirectoryScrollRestore();
    const [params, setParams] = useSearchParams();
    const update = (patch: DirectoryPatch, replace = false) =>
        setParams(patchDirectoryParams(params, patch), { replace, preventScrollReset: true });
    const searchTerm = (params.get('s') ?? params.get('q') ?? '').slice(0, 200);
    const setSearchTerm = (text: string) => update({ s: text.slice(0, 200) }, true);
    const evidenceValues: EvidenceFilter[] = ['all', 'official_website', 'government_source', 'practice_confirmed', 'community'];
    const evidence = evidenceValues.includes(params.get('evidence') as EvidenceFilter) ? params.get('evidence') as EvidenceFilter : 'all';
    const setEvidence = (value: EvidenceFilter) => update({ evidence: value === 'all' ? null : value });
    const emergencyOnly = params.get('emergency') === '1';

    const districts = useMemo(
        () => Array.from(new Set(
            vets
                .map((vet) => vet.district)
                .filter((value) => value && value !== 'Unknown'),
        )).sort((left, right) => left.localeCompare(right, 'en')),
        [vets],
    );

    const districtParam = params.get('district');
    const district = districtParam && districts.includes(districtParam) ? districtParam : ALL_DISTRICTS;
    const setDistrict = (value: string) => update({ district: value === ALL_DISTRICTS ? null : value });

    const indexableDistricts = useMemo(() => {
        const counts = new Map<string, number>();
        for (const vet of vets) {
            if (!vet.district || vet.district === 'Unknown') continue;
            const key = slugify(vet.district);
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
        return new Set(
            [...counts.entries()]
                .filter(([, count]) => shouldIndexDistrict(count))
                .map(([district]) => district),
        );
    }, [vets]);

    const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase();
    const filteredVets = useMemo(
        () => vets.filter((vet) =>
            includesSearchTerm(vet, normalizedSearchTerm) &&
            (district === ALL_DISTRICTS || vet.district === district) &&
            matchesEvidence(vet, evidence) &&
            (!emergencyOnly || is24HourEmergency(vet.verification.emergency_services)),
        ),
        [district, emergencyOnly, evidence, normalizedSearchTerm, vets],
    );

    const hasActiveFilters = Boolean(
        normalizedSearchTerm ||
        district !== ALL_DISTRICTS ||
        evidence !== 'all' ||
        emergencyOnly,
    );

    const resetFilters = () => {
        setParams(patchDirectoryParams(params, {}, true), { preventScrollReset: true });
    };

    return (
        <div data-directory-shell className="space-y-6">
            <form
                role="search"
                aria-label={`Filter ${city} vets`}
                onSubmit={(event) => event.preventDefault()}
                className="rounded-3xl border border-primary/10 bg-white/70 p-4 shadow-sm md:p-6"
            >
                {!localDirectory && <div className="mb-5">
                    <h3 className="text-lg font-black text-primary">Find the right practice</h3>
                    <p className="mt-1 text-sm leading-relaxed text-primary/80">
                        Search locally, narrow by district, or compare how English support was confirmed.
                    </p>
                </div>}

                <div className="grid gap-4 md:grid-cols-2">
                    <label className="space-y-2 md:col-span-2">
                        <span className="block text-xs font-bold uppercase tracking-widest text-primary/80">
                            Search
                        </span>
                        <input
                            type="search"
                            maxLength={200}
                            aria-label={`Search ${city} vets`}
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Practice, address, or district"
                            className="min-h-11 w-full rounded-xl border border-primary/15 bg-white px-4 text-sm text-primary outline-none transition-colors placeholder:text-primary/50 focus:border-accent focus:ring-4 focus:ring-accent/10"
                        />
                    </label>

                    <label className="space-y-2">
                        <span className="block text-xs font-bold uppercase tracking-widest text-primary/80">
                            District
                        </span>
                        <select
                            aria-label="Filter by district"
                            value={district}
                            onChange={(event) => setDistrict(event.target.value)}
                            className="min-h-11 w-full rounded-xl border border-primary/15 bg-white px-4 text-sm font-semibold text-primary outline-none transition-colors focus:border-accent focus:ring-4 focus:ring-accent/10"
                        >
                            <option value={ALL_DISTRICTS}>All districts</option>
                            {districts.map((districtName) => (
                                <option key={districtName} value={districtName}>
                                    {districtName}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="space-y-2">
                        <span className="block text-xs font-bold uppercase tracking-widest text-primary/80">
                            Evidence
                        </span>
                        <select
                            aria-label="Filter by evidence source"
                            value={evidence}
                            onChange={(event) => setEvidence(event.target.value as EvidenceFilter)}
                            className="min-h-11 w-full rounded-xl border border-primary/15 bg-white px-4 text-sm font-semibold text-primary outline-none transition-colors focus:border-accent focus:ring-4 focus:ring-accent/10"
                        >
                            <option value="all">{localDirectory ? 'All sources' : 'All evidence sources'}</option>
                            <option value="official_website">Official website</option>
                            <option value="government_source">Government source</option>
                            <option value="practice_confirmed">Practice confirmed</option>
                            <option value="community">Community evidence</option>
                        </select>
                    </label>

                    <button
                        type="button"
                        aria-label={
                            emergencyOnly
                                ? 'Show all emergency availability'
                                : 'Show only 24-hour emergency practices'
                        }
                        aria-pressed={emergencyOnly}
                        onClick={() => update({ emergency: emergencyOnly ? null : '1' })}
                        className={`min-h-11 rounded-xl border px-4 text-sm font-bold transition-colors ${
                            emergencyOnly
                                ? 'border-red-600 bg-red-600 text-white'
                                : 'border-primary/15 bg-white text-primary hover:border-red-500 hover:text-red-700'
                        }`}
                    >
                        {!localDirectory && <span aria-hidden="true">🚑</span>}{' '}
                        24-hour emergency
                    </button>

                    <button
                        type="button"
                        aria-label="Reset vet filters"
                        onClick={resetFilters}
                        disabled={!hasActiveFilters}
                        className="min-h-11 rounded-xl border border-primary/15 bg-white px-4 text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent-ink disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Reset filters
                    </button>
                </div>
            </form>

            <div
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-2"
            >
                <p className="text-sm font-black text-primary">
                    {filteredVets.length}{' '}
                    {filteredVets.length === 1 ? 'practice' : 'practices'} shown
                </p>
                {hasActiveFilters && (
                    <p className="text-xs font-semibold text-primary/70">
                        From {vets.length} in {city}
                    </p>
                )}
            </div>

            <div
                role="region"
                data-directory-results
                aria-label={`${city} vet results`}
                className="grid gap-6 md:grid-cols-2"
            >
                {filteredVets.map((vet) => (
                    <div
                        key={vet.id}
                        style={{
                            contentVisibility: 'auto',
                            containIntrinsicBlockSize: 'auto 440px',
                        }}
                    >
                        <VetCard
                            vet={vet}
                            analyticsLocation="CityVets_Page"
                            localDirectory={localDirectory}
                            headingLevel={3}
                            linkDistrict={Boolean(
                                vet.district && indexableDistricts.has(slugify(vet.district)),
                            )}
                        />
                    </div>
                ))}
            </div>

            {filteredVets.length === 0 && (
                <div className="rounded-3xl border border-primary/10 bg-white p-8 text-center">
                    <p className="font-bold text-primary">No practices match these filters.</p>
                    <p className="mt-2 text-sm text-primary/70">
                        Try another district or clear the filters to see every listing in {city}.
                    </p>
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-5 min-h-11 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-secondary transition-opacity hover:opacity-90"
                    >
                        Show all practices
                    </button>
                </div>
            )}
        </div>
    );
}
