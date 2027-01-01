declare module 'virtual:city-routes' {
    export const MISSING_DIRECTORY_PATHS: string[];
    export const CITY_ROUTES: Array<{
        path: string;
        loadData: () => Promise<{ default: import('../utils/cityPageData').CityPageData }>;
    }>;
}
