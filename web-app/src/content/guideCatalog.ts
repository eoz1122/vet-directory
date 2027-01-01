import { GUIDE_CATALOG } from 'virtual:guide-catalogue';

export interface GuideCatalogEntry {
    url: string;
    title: string;
    emoji: string;
    category: string;
    desc: string;
    topics: string[];
    relatedTopics?: string[];
}

export { GUIDE_CATALOG };

export function guideTitleFor(canonicalUrl: string): string {
    const path = new URL(canonicalUrl).pathname;
    const guide = GUIDE_CATALOG.find(entry => entry.url === path);
    if (!guide) throw new Error(`Missing guide title for ${path}`);
    return guide.title;
}
