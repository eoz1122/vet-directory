/* @guide
{
    "url": "/blog/restricted-dog-laws-by-country",
    "title": "Restricted Dog Laws by Country: Germany, UK and US",
    "emoji": "🌍",
    "category": "Moving",
    "desc": "Compare German breed restrictions, the UK’s rules for banned types and US health and local checks. Choose a destination to find the official sources.",
    "topics": ["moving", "travel", "legal", "dog"],
    "order": 23
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleLayout from '../components/ArticleLayout';
import GuideFaq from '../components/GuideFaq';
import RestrictedDogLinks from '../components/RestrictedDogLinks';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import ArticleHeader from '../components/ArticleHeader';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = 'Restricted Dog Laws by Country | Germany, UK and US';
const ARTICLE_DESCRIPTION = 'Compare German import restrictions, UK dog types and US entry checks. Find the authority to ask about your destination and any stop on the way.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/blog/restricted-dog-laws-by-country';
const DATE_PUBLISHED = '2026-09-10';
const DATE_MODIFIED = '2026-12-31';

const GERMANY_IMPORT_LAW_URL = 'https://www.gesetze-im-internet.de/hundverbreinfg/__2.html';
const GERMANY_EXCEPTIONS_URL = 'https://www.gesetze-im-internet.de/hundverbreinfvo/__2.html';
const GERMANY_CUSTOMS_URL = 'https://www.zoll.de/DE/Privatpersonen/Reisen/Reisen-nach-Deutschland-aus-einem-nicht-eu-Staat/Einschraenkungen/Gefaehrliche-Hunde/regelungen_bundeslaender.html';
const UK_BANNED_DOGS_URL = 'https://www.gov.uk/control-dog-public/banned-dogs';
const UK_PET_ENTRY_URL = 'https://www.gov.uk/bring-pet-to-great-britain';
const NORTHERN_IRELAND_PET_ENTRY_URL = 'https://www.gov.uk/taking-your-pet-abroad/travelling-to-northern-ireland';
const CDC_DOG_ENTRY_URL = 'https://www.cdc.gov/importation/dogs/index.html';
const CDC_LAWS_URL = 'https://www.cdc.gov/importation/laws-regulations/index.html';
const USDA_GERMANY_URL = 'https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-germany';

const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const tableOfContents = [
    { id: 'quick-answer', label: '1. Where are you taking your dog?' },
    { id: 'start-with-destination', label: '2. Stopovers' },
    { id: 'germany', label: '3. Germany' },
    { id: 'united-kingdom', label: '4. UK' },
    { id: 'united-states', label: '5. United States' },
    { id: 'safe-workflow', label: '6. Check the return journey' },
];

const questions = [
    {
        question: 'Does the same breed name mean the same thing in each country?',
        answer: 'No. A breed recorded on a passport can be relevant in Germany. Great Britain also assesses appearance. For the US, check the exact destination as well as federal health rules.',
    },
    {
        question: 'Can I use a German temperament test in Great Britain?',
        answer: 'A German test result cannot serve as a British Certificate of Exemption. If the dog could be a banned type, ask the relevant authority before arranging entry.',
    },
    {
        question: 'Can I follow the Great Britain checklist for Belfast?',
        answer: 'Belfast is in Northern Ireland. Consult Northern Ireland’s banned-type guidance and check the pet travel rules for the specific route, including any onward trip into Ireland.',
    },
    {
        question: 'Does a US entry form cover the return to Germany?',
        answer: 'No. Check the German return conditions for your dog and the evidence of lawful keeping before leaving. Ask your vet which health records you will need for the return journey.',
    },
];

const destinations = {
    germany: {
        label: 'Germany',
        summary: 'Check federal import rules and the state where you will live.',
        links: [
            { href: GERMANY_IMPORT_LAW_URL, label: 'Germany federal import law' },
            { href: GERMANY_EXCEPTIONS_URL, label: 'Germany exceptions regulation' },
            { href: GERMANY_CUSTOMS_URL, label: 'German Customs state overview' },
            { href: USDA_GERMANY_URL, label: 'USDA travel from the US to Germany' },
        ],
    },
    'united-kingdom': {
        label: 'United Kingdom',
        summary: 'Great Britain looks at appearance. Check Northern Ireland separately.',
        links: [
            { href: UK_BANNED_DOGS_URL, label: 'UK banned-dog rules' },
            { href: UK_PET_ENTRY_URL, label: 'UK pet-entry steps' },
            { href: 'https://www.nidirect.gov.uk/articles/banned-breeds-dogs-northern-ireland', label: 'Banned dog types in Northern Ireland' },
            { href: NORTHERN_IRELAND_PET_ENTRY_URL, label: 'Northern Ireland pet travel guidance' },
        ],
    },
    'united-states': {
        label: 'United States',
        summary: 'Check CDC entry rules, then state and local restrictions.',
        links: [
            { href: CDC_DOG_ENTRY_URL, label: 'CDC dog-entry requirements' },
            { href: 'https://www.cdc.gov/importation/dogs/rabies-free-low-risk-countries.html', label: 'CDC checklist for low-risk and rabies-free countries' },
            { href: 'https://www.aphis.usda.gov/pet-travel/another-country-to-us-import/dogs', label: 'USDA dog import and state requirements' },
            { href: CDC_LAWS_URL, label: 'CDC import regulations' },
        ],
    },
};

function SourceLinks({ links }: { links: Array<{ href: string; label: string }> }) {
    return (
        <ul className="mt-3 text-sm">
            {links.map((link) => (
                <li key={link.href}>
                    <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center text-primary/80 underline underline-offset-4 hover:text-accent"
                    >
                        {link.label}
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default function RestrictedDogLawsByCountry() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta name="keywords" content="restricted dog laws by country, pit bull banned UK US Germany, dangerous dog import rules, moving with restricted dog" />
                <meta property="og:title" content={ARTICLE_TITLE} />
                <meta property="og:description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={ARTICLE_URL} />
                <link rel="canonical" href={ARTICLE_URL} />
                <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
            </Helmet>

            <ArticleLayout>
                        <ArticleHeader
                            eyebrow="Germany, the UK and the US"
                            title="Restricted Dog Laws by Country"
                            review="Country guidance checked 31 December 2026"
                        />

                        <p className="guide-note mb-4 text-base text-primary/85">
                            Choose where your dog will enter. Check the return trip separately.
                        </p>
                        <section id="quick-answer" aria-labelledby="destination-heading" className="scroll-mt-24 mb-6">
                            <h2 id="destination-heading" className="text-2xl font-bold mb-3">1. Where are you taking your dog?</h2>
                            <ul className="divide-y border-y border-primary/20 divide-primary/20">
                                {Object.entries(destinations).map(([id, country]) => (
                                    <li key={id}>
                                        <a href={'#' + id} className="block py-2" aria-label={country.label}>
                                            <span className="block font-bold underline underline-offset-4">{country.label}</span>
                                            <span className="block text-base mt-1 leading-snug">{country.summary}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                        <RestrictedDogLinks current="compare" />

                        <ArticleCover
                            image="restricted-dog-laws-bull-terrier-globe"
                            alt="A white bull terrier beside a desk globe."
                        />

                        <TableOfContents items={tableOfContents} />

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <section id="start-with-destination">
                                <h2 className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                    2. What happens at a stopover?
                                </h2>
                                <p>
                                    For a flight change, find out whether your dog stays in the international transit area or you must collect it and clear the border. Check both the planned transfer and what the airport would do after a cancellation.
                                </p>
                                <p>
                                    For a drive, list every country you cross. Ask each authority about your breed or cross and how long you can stay. An onward ticket alone cannot establish that an exception applies.
                                </p>
                            </section>

                            <section id="germany">
                                <h2 className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                    3. Germany: federal import law plus state keeping rules
                                </h2>
                                <p>
                                    A Staffordshire Bull Terrier illustrates why the two questions matter. Germany’s federal restriction covers this breed, even though Berlin’s own list for keeping a dog does not name it. Check entry before relying on a local answer.
                                </p>
                                <p>
                                    Use the <Link className="underline" to="/blog/breed-restrictions-germany">German eligibility guide</Link> for the four breeds, crosses, exceptions and state examples. If you already have a decision, follow the <Link className="underline" to="/blog/moving-to-germany-with-restricted-dog">steps before booking transport</Link>.
                                </p>
                                <div className="guide-comparison my-6 not-prose">
                                    <h3 className="font-bold text-primary text-xl mb-2">German sources</h3>
                                    <SourceLinks links={destinations.germany.links} />
                                </div>
                            </section>

                            <section id="united-kingdom">
                                <h2 className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                    4. Great Britain: banned types and exemption evidence
                                </h2>
                                <p>
                                    Great Britain lists banned dog types, including Pit Bull Terrier, Japanese Tosa, Dogo Argentino, Fila Brasileiro and XL Bully. The official test is based on what the dog looks like, not only the breed or name shown in a document.
                                </p>
                                <p>
                                    A banned dog needs an existing, valid Certificate of Exemption to enter Great Britain. Check the approved route and pet travel documents separately. Northern Ireland follows separate guidance on prohibited dogs and pet travel.
                                </p>
                                <div className="guide-comparison my-6 not-prose">
                                    <h3 className="font-bold text-primary text-xl mb-2">UK sources</h3>
                                    <SourceLinks links={destinations['united-kingdom'].links} />
                                </div>
                            </section>

                            <section id="united-states">
                                <h2 className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                    5. United States: health entry plus state and local checks
                                </h2>
                                <p>
                                    Start with the CDC health rules. List every country your dog has visited in the last six months and where it was vaccinated. If the dog has only been in rabies-free or low-risk countries, it must be at least six months old, appear healthy on arrival and have a readable microchip. Keep the CDC Dog Import Form receipt with your travel documentation.
                                </p>
                                <p>
                                    A federal health document does not tell you whether the dog can live at your address. Check the destination state or territory, then ask the city or county about state or local rules for that breed. Check housing and insurance terms separately.
                                </p>
                                <div className="guide-comparison my-6 not-prose">
                                    <h3 className="font-bold text-primary text-xl mb-2">US sources</h3>
                                    <SourceLinks links={destinations['united-states'].links} />
                                </div>
                            </section>

                            <section id="safe-workflow">
                                <h2 className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                    6. Check the return journey
                                </h2>
                                <p>
                                    For example, a dog travelling from Germany to the US and back has two border checks. Before leaving, ask what proves your dog can return to its German home after a temporary trip. Keep that evidence with the outbound paperwork.
                                </p>
                                <p className="mt-6">
                                    For a permanent move, start with the <Link className="underline decoration-accent/50 underline-offset-4" to="/blog/moving-to-germany-with-restricted-dog">Germany restricted-dog relocation checklist</Link>. For health documents, see the <Link className="underline decoration-accent/50 underline-offset-4" to="/blog/moving-to-germany-with-pet">Germany pet-entry guide</Link>.
                                </p>
                            </section>

                            <div className="guide-caution my-10 not-prose">
                                <h2 className="font-bold text-amber-950 text-xl mb-2">Before you pay</h2>
                                <p className="text-sm text-amber-950/80">This comparison gives general guidance. Confirm the rules for this dog with the relevant authorities, including those for your stops and return route, before buying non-refundable tickets.</p>
                            </div>
                        </div>
                        <GuideFaq items={questions} />
            </ArticleLayout>
        </div>
    );
}
