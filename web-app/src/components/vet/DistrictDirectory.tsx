import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { directoryEmergencyGuide, nationalEmergencyGuide } from '../../content/directoryEmergencyGuide';
import type { Vet } from '../../types/vet';
import { slugify } from '../../utils/url';
import { LocalDirectoryHeading } from './LocalDirectoryHeading';
import { VetCard } from './VetCard';

interface DistrictDirectoryProps {
    city: string;
    district: string;
    title: string;
    vets: Vet[];
    total: number;
    cityTotal: number;
    filters: ReactNode;
    filtersActive: boolean;
    onReset: () => void;
    children: ReactNode;
}

export function DistrictDirectory({ city, district, title, vets, total, cityTotal, filters, filtersActive, onReset, children }: DistrictDirectoryProps) {
    const citySlug = slugify(city);
    const cityPath = '/vets/' + citySlug;
    const emergencyGuide = directoryEmergencyGuide(citySlug);
    const disclosure = useRef<HTMLDetailsElement>(null);
    // Reveal restored filters, but let the visitor close the panel. Clearing a
    // search should leave focus in the field for the next search.
    useLayoutEffect(() => {
        if (filtersActive && disclosure.current) disclosure.current.open = true;
    }, [filtersActive]);
    const filterDisclosure = <details className="local-disclosure" ref={disclosure}>
        <summary>Filter listings</summary>{filters}
    </details>;

    return <main className="local-frame">
        <LocalDirectoryHeading title={title} city={city} district={district} cityPath={cityPath}>
            {total > 0
                ? 'Check where the English information comes from before you contact a practice.'
                : `Start with the ${city} directory for nearby practices.`}
        </LocalDirectoryHeading>
        <div className="local-columns">
            <section className="local-listings" aria-labelledby="district-results-heading" data-directory-shell>
                <h2 id="district-results-heading">{total === 1 ? 'Practice' : 'Practices'} in {district}</h2>
                {total > 1 && filterDisclosure}
                <div data-directory-results>
                    {vets.map(vet => <VetCard key={vet.id} vet={vet} localDirectory headingLevel={3} analyticsLocation="DistrictVets_Page" />)}
                    {vets.length === 0 && <p role="status">
                        {total ? 'No practices match these filters.' : 'There are currently no listings in ' + district + '.'}
                        {total > 0 && <> <button type="button" className="local-text-action" onClick={onReset}>Reset filters</button></>}
                    </p>}
                </div>
                {total === 1 && filterDisclosure}
            </section>
            <aside className="local-rail" aria-labelledby="district-booking-heading">
                <h2 id="district-booking-heading">Before you book</h2>
                <p>Ask who can see your pet in English and whether the practice treats your animal.</p>
                <Link to="/quality-promise">How we check English support</Link>
                <h3>More practices in {city}</h3>
                <p>The city directory lists {cityTotal} {cityTotal === 1 ? 'practice' : 'practices'}.</p>
                <Link to={cityPath}>Compare practices across {city}</Link>
                <Link to={emergencyGuide}>Emergency care in {emergencyGuide === nationalEmergencyGuide ? 'Germany' : city}</Link>
            </aside>
        </div>
        <div className="local-notes">{children}</div>
    </main>;
}
