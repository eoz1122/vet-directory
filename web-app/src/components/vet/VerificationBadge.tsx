import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import type { Vet } from '../../types/vet';
import { getVerificationPresentation } from '../../utils/verifiedLabel';

interface VerificationBadgeProps {
    vet: Vet;
}

export function VerificationBadge({ vet }: VerificationBadgeProps) {
    const presentation = getVerificationPresentation(vet);
    const [interaction, setInteraction] = useState({ hovered: false, focused: false, pinned: false, dismissed: false });
    const isOpen = !interaction.dismissed && (interaction.hovered || interaction.focused || interaction.pinned);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const tooltipId = useId();

    const clearLeaveTimer = () => {
        if (leaveTimer.current !== null) clearTimeout(leaveTimer.current);
        leaveTimer.current = null;
    };
    const enter = () => {
        clearLeaveTimer();
        setInteraction((state) => ({ ...state, hovered: true }));
    };
    const leave = () => {
        clearLeaveTimer();
        // Allow the pointer to cross the small gap into the portalled explanation.
        leaveTimer.current = setTimeout(() => {
            setInteraction((state) => ({ ...state, hovered: false, dismissed: state.focused && state.dismissed }));
        }, 120);
    };

    useEffect(() => () => clearLeaveTimer(), []);

    useEffect(() => {
        if (!isOpen) return;
        const dismiss = () => setInteraction((state) => ({ ...state, pinned: false, dismissed: state.hovered || state.focused }));
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') dismiss();
        };
        const onPointerDown = (event: PointerEvent) => {
            const target = event.target as Node;
            if (!triggerRef.current?.contains(target) && !tooltipRef.current?.contains(target)) dismiss();
        };
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('pointerdown', onPointerDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('pointerdown', onPointerDown);
        };
    }, [isOpen]);

    useLayoutEffect(() => {
        if (!isOpen) return;
        const place = () => {
            const trigger = triggerRef.current;
            const tooltip = tooltipRef.current;
            if (!trigger || !tooltip) return;
            const anchor = trigger.getBoundingClientRect();
            const box = tooltip.getBoundingClientRect();
            const width = document.documentElement.clientWidth;
            const height = window.innerHeight;
            tooltip.style.left = `${Math.max(8, Math.min(anchor.right - box.width, width - box.width - 8))}px`;
            const above = anchor.top - box.height - 8;
            tooltip.style.top = `${Math.max(8, Math.min(above >= 8 ? above : anchor.bottom + 8, height - box.height - 8))}px`;
            tooltip.style.visibility = 'visible';
        };
        place();
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [isOpen]);

    return (
        <div className="relative z-20 shrink-0" onPointerLeave={leave}>
            <button
                ref={triggerRef}
                type="button"
                aria-label={`Verification evidence: ${presentation.title}`}
                aria-expanded={isOpen}
                aria-describedby={tooltipId}
                onClick={(event) => {
                    event.stopPropagation();
                    setInteraction((state) => state.pinned
                        ? { ...state, pinned: false, dismissed: true }
                        : { ...state, pinned: true, dismissed: false });
                }}
                onPointerEnter={(event) => { if (event.pointerType !== 'touch') enter(); }}
                onFocus={() => setInteraction((state) => ({ ...state, focused: true }))}
                onBlur={() => {
                    setInteraction((state) => ({ ...state, focused: false, pinned: false, dismissed: state.hovered && state.dismissed }));
                }}
                className={`min-h-11 max-w-[8.5rem] px-2 py-1 text-center text-[11px] leading-tight font-semibold rounded-lg border flex items-center justify-center gap-1.5 cursor-help focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    presentation.verified
                        ? 'bg-primary/5 text-primary border-primary/10'
                        : 'bg-white text-primary/80 border-primary/15'
                }`}
            >
                <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${presentation.verified ? 'bg-primary' : 'bg-primary/30'}`} />
                <span>{presentation.badge}</span>
            </button>
            {typeof document !== 'undefined' && createPortal(<div
                ref={tooltipRef}
                id={tooltipId}
                role="tooltip"
                hidden={!isOpen}
                style={{ position: 'fixed', maxWidth: 'calc(100vw - 16px)', maxHeight: 'calc(100dvh - 16px)', visibility: 'hidden' }}
                onPointerEnter={enter}
                onPointerLeave={leave}
                onClick={(event) => event.stopPropagation()}
                className="w-64 p-4 bg-primary text-secondary border border-white/10 rounded-xl shadow-xl z-[1100] overflow-y-auto overscroll-contain"
            >
                <p className="text-[11px] leading-relaxed font-medium text-secondary/90 normal-case tracking-normal">
                    <span className="font-bold text-on-dark-accent block mb-1 uppercase tracking-widest text-[9px]">
                        {presentation.title}
                    </span>
                    {presentation.description}
                </p>
            </div>, document.body)}
        </div>
    );
}
