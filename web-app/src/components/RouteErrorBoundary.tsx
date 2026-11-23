import { Component, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

type BoundaryProps = { children: ReactNode; pathname: string };
type BoundaryState = { failed: boolean; pathname: string };

class PageErrorBoundary extends Component<BoundaryProps, BoundaryState> {
    state = { failed: false, pathname: this.props.pathname };
    static getDerivedStateFromProps(props: BoundaryProps, state: BoundaryState) {
        return props.pathname !== state.pathname ? { failed: false, pathname: props.pathname } : null;
    }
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

export default function RouteErrorBoundary({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    return <PageErrorBoundary pathname={pathname}>{children}</PageErrorBoundary>;
}
