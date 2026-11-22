import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useRef } from 'react';
import { Link, MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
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

describe('directory history scroll', () => {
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
