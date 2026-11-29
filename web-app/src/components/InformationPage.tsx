import { Children, isValidElement, type ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import './information-pages.css';

interface SectionProps {
    id: string;
    title: string;
    shortTitle?: string;
    children: ReactNode;
}

export function InformationSection({ id, title, children }: SectionProps) {
    return <section id={id} className="info-section" aria-labelledby={id + '-title'}>
        <h2 id={id + '-title'}>{title}</h2>
        {children}
    </section>;
}

interface PageProps {
    title: ReactNode;
    lead?: ReactNode;
    media?: ReactNode;
    actions?: ReactNode;
    aside?: ReactNode;
    bodyLanguage?: string;
    footer?: boolean;
    children?: ReactNode;
}

export default function InformationPage({ title, lead, media, actions, aside, bodyLanguage, footer = true, children }: PageProps) {
    const links = Children.toArray(children).flatMap(child =>
        isValidElement<SectionProps>(child) && child.type === InformationSection
            ? [<a key={child.props.id} href={'#' + child.props.id}>{child.props.shortTitle ?? child.props.title}</a>]
            : [],
    );
    const contents = links.length > 1;
    return <div className="info-page">
        <Header />
        <main className="info-frame">
            <header className={'info-heading' + (media ? ' info-heading-media' : '')}>
                <div>
                    <h1>{title}</h1>
                    {lead && <p>{lead}</p>}
                    {actions && <div className="info-actions">{actions}</div>}
                </div>
                {media}
            </header>
            {contents && <details className="info-mobile-contents">
                <summary>On this page</summary>
                <nav className="info-contents" aria-label="Page sections" lang={bodyLanguage}>{links}</nav>
            </details>}
            {(children || aside) && <div className="info-grid">
                <div className="info-body" lang={bodyLanguage}>{children}</div>
                {contents ? <aside className="info-rail info-desktop-contents">
                    <h2>On this page</h2>
                    <nav className="info-contents" aria-label="Page sections" lang={bodyLanguage}>{links}</nav>
                </aside> : aside && <aside className="info-rail">{aside}</aside>}
            </div>}
        </main>
        {footer && <Footer />}
    </div>;
}
