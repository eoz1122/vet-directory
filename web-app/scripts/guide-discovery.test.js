import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { EventEmitter } from 'node:events';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { guideCataloguePlugin } from './guide-catalogue-plugin';
import { discoverGuides } from './guide-discovery.mjs';

const entry = { url: '/blog/single-entry', title: 'A new article', desc: 'A short summary.', category: 'Health', topics: ['cat'] };
let root;
let dir;
function article(name, metadata) {
    writeFileSync(path.join(dir, name), '/* @guide\n' + JSON.stringify(metadata) + '\n*/\nexport default function Page() { return null; }');
}

describe('guide discovery', () => {
    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'guide-discovery-'));
        dir = path.join(root, 'src/pages');
        mkdirSync(dir, { recursive: true });
        copyFileSync('nginx_site.conf', path.join(root, 'nginx_site.conf'));
    });
    afterEach(() => { rmSync(root, { recursive: true, force: true }); });

    it('derives listing metadata and a lazy page reference from one article file', () => {
        article('Example.guide.tsx', entry);
        article('Example.test.tsx', entry);
        writeFileSync(path.join(dir, 'About.tsx'), 'export default function About() {}');
        expect(discoverGuides(dir)).toEqual([{ file: 'Example.guide.tsx', metadata: { ...entry, emoji: '' } }]);
    });

    it('keeps optional reading topics separate from the article topics', () => {
        article('Booking.guide.tsx', { ...entry, relatedTopics: ['language'] });
        expect(discoverGuides(dir)[0].metadata).toMatchObject({ topics: ['cat'], relatedTopics: ['language'] });
    });

    it.each([[], [''], [1], null, 'dog'].map(value => [value]))('rejects invalid relatedTopics %j', value => {
        article('Booking.guide.tsx', { ...entry, relatedTopics: value });
        expect(() => discoverGuides(dir)).toThrow(/relatedTopics/);
    });

    it('preserves editorial order and gives new articles a stable order without a rank', () => {
        article('B.guide.tsx', { ...entry, url: '/guides/b' });
        article('A.guide.tsx', { ...entry, url: '/guides/a' });
        article('C.tsx', { ...entry, order: 1 });
        expect(discoverGuides(dir).map(({ metadata }) => metadata.url)).toEqual([entry.url, '/guides/a', '/guides/b']);
    });

    it.each(['/guides/emergency-vets-hamburg', '/blog/emergency-vet-berlin-english', '/blog/moving-to-germany-with-pet-2025'])(
        'rejects a new article at the retired URL %s', url => {
            article('New.guide.tsx', { ...entry, url });
            expect(() => discoverGuides(dir)).toThrow(/New\.guide\.tsx.*redirect/);
        },
    );

    it('identifies both files claiming the same URL', () => {
        article('One.guide.tsx', entry);
        article('Two.guide.tsx', entry);
        expect(() => discoverGuides(dir)).toThrow(/One\.guide\.tsx.*Two\.guide\.tsx/);
    });

    it.each([
        ['', /metadata/i],
        ['/* @guide {broken} */', /JSON/i],
        ['/* @guide ' + JSON.stringify({ ...entry, category: 'Unsorted' }) + ' */', /category/i],
        ['/* @guide ' + JSON.stringify({ ...entry, url: '/blog/../admin' }) + ' */', /url/i],
        ['/* @guide ' + JSON.stringify({ ...entry, topics: [] }) + ' */', /topics/i],
    ])('rejects an incomplete or unlistable article', (source, message) => {
        writeFileSync(path.join(dir, 'Invalid.guide.tsx'), source);
        expect(() => discoverGuides(dir)).toThrow(message);
    });
    it('refreshes the catalogue for metadata edits and preserves ordinary React hot updates', () => {
        const page = path.join(dir, 'Example.guide.tsx');
        const source = '/* @guide ' + JSON.stringify(entry) + ' */\nexport default function Page() { return null; }';
        writeFileSync(page, source);
        const plugin = guideCataloguePlugin();
        plugin.configResolved({ root, command: 'serve', build: {} });
        plugin.load(plugin.resolveId('virtual:guide-catalogue'));
        const watcher = new EventEmitter();
        const send = vi.fn();
        plugin.configureServer({ watcher, ws: { send }, moduleGraph: { getModuleById: () => undefined } });

        writeFileSync(page, source.replace('return null', 'return "new body"'));
        watcher.emit('all', 'change', page);
        expect(send).not.toHaveBeenCalled();
        writeFileSync(page, source.replace(entry.title, 'New listing title'));
        watcher.emit('all', 'change', page);
        expect(send).toHaveBeenCalledWith({ type: 'full-reload' });
    });

});
