import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { discoverGuides } from './guide-discovery.mjs';

const entry = { url: '/blog/single-entry', title: 'A new article', desc: 'A short summary.', category: 'Health', topics: ['cat'] };
let dir;
function article(name, metadata) {
    writeFileSync(path.join(dir, name), '/* @guide\n' + JSON.stringify(metadata) + '\n*/\nexport default function Page() { return null; }');
}

describe('guide discovery', () => {
    beforeEach(() => { dir = mkdtempSync(path.join(tmpdir(), 'guide-discovery-')); });
    afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

    it('derives listing metadata and a lazy page reference from one article file', () => {
        article('Example.guide.tsx', entry);
        article('Example.test.tsx', entry);
        writeFileSync(path.join(dir, 'About.tsx'), 'export default function About() {}');
        expect(discoverGuides(dir)).toEqual([{ file: 'Example.guide.tsx', metadata: { ...entry, emoji: '' } }]);
    });

    it('preserves editorial order and gives new articles a stable order without a rank', () => {
        article('B.guide.tsx', { ...entry, url: '/guides/b' });
        article('A.guide.tsx', { ...entry, url: '/guides/a' });
        article('C.tsx', { ...entry, order: 1 });
        expect(discoverGuides(dir).map(({ metadata }) => metadata.url)).toEqual([entry.url, '/guides/a', '/guides/b']);
    });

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
});
