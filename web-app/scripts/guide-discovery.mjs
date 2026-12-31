import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import sections from '../src/content/guideSections.json' with { type: 'json' };

const categories = new Set(sections.flatMap(section => section.categories));
const isText = value => typeof value === 'string' && value.trim().length > 0;

export function isPageFile(file) {
    return file.endsWith('.tsx') && !/\.(test|spec)\.tsx$/.test(file);
}

function validateTopics(names, key, file) {
    if (!Array.isArray(names) || !names.length || !names.every(isText)) {
        throw new Error(file + ': ' + key + ' must be a nonempty list of names.');
    }
}

function readMetadata(source, file) {
    const header = /^\s*\/\*\s*@guide\b([\s\S]*?)\*\//.exec(source);
    if (!header) {
        if (file.endsWith('.guide.tsx') || /<ArticleLayout[\s>]/.test(source) || /^\s*\/\*\s*@guide\b/.test(source)) {
            throw new Error(file + ': expected a /* @guide ... */ metadata block at the start of the article.');
        }
        return null;
    }

    let data;
    try {
        data = JSON.parse(header[1]);
    } catch (cause) {
        throw new Error(file + ': invalid JSON in article metadata.', { cause });
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(file + ': expected a metadata object.');
    const { url, title, desc, category, topics, relatedTopics, emoji = '', order } = data;
    const validPath = /^\/(blog|guides)\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
    if (!isText(url) || (!validPath.test(url) && url !== '/english-speaking-vet-access-germany')) {
        throw new Error(file + ': invalid canonical guide URL.');
    }
    if (!isText(title) || !isText(desc)) throw new Error(file + ': title and desc are required.');
    if (!categories.has(category)) throw new Error(file + ': unknown guide category ' + category);
    const metadata = { url, title, desc, category, topics, emoji };
    validateTopics(topics, 'topics', file);
    if (relatedTopics !== undefined) {
        validateTopics(relatedTopics, 'relatedTopics', file);
        metadata.relatedTopics = relatedTopics;
    }
    if (typeof emoji !== 'string') throw new Error(file + ': emoji must be a string.');
    if (order !== undefined && (!Number.isSafeInteger(order) || order < 1)) throw new Error(file + ': order must be a positive integer.');
    return { metadata, order: order ?? Infinity };
}

export function discoverGuides(directory) {
    // Explicit redirects on the site already own their URLs, including the client-side aliases.
    const siteConfig = readFileSync(path.resolve(directory, '../../nginx_site.conf'), 'utf8');
    const guideRedirects = new Set(Array.from(
        siteConfig.matchAll(/^\s*location\s+=\s+(\/(?:blog|guides)\/[\w-]+)\/?\s*\{\s*return\s+30[1278]\s+/gm),
        match => match[1],
    ));
    const articles = [];
    const owners = new Map();
    for (const file of readdirSync(directory).sort()) {
        if (!isPageFile(file)) continue;
        const entry = readMetadata(readFileSync(path.join(directory, file), 'utf8'), file);
        if (!entry) continue;
        const { url } = entry.metadata;
        if (guideRedirects.has(url)) throw new Error(file + ': URL already belongs to a redirect: ' + url);
        if (owners.has(url)) throw new Error('Duplicate guide URL ' + url + ' in ' + owners.get(url) + ' and ' + file);
        owners.set(url, file);
        articles.push({ file, ...entry });
    }
    articles.sort((a, b) => a.order - b.order || a.metadata.url.localeCompare(b.metadata.url, 'en'));
    return articles.map(({ file, metadata }) => ({ file, metadata }));
}
