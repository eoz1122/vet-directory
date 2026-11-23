import { cloneElement, Suspense, startTransition } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { preparedPage } from './preparedPage';

describe('prepared route modules', () => {
    it('renders a prepared initial route without committing a loading fallback', async () => {
        const importer = vi.fn(async () => ({ default: () => <h1>Directory ready</h1> }));
        const page = preparedPage(importer);
        await page.prepare();
        const fallback = vi.fn(() => <p>Loading route</p>);
        const Fallback = fallback;
        render(<Suspense fallback={<Fallback />}>{page.element}</Suspense>);
        expect(screen.getByRole('heading', { name: 'Directory ready' })).toBeTruthy();
        expect(fallback).not.toHaveBeenCalled();
        expect(importer).toHaveBeenCalledTimes(1);
    });

    it('keeps the current route visible during a transition to an unloaded route', async () => {
        let resolve!: (value: { default: () => React.JSX.Element }) => void;
        const page = preparedPage(() => new Promise(done => { resolve = done; }));
        const view = render(<Suspense fallback={<p>Loading route</p>}><h1>Current guide</h1></Suspense>);
        act(() => startTransition(() => view.rerender(<Suspense fallback={<p>Loading route</p>}>{page.element}</Suspense>)));
        expect(screen.getByRole('heading', { name: 'Current guide' })).toBeTruthy();
        expect(screen.queryByText('Loading route')).toBeNull();
        await act(async () => resolve({ default: () => <h1>Next guide</h1> }));
        expect(screen.getByRole('heading', { name: 'Next guide' })).toBeTruthy();
    });

    it('does not remount a newly loaded page on a later parent update', async () => {
        let resolve!: (value: { default: () => React.JSX.Element }) => void;
        const page = preparedPage(() => new Promise(done => { resolve = done; }));
        const view = render(<Suspense fallback={<p>Loading route</p>}>{page.element}</Suspense>);
        await act(async () => resolve({ default: () => <input aria-label="Draft" defaultValue="" /> }));
        fireEvent.change(screen.getByRole('textbox', { name: 'Draft' }), { target: { value: 'Keep my draft' } });
        view.rerender(<Suspense fallback={<p>Loading route</p>}>{cloneElement(page.element)}</Suspense>);
        expect((screen.getByRole('textbox', { name: 'Draft' }) as HTMLInputElement).value).toBe('Keep my draft');
    });
});
