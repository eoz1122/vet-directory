import type { Vet } from '../types/vet';
import { filterDisplayableVets } from './activeVets';
import { generateCitySummary, type CitySummary } from './citySummary';
import { buildNearbyCityMap, type NearbyCity } from './nearbyCities';
import { slugify } from './url';

export interface CityPageData {
    cityKey: string;
    cityVets: Vet[];
    nearbyCities: NearbyCity[];
    summary: CitySummary;
}

export function buildCityPages(records: Vet[]) {
    const vets = filterDisplayableVets(records);
    const nearby = buildNearbyCityMap(vets);
    const groups = new Map<string, Vet[]>();
    for (const vet of vets) {
        const key = slugify(vet.city);
        const group = groups.get(key);
        if (group) group.push(vet);
        else groups.set(key, [vet]);
    }
    const pages = new Map<string, CityPageData>();
    for (const [cityKey, cityVets] of groups) {
        const city = cityVets[0].city;
        pages.set(cityKey, {
            cityKey, cityVets, nearbyCities: nearby.get(city) ?? [],
            summary: generateCitySummary(city, cityVets, vets),
        });
    }
    return pages;
}
