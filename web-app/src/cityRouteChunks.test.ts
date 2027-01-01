import { describe, expect, it } from 'vitest';
import { matchRoutes } from 'react-router-dom';
import { appRoutes } from './routes';
import { CITY_ROUTES } from 'virtual:city-routes';
import records from './data/vets.json';
import type { Vet } from './types/vet';
import { filterDisplayableVets } from './utils/activeVets';
import { generateCitySummary } from './utils/citySummary';
import { slugify } from './utils/url';

describe('city route payloads', () => {
    it('keeps withheld practice URLs on the 404 page after the app starts', async () => {
        const { default: NotFound } = await import('./pages/NotFound');
        for (const slug of ['dr-jan-kullen-dr-elena-panova', 'dr.-jan-kullen-/-dr.-elena-panova']) {
            for (const suffix of ['', '/']) {
                const match = matchRoutes(appRoutes, '/vets/frankfurt/' + slug + suffix)?.at(-1);
                expect(await match?.route.prepare()).toMatchObject({ default: NotFound });
            }
        }
        expect(matchRoutes(appRoutes, '/vets/frankfurt/sachsenhausen')?.at(-1)?.params.district)
            .toBe('sachsenhausen');
    });

    it('prepares a district from its parent city payload on a direct visit', () => {
        const match = matchRoutes(appRoutes, '/vets/stuttgart/stuttgart-west')?.at(-1);
        expect(match?.route.path).toBe('/vets/stuttgart/:district');
        expect(match?.params.district).toBe('stuttgart-west');
    });

    it('ships only each city and preserves its cross-city calculations', async () => {
        const vets = filterDisplayableVets(records as Vet[]);
        const cities = new Set(vets.map(vet => vet.city));
        expect(CITY_ROUTES).toHaveLength(cities.size);
        for (const route of CITY_ROUTES) {
            const { default: data } = await route.loadData();
            const city = data.cityVets[0].city;
            expect(route.path).toBe('/vets/' + slugify(city));
            expect(cities.delete(city)).toBe(true);
            const local = vets.filter(vet => vet.city === city);
            expect(data.cityVets).toEqual(local);
            expect(data.summary).toEqual(generateCitySummary(city, local));
            for (const option of data.nearbyCities) {
                const destination = vets.filter(vet => vet.city === option.city);
                expect(option.practiceCount).toBe(destination.length);
                expect(destination.some(vet => !vet.home_visits_only && vet.practice_name === option.nearestPractice)).toBe(true);
            }
        }
        expect(cities.size).toBe(0);
    });
});
