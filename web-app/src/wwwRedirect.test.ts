import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import vets from './data/vets.json';
import { filterDisplayableVets } from './utils/activeVets';
import { slugify } from './utils/url';

it('keeps every directory redirect pointed at an active city or district without another redirect', () => {
    const config = readFileSync(resolve(process.cwd(), 'nginx_site.conf'), 'utf8');
    const paths = new Set<string>();
    for (const vet of filterDisplayableVets(vets)) {
        const city = slugify(vet.city);
        const district = slugify(vet.district);
        paths.add(`/vets/${city}`);
        if (district && district !== 'unknown' && district !== city) paths.add(`/vets/${city}/${district}`);
    }

    const targets = config.matchAll(/return\s+301\s+https:\/\/englishspeakinggermany\.online(\/vets\/[^$;\s]+)/g);
    const destinations = new Set(Array.from(targets, match => match[1]));
    expect(destinations.size).toBeGreaterThan(0);
    for (const target of destinations) {
        expect(paths.has(target), target).toBe(true);
        expect(config).not.toContain(`location = ${target} { return `);
    }
});

describe('canonical www redirect', () => {
    const config = readFileSync(resolve(process.cwd(), 'nginx_site.conf'), 'utf8');

    it('redirects the TLS alias to the fixed canonical host with the full request URI', () => {
        expect(config).toContain('if ($host = www.englishspeakinggermany.online) {\n        return 301 https://englishspeakinggermany.online$request_uri;\n    }');
    });

    it('redirects both HTTP hostnames directly to canonical HTTPS', () => {
        expect(config).toContain('listen 80;\n    server_name englishspeakinggermany.online www.englishspeakinggermany.online;\n    return 301 https://englishspeakinggermany.online$request_uri;');
        expect(config).not.toContain('https://$host$request_uri');
    });
});
