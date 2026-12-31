/* @guide
{
    "url": "/blog/german-dog-etiquette-rules",
    "title": "German Dog Etiquette and Useful Phrases",
    "emoji": "🐕",
    "category": "Living",
    "desc": "How to greet dogs politely, read local leash signs, compare Berlin, Hamburg and Lower Saxony rules, and ask before entering venues.",
    "topics": ["dog", "living", "legal", "language"],
    "order": 44
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PhraseList from '../components/PhraseList';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = 'German Dog Etiquette: Leash Rules & Phrases';
const ARTICLE_DESCRIPTION = "Learn how to ask 'Can I pet your dog?' in German, plus current leash, off-leash, certificate, waste and venue rules for dog owners in Germany.";
const ARTICLE_URL = 'https://englishspeakinggermany.online/blog/german-dog-etiquette-rules';
const DATE_PUBLISHED = '2025-01-01';
const DATE_MODIFIED = '2026-12-31';

const FEDERAL_WELFARE_URL = 'https://www.gesetze-im-internet.de/tierschhuv/__2.html';
const BERLIN_DOG_LAW_URL = 'https://www.berlin.de/sen/verbraucherschutz/aufgaben/hundehaltung/artikel.1485419.php';
const HAMBURG_LEASH_URL = 'https://www.hamburg.de/politik-und-verwaltung/behoerden/bjv/themen/verbraucherschutz/tiere/hundegesetz/anleinpflicht-89206';
const LOWER_SAXONY_DOG_LAW_URL = 'https://www.ml.niedersachsen.de/startseite/themen/tiergesundheit_tierschutz/tierschutz_allgemein/informationen-zum-hundegesetz-93854.html';

const ARTICLE_SCHEMA = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const TABLE_OF_CONTENTS = [
    { id: 'quick-phrase', label: '1. How to Ask Before Petting' },
    { id: 'law-map', label: '2. Which Dog Rules Apply?' },
    { id: 'local-examples', label: '3. Berlin, Hamburg and Lower Saxony' },
    { id: 'outside', label: '4. Walks and Off-Leash Etiquette' },
    { id: 'venues', label: '5. Shops, Cafes and Transport' },
    { id: 'phrases', label: '6. Useful German Phrases' },
    { id: 'welfare', label: '7. Federal Welfare Baseline' },
    { id: 'checklist', label: '8. Before You Go Out' },
];

const LOCAL_RULE_EXAMPLES = [
    {
        place: 'Berlin',
        summary: 'Berlin has a general citywide leash duty, with defined exceptions and a possible exemption based on recognized competence. Even an exempt dog must remain leashed in several places, including public transport, shops and offices, events, and protected green areas.',
        sourceLabel: 'Official Berlin dog-law FAQ',
        sourceUrl: BERLIN_DOG_LAW_URL,
    },
    {
        place: 'Hamburg',
        summary: 'Hamburg also has a general leash duty. Dogs may run without a leash in designated exercise zones, or under the conditions of an individual exemption. Separate restrictions apply in parks, busy places, markets, festivals and other signed areas.',
        sourceLabel: 'Official Hamburg leash guidance',
        sourceUrl: HAMBURG_LEASH_URL,
    },
    {
        place: 'Lower Saxony',
        summary: 'Lower Saxony uses a different model. First-time dog owners who are not otherwise exempt generally need a competence certificate, with the theory test before taking on the dog and the practical test during the first year.',
        sourceLabel: 'Official Lower Saxony dog-law guidance',
        sourceUrl: LOWER_SAXONY_DOG_LAW_URL,
    },
];

const ASK_TO_PET = 'Darf ich Ihren Hund streicheln?';
const GERMAN_PHRASES = [
    {
        german: ASK_TO_PET,
        english: 'May I pet your dog? Use this polite form with someone you do not know.',
    },
    {
        german: 'Darf ich deinen Hund streicheln?',
        english: 'May I pet your dog? Use this informal form when you are already on first-name terms.',
    },
    {
        german: 'Dürfen die Hunde sich begrüßen?',
        english: 'May the dogs greet each other?',
    },
    {
        german: 'Bitte halten Sie Abstand.',
        english: 'Please keep your distance.',
    },
    {
        german: 'Mein Hund braucht Platz.',
        english: 'My dog needs space.',
    },
    {
        german: 'Könnten Sie Ihren Hund bitte anleinen?',
        english: 'Could you put your dog on a lead, please?',
    },
    {
        german: 'Ist hier Leinenpflicht?',
        english: 'Is a leash required here?',
    },
    {
        german: 'Dürfen Hunde hier rein?',
        english: 'Are dogs allowed inside?',
    },
    {
        german: 'Bitte nicht anfassen.',
        english: 'Please do not touch.',
    },
];

const BEFORE_YOU_GO = [
    'Check the current rule for the exact place, not only the federal state.',
    'Read signs at park entrances, forests, beaches, playgrounds and public buildings.',
    'Check the transport operator before travelling. Ticket, leash, muzzle and carrier rules differ.',
    'Carry waste bags and remove your dog’s waste. Local enforcement and penalties vary.',
    'Keep liability, registration and competence documents available where your local rules require them.',
    'Check federal import restrictions and the destination state’s keeping rules for your dog’s breed.',
];

export default function GermanDogEtiquette() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:title" content={ARTICLE_TITLE} />
                <meta property="og:description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={ARTICLE_URL} />
                <link rel="canonical" href={ARTICLE_URL} />
                <script type="application/ld+json">{JSON.stringify(ARTICLE_SCHEMA)}</script>
            </Helmet>

            <ArticleLayout>
                        <span className="text-accent-ink font-bold tracking-wider text-sm uppercase">
                            Living in Germany Guide
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mt-2 mb-6 leading-tight">
                            German Dog Etiquette: Leash Rules and Useful Phrases
                        </h1>
                        <p className="text-sm text-primary/60 mb-10">Rules reviewed 24 July 2026. Phrases and travel links updated 31 December 2026.</p>

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <p className="guide-note text-xl">
                                Ask the owner before you reach for a dog. If you’re out with your own dog, you can say no to a greeting, even when the other dog is friendly.
                            </p>

                            <h2 id="quick-phrase" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                1. How to Ask “Can I Pet Your Dog?” in German
                            </h2>
                            <div className="guide-entry not-prose">
                                <PhraseList pairs={[
                                    [ASK_TO_PET, 'May I pet your dog?'],
                                    ['Bitte nicht, mein Hund braucht Abstand.', 'Please don’t. My dog needs space.'],
                                ]} />
                            </div>
                            <p>
                                Use <em lang="de">Ihren</em> with someone you don’t know. Wait for a clear yes, then let the dog approach you. If the dog turns away or moves behind the owner, give them space.
                            </p>

                            <ArticleCover
                                image="dog-etiquette-sheltie-lead"
                                alt="A tricolour Sheltie beside a coiled blue lead."
                            />

                            <TableOfContents className="not-prose" items={TABLE_OF_CONTENTS} />

                            <h2 id="law-map" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                2. Which Dog Rules Apply?
                            </h2>
                            <p>Germany does not have one nationwide public-space leash rule. Check the rules for the street, park or forest where you’re walking.</p>
                            <p>
                                Start with the federal welfare baseline, then check the law of the federal state,
                                the municipality or district, and the rule for the specific place. A forest,
                                city park, train platform, beach and restaurant can each have a different answer.
                            </p>
                            <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                                {[
                                    ['Federal', 'Welfare and husbandry requirements'],
                                    ['State', 'Leash, competence, registration and dangerous-dog rules'],
                                    ['Municipality', 'Parks, seasonal protection, waste and local restrictions'],
                                    ['Place or operator', 'Signs, transport conditions and venue policy'],
                                ].map(([level, scope]) => (
                                    <div key={level} className="guide-entry">
                                        <p className="font-bold text-primary">{level}</p>
                                        <p className="mt-1 text-sm text-primary/70">{scope}</p>
                                    </div>
                                ))}
                            </div>
                            <p>
                                There is no reliable nationwide fine table. The offence, location, circumstances
                                and responsible authority matter, so a generic amount can mislead.
                            </p>

                            <h2 id="local-examples" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                3. Three Different Local Systems
                            </h2>
                            <div className="not-prose space-y-5">
                                {LOCAL_RULE_EXAMPLES.map((example) => (
                                    <section key={example.place} className="guide-entry">
                                        <h3 className="text-xl font-bold text-primary">{example.place}</h3>
                                        <p className="mt-2 text-primary/75">{example.summary}</p>
                                        <a
                                            href={example.sourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-11 items-center mt-3 text-accent-ink font-bold underline underline-offset-4"
                                        >
                                            {example.sourceLabel}
                                        </a>
                                    </section>
                                ))}
                            </div>
                            <p>
                                In Berlin, check the <Link to="/blog/best-dog-parks-berlin#parks">dog runs and park maps by neighbourhood</Link> before you let your dog off the lead. Rules can differ for dogs officially classed as dangerous.
                            </p>

                            <h2 id="outside" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                4. Walks and Off-Leash Etiquette
                            </h2>
                            <ul>
                                <li>Use off-leash areas only where the signs or official map allow it.</li>
                                <li>Do not let your dog approach another dog or person without consent.</li>
                                <li>Recall and leash your dog when you see an on-leash dog, wildlife, livestock or a narrow path.</li>
                                <li>Do not block gates, paths, entrances or cycle lanes while dogs greet.</li>
                                <li>Carry waste bags and remove waste even when no bin is immediately available.</li>
                            </ul>
                            <div className="guide-caution not-prose my-6">
                                <p className="font-bold text-amber-900">Seasonal wildlife rules are local</p>
                                <p className="mt-1 text-sm text-amber-900">
                                    Germany does not have one nationwide 1 April to 15 July leash season.
                                    Check the current forestry, nature-protection or municipal rule for the exact area.
                                </p>
                            </div>

                            <h2 id="venues" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                5. Shops, Cafes, Restaurants and Transport
                            </h2>
                            <p>
                                Unless an applicable rule already prohibits entry, the venue decides whether pet
                                dogs may enter. No sign is not the same as permission. Ask before walking in, keep
                                your dog out of aisles and service routes, and leave if staff asks.
                            </p>
                            <p>
                                Taking a train, tram or bus? Check the operator’s rules for a carrier, lead or muzzle and whether your ticket covers your dog. If you change networks, check both legs.
                            </p>
                            <p>
                                Dog tickets and boarding rules in{' '}
                                <Link to="/blog/public-transport-with-dogs-berlin">Berlin</Link>,{' '}
                                <Link to="/blog/public-transport-with-dogs-cologne">Cologne</Link>,{' '}
                                <Link to="/blog/public-transport-with-dogs-frankfurt">Frankfurt</Link>,{' '}
                                <Link to="/blog/public-transport-with-dogs-hamburg">Hamburg</Link>,{' '}
                                <Link to="/blog/public-transport-with-dogs-munich">Munich</Link> and{' '}
                                <Link to="/blog/public-transport-with-dogs-stuttgart">Stuttgart</Link>.
                            </p>

                            <h2 id="phrases" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                6. Useful German Dog Phrases
                            </h2>
                            <div className="guide-table not-prose overflow-x-auto my-6">
                                <table>
                                    <caption>What to say when you meet another dog</caption>
                                    <thead>
                                        <tr>
                                            <th scope="col">German</th>
                                            <th scope="col">Meaning and use</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {GERMAN_PHRASES.map((phrase) => (
                                            <tr key={phrase.german}>
                                                <th scope="row" lang="de">{phrase.german}</th>
                                                <td>{phrase.english}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <h2 id="welfare" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                7. The Federal Welfare Baseline
                            </h2>
                            <p>
                                The federal Dog Welfare Ordinance requires sufficient outdoor exercise, contact
                                with a caregiver several times daily for an adequate duration, and regular contact
                                with other dogs unless health or incompatibility makes that unsafe. Exercise and
                                social contact must be adapted to the dog’s breed, age and health. The law does not
                                set one universal daily walk duration for every dog.
                            </p>
                            <a
                                href={FEDERAL_WELFARE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="not-prose inline-flex min-h-11 items-center text-accent-ink font-bold underline underline-offset-4"
                            >
                                Federal dog-welfare requirements
                            </a>

                            <h2 id="checklist" className="text-3xl font-bold text-primary mt-14 mb-5 scroll-mt-24">
                                8. Before You Go Out
                            </h2>
                            <div className="guide-entry not-prose">
                                <ol className="space-y-4">
                                    {BEFORE_YOU_GO.map((item, index) => (
                                        <li key={item} className="flex gap-3">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white font-bold">
                                                {index + 1}
                                            </span>
                                            <span className="pt-1 text-primary/80">{item}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <div className="guide-note not-prose mt-10">
                                <p className="font-bold text-primary">Breed rules are a separate check</p>
                                <p className="mt-1 text-primary/75">
                                    Federal import restrictions and state keeping rules are not answered by
                                    everyday etiquette or an ordinary leash exemption.
                                </p>
                                <Link
                                    to="/blog/breed-restrictions-germany"
                                    className="inline-flex min-h-11 items-center mt-3 text-accent-ink font-bold underline underline-offset-4"
                                >
                                    Check German breed restrictions
                                </Link>
                            </div>

                            <div className="not-prose mt-8">
                                <Link
                                    to="/"
                                    className="guide-action inline-flex min-h-12 items-center justify-center px-6 py-3 font-bold"
                                >
                                    Find an English-speaking vet
                                </Link>
                            </div>
                        </div>
            </ArticleLayout>
        </div>
    );
}
