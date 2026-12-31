/* @guide
{
    "url": "/blog/pet-friendly-apartments-germany",
    "title": "Pet-Friendly Apartments in Berlin",
    "emoji": "🏠",
    "category": "Living",
    "desc": "Official Berlin listings, WBS guidance, search steps, landlord consent, lease checks and a practical pet resume.",
    "topics": ["living", "housing", "legal", "berlin", "dog", "cat"],
    "order": 24
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import GuideFaq from '../components/GuideFaq';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import ArticleHeader from '../components/ArticleHeader';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Pet-Friendly Apartments in Berlin: Search and Landlord Consent';
const DESCRIPTION = 'Looking for a pet-friendly apartment in Berlin? Find official listings, understand landlord consent, prepare a pet resume, and check German lease rules.';
const URL = 'https://englishspeakinggermany.online/blog/pet-friendly-apartments-germany';
const DATE_PUBLISHED = '2025-01-01';
const DATE_MODIFIED = '2026-12-31';
const COURT_SUMMARY_URL = 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2013/2013047.html';
const CIVIL_CODE_URL = 'https://www.gesetze-im-internet.de/bgb/__535.html';
const BERLIN_SEARCH_URL = 'https://willkommenszentrum.berlin.de/wohnen/wohnungssuche';
const BERLIN_CONTRACT_URL = 'https://willkommenszentrum.berlin.de/en/housing/rental-contract';
const BERLIN_STATE_LISTINGS_URL = 'https://www.inberlinwohnen.de/wohnungsfinder';
const BERLIN_WBS_URL = 'https://www.berlin.de/sen/wohnen/service/wohnberechtigungsschein/';

const ARTICLE_SCHEMA = generateArticleSchema(
    TITLE,
    DESCRIPTION,
    URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const FAQS = [
    {
        question: 'How do I find a pet-friendly apartment in Berlin?',
        answer: 'Use several search channels, keep a complete application file ready, respond quickly, and ask about the specific animal instead of relying only on a pet-friendly filter. A short factual pet profile can help a landlord assess the request.',
    },
    {
        question: 'Can a German landlord ban every dog and cat?',
        answer: 'The Federal Court of Justice held in VIII ZR 168/12 that a pre-formulated lease clause categorically banning dogs and cats was invalid. The judgment does not create an automatic right to keep any animal. The lease, the animal, the property, affected neighbours, and the interests of both parties still matter.',
    },
    {
        question: 'Do I need landlord consent for a dog or cat?',
        answer: 'Read the exact lease clause and any individually negotiated agreement. If the lease requires consent, request it for the specific animal and get the answer in writing before relying on it. A tenant-advice service or lawyer can assess a disputed clause.',
    },
    {
        question: 'What belongs in a pet resume for a rental application?',
        answer: 'Keep it short and factual: species, age, size, number of animals, a clear photo, training or routine information, any relevant liability-insurance evidence, and a previous landlord reference if one is genuinely available.',
    },
    {
        question: 'Which Berlin districts are most pet-friendly?',
        answer: 'There is no official district ranking for landlord acceptance. Compare each listing and lease individually, and choose a location based on your budget, commute, the animal, nearby green space, veterinary access, and applicable local dog rules.',
    },
];

const TABLE_OF_CONTENTS = [
    { id: 'quick-answer', label: 'Messages for your landlord' },
    { id: 'berlin-search', label: 'How to search in Berlin' },
    { id: 'search-channels', label: 'Where to search' },
    { id: 'legal-rights', label: 'What the BGH ruling means' },
    { id: 'consent', label: 'Lease and consent checklist' },
    { id: 'pet-resume', label: 'Build a pet resume' },
    { id: 'location', label: 'Choose a practical location' },
    { id: 'sources', label: 'Official sources' },
    { id: 'faq', label: 'Frequently asked questions' },
];

const SEARCH_STEPS = [
    {
        title: 'Prepare the standard housing file',
        text: 'Keep your identification, income evidence, tenant self-disclosure, SCHUFA document where applicable, and any rent-payment reference ready. Share sensitive documents only through a channel you trust.',
    },
    {
        title: 'Use several channels at once',
        text: 'Check state-owned housing companies, cooperatives, private portals, neighbourhood networks, and personal contacts. Set alerts and respond quickly, but verify the advertiser before sending money or identity documents.',
    },
    {
        title: 'Ask about the exact animal',
        text: 'A generic pet filter is not a legal decision. State the species, number, size, and relevant routine clearly, then ask whether the lease or landlord requires consent for that specific animal.',
    },
    {
        title: 'Keep the answer with the lease',
        text: 'If consent is needed, get the answer in writing. Keep the listing, application, consent, lease, and handover report together so later conversations start from the same record.',
    },
];

const PET_RESUME_ITEMS = [
    'Species, breed or type, age, size, and number of animals.',
    'A recent photo and a short description of the animal\'s normal home routine.',
    'Training information that is true and relevant, without promising that an animal can never make noise or cause damage.',
    'Applicable liability-insurance evidence, with the policy scope checked rather than assumed.',
    'A previous landlord reference only when the landlord actually provided one.',
    'A contact method and an offer to discuss reasonable, written conditions.',
];

const OFFICIAL_SOURCES = [
    {
        name: 'Federal Court summary of VIII ZR 168/12',
        href: COURT_SUMMARY_URL,
        note: 'The court explains its decision on a standard lease clause banning dogs and cats.',
    },
    {
        name: 'German Civil Code section 535',
        href: CIVIL_CODE_URL,
        note: 'The statutory starting point for contractual use of rented property.',
    },
    {
        name: 'Official Berlin apartment-search guidance',
        href: BERLIN_SEARCH_URL,
        note: 'Current Berlin guidance on search channels, preparation, application documents, and the difficult housing market.',
    },
    {
        name: 'Official Berlin rental-contract guidance',
        href: BERLIN_CONTRACT_URL,
        note: 'English guidance on leases, deposits, contract types, and tenant counselling.',
    },
    {
        name: 'Berlin state-owned apartment listings',
        href: BERLIN_STATE_LISTINGS_URL,
        note: 'The shared listing portal referenced by Berlin’s Welcome Centre for state-owned housing providers.',
    },
    {
        name: 'Official Berlin WBS guidance',
        href: BERLIN_WBS_URL,
        note: 'Eligibility information and the current application route for subsidised housing.',
    },
];

export default function PetFriendlyApartments() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="pet-friendly apartments Berlin, pet friendly apartments Germany, renting with pets Germany, German lease pets, landlord consent dog cat, pet resume apartment"
                />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={URL} />
                <link rel="canonical" href={URL} />
                <script type="application/ld+json">{JSON.stringify(ARTICLE_SCHEMA)}</script>
            </Helmet>

            <ArticleLayout sourcesId="sources" references={[
                { href: BERLIN_STATE_LISTINGS_URL, name: 'Berlin state-owned housing portal' },
                { href: BERLIN_WBS_URL, name: 'Berlin housing eligibility certificate (WBS)' },
            ]}>
                        <ArticleHeader
                            eyebrow="Housing guide"
                            title={TITLE}
                            lead={(
                                <>
                                    Does the Berlin listing say <span lang="de">Haustiere nach Vereinbarung</span>? That means “pets by agreement”. Ask about your own dog or cat and check the lease before you commit.{' '}
                                    <a className="font-bold underline underline-offset-4" href="#quick-answer">Two messages in German and English</a>
                                </>
                            )}
                            review="Berlin housing links and rental examples checked 31 December 2026"
                        />

                        <ArticleCover
                            image="pet-friendly-apartment-tuxedo-window"
                            alt="A tuxedo cat on a teal apartment windowsill with a coral heart in the glass."
                        />

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <h2 id="quick-answer" className="text-3xl font-bold text-primary mt-12 mb-6 scroll-mt-24">
                                What to ask your landlord
                            </h2>
                            <p>Use the message that fits your situation. Change the details to describe your pet, including how many animals will live with you.</p>
                            <section aria-labelledby="before-viewing">
                                <h3 id="before-viewing">Before a viewing</h3>
                                <p lang="de" className="guide-note">Guten Tag, ich interessiere mich für die Wohnung und würde gern mit meinem Hund einziehen. Mein Hund ist vier Jahre alt und wiegt zwölf Kilo. Wäre das für Sie in Ordnung?</p>
                                <p>Hello, I’m interested in the flat and would like to move in with my dog. My dog is four years old and weighs 12 kg. Would that be all right with you?</p>
                            </section>
                            <section aria-labelledby="current-tenant">
                                <h3 id="current-tenant">If you already rent the flat</h3>
                                <p lang="de" className="guide-note">Guten Tag, ich möchte eine Katze aus dem Tierheim aufnehmen. Könnten Sie mir bitte schriftlich bestätigen, dass ich die Katze in meiner Wohnung halten darf?</p>
                                <p>Hello, I’d like to adopt a cat from a shelter. Could you please confirm in writing that I may keep the cat in my flat?</p>
                            </section>
                            <h3>Has the landlord agreed?</h3>
                            <p>If the reply is “<span lang="de">Das müssen wir erst mit der Hausverwaltung klären.</span>” the landlord still needs to check with the property manager. Ask when to expect a decision. If your lease requires permission, get the answer in writing and keep it with the lease.</p>
                            <p>Once you’ve sorted out permission, plan the <Link className="font-bold underline underline-offset-4" to="/blog/new-pet-checklist-germany">first month at home</Link>.</p>

                            <h2 id="berlin-search" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                How to find a pet-friendly apartment in Berlin
                            </h2>
                            <p>
                                The{' '}
                                <a
                                    href={BERLIN_SEARCH_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent-ink font-bold hover:underline"
                                >
                                    Official Berlin apartment-search guidance
                                </a>{' '}
                                recommends complete application documents, a short introduction, several search channels, alerts, quick responses, and realistic location criteria. It also says the search can take weeks or months because affordable supply is limited.
                            </p>
                            <div className="grid md:grid-cols-2 gap-5 my-8 not-prose">
                                {SEARCH_STEPS.map((step, index) => (
                                    <section key={step.title} className="guide-entry">
                                        <p className="text-xs font-black uppercase tracking-widest text-accent-ink mb-2">
                                            Step {index + 1}
                                        </p>
                                        <h3 className="text-lg font-bold text-primary mb-3">{step.title}</h3>
                                        <p className="text-sm leading-relaxed text-primary/70">{step.text}</p>
                                    </section>
                                ))}
                            </div>

                            <h2 id="search-channels" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Where to search for apartments in Berlin
                            </h2>
                            <p>
                                Berlin&apos;s Welcome Centre recommends searching through several channels at the same time. It specifically points to state-owned providers, private platforms, social networks, housing cooperatives, local property managers, neighbourhood notices, and personal contacts. Set alerts where available and keep the same complete application file ready for each suitable listing.
                            </p>
                            <div className="grid md:grid-cols-3 gap-5 my-8 not-prose">
                                <section className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink mb-2">
                                        Official listings
                                    </p>
                                    <h3 className="text-lg font-bold text-primary mb-3">
                                        State-owned housing providers
                                    </h3>
                                    <p className="text-sm leading-relaxed text-primary/70 mb-4">
                                        Use the <span lang="de">Wohnungsfinder</span> to see available flats from Berlin’s state-owned housing companies. Open a listing to check its requirements.
                                    </p>
                                    <a
                                        href={BERLIN_STATE_LISTINGS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                    >
                                        Search Berlin state-owned apartment listings
                                    </a>
                                </section>
                                <section className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink mb-2">
                                        Wider search
                                    </p>
                                    <h3 className="text-lg font-bold text-primary mb-3">
                                        Portals, cooperatives and contacts
                                    </h3>
                                    <p className="text-sm leading-relaxed text-primary/70">
                                        Use private portals, housing cooperatives, local property managers, neighbourhood groups and personal contacts in parallel. A missing pet filter is not an approval or a refusal, so ask about the specific animal.
                                    </p>
                                </section>
                                <section className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink mb-2">
                                        Subsidised housing
                                    </p>
                                    <h3 className="text-lg font-bold text-primary mb-3">
                                        Check whether a WBS applies
                                    </h3>
                                    <p className="text-sm leading-relaxed text-primary/70 mb-4">
                                        A Wohnberechtigungsschein can open access to eligible subsidised listings. Check the current income rules and application route first.
                                    </p>
                                    <a
                                        href={BERLIN_WBS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                    >
                                        Check Berlin WBS eligibility
                                    </a>
                                </section>
                            </div>
                            <aside className="guide-note my-8 not-prose">
                                <p className="font-bold text-primary mb-2">Pet-friendly is a lease question</p>
                                <p className="text-sm leading-relaxed text-primary/75">
                                    A portal, provider or neighbourhood cannot guarantee permission for a dog or cat. Check the individual listing, read the proposed lease, identify the animal accurately, and obtain any required consent in writing before relying on it.
                                </p>
                            </aside>

                            <h2 id="legal-rights" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                What the German Federal Court ruling means
                            </h2>
                            <p>
                                In its decision on 20 March 2013, the German Federal Court of Justice held that a standard lease clause banning all dogs and cats was invalid. Read the{' '}
                                <a
                                    href={COURT_SUMMARY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent-ink font-bold hover:underline"
                                >
                                    Federal Court summary of VIII ZR 168/12
                                </a>.
                            </p>
                            <p>This is general information, not individualized legal advice. If the landlord refuses or you receive a warning, take your lease and the correspondence to a tenant advice service or a lawyer.</p>
                            <div className="guide-emphasis text-secondary my-8 not-prose">
                                <h3 className="text-xl font-bold text-accent mb-3">The limit matters</h3>
                                <p className="text-sm leading-relaxed text-secondary/85 mb-4">
                                    The ruling does not create an automatic right to keep any dog or cat. The court required an individual balancing of the relevant circumstances and interests.
                                </p>
                                <ul className="space-y-2 text-sm text-secondary/85">
                                    <li>The exact lease wording and whether a clause is standard or individually negotiated.</li>
                                    <li>The species, number, size, and behaviour of the animals.</li>
                                    <li>The apartment, building, neighbours, and legitimate interests of both parties.</li>
                                    <li>Any concrete disturbance, damage, safety issue, or special personal circumstance.</li>
                                </ul>
                            </div>
                            <p>
                                The statutory starting point is{' '}
                                <a
                                    href={CIVIL_CODE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent-ink font-bold hover:underline"
                                >
                                    German Civil Code section 535
                                </a>
                                , which concerns the contractually agreed use of the rented property. A short article cannot determine how that rule and the judgment apply to a particular lease.
                            </p>

                            <h2 id="consent" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Lease and landlord-consent checklist
                            </h2>
                            <ol>
                                <li><strong>Read the exact lease clause.</strong> Do not rely on a portal label, agent comment, or summary.</li>
                                <li><strong>Identify the specific animal.</strong> A request should state species, number, size, and any relevant facts.</li>
                                <li><strong>Ask what document is required.</strong> The contract may distinguish consent, notification, ordinary small animals, and other animals.</li>
                                <li><strong>Get the answer in writing.</strong> Keep it with the lease instead of relying on a verbal promise.</li>
                                <li><strong>Do not accept extra terms blindly.</strong> Have an unclear pet surcharge, deposit, broad liability clause, or revocable consent reviewed before signing.</li>
                                <li><strong>Get advice before a dispute escalates.</strong> A warning or termination notice needs case-specific help, not a generic web answer.</li>
                            </ol>
                            <p>
                                Berlin&apos;s{' '}
                                <a
                                    href={BERLIN_CONTRACT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent-ink font-bold hover:underline"
                                >
                                    Official Berlin rental-contract guidance
                                </a>{' '}
                                recommends written contracts and explains that the normal residential security deposit cannot exceed three months&apos; rent excluding service charges. It also points readers to multilingual counselling.
                            </p>

                            <h2 id="pet-resume" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Build a factual pet resume
                            </h2>
                            <p>
                                A short pet profile can help the landlord picture your animal living in the flat. You can offer one if the landlord asks for details.
                            </p>
                            <div className="guide-entry my-8 not-prose">
                                <h3 className="text-xl font-bold text-primary mb-4">Keep it to one page</h3>
                                <ul className="space-y-3 text-sm leading-relaxed text-primary/70">
                                    {PET_RESUME_ITEMS.map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <span aria-hidden="true" className="text-accent-ink font-bold">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p>
                                Avoid absolute promises such as “never barks,” “cannot damage anything,” or “insurance covers everything.” Accurate, limited evidence is more credible and less likely to conflict with the lease or policy later.
                            </p>

                            <h2 id="location" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Choosing a location in Berlin
                            </h2>
                            <p>
                                No official source ranks Berlin districts by landlord acceptance of pets. Treat claims that a neighbourhood is automatically pet-friendly as marketing, not permission.
                            </p>
                            <ul>
                                <li>Set a realistic rent, commute, size, and search radius before adding pet needs.</li>
                                <li>Check nearby walking space and the rules that apply to your dog, rather than assuming every green area is off-leash.</li>
                                <li>Map routine veterinary care and an emergency option before signing.</li>
                                <li>Assess stairs, lifts, flooring, noise transmission, balconies, and shared areas for the specific animal.</li>
                                <li>Read the listing and lease individually even when another tenant in the building has a pet.</li>
                            </ul>

                            <div className="guide-emphasis text-secondary my-12 not-prose">
                                <h3 className="text-2xl font-bold text-accent mb-3">Planning veterinary access in Berlin?</h3>
                                <p className="text-secondary/80 mb-6">
                                    Compare community-listed practices by district and confirm English availability when booking.
                                </p>
                                <Link
                                    to="/vets/berlin"
                                    className="guide-action inline-flex min-h-12 items-center justify-center px-6 py-3 font-bold transition-colors"
                                >
                                    Browse English-speaking vets in Berlin
                                </Link>
                            </div>

                            <h2 id="sources" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Official sources
                            </h2>
                            <div className="space-y-4 not-prose">
                                {OFFICIAL_SOURCES.map((source) => (
                                    <a
                                        key={source.href}
                                        href={source.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="guide-resource block transition-colors"
                                    >
                                        <span className="font-bold text-accent-ink">{source.name}</span>
                                        <span className="block text-sm text-primary/65 mt-2">{source.note}</span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <GuideFaq items={FAQS} />
            </ArticleLayout>
        </div>
    );
}
