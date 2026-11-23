import { useEffect, type RefObject } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Bounded, in-memory history offsets only. No query text or location data is stored.
const offsets = new Map<string, { document?: number; list?: number }>();

export function useDirectoryScrollRestore(container?: RefObject<HTMLElement | null> | HTMLElement | null, containerQuery?: string) {
    const { key } = useLocation();
    const navigation = useNavigationType();
    useEffect(() => {
        const media = containerQuery && window.matchMedia ? window.matchMedia(containerQuery) : null;
        let release = () => {};
        const bind = (restore: boolean) => {
            release();
            const committedNode = container && 'current' in container ? container.current : container;
            const node = !media || media.matches ? committedNode : null;
            const target = node ?? window;
            const mode = node ? 'list' : 'document';
            const saved = restore ? offsets.get(key)?.[mode] : undefined;
            const remember = () => {
                offsets.set(key, { ...offsets.get(key), [mode]: node ? node.scrollTop : window.scrollY });
                if (offsets.size > 100) offsets.delete(offsets.keys().next().value!);
            };
            if (node && saved === undefined) node.scrollTo({ top: 0, behavior: 'instant' });
            if (saved === undefined) remember();
            const frame = window.requestAnimationFrame(() => {
                if (saved === undefined) return;
                if (node) node.scrollTo({ top: saved, behavior: 'instant' });
                else window.scrollTo({ top: saved, behavior: 'instant' });
            });
            target.addEventListener('scroll', remember, { passive: true });
            release = () => {
                window.cancelAnimationFrame(frame);
                target.removeEventListener('scroll', remember);
            };
        };
        const change = () => bind(true);
        bind(navigation === 'POP');
        media?.addEventListener('change', change);
        return () => {
            release();
            media?.removeEventListener('change', change);
        };
    }, [key, navigation, container, containerQuery]);
}
