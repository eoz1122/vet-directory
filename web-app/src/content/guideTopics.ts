import { GUIDE_CATALOG } from './guideCatalog';

export const FEATURED_POST_URLS = [
    '/guides/pet-emergency-germany',
    '/blog/moving-to-germany-with-pet',
    '/blog/pet-friendly-apartments-germany',
];

export const GUIDE_SECTION_DEFINITIONS = [
    {
        id: 'emergency-vet-care',
        title: 'Emergency and vet care',
        description: 'Know who to call, what to bring, and how German emergency and routine vet care works.',
        categories: ['Emergency', 'Vet Care'],
    },
    {
        id: 'moving-paperwork',
        title: 'Moving and paperwork',
        description: 'Handle entry rules, registration, insurance, fees, and the paperwork that follows a move.',
        categories: ['Bureaucracy', 'Report', 'Moving'],
    },
    {
        id: 'health-safety',
        title: 'Health and safety',
        description: 'Make informed decisions about prevention, medication, nutrition, tracking, and urgent warning signs.',
        categories: ['Health', 'Safety'],
    },
    {
        id: 'everyday-life',
        title: 'Everyday life',
        description: 'Navigate transport, housing, pet sitting, city rules, parks, and everyday etiquette.',
        categories: ['Living', 'City Living', 'Transport'],
    },
    {
        id: 'new-pet-essentials',
        title: 'New pet essentials',
        description: 'Start with a practical checklist for adoption, puppy care, and the first month at home.',
        categories: ['New Pet'],
    },
];

export function guideTopic(pathname: string) {
    const path = pathname.toLowerCase().replace(/\/+$/, '');
    if (FEATURED_POST_URLS.includes(path)) return { id: 'start-here', title: 'Start here' };
    const guide = GUIDE_CATALOG.find(entry => entry.url === path);
    return guide && GUIDE_SECTION_DEFINITIONS.find(section => section.categories.includes(guide.category));
}
