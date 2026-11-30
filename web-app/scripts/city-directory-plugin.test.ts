// @vitest-environment node
import { build } from 'vite';
import { expect, it } from 'vitest';
import { cityDirectoryPlugin } from './city-directory-plugin';

it('emits city chunks eligible for the static publisher retention window', async () => {
    const buildResult = await build({
        configFile: false,
        logLevel: 'silent',
        plugins: [cityDirectoryPlugin()],
        build: {
            write: false,
            rollupOptions: { input: 'virtual:city-routes', preserveEntrySignatures: 'strict' },
        },
    });
    if (!('output' in buildResult)) throw new Error('Expected a single Rollup build');
    const cities = buildResult.output.filter(chunk => chunk.type === 'chunk' && chunk.isDynamicEntry);
    expect(cities.length).toBeGreaterThan(0);
    // deploy/publish-static.py keeps these fingerprinted names during a release switch.
    for (const city of cities) expect(city.fileName).toMatch(/^assets\/[A-Za-z0-9_][A-Za-z0-9_.-]*-[A-Za-z0-9_-]{8}\.js$/);
});
