import { matchRoutes, Navigate } from 'react-router-dom';
import { preparedPage } from './utils/preparedPage';
import { ARTICLE_ROUTES } from 'virtual:guide-routes';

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
    { path: '/vets/:city', ...preparedPage(() => import('./pages/CityVets')) },
    { path: '/vets/:city/:district', ...preparedPage(() => import('./pages/DistrictVets')) },
    { path: '/admin', ...preparedPage(() => import('./pages/Admin')) },
    { path: '/impressum', ...preparedPage(() => import('./pages/Impressum')) },
    { path: '/privacy', ...preparedPage(() => import('./pages/Privacy')) },
    { path: '/404', ...preparedPage(() => import('./pages/NotFound')) },
    { path: '*', ...preparedPage(() => import('./pages/NotFound')) },
];

export async function prepareRoute(pathname: string): Promise<void> {
    const matches = matchRoutes(appRoutes, pathname);
    await matches?.at(-1)?.route.prepare();
}
