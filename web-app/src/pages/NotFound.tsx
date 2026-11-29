import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import InformationPage from '../components/InformationPage';

export default function NotFound() {
    return (
        <>
            <Helmet>
                <title>Page Not Found | EnglishSpeakingVets</title>
                <meta name="robots" content="noindex, follow" />
            </Helmet>
            <InformationPage title="Page not found" lead="This page doesn't exist or has moved." actions={<>
                <Link to="/" className="info-primary">Browse the directory</Link>
                <Link to="/blog">Read the guides</Link>
            </>} />
        </>
    );
}
