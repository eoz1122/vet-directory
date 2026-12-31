import GUIDE_SECTION_DEFINITIONS from './guideSections.json';
import { GUIDE_CATALOG } from './guideCatalog';

export { GUIDE_SECTION_DEFINITIONS };

export const FEATURED_POST_URLS = [
    '/guides/pet-emergency-germany',
    '/blog/moving-to-germany-with-pet',
    '/blog/pet-friendly-apartments-germany',
];

export function guideTopic(pathname: string) {
    const path = pathname.toLowerCase().replace(/\/+$/, '');
    if (FEATURED_POST_URLS.includes(path)) return { id: 'start-here', title: 'Start here' };
    const guide = GUIDE_CATALOG.find(entry => entry.url === path);
    return guide && GUIDE_SECTION_DEFINITIONS.find(section => section.categories.includes(guide.category));
}

export function cityBookingGuide(city: string) {
    const url = '/blog/english-speaking-vet-' + city.toLowerCase();
    return GUIDE_CATALOG.find(guide => guide.url === url);
}
