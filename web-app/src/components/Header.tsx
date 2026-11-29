import { useLayoutEffect, useRef } from 'react';
import { DirectoryMasthead } from './DirectoryMasthead';

export default function Header() {
    const headerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const header = headerRef.current;
        if (!header) return;
        const root = document.documentElement;
        let ownedHeight = '';
        const measure = () => {
            ownedHeight = `${Math.ceil(header.getBoundingClientRect().height)}px`;
            root.style.setProperty('--site-header-height', ownedHeight);
        };
        measure();
        const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure);
        observer?.observe(header);
        window.addEventListener('resize', measure);
        return () => {
            observer?.disconnect();
            window.removeEventListener('resize', measure);
            if (root.style.getPropertyValue('--site-header-height') === ownedHeight) {
                root.style.removeProperty('--site-header-height');
            }
        };
    }, []);

    return <DirectoryMasthead stickyRef={headerRef} />;
}
