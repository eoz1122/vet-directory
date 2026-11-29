import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import BlogSidebar, { type GuideResourcesProps } from './BlogSidebar';
import { DirectoryMasthead } from './DirectoryMasthead';
import Footer from './Footer';
import RelatedPosts from './RelatedPosts';
import './guide-patterns.css';
import './guide-articles.css';

interface ArticleLayoutProps extends GuideResourcesProps {
    children: ReactNode;
}

export default function ArticleLayout({ children, sourcesId, references }: ArticleLayoutProps) {
    const { pathname } = useLocation();
    const articlePath = pathname.toLowerCase().replace(/\/+$/, '');

    return (
        <div className="guide-page min-h-screen bg-white font-sans text-primary">
            <DirectoryMasthead guideArticle />
            <main className="cost-frame cost-grid">
                <article className="guide-article min-w-0">
                    {children}
                    <RelatedPosts currentPath={articlePath} />
                </article>
                <BlogSidebar sourcesId={sourcesId} references={references} />
            </main>
            <Footer />
        </div>
    );
}
