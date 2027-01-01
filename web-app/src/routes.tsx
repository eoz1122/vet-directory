import type { ComponentType } from 'react';
import type { CityPageData } from './utils/cityPageData';
import { matchRoutes, Navigate } from 'react-router-dom';
import { preparedPage } from './utils/preparedPage';
import { CITY_ROUTES, MISSING_DIRECTORY_PATHS } from 'virtual:city-routes';
import { ARTICLE_ROUTES } from 'virtual:guide-routes';

function localDirectoryRoute(
    path: string,
    loadPage: () => Promise<{ default: ComponentType<{ data?: CityPageData }> }>,
    loadData: () => Promise<{ default: CityPageData }>,
) {
    return {
        path,
        ...preparedPage(async () => {
            const [{ default: Page }, { default: data }] = await Promise.all([loadPage(), loadData()]);
            return { default: () => <Page data={data} /> };
        }),
    };
}

const notFound = preparedPage(() => import('./pages/NotFound'));

// One route registry drives both bootstrap preparation and client navigation.
export const appRoutes = [
    { path: '/', ...preparedPage(() => import('./pages/Home')) },
    { path: '/blog', ...preparedPage(() => import('./pages/Blog')) },
    { path: '/quality-promise', ...preparedPage(() => import('./pages/QualityPromise')) },
    { path: '/about', ...preparedPage(() => import('./pages/About')) },
    { path: '/contact', ...preparedPage(() => import('./pages/Contact')) },
    { path: '/guides/emergency-vets-hamburg', element: <Navigate replace to="/blog/emergency-vet-hamburg-english" />, prepare: () => prepareRoute('/blog/emergency-vet-hamburg-english') },
    { path: '/blog/emergency-vet-berlin-english', element: <Navigate replace to="/guides/emergency-vets-berlin" />, prepare: () => prepareRoute('/guides/emergency-vets-berlin') },
    ...ARTICLE_ROUTES.map(({ path, loadPage }) => ({ path, ...preparedPage(loadPage) })),
    ...MISSING_DIRECTORY_PATHS.map(path => ({ path, caseSensitive: true, ...notFound })),
    ...CITY_ROUTES.flatMap(({ path, loadData }) => [
        localDirectoryRoute(path, () => import('./pages/CityVets'), loadData),
        localDirectoryRoute(path + '/:district', () => import('./pages/DistrictVets'), loadData),
    ]),
    { path: '/vets/:city', ...preparedPage(() => import('./pages/CityVets')) },
    { path: '/vets/:city/:district', ...preparedPage(() => import('./pages/DistrictVets')) },
    { path: '/admin', ...preparedPage(() => import('./pages/Admin')) },
    { path: '/impressum', ...preparedPage(() => import('./pages/Impressum')) },
    { path: '/privacy', ...preparedPage(() => import('./pages/Privacy')) },
    { path: '/404', ...notFound },
    { path: '*', ...notFound },
];

export async function prepareRoute(pathname: string): Promise<void> {
    const matches = matchRoutes(appRoutes, pathname);
    await matches?.at(-1)?.route.prepare();
}
