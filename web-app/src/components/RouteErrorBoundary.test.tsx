import { act, fireEvent, render, screen } from '@testing-library/react';
import { Suspense } from 'react';
import { Link, MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import RouteErrorBoundary from './RouteErrorBoundary';
import { preparedPage } from '../utils/preparedPage';

function BrokenPage() { throw new Error('Page module failed'); return null; }
function HealthyPage() { return <><h1>Healthy page</h1><input aria-label="Draft" /><Link to="/broken">Open broken page</Link><Link to="?s=clinic">Change filter</Link></>; }
function PageFrame() {
    const navigate = useNavigate();
    return <><button onClick={() => navigate(-1)}>Browser Back</button>
        <RouteErrorBoundary><Routes><Route path="/healthy" element={<HealthyPage />} /><Route path="/broken" element={<BrokenPage />} /></Routes></RouteErrorBoundary></>;
}

describe('route error recovery', () => {
    it('does not reset the revealed Suspense boundary during a slow route transition', async () => {
        let resolve!: (value: { default: () => React.JSX.Element }) => void;
        const slow = preparedPage(() => new Promise(done => { resolve = done; }));
        render(<MemoryRouter initialEntries={['/healthy']}><RouteErrorBoundary><Suspense fallback={<p>Opening route</p>}>
            <Routes><Route path="/healthy" element={<><h1>Current page</h1><Link to="/slow">Open slow page</Link></>} /><Route path="/slow" element={slow.element} /></Routes>
        </Suspense></RouteErrorBoundary></MemoryRouter>);
        fireEvent.click(screen.getByRole('link', { name: 'Open slow page' }));
        expect(screen.queryByText('Opening route')).toBeNull();
        expect(screen.getByRole('heading', { name: 'Current page' })).toBeTruthy();
        await act(async () => resolve({ default: () => <h1>Loaded page</h1> }));
        expect(screen.getByRole('heading', { name: 'Loaded page' })).toBeTruthy();
    });
    it('recovers when browser Back returns to a healthy route', async () => {
        const log = vi.spyOn(console, 'error').mockImplementation(() => {});
        try {
            render(<MemoryRouter initialEntries={['/healthy']}><PageFrame /></MemoryRouter>);
            fireEvent.click(screen.getByRole('link', { name: 'Open broken page' }));
            expect(await screen.findByRole('alert')).toBeTruthy();
            fireEvent.click(screen.getByRole('button', { name: 'Browser Back' }));
            expect(await screen.findByRole('heading', { name: 'Healthy page' })).toBeTruthy();
            expect(screen.queryByRole('alert')).toBeNull();
        } finally { log.mockRestore(); }
    });
    it('does not reset the page or its draft when only URL filters change', () => {
        render(<MemoryRouter initialEntries={['/healthy']}><PageFrame /></MemoryRouter>);
        fireEvent.change(screen.getByRole('textbox', { name: 'Draft' }), { target: { value: 'Keep this' } });
        fireEvent.click(screen.getByRole('link', { name: 'Change filter' }));
        expect((screen.getByRole('textbox', { name: 'Draft' }) as HTMLInputElement).value).toBe('Keep this');
    });
});
