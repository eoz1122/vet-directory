import type { Ref, RefObject } from 'react';

export type DirectoryView = 'list' | 'map';

interface Props {
    view: DirectoryView;
    onChange: (view: DirectoryView) => void;
    containerRef: Ref<HTMLDivElement>;
    focusRequest: RefObject<DirectoryView | null>;
}

export default function DirectoryViewSwitch({ view, onChange, containerRef, focusRequest }: Props) {
    return (
        <div ref={containerRef} role="group" aria-label="Directory view"
            className="sticky top-0 z-30 flex gap-2 border-b border-primary/10 bg-secondary px-4 py-3 xl:hidden">
            {(['list', 'map'] as const).map(option => (
                <button key={option} type="button" aria-pressed={view === option}
                    ref={node => {
                        if (node && focusRequest.current === option && document.activeElement === document.body) {
                            node.focus({ preventScroll: true });
                        }
                    }}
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
