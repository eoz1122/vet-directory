import { Link } from 'react-router-dom';

const guides = {
    rules: ['/blog/breed-restrictions-germany', 'Banned dog breeds in Germany'],
    move: ['/blog/moving-to-germany-with-restricted-dog', 'Moving to Germany with a restricted dog'],
    compare: ['/blog/restricted-dog-laws-by-country', 'Compare restricted-dog laws by country'],
};

export default function RestrictedDogLinks({ current }: { current: keyof typeof guides }) {
    const linkStyle = 'inline-flex min-h-11 items-center font-bold underline underline-offset-4';
    return (
        <nav aria-label="Related restricted-dog guides" className="not-prose flex flex-col items-start text-sm mb-6">
            {Object.entries(guides).map(([id, [path, title]]) => (
                id !== current && <Link key={id} className={linkStyle} to={path}>{title}</Link>
            ))}
            {current === 'rules' && (
                <Link className={linkStyle} to="/vets/berlin">Find an English-speaking vet in Berlin</Link>
            )}
        </nav>
    );
}
