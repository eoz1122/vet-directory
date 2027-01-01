import { readFile } from 'node:fs/promises';
import puppeteer from 'puppeteer';
import { preview } from 'vite';

function readPageTitle(html) {
    const doc = html === undefined ? document : new DOMParser().parseFromString(html, 'text/html');
    // Review dates and years in the article text can legitimately be older.
    const year = Number(new Intl.DateTimeFormat('en-GB', {
        year: 'numeric', timeZone: 'Europe/Berlin',
    }).format(new Date()));
    const titles = [
        doc.title,
        doc.querySelector('main h1')?.textContent,
        doc.querySelector('article h1')?.previousElementSibling?.textContent,
        doc.querySelector('meta[property="og:title"]')?.content,
        doc.querySelector('meta[name="twitter:title"]')?.content,
        ...Array.from(doc.querySelectorAll('[data-guide-url] h3'), heading => heading.textContent),
    ];
    for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
        const data = JSON.parse(script.textContent);
        if (data?.['@type'] === 'Article') titles.push(data.headline);
    }
    for (const title of titles) {
        if (title && [...title.matchAll(/\b20\d{2}\b/g)].some(match => Number(match[0]) < year)) {
            throw new Error('Review the outdated year in this guide title: ' + title);
        }
    }
    return doc.head.querySelectorAll('title').length === 1 ? doc.title : '';
}

// Run in the page so these assertions check the painted CSS, including conditional utilities.
function inspectDesign(root, state = 'rest') {
    const shell = document.querySelector('.guide-page, .guides-page, .guide-article');
    const theme = getComputedStyle(shell);
    const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const parsed = new Map();
    function rgb(value) {
        if (!parsed.has(value)) {
            canvas.clearRect(0, 0, 1, 1);
            canvas.fillStyle = value;
            canvas.fillRect(0, 0, 1, 1);
            parsed.set(value, [...canvas.getImageData(0, 0, 1, 1).data]);
        }
        return parsed.get(value);
    }
    const palette = ['#fff', '#000', ...Array.from(theme)
        .filter(name => name.startsWith('--guide-') || ['--color-primary', '--color-readable-muted'].includes(name))
        .map(name => theme.getPropertyValue(name).trim()).filter(value => CSS.supports('color', value))].map(rgb);
    function over(foreground, background) {
        return foreground.slice(0, 3).map((v, i) => background[i] + (v - background[i]) * foreground[3] / 255);
    }
    function luminance(color) {
        const channels = color.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
        return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
    }
    const backgrounds = new Map();
    function backdrop(el) {
        if (!el) return [255, 255, 255];
        if (!backgrounds.has(el)) {
            const parent = backdrop(el.parentElement);
            const style = getComputedStyle(el);
            backgrounds.set(el, style.backgroundImage !== 'none' || !parent ? null : over(rgb(style.backgroundColor), parent));
        }
        return backgrounds.get(el);
    }
    const failures = new Set();
    const elements = [root, ...root.querySelectorAll('*')];
    for (const el of elements) {
        if (!(el instanceof HTMLElement) || !el.getClientRects().length) continue;
        const style = getComputedStyle(el);
        const colors = [style.backgroundColor, style.color];
        for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
            if (parseFloat(style['border' + side + 'Width'])) colors.push(style['border' + side + 'Color']);
        }
        if (style.textDecorationLine.includes('underline')) colors.push(style.textDecorationColor);
        function fail(reason) {
            const label = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48);
            failures.add(state + ' ' + el.localName + ' "' + label + '" ' + reason);
        }
        for (const value of new Set(colors)) {
            const [r, g, b, a] = rgb(value);
            // Transparent outlines and antialiasing of low-alpha token mixes are visually immaterial.
            if (a < 8) continue;
            const tolerance = 2 + Math.ceil(255 / a);
            if (!palette.some(p => Math.max(Math.abs(p[0]-r), Math.abs(p[1]-g), Math.abs(p[2]-b)) <= tolerance)) {
                fail('colour outside the guide palette: ' + value);
            }
        }
        const rect = el.getBoundingClientRect();
        const hasText = [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
        if (hasText && rect.width > 1 && rect.height > 1 && !el.closest('[aria-hidden="true"]') && Number(style.opacity) > 0) {
            const background = backdrop(el);
            if (background) {
                const ink = rgb(style.color).slice();
                ink[3] *= Number(style.opacity);
                const levels = [luminance(over(ink, background)), luminance(background)].sort((a, b) => a - b);
                const ratio = (levels[1] + .05) / (levels[0] + .05);
                const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && parseInt(style.fontWeight) >= 700);
                if (ratio + .01 < (large ? 3 : 4.5)) fail('text contrast ' + ratio.toFixed(2));
            }
        }
        const smallMark = !el.textContent.trim() && rect.width <= 12 && rect.height <= 12;
        if (style.boxShadow !== 'none' && !el.matches(':focus-visible') && !smallMark) fail('raised shadow');
        if (style.backgroundImage.includes('gradient(')) fail('decorative gradient');
        const panel = el.matches('section, div, aside, details, nav, li, ol, ul, table, blockquote, figure, fieldset') || (el.matches('a') && el.querySelector('h3, h4, p'));
        if (el.parentElement?.matches('.guide-entry, .guide-resource') && /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*$/u.test(el.textContent.trim())) {
            fail('decorative card icon in a reading row');
        }
        const numberBadge = /^\d+$/.test(el.textContent.trim()) && rect.width <= 48 && rect.height <= 48;
        if (panel && !numberBadge && el.closest('main') && parseFloat(style.borderTopLeftRadius) > 4 &&
            (rgb(style.backgroundColor)[3] || parseFloat(style.borderTopWidth)) &&
            !el.matches('.guide-comparison, .guide-note, .guide-caution, .guide-urgent, .guide-emphasis')) {
            fail('rounded card outside the shared article patterns');
        }
    }
    return [...failures];
}

function interactiveExamples() {
    const seen = new Set();
    const controls = [...document.querySelectorAll('main a, main button, main summary, footer a, footer button, footer input')];
    return controls.flatMap((el, i) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height || rect.right <= 0 || rect.left >= innerWidth ||
            el.closest('[aria-hidden="true"], [inert]') || el.matches(':disabled')) return [];
        const context = el.closest('footer, .guide-emphasis, .guide-urgent, .guide-caution, .guide-note')?.className || '';
        const key = [el.tagName, el.className, context, ...[...el.querySelectorAll('[class]')].map(child => child.className)].join('|');
        if (seen.has(key)) return [];
        seen.add(key);
        return [i];
    });
}

async function checkSectionReload(page, errors) {
    // The layout checks open all disclosures before exercising the first hidden link.
    const link = '.guide-sections details a[href^="#"]';
    const hash = await page.evaluate(selector => document.querySelector(selector)?.hash, link);
    if (!hash) return;

    await page.click(link);
    if (await page.$('.guide-sections details[open]')) {
        errors.add('section jump left More sections open, changing the layout on refresh');
        return;
    }
    await page.waitForFunction(expected => location.hash === expected, { timeout: 5000 }, hash);
    await page.reload();
    await page.waitForFunction(() => !document.querySelector('[data-prerender-route]') && document.querySelector('.guide-sections'));
    await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    const inView = await page.evaluate(expected => {
        const target = document.getElementById(decodeURIComponent(expected.slice(1)));
        const bounds = target?.getBoundingClientRect();
        return location.hash === expected && bounds?.top >= 0 && bounds.top < innerHeight;
    }, hash);
    if (!inView) errors.add('selected section moved out of view on reload: ' + hash);
}

const host = '127.0.0.1';
const server = await preview({ configFile: false, logLevel: 'error', preview: { host, port: 0 } });
let browser;
try {
    const origin = 'http://' + host + ':' + server.httpServer.address().port;
    browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', request => {
        if (new URL(request.url()).origin === origin) void request.continue();
        else void request.abort();
    });
    await page.evaluateOnNewDocument(() => localStorage.setItem('cookie-consent', 'declined'));
    await page.goto(origin + '/blog');
    await page.waitForSelector('.guides-page [data-guide-url]');
    const articles = await page.$$eval('[data-guide-url]', items => [...new Set(items.map(el => el.getAttribute('data-guide-url')))]);
    if (!articles.length) throw new Error('The guides index is empty');
    // Vite can serve the homepage shell for extensionless URLs. Check the actual
    // prerendered files separately, then compare them with the mounted pages.
    const titles = new Map();
    const owners = new Map();
    for (const path of ['/blog', ...articles]) {
        const html = await readFile(new URL('../dist' + path + '/index.html', import.meta.url), 'utf8');
        const title = await page.evaluate(readPageTitle, html);
        if (!title) throw new Error(path + ' needs exactly one non-empty prerendered title');
        const key = title.toLowerCase();
        if (owners.has(key)) throw new Error(path + ' duplicates the title of ' + owners.get(key));
        owners.set(key, path);
        titles.set(path, title);
    }
    let failedPages = 0;
    const selector = 'main a, main button, main summary, footer a, footer button, footer input';
    for (const width of [390, 1440]) {
        await page.setViewport({ width, height: width === 390 ? 844 : 900 });
        for (const [path, title] of titles) {
            const response = await page.goto(origin + path);
            if (![200, 304].includes(response.status())) throw new Error(path + ' returned HTTP ' + response.status());
            await page.waitForSelector(path === '/blog' ? '.guides-page main h1' : 'main article.guide-article h1');
            await page.evaluate(() => {
                for (const details of document.querySelectorAll('main details')) details.open = true;
            });
            await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
            const errors = new Set();
            if (await page.evaluate(readPageTitle) !== title) {
                errors.add('rendered title must match the prerendered title: ' + title);
            }
            for (const region of ['main', 'footer']) {
                for (const message of await page.$eval(region, inspectDesign)) errors.add(message);
            }
            const crowdedCells = await page.$$eval('.guide-table > table:not([class]) :is(th, td)', cells =>
                cells.filter(cell => {
                    const style = getComputedStyle(cell);
                    return parseFloat(style.paddingInlineStart) < 8 || parseFloat(style.paddingInlineEnd) < 8 || style.verticalAlign !== 'top';
                }).length
            );
            if (crowdedCells) errors.add('table cells need a horizontal gutter and top alignment');
            // A table can fit the viewport while a column wraps one letter per line.
            const splitLabel = await page.$$eval('.guide-table > table:not([class]) th', headers => {
                const range = document.createRange();
                for (const header of headers) {
                    const words = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
                    for (let node = words.nextNode(); node; node = words.nextNode()) {
                        for (const match of node.data.matchAll(/[\p{L}\p{N}]+/gu)) {
                            range.setStart(node, match.index);
                            range.setEnd(node, match.index + match[0].length);
                            if (range.getClientRects().length > 1) return match[0];
                        }
                    }
                }
            });
            if (splitLabel) errors.add('table header splits a word across lines: ' + splitLabel);
            const indices = await page.evaluate(interactiveExamples);
            const controls = await page.$$(selector);
            for (const i of indices) {
                const control = controls[i];
                try { await control.hover(); }
                catch (error) { throw new Error(path + ' hover: ' + await control.evaluate(el => el.outerHTML.slice(0, 120)), { cause: error }); }
                for (const message of await control.evaluate(inspectDesign, 'hover')) errors.add(message);
                await page.mouse.move(0, 0);
                await control.focus();
                for (const message of await control.evaluate(inspectDesign, 'focus')) errors.add(message);
            }
            await Promise.all(controls.map(handle => handle.dispose()));
            if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) errors.add('page overflows viewport');
            await checkSectionReload(page, errors);
            if (errors.size) {
                failedPages++;
                console.error(width, path, [...errors].slice(0, 8).join('\n  '));
            }
        }
        console.log('Checked the guides index and ' + articles.length + ' articles at ' + width + ' px');
    }
    if (failedPages) throw new Error(failedPages + ' page/viewport combinations failed');
} finally {
    try { await browser?.close(); } finally { await server.close(); }
}
