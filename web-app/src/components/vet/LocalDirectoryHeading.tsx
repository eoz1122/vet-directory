import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import './local-directory.css';

interface LocalDirectoryHeadingProps {
    title: string;
    city: string;
    district?: string;
    cityPath?: string;
    children: ReactNode;
}

export function LocalDirectoryHeading({ title, city, district, cityPath, children }: LocalDirectoryHeadingProps) {
    return <header className="local-heading">
        <nav className="local-crumbs" aria-label="Breadcrumb">
            <Link to="/">Directory</Link><span aria-hidden="true">/</span>
            {cityPath ? <Link to={cityPath}>{city}</Link> : <span aria-current="page">{city}</span>}
            {district && <><span aria-hidden="true">/</span><span aria-current="page">{district}</span></>}
        </nav>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
    </header>;
}
