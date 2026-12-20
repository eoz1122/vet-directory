import path from 'node:path';

const SITE_ORIGIN = 'https://englishspeakinggermany.online';
export const PRERENDER_FALLBACK_SELECTOR = '[data-prerender-fallback]';

export function resolvePrerenderDistDir(scriptDirectory, overrideDirectory) {
    return path.resolve(overrideDirectory || path.join(scriptDirectory, '../dist'));
}

export function resolveStaticRequestPath(distDirectory, requestUrl, exists) {
    let requestPath;
    try {
        requestPath = decodeURIComponent(requestUrl.split('?')[0]);
    } catch {
        return null;
    }

    const distRoot = path.resolve(distDirectory);
    const relativePath = requestPath.replace(/^\/+/, '') || 'index.html';
    const directPath = path.resolve(distRoot, relativePath);
    if (!directPath.startsWith(`${distRoot}${path.sep}`)) return null;

    if (exists(directPath)) return directPath;

    const directoryIndexPath = path.join(directPath, 'index.html');
    if (exists(directoryIndexPath)) return directoryIndexPath;

    return null;
}

export function resolvePrerenderConcurrency(value) {
    if (value === undefined || value === '') return 5;

    const concurrency = Number(value);
    if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 10) {
        throw new RangeError(
            'PRERENDER_CONCURRENCY must be an integer from 1 to 10',
        );
    }

    return concurrency;
}

export function canonicalForRoute(route) {
    if (route === '/404') return null;
    if (route === '/') return SITE_ORIGIN;

    const normalizedRoute = `/${route.replace(/^\/+|\/+$/g, '')}`;
    return `${SITE_ORIGIN}${normalizedRoute}`;
}

// Puppeteer serializes this function for the page, so pass the canonical URL explicitly.
export function renderCityIndex(nav, canonical) {
    const count = nav.querySelectorAll('a[href^="/vets/"]').length;
    if (!count) throw new Error('City links are missing');
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Browse veterinary practices by city | EnglishSpeakingVets</title>
<link rel="canonical" href="${canonical}">
<meta name="description" content="Browse veterinary practices in ${count} German cities. Choose a city for contacts, addresses and sources for English support.">
<style>body{max-width:60rem;margin:2rem auto;padding:0 1rem;font:1rem/1.5 system-ui;color:#1b4332}
nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(14rem,100%),1fr));gap:.25rem}
a{display:flex;align-items:center;min-height:44px;color:inherit}</style></head>
<body><main><h1>Browse veterinary practices by city</h1><p>Choose a city to see practice contacts and how we checked English support.</p>
${nav.outerHTML}</main></body></html>`;
}

export function isRouteMetadataReady(
    expectedCanonical,
    fallbackTitle,
    requireTitleChange = false,
) {
    const titleChanged = document.title !== fallbackTitle;
    if (expectedCanonical === null) return titleChanged;

    const canonical = document.querySelector('link[rel="canonical"]');
    const canonicalMatches = canonical?.getAttribute('href') === expectedCanonical;
    return canonicalMatches && (!requireTitleChange || titleChanged);
}

export function enablePrerenderMode() {
    window.__ESV_PRERENDER__ = true;
}

export function isDirectorySnapshotReady(requireDirectory = false) {
    const search = document.querySelector('[data-directory-search]');
    if (!search) return !requireDirectory;
    return Boolean(search.querySelector('input[name="location"]'))
        && Boolean(document.querySelector('[data-directory-results] [data-directory-card] article'))
        && !document.querySelector('gmp-place-autocomplete, .pac-container, .gm-style, script[src*="maps.googleapis.com"], script[src*="maps.gstatic.com"]');
}

export function isRouteContentReady() {
    if (document.documentElement.hasAttribute('data-directory-pending')) return false;
    const route = document.querySelector('#root [data-route-ready]');
    const main = route?.querySelector('main');
    if (!main || main.getAttribute('role') === 'status') return false;
    if (main.querySelector('h1')) return true;
    return (main.getAttribute('aria-labelledby') || '').split(/\s+/).some(id => {
        const heading = document.getElementById(id);
        return heading?.tagName === 'H1' && route.contains(heading);
    });
}

export async function renderPrerenderRoutes(
    routes,
    renderRoute,
    {
        concurrency = 5,
        onAttemptFailure,
        onRetryQueue,
        onSuccess,
    } = {},
) {
    if (!Number.isInteger(concurrency) || concurrency < 1) {
        throw new RangeError('concurrency must be a positive integer');
    }

    let rendered = 0;
    const attemptRoute = async (route, attempt) => {
        try {
            await renderRoute(route, { attempt });
            rendered++;
            if (onSuccess) {
                await onSuccess({ attempt, rendered, route });
            }
            return null;
        } catch (error) {
            if (onAttemptFailure) {
                await onAttemptFailure({
                    attempt,
                    error,
                    route,
                    willRetry: attempt === 1,
                });
            }
            return { error, route };
        }
    };

    const retryQueue = [];
    for (let index = 0; index < routes.length; index += concurrency) {
        const batch = routes.slice(index, index + concurrency);
        const results = await Promise.all(batch.map(route => attemptRoute(route, 1)));
        retryQueue.push(...results.filter(Boolean));
    }

    if (retryQueue.length > 0 && onRetryQueue) {
        await onRetryQueue({ routes: retryQueue.map(({ route }) => route) });
    }

    const failedRoutes = [];
    for (const { route } of retryQueue) {
        const result = await attemptRoute(route, 2);
        if (result) failedRoutes.push(result);
    }

    return {
        failed: failedRoutes.length,
        failedRoutes,
        rendered,
    };
}

export function assertPrerenderComplete({ rendered, failed, total }) {
    if (failed > 0 || rendered !== total) {
        throw new Error(`Pre-render incomplete: ${rendered}/${total} rendered, ${failed} failed`);
    }
}

// A saved HTML page can paint and scroll while its interactive modules download.
export function prioritizeSnapshotAssets(route, root = document) {
    const cityHeading = ['/vets/stuttgart', '/vets/leipzig', '/vets/cologne'].includes(route);
    const bodyText = ['/blog/vet-costs-germany', '/blog/best-cat-food-germany', '/blog/pet-insurance-germany', '/quality-promise'].includes(route);
    if (route === '/' || cityHeading || bodyText) {
        const bootstrap = root.querySelector('script[data-directory-bootstrap]');
        const stylesheet = root.querySelector('link[rel="stylesheet"]');
        if (bootstrap && stylesheet) bootstrap.before(stylesheet);
    }
    if (cityHeading || bodyText) {
        // Preload the face used by the largest text. CSS still loads the other face as needed.
        const secondaryFace = cityHeading ? 'work-sans' : 'inter';
        root.querySelector(`link[rel="preload"][as="font"][href^="/fonts/${secondaryFace}-"]`)?.remove();
    }
    // These text-led snapshots paint sooner when CSS and the module entry
    // request their own dependencies instead of racing speculative downloads.
    if (route === '/' || route === '/guides/pet-emergency-germany') {
        root.querySelectorAll('link[rel="preload"][as="font"], link[rel="modulepreload"]')
            .forEach(hint => hint.remove());
    }
    for (const element of root.querySelectorAll('script[type="module"][src], link[rel="modulepreload"]')) {
        element.setAttribute('fetchpriority', 'low');
    }
}

export function shouldKeepModulePreload(route, href) {
    if (route === '/quality-promise') return false;
    if (/\/(Map|maps-vendor|GoogleMapsProvider|PlaceAutocomplete)-/.test(href)) return false;

    const isDirectoryRoute = route === '/' || route.startsWith('/vets/');
    if (!isDirectoryRoute && /\/(vets|Home|ConfirmEnglish)-/.test(href)) return false;

    return true;
}

export function removePrerenderFallbackMetadata(root) {
    const fallbackMetadata = Array.from(root.querySelectorAll(PRERENDER_FALLBACK_SELECTOR));
    fallbackMetadata.forEach((element) => element.remove());
    return fallbackMetadata.length;
}

export function markPrerenderRouteMetadata(root = document) {
    const routeMetadata = Array.from(root.querySelectorAll([
        'head title',
        'head meta[name="description"]',
        'head meta[name="keywords"]',
        'head meta[name="robots"]',
        'head meta[name^="twitter:"]',
        'head meta[property^="og:"]',
        'head link[rel="canonical"]',
    ].join(', ')));

    routeMetadata.forEach((element) => {
        element.setAttribute('data-prerender-route', '');
    });
    return routeMetadata.length;
}
