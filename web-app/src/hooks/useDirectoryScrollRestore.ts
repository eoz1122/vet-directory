import { useEffect, type RefObject } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Bounded, in-memory history offsets only. No query text or location data is stored.
const offsets = new Map<string, number>();

export function useDirectoryScrollRestore(container?: RefObject<HTMLElement | null>) {
    const { key } = useLocation();
    const navigation = useNavigationType();
    useEffect(() => {
        const node = container?.current;
        const target = node ?? window;
        const remember = () => {
            offsets.set(key, node ? node.scrollTop : window.scrollY);
            if (offsets.size > 100) offsets.delete(offsets.keys().next().value!);
        };
        const saved = navigation === 'POP' ? offsets.get(key) : undefined;
        if (node && saved === undefined) node.scrollTo({ top: 0, behavior: 'instant' });
        if (saved === undefined) remember();
        const frame = window.requestAnimationFrame(() => {
            if (saved === undefined) return;
            if (node) node.scrollTo({ top: saved, behavior: 'instant' });
            else window.scrollTo({ top: saved, behavior: 'instant' });
        });
        target.addEventListener('scroll', remember, { passive: true });
        return () => {
            window.cancelAnimationFrame(frame);
            target.removeEventListener('scroll', remember);
        };
    }, [key, navigation, container]);
}
