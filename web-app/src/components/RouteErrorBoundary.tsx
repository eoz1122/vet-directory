import { Component, type ReactNode } from 'react';

export default class RouteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    render() {
        if (!this.state.failed) return this.props.children;
        return <main className="min-h-dvh bg-secondary p-6" role="alert">
            <h1 className="text-2xl font-bold">This page could not open</h1>
            <p className="mt-3">Your connection may have changed. Reload to try again, or return to the directory.</p>
            <div className="mt-4 flex flex-wrap gap-4">
                <a className="min-h-11 inline-flex items-center font-bold underline" href={window.location.href}>Reload this page</a>
                <a className="min-h-11 inline-flex items-center font-bold underline" href="/">Open directory</a>
            </div>
        </main>;
    }
}
