import { lazy, type ComponentType } from 'react';

export function preparedPage(importer: () => Promise<{ default: ComponentType }>) {
    let loaded: ComponentType | undefined;
    let pending: ReturnType<typeof importer> | undefined;
    const prepare = () => {
        pending ??= importer().then(module => {
            loaded = module.default;
            return module;
        });
        return pending;
    };
    const LazyPage = lazy(prepare);
    function PreparedPage() {
        const Page = loaded ?? LazyPage;
        return <Page />;
    }
    return { element: <PreparedPage />, prepare };
}
