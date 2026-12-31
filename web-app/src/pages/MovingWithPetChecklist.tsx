/* @guide
{
    "url": "/blog/moving-to-germany-with-pet",
    "title": "Moving to Germany With a Dog or Cat",
    "emoji": "🐕",
    "category": "Moving",
    "desc": "Choose the correct EU or non-EU route, then check microchip, rabies, certificate, owner-travel and breed requirements.",
    "topics": ["moving", "travel", "legal", "dog", "cat"],
    "order": 21
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import AffiliateBanner from '../components/AffiliateBanner';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { generateArticleSchema } from '../utils/schema';
import { EU_COUNTRY_LIST_URL, EU_ENTRY_POINTS_URL } from '../content/petTravelSources';
import GuideFaq from '../components/GuideFaq';

const ARTICLE_TITLE = 'Moving to Germany With a Dog or Cat: 2026 Entry Rules';
const ARTICLE_DESCRIPTION = 'Bringing a dog or cat to Germany? Check microchip and rabies timing, EU passport or health certificate, blood-test rules, owner travel and breed restrictions.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/blog/moving-to-germany-with-pet';
const DATE_PUBLISHED = '2025-01-01';
const DATE_MODIFIED = '2026-12-31';

const EU_TRAVEL_RULES_URL = 'https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm';
const NON_EU_ENTRY_URL = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/bringing-pet-eu-non-eu-country_en';
const GERMAN_ENTRY_GUIDANCE_URL = 'https://www.bmel.de/EN/topics/animals/pets-and-zoo-animals/pets-entry-regulation.html';

const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const tableOfContents = [
    { id: 'choose-route', label: '1. Choose the Correct Route' },
    { id: 'identity-rabies', label: '2. Microchip and Rabies Timing' },
    { id: 'documents', label: '3. Passport or Health Certificate' },
    { id: 'titration', label: '4. Rabies Blood-Test Route' },
    { id: 'owner-number', label: '5. Owner Travel and Pet Numbers' },
    { id: 'germany-checks', label: '6. Germany-Specific Checks' },
];

const routeCards = [
    {
        title: 'EU country or Northern Ireland',
        badge: 'EU ROUTE',
        points: [
            'Use a valid European pet passport for a dog, cat or ferret.',
            'The passport must identify the animal and document a valid rabies vaccination.',
            'If an authorised person travels with the pet, the owner’s movement must remain within the permitted five-day window.',
        ],
    },
    {
        title: 'Listed non-EU country or territory',
        badge: 'NO TITRATION ROUTE',
        points: [
            'Check the current European Commission list before relying on this route.',
            'A compliant animal health certificate is normally required, unless a specific passport exception applies.',
            'A rabies antibody titration test is not required solely because the journey starts in a currently listed country or territory.',
        ],
    },
    {
        title: 'Other non-EU country or territory',
        badge: 'TITRATION ROUTE',
        points: [
            'The pet needs the identification, rabies vaccination and certificate requirements that apply to non-EU entry.',
            'A rabies antibody titration test from a designated laboratory is also required.',
            'The blood-sample and waiting timetable must be completed before the certificate is issued and before travel.',
        ],
    },
];

const officialSources = [
    { href: EU_TRAVEL_RULES_URL, label: 'Official EU pet travel rules' },
    { href: NON_EU_ENTRY_URL, label: 'European Commission non-EU entry guide' },
    { href: GERMAN_ENTRY_GUIDANCE_URL, label: 'German federal entry guidance' },
];

const preparationSteps = [
    { title: 'Before booking transport', text: 'Write down the countries you will cross, your first stop in the EU and who will travel with your pet. Check the route with your carrier.' },
    { title: 'Check the rabies dates', text: 'Ask your vet to match the ID and vaccination records. If a blood test is required, plan the sample at least 90 days before certificate issue.' },
    { title: 'Arrange the documents', text: 'If you need a health certificate, work back from the border check. Allow for the 10-day entry window and any extension for sea travel.' },
    { title: 'At the border', text: 'Keep the original documents with your pet. For a journey through another EU country, check where you must present them before you reach Germany.' },
];

const identification = 'Have your vet implant or read the microchip before or on the same day as the rabies vaccination. A clearly readable tattoo applied before 3 July 2011 can also qualify.';

const questions = [
    {
        question: 'Must a dog or cat be microchipped before its rabies vaccination?',
        answer: identification,
    },
    {
        question: 'Can a puppy or kitten younger than 15 weeks enter Germany?',
        answer: 'Germany requires protection against rabies at entry. The first vaccination can start at 12 weeks. Allow at least 21 days after the primary course is complete. A blood test or a later vaccination can push the travel date back.',
    },
    {
        question: 'Do pets entering from every non-EU country need a rabies blood test?',
        answer: 'No. Look up your starting country on the European Commission list and check the countries you will pass through. If the exemption does not apply, ask your vet when to take the blood sample.',
    },
    {
        question: 'Does a pet have to travel on the same flight as its owner?',
        answer: 'An authorised person can accompany the pet if the owner travels within five days before or after it. Carry the required written authorisation and travel documents.',
    },
];

export default function MovingWithPetChecklist() {
    return (
        <ArticleLayout>
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta name="keywords" content="moving to Germany with pet, bringing dog to Germany, bringing cat to Germany, pet relocation Germany, Germany pet entry rules 2026, EU animal health certificate Germany" />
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
                            eyebrow="2026 Pet Entry Guide"
                            title="Moving to Germany With a Dog or Cat: 2026 Entry Rules"
                            review="Entry documents and travel rules checked 31 December 2026"
                        />
                        <section aria-labelledby="where-from" className="mb-6">
                            <h2 id="where-from" className="text-xl font-bold text-primary">Where are you travelling from?</h2>
                            <dl className="mt-3 divide-y divide-primary/20">
                                <div className="py-3">
                                    <dt className="font-bold">Another EU country or Northern Ireland</dt>
                                    <dd>Check your EU pet passport and the rabies vaccination dates.</dd>
                                </div>
                                <div className="py-3">
                                    <dt className="font-bold">A non-EU country</dt>
                                    <dd>You usually need a health certificate. Check if a rabies blood test is required.</dd>
                                    <dd><a href={EU_COUNTRY_LIST_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Official non-EU country list</a></dd>
                                </div>
                            </dl>
                            <div className="guide-note">
                                <p><strong>Check your dog’s breed before you book.</strong></p>
                                <Link to="/blog/breed-restrictions-germany" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Germany breed-restriction guide</Link>
                            </div>
                        </section>

                        <section aria-labelledby="move-plan-heading" className="guide-entry mb-8">
                            <h2 id="move-plan-heading" className="text-xl font-bold text-primary">Plan your move in the right order</h2>
                            <p className="mt-2">The correct checklist depends on where the journey starts. These steps cover private travel with your dog, cat or ferret.</p>
                            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
                                {preparationSteps.map((step, index) => (
                                    <li key={step.title} className="min-w-0 border-l-2 border-accent/40 pl-3">
                                        <h3 className="font-bold text-primary">{index + 1}. {step.title}</h3>
                                        <p className="mt-1 text-sm leading-relaxed text-primary/75">{step.text}</p>
                                    </li>
                                ))}
                            </ol>
                        </section>

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <ArticleCover
                                image="moving-with-pet-collie-suitcase"
                                alt="A sable collie sits beside a teal suitcase with a coral luggage tag."
                            />

                            <TableOfContents className="not-prose" items={tableOfContents} />

                            <div className="guide-entry my-6 not-prose">
                                <p className="font-bold text-primary mb-3">Current official guidance</p>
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

                            <h2 id="choose-route" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                1. Start with the country your journey begins in
                            </h2>
                            <p>
                                These routes apply to private movement without a sale or transfer of ownership. Adoption, rehoming, sale, unaccompanied transport, or movement that does not meet the owner-travel conditions can fall under different animal-health rules.
                            </p>

                            <div className="space-y-5 my-6 not-prose">
                                {routeCards.map((route) => (
                                    <section key={route.title} className="guide-comparison">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                                            <h3 className="font-bold text-xl text-primary">{route.title}</h3>
                                            <span className="guide-badge self-start text-xs font-bold px-2 py-1 rounded-full">
                                                {route.badge}
                                            </span>
                                        </div>
                                        <ul className="space-y-2 text-sm text-primary/80">
                                            {route.points.map((point) => (
                                                <li key={point}>{point}</li>
                                            ))}
                                        </ul>
                                    </section>
                                ))}
                            </div>

                            <h2 id="identity-rabies" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                2. Microchip and rabies timing
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6 my-6 not-prose">
                                <div className="guide-entry">
                                    <p className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Identification first</p>
                                    <h3 className="font-bold text-primary mb-2">Match the vaccine to the pet</h3>
                                    <p className="text-sm text-primary/75">
                                        {identification}
                                    </p>
                                </div>
                                <div className="guide-entry">
                                    <p className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-2">Primary vaccination</p>
                                    <h3 className="font-bold text-primary mb-2">Allow at least 21 days</h3>
                                    <p className="text-sm text-primary/75">
                                        The pet must be at least 12 weeks old for its primary rabies vaccination. Wait at least 21 days after the primary course is complete before travel. A booster given before the previous vaccination expires maintains continuity and does not restart that primary-vaccination wait.
                                    </p>
                                </div>
                            </div>

                            <div className="guide-urgent my-6 not-prose">
                                <p className="font-bold text-red-900 mb-2">Germany’s young-animal rule</p>
                                <p className="text-sm text-red-900/80">
                                    Germany does not accept a young dog, cat or ferret that is not yet fully protected against rabies. The 12-week vaccination age plus the primary 21-day wait produces an approximate earliest travel age of 15 weeks, but the exact record and vaccine validity still need to be checked.
                                </p>
                            </div>

                            <h2 id="documents" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                3. Use the correct passport or health certificate
                            </h2>
                            <div className="guide-table overflow-x-auto my-6 not-prose">
                                <table className="min-w-[640px] w-full text-sm">
                                    <thead>
                                        <tr className="bg-primary text-secondary">
                                            <th className="text-left p-3 font-bold">Journey</th>
                                            <th className="text-left p-3 font-bold">Main document</th>
                                            <th className="text-left p-3 font-bold">Key check</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="p-3 border-b border-primary/10 font-bold">EU or Northern Ireland</td>
                                            <td className="p-3 border-b border-primary/10">European pet passport</td>
                                            <td className="p-3 border-b border-primary/10">Identity and rabies entries remain valid</td>
                                        </tr>
                                        <tr className="bg-secondary/40">
                                            <td className="p-3 border-b border-primary/10 font-bold">Most non-EU origins</td>
                                            <td className="p-3 border-b border-primary/10">EU animal health certificate plus declaration</td>
                                            <td className="p-3 border-b border-primary/10">Issued or endorsed by the competent authority and used within its entry-validity window</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-bold">Specific passport exceptions</td>
                                            <td className="p-3">Qualifying passport</td>
                                            <td className="p-3">Country, passport model and health entries satisfy the current exception</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p>
                                For most journeys from outside the EU, the document and identity checks at the first EU point of entry must take place within 10 days after the official vet issues the certificate. For travel by sea, add the length of the sea crossing.
                            </p>
                            <p>
                                For a certificate issued now, use the current model from the authority in your country of departure. Check the issue date against the date you enter the EU, even if you reach Germany later.
                            </p>
                            <div className="guide-note my-6 not-prose">
                                <h3 className="font-bold text-primary">Already in the EU?</h3>
                                <p>For a later trip to another EU country, check the date of the entry inspection and when the rabies vaccination expires.</p>
                                <Link to="/blog/eu-pet-passport-germany" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Check whether your certificate covers your next trip</Link>
                            </div>

                            <h2 id="titration" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                4. When the rabies antibody test is required
                            </h2>
                            <p>
                                Check the current official non-EU country list. If the origin is not covered by the listed-country exemption, the rabies antibody titration route normally requires:
                            </p>
                            <ul>
                                <li>a blood sample collected by an authorised veterinarian at least 30 days after the primary rabies vaccination, or during a continuously valid vaccination series;</li>
                                <li>a result of at least 0.5 IU/ml from a designated laboratory;</li>
                                <li>the official laboratory report attached to the animal health certificate; and</li>
                                <li>the sample collected no less than 90 days before the certificate is issued.</li>
                            </ul>
                            <p>
                                A satisfactory test generally does not need repeating when every later rabies booster is administered before the previous vaccination expires. A specific re-entry exception can also remove the 90-day wait when the test was completed and recorded before an EU-resident pet left the EU.
                            </p>

                            <h2 id="owner-number" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                5. Owner travel, authorised persons and pet numbers
                            </h2>
                            <div className="guide-entry my-6 not-prose space-y-4">
                                <div>
                                    <h3 className="font-bold text-primary mb-1">The owner can travel separately within five days</h3>
                                    <p className="text-sm text-primary/75">
                                        An authorised person can accompany the pet when the owner travels within five days before or after the pet and the required written declaration is carried.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary mb-1">Missing the five-day condition changes the rule set</h3>
                                    <p className="text-sm text-primary/75">
                                        A longer gap does not automatically make the movement commercial. It means the simplified non-commercial owner-linked route no longer applies, so the competent authority must identify the animal-health conditions for that movement.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary mb-1">The ordinary maximum is five pets</h3>
                                    <p className="text-sm text-primary/75">
                                        More than five dogs, cats or ferrets can use the event exception only when they are over six months old and documented for a competition, exhibition, sporting event, or training for such an event. Otherwise, a different entry rule set applies.
                                    </p>
                                </div>
                            </div>

                            <h2 id="germany-checks" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                6. Germany-specific checks before booking
                            </h2>
                            <div className="grid md:grid-cols-2 gap-5 my-8 not-prose">
                                <div className="guide-comparison">
                                    <h3 className="font-bold text-primary mb-2">Travellers’ point of entry</h3>
                                    <p className="text-sm text-primary/75 mb-3">
                                        If your route requires a designated point of entry, choose the first EU country on your route from the official list. For example, if you enter the EU in France and then drive to Germany, check the French entry points.
                                    </p>
                                    <a
                                        href={EU_ENTRY_POINTS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                    >
                                        EU travellers’ points of entry
                                    </a>
                                </div>
                                <div className="guide-urgent">
                                    <h3 className="font-bold text-primary mb-2">Dangerous-dog restrictions</h3>
                                    <p className="text-sm text-primary/75 mb-3">
                                        Germany has a separate federal import restriction for specific breeds and crosses, plus destination-state keeping rules.
                                    </p>
                                    <div className="flex flex-col items-start gap-1">
                                        <Link
                                            to="/blog/moving-to-germany-with-restricted-dog"
                                            className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                        >
                                            Restricted-dog relocation checklist
                                        </Link>
                                        <Link
                                            to="/blog/restricted-dog-laws-by-country"
                                            className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4 sm:ml-4"
                                        >
                                            Compare restricted-dog laws by country
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className="guide-note my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Birds, rabbits, reptiles and other pets</h3>
                                <p className="text-sm text-primary/80">
                                    The passport and rabies workflow above is specific to dogs, cats and ferrets. Other species follow national and species-specific conditions, so check Germany’s current rules and any transit-country requirements separately.
                                </p>
                            </div>

                            <div className="guide-entry my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Entry-information notice</h3>
                                <p className="text-sm text-primary/70">
                                    This guide is general information, not an entry clearance. Origin, transit, ownership transfer, animal count, vaccination history and species can change the applicable route. Confirm the final checklist with the competent authority and official veterinarian before travel.
                                </p>
                            </div>

                            <div className="guide-note my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Moving into rented housing?</h3>
                                <p className="text-sm text-primary/75 mb-3">
                                    Pet entry documents do not replace a landlord or lease decision. Prepare for the housing search separately and get any required consent for the specific animal in writing.
                                </p>
                                <Link
                                    to="/blog/pet-friendly-apartments-germany"
                                    className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4"
                                >
                                    Pet-friendly apartments in Berlin guide
                                </Link>
                            </div>

                            <section aria-labelledby="arrival-care-heading" className="guide-entry not-prose my-8">
                                <h2 id="arrival-care-heading" className="text-xl font-bold text-primary">After arrival: organise everyday care</h2>
                                <p className="mt-2 text-sm leading-relaxed text-primary/75">These tasks do not replace border-entry requirements. Arrange a local vet, bring existing medical records, check dog registration and tax where you live, and confirm any housing consent separately.</p>
                                <nav aria-label="Care after moving" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-accent-ink">
                                    <Link to="/vets/stuttgart" className="inline-flex min-h-11 items-center underline underline-offset-4">Find a vet in Stuttgart</Link>
                                    <Link to="/vets/leipzig" className="inline-flex min-h-11 items-center underline underline-offset-4">Find a vet in Leipzig</Link>
                                    <Link to="/blog/first-vet-visit-germany" className="inline-flex min-h-11 items-center underline underline-offset-4">Prepare your first appointment</Link>
                                    <Link to="/blog/hundesteuer-dog-tax-germany" className="inline-flex min-h-11 items-center underline underline-offset-4">Dog registration and tax guide</Link>
                                </nav>
                            </section>

                            <AffiliateBanner
                                ariaLabel="Sponsored Hund unterwegs dog-supplies option"
                                description="Hund unterwegs sells dog supplies for German households. It is a retailer recommendation, not a veterinary or travel-authority endorsement. Check the product details, delivery terms and suitability for your dog before ordering."
                                eyebrow="Practical supplies for the move"
                                href={AFFILIATE_LINKS.hundUnterwegs.movingBanner}
                                id="hund-unterwegs-banner"
                                linkLabel="Browse Hund unterwegs dog supplies"
                                provider="Hund unterwegs"
                                title="Preparing your dog for the move?"
                                trackingLocation="HundUnterwegs_MovingBanner"
                            />

                            <div className="not-prose">
                                <Link
                                    to="/"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-6 py-3 font-bold transition-colors"
                                >
                                    Find an English-speaking vet in Germany
                                </Link>
                            </div>
                        </div>

                        <GuideFaq items={questions} />
                    </div>
        </ArticleLayout>
    );
}
