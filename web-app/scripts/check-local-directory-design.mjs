import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import puppeteer from 'puppeteer';
import { preview } from 'vite';

async function subdirectories(path) {
    const entries = await readdir(path, { withFileTypes: true });
    return entries.filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
}

const root = 'dist/vets';
const routes = [];
for (const city of await subdirectories(root)) {
    routes.push('/vets/' + city);
    for (const district of await subdirectories(join(root, city))) routes.push('/vets/' + city + '/' + district);
}
assert(routes.includes('/vets/berlin/mitte'), 'Build the directory before checking its design.');

async function inspectPage() {
    await document.fonts.ready;
    const issues = [];
    const main = document.querySelector('main.local-frame');
    if (!main) return ['missing shared directory layout'];
    const rows = main.querySelectorAll('[data-directory-row]');
    const expected = Number.parseInt(main.querySelector('h1').textContent, 10);
    if (!expected || rows.length !== expected) issues.push('heading and listing counts differ');
    if (document.documentElement.scrollWidth > innerWidth) issues.push('page overflows');
    for (const link of main.querySelectorAll('a[href^="#"]')) {
        if (!document.getElementById(decodeURIComponent(link.hash.slice(1)))) issues.push('missing jump target ' + link.hash);
    }
    if (rows.length) {
        const style = getComputedStyle(rows[0]);
        if (style.boxShadow !== 'none' || parseFloat(style.borderRadius) > 4) issues.push('raised practice card');
    }
    const booking = main.querySelector('[aria-labelledby^="city-booking-"]');
    if (booking && getComputedStyle(booking).backgroundColor !== 'rgb(255, 255, 255)') issues.push('legacy booking panel');
    const canvas = document.createElement('canvas').getContext('2d');
    for (const field of main.querySelectorAll('form[role=search] input, form[role=search] select')) {
        const style = getComputedStyle(field);
        canvas.font = style.font;
        const select = field instanceof HTMLSelectElement;
        const choices = select ? Array.from(field.options, option => option.text) : [field.placeholder];
        const display = field.parentElement.querySelector('.local-district-choice > [aria-hidden=true]');
        if (display) {
            const original = display.textContent;
            for (const choice of choices) {
                display.textContent = choice;
                if (display.scrollWidth > display.clientWidth + 1 || display.getBoundingClientRect().height > field.clientHeight) {
                    issues.push('clipped district: ' + choice);
                }
            }
            display.textContent = original;
            continue;
        }
        const usable = field.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - (select ? 16 : 0);
        for (const choice of choices) if (canvas.measureText(choice).width > usable + 1) issues.push('clipped field text: ' + choice);
    }
    return issues;
}

const server = await preview({ configFile: false, logLevel: 'error', preview: { host: '127.0.0.1', port: 0 } });
const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
let browser;
try {
    browser = await puppeteer.launch();
    const failures = [];
    const responsiveExamples = ['/vets/berlin', '/vets/berlin/mitte', '/vets/stuttgart', '/vets/hamburg', '/vets/munich', '/vets/dresden', '/vets/heidelberg'];
    const checks = [390, 768, 900, 1024, 1440].flatMap(width =>
        (width === 390 || width === 1440 ? routes : responsiveExamples).map(path => ({ width, path })));
    async function check(indices) {
        const page = await browser.newPage();
        try {
            await page.setRequestInterception(true);
            page.on('request', request => {
                if (new URL(request.url()).origin === origin) void request.continue();
                else void request.abort();
            });
            await page.evaluateOnNewDocument(() => localStorage.setItem('cookie-consent', 'declined'));
            for (const i of indices) {
                const { width, path } = checks[i];
                await page.setViewport({ width, height: width === 390 ? 844 : 900 });
                const response = await page.goto(origin + path, { waitUntil: 'load' });
                assert([200, 304].includes(response.status()), path + " returned " + response.status());
                await page.waitForSelector('main.local-frame h1', { timeout: 8000 });
                const issues = await page.evaluate(inspectPage);
                if (issues.length) failures.push(path + ' at ' + width + ' px: ' + issues.join(', '));
            }
        } finally { await page.close(); }
    }
    const indices = Array.from(checks.keys());
    await Promise.all(Array.from({ length: 4 }, (_, worker) => check(indices.filter(i => i % 4 === worker))));
    assert.deepEqual(failures.sort(), []);
    console.log(routes.length + ' directory routes passed at 390 and 1440 px with additional checks at three intermediate widths.');
} finally {
    try { await browser?.close(); } finally { await server.close(); }
}
