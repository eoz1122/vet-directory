/**
 * Post-Build Pre-Render Script
 * 
 * Generates static HTML for all routes so Google can index them.
 * Uses Puppeteer to render each page and save the output.
 * 
 * Usage: node scripts/prerender.js
 * Runs after `vite build` completes.
 */

import fs from 'fs';
import { discoverGuides } from './guide-discovery.mjs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
    assertPrerenderComplete,
    canonicalForRoute,
    enablePrerenderMode,
    isDirectorySnapshotReady,
    isRouteMetadataReady,
    isRouteContentReady,
    markPrerenderRouteMetadata,
    PRERENDER_FALLBACK_SELECTOR,
    renderPrerenderRoutes,
    resolvePrerenderConcurrency,
    resolvePrerenderDistDir,
    resolveStaticRequestPath,
    shouldKeepModulePreload,
    prioritizeSnapshotAssets,
    prioritizeHomeStylesheet,
} from './prerender-readiness.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = resolvePrerenderDistDir(__dirname, process.env.PRERENDER_DIST_DIR);
const VETS_DATA_PATH = path.resolve(__dirname, '../src/data/vets.json');
const reviewedAliases = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../src/data/listingAliases.json'), 'utf8'));
const PAGES_DIRECTORY = path.resolve(__dirname, '../src/pages');

// Port for the local preview server
const PREVIEW_PORT = 4174;

// Concurrency limit (pages rendered simultaneously)
const CONCURRENCY = resolvePrerenderConcurrency(
    process.env.PRERENDER_CONCURRENCY,
);

// ─── Slug Helper (mirrors generate-sitemap.js) ───

function sanitizeSlug(text) {
    if (!text) return '';
    return text
        .toLowerCase()
        .replace(/[()&]/g, '')        // drop parentheses and ampersands
        .replace(/[\s/\\,.]+/g, '-')  // spaces, slashes, commas, dots -> hyphen
        .replace(/-+/g, '-')          // collapse repeats
        .replace(/^-+|-+$/g, '');     // trim leading/trailing hyphens
}

// ─── Route Collection ───

function getStaticRoutes() {
    return [
        '/',
        '/about',
        '/quality-promise',
        '/contact',
        '/blog',
        '/impressum',
        '/privacy',
        '/404', // prerendered so nginx error_page can serve it with a real 404 status
    ];
}

function getBlogRoutes() {
    return discoverGuides(PAGES_DIRECTORY).map(({ metadata }) => metadata.url);
}

function getVetRoutes() {
    try {
        if (!fs.existsSync(VETS_DATA_PATH)) return [];
        const allVets = JSON.parse(fs.readFileSync(VETS_DATA_PATH, 'utf-8'));
        // Mirror the app's display filter (src/utils/activeVets.ts): closed
        // practices and canonical aliases must not create or sustain routes.
        const vets = allVets.filter(v =>
            v.verification?.status !== 'Permanently Closed' && !v.canonical_listing_id
                && !reviewedAliases[v.id]
        );

        const cities = [...new Set(vets.map(v => v.city))];
        const cityRoutes = cities.map(city => `/vets/${sanitizeSlug(city)}`);

        const districtRoutes = [];
        const seenDistricts = new Set();

        vets.forEach(vet => {
            if (vet.city && vet.district && vet.district !== 'Unknown') {
                const citySlug = sanitizeSlug(vet.city);
                const districtSlug = sanitizeSlug(vet.district);
                if (citySlug === districtSlug) return;
                 const key = `${citySlug}/${districtSlug}`;
                 if (!seenDistricts.has(key)) {
                     seenDistricts.add(key);
                    districtRoutes.push(`/vets/${key}`);
                 }
            }
        });

        console.log(`  🏙️  Found ${cityRoutes.length} city routes and ${districtRoutes.length} district routes`);
        return [...cityRoutes, ...districtRoutes];
    } catch (e) {
        console.error('Error parsing vet routes:', e);
        return [];
    }
}

function getAllRoutes() {
    const routes = [
        ...getStaticRoutes(),
        ...getVetRoutes(),
        ...getBlogRoutes(),
    ];
    // Deduplicate
    return [...new Set(routes)];
}

// ─── Pre-Render Engine ───

async function prerender() {
    console.log('\n🔨 Pre-Render: Starting...\n');

    const routes = getAllRoutes();
    console.log(`\n  📊 Total routes to pre-render: ${routes.length}\n`);

    // Dynamic import puppeteer (it's a devDependency)
    const puppeteer = await import('puppeteer');

    // Start a local static server to serve the built app
    const { createServer } = await import('http');
    const { readFileSync, existsSync } = await import('fs');

    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml',
        '.woff2': 'font/woff2',
        '.woff': 'font/woff',
        '.ttf': 'font/ttf',
    };

    const spaShell = readFileSync(path.join(DIST_DIR, 'index.html'));

    const server = createServer((req, res) => {
        const filePath = resolveStaticRequestPath(DIST_DIR, req.url || '/', existsSync);

        try {
            const content = filePath ? readFileSync(filePath) : spaShell;
            const ext = filePath ? path.extname(filePath) : '.html';
            const mime = mimeTypes[ext] || 'application/octet-stream';
            res.writeHead(200, { 'Content-Type': mime });
            res.end(content);
        } catch {
            res.writeHead(404);
            res.end('Not found');
        }
    });

    await new Promise(resolve => server.listen(PREVIEW_PORT, resolve));
    console.log(`  🌐 Preview server running on http://localhost:${PREVIEW_PORT}\n`);

    const browser = await puppeteer.default.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });

    async function renderRouteAttempt(route) {
        const page = await browser.newPage();
        try {
            await page.evaluateOnNewDocument(enablePrerenderMode);
            const url = `http://localhost:${PREVIEW_PORT}${route}`;
            // networkidle2 is more resilient than networkidle0 (tolerates analytics/maps)
            await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });

            // Require a committed page heading, not a Suspense fallback or empty shell.
            await page.waitForFunction(isRouteContentReady, { timeout: 10000 });
            await page.waitForFunction(isDirectorySnapshotReady, { timeout: 10000 }, route === '/');

            // Step 2: Wait for react-helmet-async to flush this route's head tags.
            // The fallback index can already contain the homepage canonical, so any
            // Helmet canonical is insufficient. Require the exact route canonical.
            const FALLBACK_TITLE = 'English-Speaking Vets in Germany | Verified Expat Directory';
            const expectedCanonical = canonicalForRoute(route);
            await page.waitForFunction(
                isRouteMetadataReady,
                { timeout: 10000 },
                expectedCanonical,
                FALLBACK_TITLE,
                route === '/',
            );

            // Extra breathing room for Helmet to flush all remaining head mutations
            // (og:title, og:description, canonical, JSON-LD scripts)
            await new Promise(r => setTimeout(r, 300));

            const modulePreloads = await page.$$eval(
                'link[rel="modulepreload"]',
                links => links.map(link => link.getAttribute('href') || ''),
            );
            const preloadsToDrop = modulePreloads.filter(
                href => !shouldKeepModulePreload(route, href),
            );

            // Clean up dynamic elements that break React hydration
            await page.evaluate((preloadsToDrop, fallbackMetadataSelector) => {
                // 1. Clear Google Maps containers — the static snapshot breaks the live map
                document.querySelectorAll('[data-testid="map"], .gm-style, [class*="map"]').forEach(el => {
                    if (el.closest('[data-testid="map"]') || el.getAttribute('data-testid') === 'map') {
                        el.innerHTML = '';
                    }
                });

                // 2. Remove Google Maps injected styles from <head>
                document.querySelectorAll('style').forEach(style => {
                    if (style.textContent && (
                        style.textContent.includes('.pac-container') ||
                        style.textContent.includes('.gm-') ||
                        style.textContent.includes('yNHHyP') ||
                        style.textContent.includes('IPAZAH')
                    )) {
                        style.remove();
                    }
                });

                // 3. Remove Google Maps scripts injected at runtime
                document.querySelectorAll('script[src*="maps.googleapis.com"]').forEach(s => s.remove());

                // 4. Remove cookie consent overlay (should mount fresh)
                document.querySelectorAll('[class*="cookie"], [class*="consent"]').forEach(el => {
                    // Only remove the fixed overlay, not inline mentions
                    if (el.classList.contains('fixed') || getComputedStyle(el).position === 'fixed') {
                        el.remove();
                    }
                });

                // 5. Keep route-critical preload hints, but let interactive map chunks load
                //    only when the desktop map or mobile location search requests them.
                document.querySelectorAll('link[rel="modulepreload"]').forEach(l => {
                    if (preloadsToDrop.includes(l.getAttribute('href') || '')) l.remove();
                });

                // 6. Remove generic homepage metadata from the static route snapshot.
                //    Helmet has already emitted the route-specific replacements.
                document.querySelectorAll(fallbackMetadataSelector).forEach(meta => meta.remove());
            }, preloadsToDrop, PRERENDER_FALLBACK_SELECTOR);

            // React 19 hoists live metadata into <head>. Mark the static route
            // copies so the client bootstrap can release them before mounting.
            await page.evaluate(markPrerenderRouteMetadata);
            await page.evaluate(prioritizeSnapshotAssets, route);
            if (route === '/') await page.evaluate(prioritizeHomeStylesheet);

            const html = await page.content();

            // Determine output path
            const outputPath = route === '/'
                ? path.join(DIST_DIR, 'index.html')
                : path.join(DIST_DIR, route, 'index.html');

            const outputDir = path.dirname(outputPath);
            fs.mkdirSync(outputDir, { recursive: true });
            fs.writeFileSync(outputPath, html);

            if (route === '/') {
                // Reuse the same rendered catalog links as the interactive directory.
                const cityNav = await page.$eval('nav[aria-label="All city directories"]', nav => {
                    if (!nav.querySelector('a[href^="/vets/"]')) throw new Error('City links are missing');
                    return nav.outerHTML;
                });
                const cityDir = path.join(DIST_DIR, 'cities');
                fs.mkdirSync(cityDir, { recursive: true });
                fs.writeFileSync(path.join(cityDir, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Browse veterinary practices by city | EnglishSpeakingVets</title>
<style>body{max-width:60rem;margin:2rem auto;padding:0 1rem;font:1rem/1.5 system-ui;color:#1b4332}
nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(14rem,100%),1fr));gap:.25rem}
a{display:flex;align-items:center;min-height:44px;color:inherit}</style></head>
<body><main><h1>Browse veterinary practices by city</h1><p>Choose a city to see its unfiltered listings.</p>
${cityNav}</main></body></html>`);
            }

        } finally {
            await page.close();
        }
    }

    const { rendered, failed } = await renderPrerenderRoutes(
        routes,
        renderRouteAttempt,
        {
            concurrency: CONCURRENCY,
            onAttemptFailure: ({ error, route, willRetry }) => {
                const message = error instanceof Error ? error.message : String(error);
                if (willRetry) {
                    console.warn(`  ⚠️ Queued retry: ${route} - ${message}`);
                    return;
                }
                console.error(`  ❌ Failed after retry: ${route} - ${message}`);
            },
            onRetryQueue: ({ routes: failedRoutes }) => {
                console.warn(
                    `\n  ⚠️ Retrying ${failedRoutes.length} failed route(s) sequentially...\n`,
                );
            },
            onSuccess: ({ rendered: renderedCount }) => {
                if (renderedCount % 20 === 0 || renderedCount === routes.length) {
                    console.log(`  ✅ Progress: ${renderedCount}/${routes.length} rendered`);
                }
            },
        },
    );

    await browser.close();
    server.close();

    console.log(`\n🎉 Pre-Render Complete!`);
    console.log(`   ✅ ${rendered} pages rendered`);
    if (failed > 0) console.log(`   ❌ ${failed} pages failed`);
    console.log('');

    assertPrerenderComplete({ rendered, failed, total: routes.length });
}

prerender().catch(err => {
    console.error('Pre-render failed:', err);
    process.exit(1);
});
