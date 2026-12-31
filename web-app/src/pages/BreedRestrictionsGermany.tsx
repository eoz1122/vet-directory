/* @guide
{
    "url": "/blog/breed-restrictions-germany",
    "title": "Are Pit Bulls Banned in Germany? Breed Rules",
    "emoji": "⚠️",
    "category": "Bureaucracy",
    "desc": "Check the federal import ban, its limited exceptions, and verified Berlin, Hamburg and Bavaria keeping rules before travelling.",
    "topics": ["dog", "legal", "moving", "travel", "insurance"],
    "order": 50
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import GuideFaq from '../components/GuideFaq';
import RestrictedDogLinks from '../components/RestrictedDogLinks';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = 'Are Pit Bulls Banned in Germany? 2026 Rules for Pit Bulls & Rottweilers';
const ARTICLE_DESCRIPTION = 'Are Pit Bulls allowed in Germany? Check import restrictions, Rottweiler rules, state permits, exceptions and the official steps before travel.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/blog/breed-restrictions-germany';
const DATE_PUBLISHED = '2026-04-28';
const DATE_MODIFIED = '2026-12-31';

const FEDERAL_IMPORT_LAW_URL = 'https://www.gesetze-im-internet.de/hundverbreinfg/__2.html';
const FEDERAL_EXCEPTIONS_URL = 'https://www.gesetze-im-internet.de/hundverbreinfvo/__2.html';
const CUSTOMS_GUIDANCE_URL = 'https://www.zoll.de/DE/Privatpersonen/Reisen/Rueckkehr-aus-einem-Nicht-EU-Staat/Einschraenkungen/Gefaehrliche-Hunde/gefaehrliche_hunde.html';
const CUSTOMS_STATE_RULES_URL = 'https://www.zoll.de/DE/Privatpersonen/Reisen/Reisen-nach-Deutschland-aus-einem-nicht-eu-Staat/Einschraenkungen/Gefaehrliche-Hunde/regelungen_bundeslaender.html';
const BERLIN_RULES_URL = 'https://www.berlin.de/sen/verbraucherschutz/aufgaben/hundehaltung/artikel.1485419.php';
const HAMBURG_PERMIT_URL = 'https://www.hamburg.de/service/info/11256423/n0/';
const HAMBURG_RULES_URL = 'https://www.hamburg.de/politik-und-verwaltung/behoerden/bjv/themen/verbraucherschutz/tiere/hundegesetz/hundegesetz-53038';
const BAVARIA_BREED_RULES_URL = 'https://www.gesetze-bayern.de/Content/Document/BayHundAgressV/True';
const BAVARIA_PERMIT_LAW_URL = 'https://www.gesetze-bayern.de/Content/Document/BayLStVG-37';

const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const federalImportBreeds = [
    'Pitbull Terrier',
    'American Staffordshire Terrier',
    'Staffordshire Bull Terrier',
    'Bull Terrier',
];

const tableOfContents = [
    { id: 'quick-answer', label: '1. Quick Answer: Import vs Keeping' },
    { id: 'two-rule-layers', label: '2. Federal and State Rules' },
    { id: 'federal-import-rule', label: '3. Federal Import Restriction' },
    { id: 'limited-exceptions', label: '4. Limited Federal Exceptions' },
    { id: 'state-examples', label: '5. Berlin, Hamburg and Bavaria' },
    { id: 'moving-checklist', label: '6. Who can confirm eligibility?' },
];

const officialSources = [
    { href: FEDERAL_IMPORT_LAW_URL, label: 'Federal import restriction law' },
    { href: FEDERAL_EXCEPTIONS_URL, label: 'Federal exceptions regulation' },
    { href: CUSTOMS_GUIDANCE_URL, label: 'German Customs guidance' },
    { href: CUSTOMS_STATE_RULES_URL, label: 'German Customs state overview' },
];

const destinationRules = [
    {
        name: 'Berlin',
        label: 'REGULATED',
        panelClass: 'guide-caution',
        badgeClass: 'bg-yellow-200 text-yellow-900',
        sourceHref: BERLIN_RULES_URL,
        sourceLabel: 'Berlin dangerous-dog rules',
        points: [
            'Berlin lists Pitbull Terrier, American Staffordshire Terrier, Bull Terrier and crosses of those breeds as dangerous by breed.',
            'Notify your district Ordnungsamt immediately. After notification, apply for a certificate of conduct within three weeks. Provide proof of competence, liability insurance and a temperament test (Wesenstest) within eight weeks.',
            'For a dog under 15 months, the test has a separate deadline. Submit proof within four weeks of the dog turning 15 months.',
            'Berlin requires a muzzle from the start of the seventh month of life. A positive test does not remove it. Berlin allows narrow exceptions for veterinary reasons and the test itself.',
            'Staffordshire Bull Terrier is covered by the federal import restriction even though it is not named on Berlin’s current breed-based list.',
        ],
    },
    {
        name: 'Hamburg',
        label: 'EXCEPTIONAL PERMIT',
        panelClass: 'guide-urgent',
        badgeClass: 'bg-red-50 border border-red-200 text-red-900',
        sourceHref: HAMBURG_PERMIT_URL,
        sourceLabel: 'Hamburg dangerous-dog permit',
        secondarySourceHref: HAMBURG_RULES_URL,
        secondarySourceLabel: 'Hamburg dog rules',
        points: [
            'American Pit Bull Terrier, American Staffordshire Terrier, Staffordshire Bull Terrier, Bull Terrier and their crosses always count as dangerous under Hamburg rules.',
            'Keeping such a dog is generally prohibited. An exceptional permit must be obtained before keeping the dog and requires a special interest plus supporting evidence.',
            'Hamburg also names additional breeds whose dangerousness is presumed. For that second group, an official exemption may be possible after a passed Wesenstest.',
        ],
    },
    {
        name: 'Bavaria',
        label: 'TWO CATEGORIES',
        panelClass: 'guide-caution',
        badgeClass: 'bg-orange-200 text-orange-900',
        sourceHref: BAVARIA_BREED_RULES_URL,
        sourceLabel: 'Bavaria breed regulation',
        secondarySourceHref: BAVARIA_PERMIT_LAW_URL,
        secondarySourceLabel: 'Bavaria permit law',
        points: [
            'Bavaria’s first category always presumes fighting-dog status for Pit Bull, Bandog, American Staffordshire Terrier, Staffordshire Bull Terrier, Tosa Inu and their crosses.',
            'Its second category includes Bull Terrier, Rottweiler and other named breeds. For an individual dog, the owner can present evidence to the competent authority to rebut that presumption.',
            'Keeping a dog that legally counts as a Kampfhund requires municipal permission under Article 37. The authority assesses the claimed special interest, reliability and public-safety risk.',
        ],
    },
];

const questions = [
    {
        question: 'Are Pit Bulls banned in Germany?',
        answer: 'The usual rule bars bringing a Pit Bull Terrier or its crosses across the German border. If the dog already lives in Germany, ask the local authority which keeping rules apply at your address.',
    },
    {
        question: 'Are Rottweilers banned in Germany?',
        answer: 'The destination matters. In Bavaria, the owner can submit evidence to challenge a category two classification. In Hamburg, ask about an exemption and the required temperament test. Confirm the result before crossing the border.',
    },
    {
        question: 'Can the rules change if I move within Germany?',
        answer: 'Yes. Ask the authority at the new address about registration, permits and any existing test results before you move. Give it your dog’s chip number and the records from your previous district.',
    },
    {
        question: 'Does a Wesenstest allow me to import a restricted dog?',
        answer: 'A temperament test can matter to the local authority. It does not by itself lift the federal import restriction. Ask Customs which provision applies to your dog.',
    },
    {
        question: 'Can I visit for less than four weeks?',
        answer: 'The short-stay exception requires an accompanying person who lives outside Germany. You need official evidence about the dog and proof that the stay is temporary. Check the documents and local rules even for a weekend visit.',
    },
];

export default function BreedRestrictionsGermany() {
    return (
        <ArticleLayout>
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta name="keywords" content="breed restrictions germany, banned dog breeds germany, kampfhunde germany, wesenstest germany, dangerous dog breeds germany expat" />
                <meta property="og:title" content={ARTICLE_TITLE} />
                <meta property="og:description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={ARTICLE_URL} />
                <link rel="canonical" href={ARTICLE_URL} />
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
            </Helmet>

            <div className="article-content">
                        <ArticleHeader
                            eyebrow="German breed rules"
                            title="Banned Dog Breeds in Germany: Pit Bull, Rottweiler and State Rules"
                            review="Federal and state sources checked 31 December 2026"
                        />

                        <p className="guide-note mb-8 text-xl text-primary/80">
                            Federal law generally prohibits bringing Pit Bull Terriers, American Staffordshire Terriers, Staffordshire Bull Terriers, Bull Terriers and their crosses into Germany. This includes journeys from another EU country.
                        </p>
                        <div className="guide-urgent not-prose mb-6">
                            <p className="font-bold">Is your dog already in Germany?</p>
                            <p>
                                Start with the <a className="font-bold underline" href="#state-examples">rules where you live</a>. A local permit or a positive temperament test does not automatically make a federally restricted import legal.
                            </p>
                        </div>

                        <RestrictedDogLinks current="rules" />

                        <ArticleCover
                            image="germany-breed-rules-staffie-rulebook"
                            alt="A tan dog beside a teal rulebook."
                        />

                        <TableOfContents items={tableOfContents} />

                        <section
                            id="quick-answer"
                            aria-labelledby="quick-answer-heading"
                            className="guide-note not-prose mb-8 scroll-mt-24"
                        >
                            <h2 id="quick-answer-heading" className="text-2xl font-bold text-primary mb-4">
                                1. Quick answer: import vs keeping
                            </h2>
                            <dl className="grid gap-4 md:grid-cols-3">
                                <div className="guide-entry">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Crossing the border</dt>
                                    <dd className="text-sm text-primary/80">If your dog falls under the federal ban, check whether you qualify for a specific exception before planning the trip.</dd>
                                </div>
                                <div className="guide-entry">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Rottweiler</dt>
                                    <dd className="text-sm text-primary/80">A Rottweiler is not one of the four federal import breeds, but state rules can require permits, tests or exemptions.</dd>
                                </div>
                                <div className="guide-entry">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Keeping in Germany</dt>
                                    <dd className="text-sm text-primary/80">Ask the local Ordnungsamt about permits, registration and muzzle rules at the address where your dog will live.</dd>
                                </div>
                            </dl>
                        </section>

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <div className="guide-entry my-6 not-prose">
                                <p className="font-bold text-primary mb-3">Official federal sources</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {officialSources.map((source) => (
                                        <a
                                            key={source.href}
                                            href={source.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-11 items-center text-accent-ink font-bold underline underline-offset-4"
                                        >
                                            {source.label}
                                        </a>
                                    ))}
                                </div>
                            </div>

                            <h2 id="two-rule-layers" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                2. Federal import rules and state keeping rules are separate
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6 my-6 not-prose">
                                <div className="guide-entry">
                                    <p className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Crossing into Germany</p>
                                    <h3 className="font-bold text-primary mb-2">Federal law comes first</h3>
                                    <p className="text-sm text-primary/75">
                                        A dog coming from France to Berlin crosses the German border. Start with the federal law, even if the dog has an EU pet passport.
                                    </p>
                                </div>
                                <div className="guide-entry">
                                    <p className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Keeping the dog</p>
                                    <h3 className="font-bold text-primary mb-2">The destination state comes next</h3>
                                    <p className="text-sm text-primary/75">
                                        A dog moving from Berlin to Hamburg stays in Germany. Ask Hamburg about keeping the dog there before you move, even if you have already registered it in Berlin.
                                    </p>
                                </div>
                            </div>

                            <h2 id="federal-import-rule" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                3. The federal import restriction
                            </h2>
                            <p>
                                Section 2 of the federal law generally prohibits bringing the following breeds, their crosses with one another, and their crosses with other dogs into Germany:
                            </p>
                            <div className="grid sm:grid-cols-2 gap-3 my-6 not-prose">
                                {federalImportBreeds.map((breed) => (
                                    <div key={breed} className="guide-urgent flex min-h-12 items-center gap-3">
                                        <span aria-hidden="true">⚠️</span>
                                        <span className="font-bold text-sm text-red-900">{breed}</span>
                                    </div>
                                ))}
                            </div>
                            <p>
                                The law can also affect additional breeds when the destination state presumes those dogs are dangerous. German Customs publishes a state overview, but the destination authority should confirm the current classification and the documents required for the individual dog.
                            </p>

                            <h2 id="limited-exceptions" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                4. Limited federal exceptions
                            </h2>
                            <p>Ask which part of the exceptions regulation applies to your journey.</p>
                            <ul>
                                <li><strong>Short visit.</strong> The person accompanying the dog must live outside Germany and the stay must normally last no more than four weeks. This cannot cover a permanent move. Bring proof of the temporary stay and official confirmation that the dog has no history of dangerous behaviour. If you import the dog for this short visit, get a Customs certificate showing the import date and present it again on departure.</li>
                                <li><strong>Returning home.</strong> A dog coming back from a temporary trip abroad needs proof that it can lawfully live at its German destination.</li>
                                <li><strong>Working dogs.</strong> The regulation identifies specific service, guide, assistance, disaster response and rescue roles. You need official proof of the role.</li>
                                <li><strong>State classification.</strong> For a dog restricted only under the destination state’s rule, official proof that you can lawfully keep it there can permit a permanent move. This exception does not cover the four named breeds or their crosses.</li>
                            </ul>
                            <p>
                                Carry official proof of the dog’s identity and the evidence for your exception. Present originals on request. Foreign-language documents need an officially certified German translation.
                            </p>
                            <p>
                                Read the{' '}
                                <a className="font-bold underline" href="https://www.gesetze-im-internet.de/hundverbreinfvo/__3.html" target="_blank" rel="noopener noreferrer">document requirements in section 3</a>.
                            </p>

                            <h2 id="state-examples" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                5. Verified examples: Berlin, Hamburg and Bavaria
                            </h2>
                            <p>
                                Choose the state where you plan to live. For a different state, use the German Customs overview above and confirm the current requirements with the municipality.
                            </p>

                            <div className="space-y-5 my-6 not-prose">
                                {destinationRules.map((destination) => (
                                    <section
                                        key={destination.name}
                                        className={destination.panelClass}
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                                            <h3 className="font-bold text-xl text-primary">{destination.name}</h3>
                                            <span className={`self-start text-xs font-bold px-2 py-1 rounded-full ${destination.badgeClass}`}>
                                                {destination.label}
                                            </span>
                                        </div>
                                        <ul className="space-y-3 text-sm text-primary/80 mb-4">
                                            {destination.points.map((point) => (
                                                <li key={point} className="pl-1">{point}</li>
                                            ))}
                                        </ul>
                                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                                            <a
                                                href={destination.sourceHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                            >
                                                {destination.sourceLabel}
                                            </a>
                                            {destination.secondarySourceHref ? (
                                                <a
                                                    href={destination.secondarySourceHref}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                                >
                                                    {destination.secondarySourceLabel}
                                                </a>
                                            ) : null}
                                        </div>
                                    </section>
                                ))}
                            </div>

                            <h2 id="moving-checklist" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                6. Who can confirm eligibility?
                            </h2>
                            <p>
                                Send Customs the breed records and the reason for the journey. Ask which rule applies at the border and which original certificates you need. Ask the authority at the destination separately whether you can keep this dog at your address.
                            </p>

                            <div className="guide-note my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">What a local vet can and cannot do</h3>
                                <p className="text-sm text-primary/80">
                                    A vet can help with identification records, microchip details and health documents. The vet does not replace Customs, the Ordnungsamt, or written legal permission for import or keeping.
                                </p>
                            </div>

                            <div className="guide-note my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Planning a permanent move?</h3>
                                <p className="text-sm text-primary/75 mb-3">
                                    Once you have both answers, check the paperwork for your starting country and each stop along the way.
                                </p>
                                <Link
                                    to="/blog/moving-to-germany-with-restricted-dog"
                                    className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                >
                                    Moving a restricted dog to Germany
                                </Link>
                                <Link
                                    to="/blog/restricted-dog-laws-by-country"
                                    className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4 sm:ml-4"
                                >
                                    Compare restricted-dog laws by country
                                </Link>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 not-prose">
                                <Link to="/vets/berlin" className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    English-speaking vets in Berlin
                                </Link>
                                <Link to="/vets/hamburg" className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    English-speaking vets in Hamburg
                                </Link>
                                <Link to="/vets/munich" className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    English-speaking vets in Munich
                                </Link>
                            </div>

                            <div className="guide-entry my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Legal information notice</h3>
                                <p className="text-sm text-primary/70">
                                    This guide is general information, not legal advice or an individual clearance decision. Breed identification, crossbreed status, journey type, destination and permit history can change the result. Confirm your case with German Customs and the competent destination authority before travelling or acquiring a dog.
                                </p>
                            </div>
                        </div>

                        <GuideFaq items={questions} />
            </div>
        </ArticleLayout>
    );
}
