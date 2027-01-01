import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const directoryStyles = readFileSync('src/components/directory-design.css', 'utf8');
const localStyles = readFileSync('src/components/vet/local-directory.css', 'utf8');

describe('native directory dropdowns', () => {
    // WebKit can shrink a native select to 21px when it only has a minimum height.
    it.each([
        ['directory-fields', 'city'],
        ['directory-fields', 'evidence'],
        ['local-directory', 'evidence'],
    ])('sets an explicit height on %s / %s', (layout, field) => {
        render(
            <div className={layout}>
                <style>{directoryStyles + localStyles}</style>
                <form role="search">
                    <select data-directory-field={field} aria-label={field}>
                        <option>All</option>
                    </select>
                </form>
            </div>,
        );
        const select = screen.getByRole('combobox', { name: field });
        expect(getComputedStyle(select).height).toBe('44px');
    });
});
