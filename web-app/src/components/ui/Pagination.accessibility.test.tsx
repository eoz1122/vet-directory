import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

it('keeps the small page separator readable', () => {
    render(<Pagination currentPage={1} totalPages={3} onPageChange={vi.fn()} />);
    expect(screen.getByText('of').className).toContain('text-primary/70');
});

it('keeps both page controls at least 44px tall', () => {
    render(<Pagination currentPage={2} totalPages={5} onPageChange={vi.fn()} />);
    for (const button of screen.getAllByRole('button')) expect(button.className).toContain('min-h-11');
});
