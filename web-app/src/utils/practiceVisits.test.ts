import { describe, expect, it } from 'vitest';
import records from '../data/vets.json';
import visits from '../content/practiceVisits.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from './activeVets';
import { buildCityPages } from './cityPageData';

describe('local visit details', () => {
    it('pairs every published local note with one eligible practice and its own bilingual question', () => {
        const pages = [...buildCityPages(records as Vet[]).values()].filter(page => page.summary.visit);
        expect(pages).toHaveLength(Object.keys(visits).length);
        expect(pages.length).toBeGreaterThanOrEqual(183);
        expect(new Set(pages.map(page => page.summary.visit!.en)).size).toBe(pages.length);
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

it('keeps phone, online and walk-in advice distinct for different local booking policies', () => {
    const pages = buildCityPages(records as Vet[]);
    const check = (slug: string) => pages.get(slug)?.summary.visit;
    expect(check('neuss')?.advice).toMatch(/10 minutes/);
    expect(check('krummesse')?.advice).toMatch(/request.*confirm/i);
    expect(check('dahlenburg')?.advice).toMatch(/phone|call/i);
    expect(check('dahlenburg')?.advice).toMatch(/vaccination record.*reports.*medicines/i);
    expect(check('eggenstein-leopoldshafen')?.advice).toMatch(/open|walk-in/i);
    expect(check('laichingen')?.advice).toMatch(/collection|collect|pick.up/i);
    expect(check('wuppertal')?.advice).toMatch(/blood/i);
    expect(check('wuppertal')?.advice).not.toMatch(/phone only/i);
    expect(check('wuppertal')?.advice).toMatch(/email.*longer/i);
    expect(check('wesseln')?.advice).toContain('Hochfeld 1');
    expect(check('weinheim')?.source).toBe('https://tierarzt-liste.de/tierarztpraxis/kleintierpraxis-corinna-mueller');
});
