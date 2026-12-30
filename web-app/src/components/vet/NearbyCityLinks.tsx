import { Link } from 'react-router-dom';

import type { NearbyCity } from '../../utils/nearbyCities';
import { slugify } from '../../utils/url';

interface NearbyCityLinksProps {
    currentCity: string;
    cities: NearbyCity[];
    singlePractice?: boolean;
}

export function NearbyCityLinks({ currentCity, cities, singlePractice }: NearbyCityLinksProps) {
    if (!cities.length) return null;

    return (
        <section aria-labelledby="nearby-city-directories-heading" className="mb-12">
            <h2 id="nearby-city-directories-heading" className="text-xl font-bold text-primary">
                Nearby English-speaking vets
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-primary/80">
                {singlePractice
                    ? `Straight-line distances from the practice in ${currentCity}.`
                    : `Shortest straight-line distance between listed practices in ${currentCity} and each city.`}
                {cities.some(city => city.includesRemoteServices) && ' City totals include mobile or online services. Distances use clinics you can visit.'}
            </p>
            <nav aria-label="Nearby English-speaking vets" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {cities.map(city => {
                    const distance = city.distanceKm || 'under 0.1';
                    const count = city.practiceCount + (city.practiceCount === 1 ? ' practice' : ' practices');
                    return (
                        <Link
                            key={city.city}
                            to={`/vets/${slugify(city.city)}`}
                            className="local-nearby-link"
                        >
                            <span className="local-nearby-place">{city.city}<span aria-hidden="true"> →</span></span>
                            <span className="local-nearby-count">{distance} km · {count}</span>
                            {singlePractice && <span className="local-nearby-name">
                                {city.practiceCount > 1 && 'Closest · '}{city.nearestPractice}
                                {city.focus && <span className="block">{city.focus}</span>}
                            </span>}
                        </Link>
                    );
                })}
            </nav>
        </section>
    );
}
