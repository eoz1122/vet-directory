import { reviewedVisitor } from '../../../tests/reviewedVisitor';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Vet } from '../../types/vet';
import { VerificationBadge } from './VerificationBadge';

const vet: Vet = {
    id: 'badge-test',
    practice_name: 'Badge Test Clinic',
    city: 'Berlin',
    district: 'Mitte',
    address: 'Example Street 1, Berlin',
    coordinates: { lat: 52.52, lng: 13.405 },
    contact: { website: null, phone: null, google_maps: null },
    verification: {
        status: 'Verified',
        last_scanned: '2026-07-01',
        english_signals: ['Community confirmation'],
        ...reviewedVisitor,
    },
    community_status: 'Verified',
};

describe('VerificationBadge accessibility', () => {
    afterEach(() => vi.useRealTimers());
    const triggerFor = () => screen.getByRole('button', { name: 'Verification evidence: Community Confirmed' });

    it('uses controlled visibility without CSS hover/focus overrides', () => {
        vi.useFakeTimers();
        render(<VerificationBadge vet={vet} />);
        const tooltip = document.getElementById(triggerFor().getAttribute('aria-describedby')!)!;
        expect(tooltip.className).not.toMatch(/group-hover|group-focus|pointer-events-none/);
        expect(tooltip.hidden).toBe(true);
        fireEvent.pointerEnter(triggerFor(), { pointerType: 'mouse' });
        expect(tooltip.hidden).toBe(false);
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(tooltip.hidden).toBe(true);
        fireEvent.pointerEnter(triggerFor(), { pointerType: 'mouse' });
        expect(tooltip.hidden).toBe(true);
        fireEvent.pointerLeave(triggerFor().parentElement!, { pointerType: 'mouse' });
        act(() => vi.advanceTimersByTime(130));
        fireEvent.pointerEnter(triggerFor(), { pointerType: 'mouse' });
        expect(tooltip.hidden).toBe(false);
    });

    it('keeps Escape dismissed while focus remains, then resets after blur', () => {
        render(<><VerificationBadge vet={vet} /><button>Next action</button></>);
        const trigger = triggerFor();
        act(() => trigger.focus());
        expect(trigger.getAttribute('aria-expanded')).toBe('true');
        fireEvent.keyDown(trigger, { key: 'Escape' });
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
        expect(document.activeElement).toBe(trigger);
        act(() => screen.getByRole('button', { name: 'Next action' }).focus());
        act(() => trigger.focus());
        expect(trigger.getAttribute('aria-expanded')).toBe('true');
    });

    it('keeps the explanation open over its content and closes when the pointer leaves', () => {
        vi.useFakeTimers();
        render(<VerificationBadge vet={vet} />);
        fireEvent.pointerEnter(triggerFor(), { pointerType: 'mouse' });
        const tooltip = screen.getByRole('tooltip');
        fireEvent.pointerEnter(tooltip, { pointerType: 'mouse' });
        expect(triggerFor().getAttribute('aria-expanded')).toBe('true');
        expect(tooltip.className).not.toContain('pointer-events-none');
        fireEvent.pointerLeave(triggerFor().parentElement!, { pointerType: 'mouse' });
        act(() => vi.advanceTimersByTime(130));
        expect(triggerFor().getAttribute('aria-expanded')).toBe('false');
    });

    it('cancels the leave grace period when the pointer reaches the tooltip', () => {
        vi.useFakeTimers();
        render(<VerificationBadge vet={vet} />);
        fireEvent.pointerEnter(triggerFor());
        const tooltip = screen.getByRole('tooltip');
        fireEvent.pointerLeave(triggerFor().parentElement!);
        fireEvent.pointerEnter(tooltip);
        act(() => vi.advanceTimersByTime(200));
        expect(triggerFor().getAttribute('aria-expanded')).toBe('true');
        fireEvent.pointerLeave(tooltip);
        act(() => vi.advanceTimersByTime(200));
        expect(triggerFor().getAttribute('aria-expanded')).toBe('false');
    });

    it('cleans up pending pointer timers on unmount', () => {
        vi.useFakeTimers();
        const { unmount } = render(<VerificationBadge vet={vet} />);
        fireEvent.pointerEnter(triggerFor());
        fireEvent.pointerLeave(triggerFor().parentElement!);
        expect(vi.getTimerCount()).toBe(1);
        unmount();
        expect(vi.getTimerCount()).toBe(0);
    });

    it('toggles through clicks without focus immediately reopening a dismissed tooltip', () => {
        render(<VerificationBadge vet={vet} />);
        const trigger = triggerFor();
        act(() => trigger.focus());
        fireEvent.click(trigger);
        expect(trigger.getAttribute('aria-expanded')).toBe('true');
        fireEvent.click(trigger);
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
        fireEvent.click(trigger);
        expect(trigger.getAttribute('aria-expanded')).toBe('true');
        fireEvent.pointerDown(document.body);
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
    });

    it('bounds tooltip placement within a narrow viewport', () => {
        render(<VerificationBadge vet={vet} />);
        fireEvent.click(triggerFor());
        const tooltip = screen.getByRole('tooltip');
        expect(tooltip.style.position).toBe('fixed');
        expect(tooltip.style.maxWidth).toBe('calc(100vw - 16px)');
        expect(tooltip.style.maxHeight).toBe('calc(100dvh - 16px)');
    });

    it('exposes its explanation through a keyboard and touch operable button', () => {
        render(<VerificationBadge vet={vet} />);

        const trigger = screen.getByRole('button', {
            name: 'Verification evidence: Community Confirmed',
        });
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
        expect(trigger.className).toContain('min-h-11');

        fireEvent.click(trigger);

        expect(trigger.getAttribute('aria-expanded')).toBe('true');
        expect(screen.getByRole('tooltip').textContent).toContain(
            'Community members have confirmed English availability.',
        );
    });
});
