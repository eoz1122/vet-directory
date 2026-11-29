import { NavLink, Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import './directory-design.css';

export function DirectoryMasthead({ guideArticle = false, directoryArea = false }: { guideArticle?: boolean; directoryArea?: boolean }) {
    return <header className="directory-mast">
        <div className="directory-frame">
            <Link to="/" className="directory-brand" aria-label="EnglishSpeakingVets home">
                <BrandLogo alt="" priority className="size-10" />
                <span>EnglishSpeaking<b>Vets</b></span>
            </Link>
            <nav aria-label="Main navigation">
                {directoryArea ? <Link to="/" aria-current="location">Directory</Link> : <NavLink to="/" end>Directory</NavLink>}
                {guideArticle
                    ? <Link to="/blog" aria-current="location">Guides</Link>
                    : <NavLink to="/blog">Guides</NavLink>}
                <NavLink to="/quality-promise">Our method</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>
        </div>
    </header>;
}
