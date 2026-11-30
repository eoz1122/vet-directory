declare module 'virtual:city-routes' {
    export const CITY_ROUTES: Array<{
        path: string;
        loadData: () => Promise<{ default: import('../utils/cityPageData').CityPageData }>;
    }>;
}
