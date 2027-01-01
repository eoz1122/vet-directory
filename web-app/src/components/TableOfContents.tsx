import type { MouseEvent } from 'react';

interface TocItem {
    id: string;
    label: string;
}

interface TableOfContentsProps {
    items: TocItem[];
    className?: string;
}

function closeSectionsOnJump(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // Let the browser jump with the same menu height it will see on reload.
    const more = event.currentTarget.closest('nav')?.querySelector('details');
    if (more) more.open = false;
}

function sectionLink(item: TocItem) {
    return <li key={item.id}><a href={'#' + encodeURIComponent(item.id)} onClick={closeSectionsOnJump}>{item.label}</a></li>;
}

export default function TableOfContents({ items, className = '' }: TableOfContentsProps) {
    if (!items.length) return null;

    return (
        <nav aria-label="Table of Contents" className={'guide-sections ' + className}>
            <p>On this page</p>
            <ul>{items.slice(0, 3).map(sectionLink)}</ul>
            {items.length > 3 && <details>
                <summary>More sections</summary>
                <ul>{items.slice(3).map(sectionLink)}</ul>
            </details>}
        </nav>
    );
}
