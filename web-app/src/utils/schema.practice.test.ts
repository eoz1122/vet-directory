import { expect, it } from 'vitest';
import catalog from '../data/vets.json';
import type { Vet } from '../types/vet';
import { generateListingSchema } from './schema';

it('keeps prices and publisher imagery off the ten sample practice entities', () => {
    const list = generateListingSchema(catalog.slice(0, 10) as Vet[], 'Directory', '');
    expect(list.itemListElement).toHaveLength(10);
    for (const { item } of list.itemListElement) {
        expect(item).not.toHaveProperty('priceRange');
        expect(item).not.toHaveProperty('image');
    }
});
