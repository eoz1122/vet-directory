import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { Vet } from '../../types/vet';
import { LocalDirectoryHeading } from './LocalDirectoryHeading';
import { VetCard } from './VetCard';

interface MitteDirectoryProps {
    title: string;
    vets: Vet[];
    total: number;
    cityTotal: number;
    filters: ReactNode;
    onReset: () => void;
    children: ReactNode;
}

export function MitteDirectory({ title, vets, total, cityTotal, filters, onReset, children }: MitteDirectoryProps) {
    return <main className="local-frame">
        <LocalDirectoryHeading title={title} city="Berlin" district="Mitte" cityPath="/vets/berlin">
            Check the English-language evidence and contact the service directly to arrange care.
        </LocalDirectoryHeading>
        <div className="local-columns">
            <section className="local-listings" aria-labelledby="mitte-results-heading">
                <h2 id="mitte-results-heading">{total === 1 ? 'Practice in Mitte' : 'Practices in Mitte'}</h2>
                {vets.map(vet => <VetCard key={vet.id} vet={vet} localDirectory headingLevel={3} analyticsLocation="DistrictVets_Page" />)}
                {vets.length === 0 && <p role="status">{total ? 'No practices match these filters.' : 'There are currently no listings in Mitte.'} {total > 0 && <button className="local-text-action" onClick={onReset}>Reset filters</button>}</p>}
                {total > 0 && <details className="local-disclosure"><summary>Filter listings</summary>{filters}</details>}
            </section>
            <aside className="local-rail" aria-labelledby="mitte-booking">
                <h2 id="mitte-booking">Before you book</h2>
                <p>Ask who can consult in English and whether the service can help with your pet’s needs.</p>
                <Link to="/quality-promise">How we check English support</Link>
                <h3>Looking beyond Mitte?</h3>
                <p>The city directory lists {cityTotal} {cityTotal === 1 ? 'practice' : 'practices'} across Berlin.</p>
                <Link to="/vets/berlin">Compare practices across Berlin</Link>
                <Link to="/guides/emergency-vets-berlin">Emergency care in Berlin</Link>
            </aside>
        </div>
        <div className="local-notes">{children}</div>
    </main>;
}
