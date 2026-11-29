import { GUIDE_CATALOG } from './guideCatalog';

const regionalGuidePaths: Record<string, string> = {
    hamburg: '/blog/emergency-vet-hamburg-english',
    essen: '/guides/emergency-vets-ruhr',
    dortmund: '/guides/emergency-vets-ruhr',
};

export const nationalEmergencyGuide = '/guides/pet-emergency-germany';

export function directoryEmergencyGuide(citySlug: string) {
    const path = regionalGuidePaths[citySlug] ?? '/guides/emergency-vets-' + citySlug.replaceAll('ü', 'ue').replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ß', 'ss');
    return GUIDE_CATALOG.some(guide => guide.url === path) ? path : nationalEmergencyGuide;
}
