import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { preview } from 'vite';

const server = await preview({ configFile: false, logLevel: 'error', preview: { host: '127.0.0.1', port: 0 } });
const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
let browser;
try {
    browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', request => {
        if (new URL(request.url()).origin === origin) void request.continue();
        else void request.abort();
    });
    await page.evaluateOnNewDocument(() => localStorage.setItem('cookie-consent', 'declined'));
    for (const width of [390, 768, 900, 1024, 1440]) {
        await page.setViewport({ width, height: width === 390 ? 844 : 900 });
        for (const path of ['/vets/berlin', '/vets/berlin/mitte']) {
            await page.goto(origin + path);
            await page.waitForSelector('.local-frame h1');
            const problems = await page.evaluate(async () => {
                await document.fonts.ready;
                const issues = [];
                if (document.documentElement.scrollWidth > innerWidth) issues.push('page overflows');
                const listing = document.querySelector('[data-directory-row]');
                const rowStyle = getComputedStyle(listing);
                if (rowStyle.boxShadow !== 'none' || parseFloat(rowStyle.borderRadius) > 4) issues.push('raised practice card');
                const booking = document.querySelector('[aria-labelledby="city-booking-berlin"]');
                if (booking && getComputedStyle(booking).backgroundColor !== 'rgb(255, 255, 255)') issues.push('legacy booking panel');
                const canvas = document.createElement('canvas').getContext('2d');
                for (const field of document.querySelectorAll('.local-frame form[role=search] input, .local-frame form[role=search] select')) {
                    const style = getComputedStyle(field);
                    canvas.font = style.font;
                    const choices = field instanceof HTMLSelectElement ? Array.from(field.options, option => option.text) : [field.placeholder];
                    // Allow space for the native dropdown arrow in addition to CSS padding.
                    const usable = field.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - (field.options ? 16 : 0);
                    for (const choice of choices) {
                        if (canvas.measureText(choice).width > usable + 1) issues.push(choice);
                    }
                }
                return issues;
            });
            assert.deepEqual(problems, [], path + ' at ' + width + ' px: ' + problems.join(', '));
        }
    }
    console.log('Berlin and Mitte fit at all five widths, including every district and evidence option.');
} finally {
    try { await browser?.close(); } finally { await server.close(); }
}
