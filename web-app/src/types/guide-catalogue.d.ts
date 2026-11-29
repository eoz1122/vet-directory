declare module 'virtual:guide-catalogue' {
    export const GUIDE_CATALOG: import('../content/guideCatalog').GuideCatalogEntry[];
}

declare module 'virtual:guide-routes' {
    export const ARTICLE_ROUTES: Array<{
        path: string;
        loadPage: () => Promise<{ default: import('react').ComponentType }>;
    }>;
}
