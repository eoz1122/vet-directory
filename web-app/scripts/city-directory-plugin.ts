import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { buildCityPages, type CityPageData } from '../src/utils/cityPageData';

const registry = 'virtual:city-routes';
const prefix = 'virtual:city-data/city-';

export function cityDirectoryPlugin(): Plugin {
    let source: string;
    let siteConfig: string;
    let pages: Map<string, CityPageData>;
    function refresh() {
        pages = buildCityPages(JSON.parse(readFileSync(source, 'utf8')));
    }
    return {
        name: 'city-directory-data',
        configResolved(config) {
            source = path.join(config.root, 'src/data/vets.json');
            siteConfig = path.join(config.root, 'nginx_site.conf');
        },
        buildStart() {
            this.addWatchFile(source);
            refresh();
        },
        resolveId(id) {
            if (id === registry || id.startsWith(prefix)) return '\0' + id;
        },
        load(id) {
            if (id !== '\0' + registry && !id.startsWith('\0' + prefix)) return;
            this.addWatchFile(source);
            if (id === '\0' + registry) {
                // An explicit server 404 must win over the client's /:district route.
                this.addWatchFile(siteConfig);
                const retired = readFileSync(siteConfig, 'utf8').matchAll(
                    /^\s*location\s+=\s+(\/vets\/[^\s{}:*?]+?)\/?\s*\{\s*return\s+404;\s*\}/gm,
                );
                const missingPaths = [...new Set(Array.from(retired, match => match[1]))];
                const routes = Array.from(pages.keys(), key => {
                    // Keep public URLs intact and emitted asset names safe for release retention.
                    const moduleId = prefix + Buffer.from(key).toString('base64url');
                    return '{ path: ' + JSON.stringify('/vets/' + key)
                        + ', loadData: () => import(' + JSON.stringify(moduleId) + ') }';
                });
                return 'export const CITY_ROUTES = [' + routes.join(',\n') + '];\n'
                    + 'export const MISSING_DIRECTORY_PATHS = ' + JSON.stringify(missingPaths) + ';';
            }
            const key = Buffer.from(id.slice(prefix.length + 1), 'base64url').toString('utf8');
            const data = pages.get(key);
            if (!data) this.error('Unknown city data module: ' + id);
            return 'export default ' + JSON.stringify(data);
        },
        handleHotUpdate({ file, server }) {
            if (file !== source && file !== siteConfig) return;
            if (file === source) refresh();
            for (const module of server.moduleGraph.idToModuleMap.values()) {
                if (module.id === '\0' + registry || module.id?.startsWith('\0' + prefix)) {
                    server.moduleGraph.invalidateModule(module);
                }
            }
            server.ws.send({ type: 'full-reload' });
        },
    };
}
