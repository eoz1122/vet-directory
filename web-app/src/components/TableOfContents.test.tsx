import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';

import TableOfContents from './TableOfContents';

describe('TableOfContents native anchor navigation', () => {
    afterEach(() => vi.restoreAllMocks());

    it('keeps ordinary and modified clicks native so hashes can be copied and added to history', () => {
        const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
        render(<><TableOfContents items={[{ id: 'costs', label: 'Vet costs' }]} /><h2 id="costs">Costs</h2></>);
        const link = screen.getByRole('link', { name: /Vet costs/ });
        expect(link.getAttribute('href')).toBe('#costs');
        expect(fireEvent.click(link)).toBe(true);
        expect(fireEvent.click(link, { ctrlKey: true })).toBe(true);
        expect(scroll).not.toHaveBeenCalled();
    });

    it('keeps the first three section jumps visible and opens the rest on demand', () => {
        const items = ['one', 'two', 'three', 'four'].map(id => ({ id, label: id }));
        render(<TableOfContents items={items} />);
        expect(screen.getByRole('link', { name: 'three' }).getAttribute('href')).toBe('#three');
        const summary = screen.getByText('More sections');
        expect(summary.closest('details')?.open).toBe(false);
        fireEvent.click(summary);
        expect(summary.closest('details')?.open).toBe(true);
        expect(screen.getByRole('link', { name: 'four' }).getAttribute('href')).toBe('#four');
    });

    it.each(['two', 'four'])('returns to the reload layout before the native jump to %s', id => {
        const items = ['one', 'two', 'three', 'four'].map(id => ({ id, label: id }));
        render(<TableOfContents items={items} />);
        const summary = screen.getByText('More sections');
        fireEvent.click(summary);
        const link = screen.getByRole('link', { name: id });
        expect(link.getAttribute('href')).toBe('#' + id);
        expect(fireEvent.click(link)).toBe(true);
        expect(summary.closest('details')?.open).toBe(false);
        fireEvent.click(summary);
        expect(screen.getByRole('link', { name: 'four' })).toBeTruthy();
    });

    it('keeps the original contents open when the click is modified, secondary or cancelled', () => {
        const items = ['one', 'two', 'three', 'four'].map(id => ({ id, label: id }));
        render(<TableOfContents items={items} />);
        const summary = screen.getByText('More sections');
        fireEvent.click(summary);
        const link = screen.getByRole('link', { name: 'four' });
        for (const options of [{ ctrlKey: true }, { metaKey: true }, { altKey: true }, { shiftKey: true }, { button: 1 }]) {
            expect(fireEvent.click(link, options)).toBe(true);
            expect(summary.closest('details')?.open).toBe(true);
        }
        link.addEventListener('click', event => event.preventDefault(), { once: true });
        expect(fireEvent.click(link)).toBe(false);
        expect(summary.closest('details')?.open).toBe(true);
    });

    it('encodes a fragment ID without changing its visible label', () => {
        render(<TableOfContents items={[{ id: 'fees & costs', label: 'Fees and costs' }]} />);
        expect(screen.getByRole('link', { name: /Fees and costs/ }).getAttribute('href')).toBe('#fees%20%26%20costs');
    });

    it('uses shared measured target clearance and an explicit reduced-motion policy', () => {
        const css = readFileSync('src/index.css', 'utf8');
        expect(css).toContain('--site-header-height');
        expect(css).toMatch(/:where\(main\)\s+\[id\]\s*\{[^}]*scroll-margin-top:\s*var\(--site-anchor-offset\)/);
        expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*scroll-behavior:\s*auto/);
    });
});
