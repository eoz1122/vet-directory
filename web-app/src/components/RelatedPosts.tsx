import { Link } from 'react-router-dom';
import { GUIDE_CATALOG } from '../content/guideCatalog';
import { pickRelated } from './relatedSelection';
import './related-guides.css';

interface RelatedPostsProps {
    currentPath: string;
}

export default function RelatedPosts({ currentPath }: RelatedPostsProps) {
    const displayPosts = pickRelated(GUIDE_CATALOG, currentPath, 4);
    if (!displayPosts.length) return null;

    return (
        <nav id="related-guides" className="related-guides" aria-labelledby="related-guides-title">
            <h2 id="related-guides-title">More guides for expats</h2>
            <ul>
                {displayPosts.map(post => (
                    <li key={post.url}>
                        <Link to={post.url} aria-label={post.title} className="block">
                            <span className="related-guide-title">{post.title}</span>
                            <p>{post.desc}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
