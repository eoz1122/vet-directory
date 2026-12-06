import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';

describe('performance assets', () => {
    it('uses readable muted text for legacy small-print classes', () => {
        const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');
        expect(css).toContain('--color-readable-muted: #4D6B57;');
        expect(css).toContain('color: var(--color-readable-muted)');
        expect(css).toContain('.text-primary\\/40');
    });
    it('discovers self-hosted brand fonts and preloads only critical normal Latin faces', () => {
        const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
        const indexCss = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');

        expect(indexCss).not.toContain('fonts.googleapis.com');
        expect(indexHtml).not.toContain('fonts.googleapis.com'); expect(indexHtml).not.toContain('fonts.gstatic.com');
        expect(indexHtml).not.toContain('<link rel="stylesheet" href="/fonts/fonts-v1.css"');
        expect(indexCss).toContain('@import "../public/fonts/fonts-core1.css"');
        expect(indexCss).not.toContain('@import "../public/fonts/fonts-v1.css"');
        expect(indexHtml).toContain('href="/fonts/inter-latin-v20-core1.woff2" as="font" type="font/woff2" crossorigin');
        expect(indexHtml).toContain('href="/fonts/work-sans-latin-v24-core1.woff2" as="font" type="font/woff2" crossorigin');
        expect(indexHtml.match(/as="font"/g)).toHaveLength(2);
        const preloads = [...indexHtml.matchAll(/href="(\/fonts\/[^"]+)" as="font"/g)];
        const bytes = preloads.reduce((sum, [, url]) => sum + readFileSync(resolve('public', url.slice(1))).length, 0);
        expect(bytes).toBeLessThan(45_000);
        const faces = readFileSync(resolve('public/fonts/fonts-core1.css'), 'utf8');
        for (const [, url] of preloads) expect(faces).toContain(`url(${url})`);
    });

    it('covers directory punctuation in the compact body and italic faces', () => {
        const css = readFileSync(resolve('public/fonts/fonts-core1.css'), 'utf8');
        const faces = (css.match(/@font-face\s*\{[^}]+\}/g) ?? []).filter(face =>
            /work-sans-(?:italic-)?latin-v24-core1/.test(face));
        expect(faces).toHaveLength(2);
        for (const face of faces) {
            const ranges = [...face.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/gi)]
                .map(([, first, last]) => [parseInt(first, 16), parseInt(last || first, 16)]);
            for (const point of [0x00A7, 0x00AD, 0x00D7, 0x201E, 0x2022]) {
                expect(ranges.some(([start, end]) => start <= point && point <= end)).toBe(true);
            }
        }
    });

    it('retains licensed font subsets with optional display and valid local font files', () => {
        const css = readFileSync(resolve('public/fonts/fonts-core1.css'), 'utf8');
        expect(css).not.toMatch(/https?:/);
        const faces = css.match(/@font-face\s*\{[^}]+\}/g) ?? [];
        expect(faces.length).toBeGreaterThanOrEqual(6);
        for (const face of faces) {
            expect(face).toContain('font-display: optional'); expect(face).toContain('unicode-range:');
            const file = /url\(([^)]+)\)/.exec(face)![1];
            const data = readFileSync(resolve('public', file.replace(/^\//, '')));
            expect(data.subarray(0, 4).toString()).toBe('wOF2');
        }
        for (const license of ['OFL-Inter.txt', 'OFL-Work-Sans.txt']) expect(readFileSync(resolve('public/fonts', license), 'utf8')).toContain('SIL OPEN FONT LICENSE');
    });

    it('keeps responsive hero assets substantially below the original PNG size', () => {
        for (const width of [480, 768, 1024]) {
            const guidesPhoto = readFileSync(resolve(`public/images/guides-dog-walk-${width}.webp`));
            expect(guidesPhoto.subarray(8, 12).toString()).toBe('WEBP');
            expect(guidesPhoto.length).toBeLessThan(width <= 768 ? 45_000 : 75_000);
            const data = readFileSync(resolve(`public/images/quality-cat-${width}.webp`));
            expect(data.subarray(0, 4).toString()).toBe('RIFF');
            expect(data.length).toBeLessThan(width <= 768 ? 45_000 : 75_000);
        }
    });

    it('matches the downloaded font bytes to the recorded source manifest', () => {
        const manifest = JSON.parse(readFileSync(resolve('public/fonts/sources.json'), 'utf8')) as { faces: Array<{ file: string; bytes: number; sha256: string; url: string }> };
        expect(manifest.faces).toHaveLength(13);
        for (const face of manifest.faces) {
            const bytes = readFileSync(resolve('public/fonts', face.file));
            expect(bytes.length).toBe(face.bytes);
            expect(createHash('sha256').update(bytes).digest('hex')).toBe(face.sha256);
            expect(face.url).toMatch(/^https:\/\/fonts\.gstatic\.com\/s\/(inter|worksans)\//);
        }
    });

    it('does not publish an obsolete Admitad verification token', () => {
        const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');

        expect(indexHtml).not.toContain('verify-admitad');
        expect(indexHtml).not.toContain('327a169085');
    });
});
