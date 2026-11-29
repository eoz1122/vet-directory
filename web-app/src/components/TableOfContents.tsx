interface TocItem {
    id: string;
    label: string;
}

interface TableOfContentsProps {
    items: TocItem[];
    className?: string;
}

function sectionLink(item: TocItem) {
    return <li key={item.id}><a href={'#' + encodeURIComponent(item.id)}>{item.label}</a></li>;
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
