import { useState, useRef, useEffect, useId, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';

interface Props {
    cities: string[];
    selectedCity: string;
    onSelect: (city: string) => void;
}

/**
 * Portalled city listbox with native Tab progression anchored at its trigger.
 */
export function MoreCitiesDropdown({ cities, selectedCity, onSelect }: Props) {
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
    const btnRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const listboxId = useId();
    const initialFocus = useRef<'first' | 'last'>('first');

    const place = () => {
        const r = btnRef.current?.getBoundingClientRect();
        if (!r) return;
        const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
        const viewportHeight = window.innerHeight;
        const width = Math.min(192, Math.max(0, viewportWidth - 16));
        const below = Math.max(0, viewportHeight - r.bottom - 16);
        const above = Math.max(0, r.top - 16);
        const desiredHeight = Math.min(256, cities.length * 44);
        const flip = below < desiredHeight && above > below;
        const maxHeight = Math.min(256, flip ? above : below);
        setPos({
            left: Math.max(8, Math.min(r.left, viewportWidth - width - 8)),
            top: flip ? Math.max(8, r.top - maxHeight - 8) : r.bottom + 8,
            width,
            maxHeight,
        });
    };

    const toggle = (e: MouseEvent) => {
        e.stopPropagation();
        if (!open) {
            initialFocus.current = 'first';
            place();
        }
        setOpen((o) => !o);
    };

    const closeAndRestoreFocus = () => {
        btnRef.current?.focus({ preventScroll: true });
        setOpen(false);
    };

    const openFromKeyboard = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'Escape' && open) {
            event.preventDefault();
            closeAndRestoreFocus();
            return;
        }
        if (event.key === 'Tab' && open) {
            setOpen(false);
            return;
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        initialFocus.current = event.key === 'ArrowUp' ? 'last' : 'first';
        if (!open) place();
        setOpen(true);
    };

    const focusOption = (option: HTMLElement | undefined) => {
        option?.focus({ preventScroll: true });
        option?.scrollIntoView?.({ block: 'nearest' });
    };

    const handleListboxKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const options = Array.from(
            menuRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [],
        );
        if (options.length === 0) return;

        const currentIndex = Math.max(0, options.indexOf(document.activeElement as HTMLElement));
        if (event.key === 'Escape') {
            event.preventDefault();
            closeAndRestoreFocus();
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            focusOption(options[(currentIndex + 1) % options.length]);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            focusOption(options[(currentIndex - 1 + options.length) % options.length]);
        } else if (event.key === 'Home') {
            event.preventDefault();
            focusOption(options[0]);
        } else if (event.key === 'End') {
            event.preventDefault();
            focusOption(options[options.length - 1]);
        } else if (event.key === 'Tab') {
            // Leave the default Tab action intact, starting at the trigger's DOM position.
            closeAndRestoreFocus();
        }
    };

    useEffect(() => {
        if (!open) return;
        let outsidePointerStartedInMenu = false;
        const onPointerDown = (event: PointerEvent) => {
            const target = event.target;
            if (target instanceof Node && (menuRef.current?.contains(target) || btnRef.current?.contains(target))) return;
            outsidePointerStartedInMenu = Boolean(menuRef.current?.contains(document.activeElement));
        };
        const close = () => {
            if (menuRef.current?.contains(document.activeElement)
                || (outsidePointerStartedInMenu && document.activeElement === document.body)) {
                btnRef.current?.focus({ preventScroll: true });
            }
            outsidePointerStartedInMenu = false;
            setOpen(false);
        };
        const onScroll = (e: Event) => {
            // Don't close when scrolling INSIDE the menu; only on page/panel scroll.
            const t = e.target;
            if (t instanceof Node && menuRef.current?.contains(t)) return;
            close();
        };
        window.addEventListener('click', close);
        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('resize', close);
        window.addEventListener('scroll', onScroll, true);
        return () => {
            window.removeEventListener('click', close);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('resize', close);
            window.removeEventListener('scroll', onScroll, true);
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const frame = window.requestAnimationFrame(() => {
            const options = menuRef.current?.querySelectorAll<HTMLElement>('[role="option"]');
            if (!options?.length) return;
            focusOption(options[initialFocus.current === 'last' ? options.length - 1 : 0]);
        });
        return () => window.cancelAnimationFrame(frame);
    }, [open]);

    return (
        <div className="relative inline-block">
            <button
                ref={btnRef}
                type="button"
                onClick={toggle}
                onKeyDown={openFromKeyboard}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listboxId}
                className="appearance-none min-h-11 px-4 py-2 pr-8 rounded-xl text-xs font-bold transition-all duration-200 border shadow-sm cursor-pointer bg-white border-primary/5 text-primary/80 hover:border-primary/20 hover:text-primary hover:bg-white/80 active:scale-90 flex items-center"
            >
                More Cities...
                <svg className={`w-3 h-3 ml-2 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
            </button>

            {open && pos && createPortal(
                <div
                    ref={menuRef}
                    id={listboxId}
                    role="listbox"
                    aria-label="More cities"
                    style={{ position: 'fixed', ...pos }}
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={handleListboxKeyDown}
                    className="bg-white rounded-xl shadow-xl border border-primary/10 overflow-y-auto overscroll-contain z-[1000] custom-scrollbar"
                >
                    {cities.map((city) => (
                        <button
                            key={city}
                            type="button"
                            role="option"
                            tabIndex={-1}
                            aria-selected={selectedCity === city}
                            onClick={() => { closeAndRestoreFocus(); onSelect(city); }}
                            className={`w-full min-h-11 block px-4 py-2 text-xs font-bold text-left transition-colors ${selectedCity === city
                                ? 'bg-primary/10 text-primary'
                                : 'text-primary/70 hover:bg-primary/5 hover:text-primary'
                                }`}
                        >
                            {city}
                        </button>
                    ))}
                </div>,
                document.body,
            )}
        </div>
    );
}
