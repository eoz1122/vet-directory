import path from 'node:path';
import type { Plugin } from 'vite';
import { discoverGuides, isPageFile } from './guide-discovery.mjs';

const catalogueId = 'virtual:guide-catalogue';
const routesId = 'virtual:guide-routes';
const ids = [catalogueId, routesId];

export function guideCataloguePlugin(): Plugin {
    let directory: string;
    let watchBuild: boolean;
    let lastRegistry = '';
    return {
        name: 'guide-catalogue',
        configResolved(config) {
            directory = path.join(config.root, 'src/pages');
            watchBuild = config.command === 'build' && Boolean(config.build.watch);
        },
        resolveId(id) {
            if (ids.includes(id)) return '\0' + id;
        },
        load(id) {
            if (id !== '\0' + catalogueId && id !== '\0' + routesId) return;
            const articles = discoverGuides(directory);
            lastRegistry = JSON.stringify(articles);
            if (watchBuild) {
                this.addWatchFile(directory);
                for (const { file } of articles) this.addWatchFile(path.join(directory, file));
            }
            if (id === '\0' + catalogueId) {
                return 'export const GUIDE_CATALOG = ' + JSON.stringify(articles.map(article => article.metadata));
            }
            const routes = articles.map(({ file, metadata }) => {
                const modulePath = JSON.stringify('/src/pages/' + file);
                return '{ path: ' + JSON.stringify(metadata.url) + ', loadPage: () => import(' + modulePath + ') }';
            });
            return 'export const ARTICLE_ROUTES = [\n' + routes.join(',\n') + '\n];';
        },
        configureServer(server) {
            // Adding an article changes the index before the new module has any importers.
            server.watcher.on('all', (event, file) => {
                if (!['add', 'change', 'unlink'].includes(event) || path.dirname(file) !== directory || !isPageFile(file)) return;
                try {
                    const next = JSON.stringify(discoverGuides(directory));
                    if (next === lastRegistry) return;
                    lastRegistry = next;
                } catch {
                    // Reload the virtual module so Vite displays the file and validation error.
                    lastRegistry = '';
                }
                for (const id of ids) {
                    const module = server.moduleGraph.getModuleById('\0' + id);
                    if (module) server.moduleGraph.invalidateModule(module);
                }
                server.ws.send({ type: 'full-reload' });
            });
        },
    };
}
