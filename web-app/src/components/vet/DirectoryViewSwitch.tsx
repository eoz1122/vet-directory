import { useLayoutEffect, useRef, type Ref, type RefObject } from 'react';

export type DirectoryView = 'list' | 'map';

interface Props {
    view: DirectoryView;
    onChange: (view: DirectoryView) => void;
    containerRef: Ref<HTMLDivElement>;
    focusRequest: RefObject<DirectoryView | null>;
    focusReady: boolean;
}

export default function DirectoryViewSwitch({ view, onChange, containerRef, focusRequest: focusRequestRef, focusReady }: Props) {
    const controls = useRef<Record<DirectoryView, HTMLButtonElement | null>>({ list: null, map: null });
    useLayoutEffect(() => {
        const requested = focusRequestRef.current;
        if (!requested) return;
        if (document.activeElement === document.body) controls.current[requested]?.focus({ preventScroll: true });
        // The loading fallback can reparent once more when the provider resolves.
        if (focusReady) focusRequestRef.current = null;
    }, [view, focusReady, focusRequestRef]);

    return (
        <div ref={containerRef} role="group" aria-label="Directory view"
            className="sticky top-0 z-30 flex gap-2 border-b border-primary/10 bg-secondary px-4 py-3 xl:hidden">
            {(['list', 'map'] as const).map(option => (
                <button key={option} type="button" aria-pressed={view === option}
                    ref={node => { controls.current[option] = node; }}
                    aria-controls={`directory-${option}-view`} onClick={() => onChange(option)}
                    className={`min-h-11 min-w-0 flex-1 rounded-xl border px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink ${
                        view === option ? 'border-primary bg-primary text-secondary' : 'border-primary/20 bg-white text-primary'
                    }`}>
                    {option === 'list' ? 'List' : 'Map'}
                </button>
            ))}
        </div>
    );
}
