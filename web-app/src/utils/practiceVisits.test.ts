import { describe, expect, it } from 'vitest';
import records from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from './activeVets';
import { buildCityPages } from './cityPageData';

describe('local visit details', () => {
    it('pairs each of the 132 local notes with one eligible practice and its own bilingual question', () => {
        const pages = [...buildCityPages(records as Vet[]).values()].filter(page => page.summary.visit);
        expect(pages).toHaveLength(132);
        expect(new Set(pages.map(page => page.summary.visit!.advice)).size).toBe(pages.length);
        expect(new Set(pages.map(page => page.summary.visit!.de)).size).toBe(pages.length);
        for (const { cityVets, summary: { visit, content } } of pages) {
            expect(cityVets).toHaveLength(1);
            expect(visit!.city).toBe(cityVets[0].city);
            expect(visit!.de).toMatch(/Englisch/);
            expect(visit!.en).toMatch(/English/);
            expect(visit!.advice.length).toBeGreaterThan(35);
            expect(content).not.toContain(visit!.city + ' in ' + visit!.city);
            expect(visit!.heading).toBeTruthy();
            const link = new URL(visit!.source);
            expect(link.protocol).toBe('https:');
            expect(link.username + link.password).toBe('');
        }
    });
    it('never applies an instruction to a replacement, a moved practice or a multi-practice page', () => {
        const clinic = records.find(v => v.id === 'Internal-Duisburg-1') as Vet;
        const replacement = { ...clinic, id: 'another' };
        expect(buildCityPages([clinic]).get('duisburg')?.summary.visit).toBeDefined();
        expect(buildCityPages([replacement]).get('duisburg')?.summary.visit).toBeUndefined();
        expect(buildCityPages([{ ...clinic, city: 'Essen' }]).get('essen')?.summary.visit).toBeUndefined();
        expect(buildCityPages([clinic, replacement]).get('duisburg')?.summary.visit).toBeUndefined();
    });
});

it('uses specific booking advice in the city description without changing the evidence status', () => {
    const pages = buildCityPages(records as Vet[]);
    const page = pages.get('duisburg')!;
    expect(page.summary.content).toMatch(/Duisburg.*written referral/);
    const active = filterDisplayableVets(records as Vet[]);
    expect(page.cityVets[0]).toEqual(active.find(v => v.id === 'Internal-Duisburg-1'));
});

it('keeps the home visit instructions specific to the mobile service', () => {
    const mobile = (records as Vet[]).find(v => v.id === 'gladenbach-heidrich')!;
    expect(buildCityPages([mobile]).get('gladenbach')?.summary.visit?.de).toContain('Hausbesuch');
    expect(buildCityPages([{ ...mobile, home_visits_only: false }]).get('gladenbach')?.summary.visit).toBeUndefined();
});
