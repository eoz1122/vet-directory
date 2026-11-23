import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { MoreCitiesDropdown } from './MoreCitiesDropdown';

describe('MoreCitiesDropdown keyboard behavior', () => {
    afterEach(() => vi.restoreAllMocks());
    const openMenu = async () => {
        fireEvent.click(screen.getByRole('button', { name: 'More Cities...' }));
        const first = await screen.findByRole('option', { name: 'Aachen' });
        await waitFor(() => expect(document.activeElement).toBe(first));
        return first;
    };
    const setup = () => render(<><button>Before cities</button><MoreCitiesDropdown cities={['Aachen', 'Bonn']} selectedCity="All" onSelect={vi.fn()} /><button>After cities</button></>);

    it.each([false, true])('anchors native Tab progression back at the trigger (shift=%s)', async (shiftKey) => {
        setup();
        const first = await openMenu();
        const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true });
        fireEvent(first, event);
        expect(screen.queryByRole('listbox')).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'More Cities...' }));
        expect(event.defaultPrevented).toBe(false);
    });

    it.each(['resize', 'scroll'])('restores focus when %s removes a focused option', async (type) => {
        setup();
        await openMenu();
        fireEvent(window, new Event(type));
        expect(screen.queryByRole('listbox')).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'More Cities...' }));
    });

    it('restores focus after a non-focusable outside click without stealing outside control focus', async () => {
        setup();
        await openMenu();
        fireEvent.click(document.body);
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'More Cities...' }));
        await openMenu();
        const outside = screen.getByRole('button', { name: 'After cities' });
        outside.focus();
        fireEvent.click(outside);
        expect(screen.queryByRole('listbox')).toBeNull();
        expect(document.activeElement).toBe(outside);
    });

    it('does not close for scrolling inside the menu and keeps options out of native Tab order', async () => {
        setup();
        await openMenu();
        fireEvent.scroll(screen.getByRole('listbox'));
        expect(screen.getByRole('listbox')).toBeTruthy();
        for (const option of screen.getAllByRole('option')) expect(option.tabIndex).toBe(-1);
    });

    it('restores focus when an outside pointer click blurs the option before click fires', async () => {
        setup();
        const option = await openMenu();
        fireEvent.pointerDown(document.body);
        option.blur();
        expect(document.activeElement).toBe(document.body);
        fireEvent.click(document.body);
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'More Cities...' }));
    });

    it('opens the last option with ArrowUp and supports Home/End and selection restoration', async () => {
        const onSelect = vi.fn();
        render(<MoreCitiesDropdown cities={['Aachen', 'Bonn']} selectedCity="All" onSelect={onSelect} />);
        const trigger = screen.getByRole('button', { name: 'More Cities...' });
        fireEvent.keyDown(trigger, { key: 'ArrowUp' });
        const last = await screen.findByRole('option', { name: 'Bonn' });
        await waitFor(() => expect(document.activeElement).toBe(last));
        fireEvent.keyDown(last, { key: 'Home' });
        expect(document.activeElement).toBe(screen.getByRole('option', { name: 'Aachen' }));
        fireEvent.keyDown(document.activeElement!, { key: 'End' });
        expect(document.activeElement).toBe(last);
        fireEvent.click(last);
        expect(onSelect).toHaveBeenCalledExactlyOnceWith('Bonn');
        expect(document.activeElement).toBe(trigger);
        expect(screen.queryByRole('listbox')).toBeNull();
    });

    it('clamps and flips the portal near the right and bottom viewport edges', async () => {
        vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(390);
        vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(700);
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: 340, right: 390, top: 640, bottom: 684, width: 50, height: 44, x: 340, y: 640, toJSON: () => ({}) });
        setup();
        await openMenu();
        const menu = screen.getByRole('listbox');
        expect(parseFloat(menu.style.left)).toBeLessThanOrEqual(190);
        expect(parseFloat(menu.style.top)).toBeLessThan(640);
        expect(parseFloat(menu.style.maxHeight)).toBeGreaterThanOrEqual(44);
    });

    it('announces popup state and supports arrow and Escape navigation', async () => {
        const onSelect = vi.fn();
        render(
            <MoreCitiesDropdown
                cities={['Aachen', 'Bonn']}
                selectedCity="All"
                onSelect={onSelect}
            />,
        );

        const trigger = screen.getByRole('button', { name: 'More Cities...' });
        expect(trigger.className).toContain('min-h-11');
        expect(trigger.getAttribute('aria-haspopup')).toBe('listbox');
        expect(trigger.getAttribute('aria-expanded')).toBe('false');

        fireEvent.keyDown(trigger, { key: 'ArrowDown' });
        expect(trigger.getAttribute('aria-expanded')).toBe('true');

        const firstOption = await screen.findByRole('option', { name: 'Aachen' });
        const secondOption = screen.getByRole('option', { name: 'Bonn' });
        await waitFor(() => expect(document.activeElement).toBe(firstOption));

        fireEvent.keyDown(firstOption, { key: 'ArrowDown' });
        expect(document.activeElement).toBe(secondOption);

        fireEvent.keyDown(secondOption, { key: 'Escape' });
        expect(screen.queryByRole('listbox')).toBeNull();
        expect(document.activeElement).toBe(trigger);
    });
});
