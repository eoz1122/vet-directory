import { describe, expect, it } from 'vitest';
import { matchRoutes } from 'react-router-dom';
import { appRoutes } from './routes';
import { CITY_ROUTES } from 'virtual:city-routes';
import records from './data/vets.json';
import type { Vet } from './types/vet';
import { filterDisplayableVets } from './utils/activeVets';
import { generateCitySummary } from './utils/citySummary';
import { buildNearbyCityMap } from './utils/nearbyCities';
import { slugify } from './utils/url';

describe('city route payloads', () => {
    it('prepares a district from its parent city payload on a direct visit', () => {
        const match = matchRoutes(appRoutes, '/vets/stuttgart/stuttgart-west')?.at(-1);
        expect(match?.route.path).toBe('/vets/stuttgart/:district');
        expect(match?.params.district).toBe('stuttgart-west');
    });

    it('ships only each city and preserves its cross-city calculations', async () => {
        const vets = filterDisplayableVets(records as Vet[]);
        const nearby = buildNearbyCityMap(vets);
        const cities = new Set(vets.map(vet => vet.city));
        expect(CITY_ROUTES).toHaveLength(cities.size);
        for (const route of CITY_ROUTES) {
            const { default: data } = await route.loadData();
            const city = data.cityVets[0].city;
            expect(route.path).toBe('/vets/' + slugify(city));
            expect(cities.delete(city)).toBe(true);
            const local = vets.filter(vet => vet.city === city);
            expect(data.cityVets).toEqual(local);
            expect(data.summary).toEqual(generateCitySummary(city, local, vets));
            expect(data.nearbyCities).toEqual(nearby.get(city) ?? []);
        }
        expect(cities.size).toBe(0);
    });
});
