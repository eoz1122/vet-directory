import { Link, useLocation } from 'react-router-dom';
import { guideTopic } from '../content/guideTopics';

export interface GuideResourcesProps {
    sourcesId?: string;
    references?: ReadonlyArray<{ href: string; name: string }>;
}

export default function BlogSidebar({ sourcesId, references = [] }: GuideResourcesProps) {
    const { pathname } = useLocation();
    const topic = guideTopic(pathname);
    const railTitle = sourcesId || references.length ? 'Sources for this guide' : 'Guide resources';

    return (
        <aside className="cost-sources guide-rail" aria-label={railTitle}>
            <h2>{railTitle}</h2>
            {(sourcesId || references.length > 0) && <ul>
                {references.map(ref => <li key={ref.href}><a href={ref.href}>{ref.name}</a></li>)}
                {sourcesId && <li><a href={'#' + encodeURIComponent(sourcesId)}>All sources used in this guide</a></li>}
            </ul>}
            <nav aria-label="Browse guides">
                <ul>
                    {topic && <li><Link to={'/blog#' + topic.id}>{topic.title}</Link></li>}
                    <li><Link to="/blog">Browse all guides</Link></li>
                </ul>
            </nav>
        </aside>
    );
}
