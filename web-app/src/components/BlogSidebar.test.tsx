import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import BlogSidebar from './BlogSidebar';

describe('guide resource links', () => {
    it('points a featured article back to its actual section in the catalogue', () => {
        render(<MemoryRouter initialEntries={['/blog/pet-friendly-apartments-germany']}>
            <BlogSidebar />
        </MemoryRouter>);
        const rail = screen.getByRole('complementary', { name: 'Guide resources' });
        expect(within(rail).getByRole('link', { name: 'Start here' }).getAttribute('href')).toBe('/blog#start-here');
    });
});
