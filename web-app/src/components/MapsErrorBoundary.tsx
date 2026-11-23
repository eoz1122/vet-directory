import { Component, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
    fallback: ReactNode;
    onError?: () => void;
}

/** A failed optional Maps widget stays off until the page is reopened. */
export default class MapsErrorBoundary extends Component<Props, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch() { this.props.onError?.(); }
    render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
