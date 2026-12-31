export interface GuideCatalogEntry {
    url: string;
    title: string;
    emoji: string;
    category: string;
    desc: string;
    topics: string[];
    relatedTopics?: string[];
}

export { GUIDE_CATALOG } from 'virtual:guide-catalogue';
