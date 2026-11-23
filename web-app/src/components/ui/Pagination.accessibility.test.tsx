import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

it('keeps both page controls at least 44px tall', () => {
    render(<Pagination currentPage={2} totalPages={5} onPageChange={vi.fn()} />);
    for (const button of screen.getAllByRole('button')) expect(button.className).toContain('min-h-11');
});
