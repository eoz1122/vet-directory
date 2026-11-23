import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useRef, useState } from 'react';
import { Link, MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { useDirectoryScrollRestore } from './useDirectoryScrollRestore';

function Directory() {
    const ref = useRef<HTMLDivElement>(null);
    useDirectoryScrollRestore(ref);
    return <div ref={ref} role="region" aria-label="Directory list"><Link to="/other">Leave directory</Link></div>;
}
function Back() { const navigate = useNavigate(); return <button onClick={() => navigate(-1)}>Back to results</button>; }
function WindowDirectory() {
    useDirectoryScrollRestore();
    return <><Link to="?s=clinic">Apply filter</Link><Link to="/other">Leave directory</Link></>;
}
function ResponsiveDirectory() {
    const ref = useRef<HTMLDivElement>(null);
    useDirectoryScrollRestore(ref, '(min-width: 1280px)');
    return <div ref={ref} role="region" aria-label="Responsive list"><Link to="/other">Leave directory</Link></div>;
}
function ReplacedDirectory() {
    const [node, setNode] = useState<HTMLDivElement | null>(null);
    const [version, setVersion] = useState(0);
    useDirectoryScrollRestore(node);
    return <><button onClick={() => setVersion(value => value + 1)}>Replace loading list</button>
        <div key={version} ref={setNode} role="region" aria-label="Current list"><Link to="/other">Leave directory</Link></div></>;
}

describe('directory history scroll', () => {
    it('tracks the actual committed list after a provider replaces its loading subtree', async () => {
        HTMLElement.prototype.scrollTo = function (options?: ScrollToOptions | number) { this.scrollTop = typeof options === 'number' ? options : options?.top ?? 0; };
        render(<MemoryRouter initialEntries={[{ pathname: '/', key: 'provider-handoff' }]}><Routes><Route path="/" element={<ReplacedDirectory />} /><Route path="/other" element={<Back />} /></Routes></MemoryRouter>);
        fireEvent.click(screen.getByRole('button', { name: 'Replace loading list' }));
        const list = screen.getByRole('region', { name: 'Current list' });
        list.scrollTop = 620;
        fireEvent.scroll(list);
        fireEvent.click(screen.getByRole('link', { name: 'Leave directory' }));
        fireEvent.click(screen.getByRole('button', { name: 'Back to results' }));
        await waitFor(() => expect(screen.getByRole('region', { name: 'Current list' }).scrollTop).toBe(620));
    });
    it('restores document scrolling below xl and switches safely to desktop list scrolling', async () => {
        let desktop = false;
        let change!: () => void;
        const descriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
        Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 0 });
        const previousScroll = window.scrollTo;
        window.scrollTo = ((options: ScrollToOptions) => { window.scrollY = options.top ?? 0; }) as typeof window.scrollTo;
        HTMLElement.prototype.scrollTo = function (options?: ScrollToOptions | number) { this.scrollTop = typeof options === 'number' ? options : options?.top ?? 0; };
        vi.stubGlobal('matchMedia', vi.fn(() => ({ get matches() { return desktop; }, addEventListener: (_: string, fn: () => void) => { change = fn; }, removeEventListener: vi.fn() })));
        try {
            const view = render(<MemoryRouter initialEntries={[{ pathname: '/', key: 'responsive-offset' }]}><Routes><Route path="/" element={<ResponsiveDirectory />} /><Route path="/other" element={<Back />} /></Routes></MemoryRouter>);
            window.scrollY = 850;
            fireEvent.scroll(window);
            fireEvent.click(screen.getByRole('link', { name: 'Leave directory' }));
            window.scrollY = 0;
            fireEvent.click(screen.getByRole('button', { name: 'Back to results' }));
            await waitFor(() => expect(window.scrollY).toBe(850));
            desktop = true;
            change();
            const list = screen.getByRole('region', { name: 'Responsive list' });
            list.scrollTop = 430;
            fireEvent.scroll(list);
            fireEvent.click(screen.getByRole('link', { name: 'Leave directory' }));
            fireEvent.click(screen.getByRole('button', { name: 'Back to results' }));
            await waitFor(() => expect(screen.getByRole('region', { name: 'Responsive list' }).scrollTop).toBe(430));
            desktop = false;
            window.scrollY = 0;
            change();
            await waitFor(() => expect(window.scrollY).toBe(850));
            view.unmount();
        } finally {
            vi.unstubAllGlobals();
            window.scrollTo = previousScroll;
            if (descriptor) Object.defineProperty(window, 'scrollY', descriptor);
        }
    });
    it('restores list offset when returning to the same history entry', async () => {
        HTMLElement.prototype.scrollTo = function (options?: ScrollToOptions | number) {
            this.scrollTop = typeof options === 'number' ? options : options?.top ?? 0;
        };
        render(<MemoryRouter initialEntries={['/']}><Routes><Route path="/" element={<Directory />} /><Route path="/other" element={<Back />} /></Routes></MemoryRouter>);
        const list = screen.getByRole('region', { name: 'Directory list' });
        list.scrollTop = 600;
        fireEvent.scroll(list);
        fireEvent.click(screen.getByRole('link', { name: 'Leave directory' }));
        fireEvent.click(screen.getByRole('button', { name: 'Back to results' }));
        await waitFor(() => expect(screen.getByRole('region', { name: 'Directory list' }).scrollTop).toBe(600));
    });
    it('keeps the document offset for a new filter entry even without another scroll event', async () => {
        const previous = Object.getOwnPropertyDescriptor(window, 'scrollY');
        Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 700 });
        const scroll = window.scrollTo;
        window.scrollTo = ((options: ScrollToOptions) => { window.scrollY = options.top ?? 0; }) as typeof window.scrollTo;
        try {
            render(<MemoryRouter initialEntries={[{ pathname: '/', key: 'window-scroll-test' }]}><Routes><Route path="/" element={<WindowDirectory />} /><Route path="/other" element={<Back />} /></Routes></MemoryRouter>);
            fireEvent.scroll(window);
            fireEvent.click(screen.getByRole('link', { name: 'Apply filter' }));
            fireEvent.click(screen.getByRole('link', { name: 'Leave directory' }));
            window.scrollY = 0;
            fireEvent.click(screen.getByRole('button', { name: 'Back to results' }));
            await waitFor(() => expect(window.scrollY).toBe(700));
        } finally {
            window.scrollTo = scroll;
            if (previous) Object.defineProperty(window, 'scrollY', previous);
        }
    });
});
