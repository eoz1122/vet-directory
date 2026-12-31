/* @guide
{
    "url": "/blog/moving-to-germany-with-restricted-dog",
    "title": "Moving to Germany With a Pit Bull or Restricted Dog",
    "emoji": "🧭",
    "category": "Moving",
    "desc": "Use a sample enquiry to ask about your dog, check the paperwork for your starting country and confirm connections before you pay.",
    "topics": ["moving", "travel", "legal", "dog"],
    "order": 22
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import GuideFaq from '../components/GuideFaq';
import RestrictedDogLinks from '../components/RestrictedDogLinks';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = 'Moving a Restricted Dog to Germany | Travel Checklist';
const ARTICLE_DESCRIPTION = 'Before you book transport to Germany, get written answers about your dog, check the travel documents for your route and confirm each stop with the carrier.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/blog/moving-to-germany-with-restricted-dog';
const DATE_PUBLISHED = '2026-09-10';
const DATE_MODIFIED = '2026-12-31';

const FEDERAL_IMPORT_LAW_URL = 'https://www.gesetze-im-internet.de/hundverbreinfg/__2.html';
const FEDERAL_EXCEPTIONS_URL = 'https://www.gesetze-im-internet.de/hundverbreinfvo/__2.html';
const CUSTOMS_GUIDANCE_URL = 'https://www.zoll.de/DE/Privatpersonen/Reisen/Rueckkehr-aus-einem-Nicht-EU-Staat/Einschraenkungen/Gefaehrliche-Hunde/gefaehrliche_hunde.html';
const CUSTOMS_STATE_RULES_URL = 'https://www.zoll.de/DE/Privatpersonen/Reisen/Reisen-nach-Deutschland-aus-einem-nicht-eu-Staat/Einschraenkungen/Gefaehrliche-Hunde/regelungen_bundeslaender.html';
const EU_PET_TRAVEL_URL = 'https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm';
const EU_COUNTRY_LIST_URL = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/listing-territories-and-non-eu-countries_en';
const EU_ENTRY_POINTS_URL = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travellers-points-entry_en';
const EU_TRAVEL_FAQ_URL = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/faqs_en';
const UK_HEALTH_CERTIFICATE_URL = 'https://www.gov.uk/taking-your-pet-abroad/getting-an-animal-health-certificate';
const USDA_GERMANY_URL = 'https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-germany';

const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const tableOfContents = [
    { id: 'federal-gate', label: '1. Ask about your dog' },
    { id: 'origin-route', label: '2. EU, UK, US and Other Origins' },
    { id: 'transit-carrier', label: '3. Transit Countries and Airlines' },
    { id: 'destination-decision', label: '4. Check the written reply' },
    { id: 'go-no-go', label: '5. What to carry' },
];

const originRoutes = [
    {
        title: 'EU country or Northern Ireland',
        summary: 'Ask your vet to scan the chip and compare its number with the pet passport. Check the rabies vaccination date and validity before choosing a travel date.',
        linkHref: EU_PET_TRAVEL_URL,
        linkLabel: 'EU pet travel rules',
    },
    {
        title: 'Great Britain',
        summary: 'If you live in England, Scotland or Wales, you usually need a new animal health certificate for each trip. Plan EU entry within ten days of issue and book an official vet accordingly.',
        linkHref: UK_HEALTH_CERTIFICATE_URL,
        linkLabel: 'Great Britain animal health certificate',
    },
    {
        title: 'United States',
        summary: 'Use the current Germany form on the USDA site. Ask an accredited vet to plan the certificate appointment and allow time for USDA endorsement.',
        linkHref: USDA_GERMANY_URL,
        linkLabel: 'USDA Germany pet travel steps',
    },
    {
        title: 'Other non-EU country',
        summary: 'Ask about the rabies antibody blood test first. Check the EU country list with your vet, then confirm the certificate and the entry point you can use.',
        linkHref: EU_COUNTRY_LIST_URL,
        linkLabel: 'EU non-EU country list',
    },
];

const decisionFile = [
    {
        title: 'Identity and permission',
        text: 'Pack official identity evidence and any certificates required for your exception. For the German restricted-dog checks, bring originals and officially certified German translations of foreign-language documents.',
    },
    {
        title: 'Vet paperwork',
        text: 'Bring the passport or health certificate for this route, vaccination record and any required blood-test result or written authorisation.',
    },
    {
        title: 'Journey details',
        text: 'Keep the carrier’s confirmation, crate measurements, entry point and contact details for each connection where you can reach them without internet access.',
    },
];

const questions = [
    {
        question: 'What if my dog’s records give different breed names?',
        answer: 'Send both records and the chip number to the authorities. Explain the difference, ask what evidence they will accept and keep their replies with the original records.',
    },
    {
        question: 'What if my connection changes after booking?',
        answer: 'Check the replacement airport and operating airline before accepting the change. Ask who collects your dog if you miss the onward flight and whether that requires entering the transit country.',
    },
    {
        question: 'What if I change my German address?',
        answer: 'Give the authority at the new address the previous reply and your dog’s details. Ask whether a different rule or permit applies. If you change state, confirm the effect on entry with Customs too.',
    },
    {
        question: 'Can a friend travel with my dog?',
        answer: 'Ask the official vet whether the trip qualifies as non-commercial pet travel. Under the usual EU route an authorised person needs written permission and must travel with the dog within five days of your own trip. Check the breed rules for the person accompanying the dog as well.',
    },
    {
        question: 'What if I need to postpone the journey?',
        answer: 'Send the new dates to your vet and the carrier. Recheck the certificate’s entry window, vaccination validity, any time-limited permission and the reservation for the dog.',
    },
];

export default function RestrictedDogMoveGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta name="keywords" content="moving to Germany with pit bull, bringing restricted dog to Germany, Germany dog import ban, move American Staffordshire Terrier Germany, restricted breed relocation Germany" />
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
                            eyebrow="Travel checklist"
                            title="Moving to Germany with a restricted dog"
                            review="Travel sources checked 31 December 2026"
                        />

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <div className="guide-urgent my-6 not-prose">
                                <h2 className="font-bold text-xl mb-2">Do not book non-refundable transport yet</h2>
                                <p>
                                    Germany generally prohibits bringing a Pit Bull Terrier or its crosses into the country. The four-week visitor exception cannot cover a permanent move.
                                </p>
                            </div>
                            <ol aria-label="Before you book">
                                <li>Ask German Customs and the authority at your destination whether you can bring and keep this dog.</li>
                                <li>Ask your vet which records and dates your route requires.</li>
                                <li>Check each stop and get the operating carrier’s agreement in writing.</li>
                            </ol>

                            <RestrictedDogLinks current="move" />

                            <ArticleCover
                                image="restricted-dog-move-brindle-moving-box"
                                alt="A brindle dog beside a sealed moving box."
                            />

                            <TableOfContents className="not-prose" items={tableOfContents} />

                            <h2 id="federal-gate" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                1. Ask about your dog and your destination
                            </h2>
                            <p>
                                Send the same details to German Customs and the local public order office (Ordnungsamt) where you plan to live. Keep the replies separate. Customs can explain the border rule. The local office can tell you what you need at home.
                            </p>
                            <h3 className="font-bold text-primary">A message you can adapt</h3>
                            <blockquote className="guide-note my-5">
                                I plan to move with my dog, recorded as [breed or cross], to [address] on [date]. We will travel from [country] via [stops]. Which restrictions apply to this dog? What evidence or permission do I need before we leave, and where should I send it?
                            </blockquote>
                            <p>
                                Include the breed records and ask how to supply identification documents securely. A Rottweiler is outside the four named breeds, but the destination state’s classification can still affect entry.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4 my-6 not-prose">
                                <a href={FEDERAL_IMPORT_LAW_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action inline-flex min-h-11 items-center px-4 font-bold text-accent-ink underline underline-offset-4">
                                    Federal import restriction law
                                </a>
                                <a href={FEDERAL_EXCEPTIONS_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action inline-flex min-h-11 items-center px-4 font-bold text-accent-ink underline underline-offset-4">
                                    Federal exceptions regulation
                                </a>
                                <a href={CUSTOMS_GUIDANCE_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action inline-flex min-h-11 items-center px-4 font-bold text-accent-ink underline underline-offset-4">
                                    German Customs breed guidance
                                </a>
                                <a href={CUSTOMS_STATE_RULES_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action inline-flex min-h-11 items-center px-4 font-bold text-accent-ink underline underline-offset-4">
                                    German Customs state overview
                                </a>
                            </div>

                            <h2 id="origin-route" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                2. Match your origin to the animal-health route
                            </h2>
                            <p>
                                Tell your vet where you live, where the dog has been and who will travel with it. Ask which steps can take months and which documents must wait until the departure date is firm.
                            </p>

                            <div className="grid md:grid-cols-2 gap-5 my-6 not-prose">
                                {originRoutes.map((route) => (
                                    <section key={route.title} className="guide-comparison">
                                        <h3 className="font-bold text-primary text-lg mb-2">{route.title}</h3>
                                        <p className="text-sm text-primary/80 mb-4">{route.summary}</p>
                                        <a href={route.linkHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4">
                                            {route.linkLabel}
                                        </a>
                                    </section>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 my-8 not-prose">
                                <Link to="/blog/moving-to-germany-with-pet" className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    Germany pet entry checklist
                                </Link>
                                <a href={EU_ENTRY_POINTS_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    EU travellers’ points of entry
                                </a>
                            </div>

                            <h2 id="transit-carrier" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                3. Check every transit country and carrier separately
                            </h2>
                            <p>
                                Do not assume that an airside connection removes national breed rules. Ask the relevant transit authority what happens if the dog changes terminals, clears immigration, is collected during disruption, or must leave the secure area. For a road journey, check every country crossed.
                            </p>
                            <p>
                                Ask the operating carrier, not only the booking website, whether it accepts the exact breed, crossbreed description, crate and route. Airline acceptance does not make the import legal, and government permission does not force a carrier to transport the dog.
                            </p>
                            <a href={EU_TRAVEL_FAQ_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4 not-prose">
                                European Commission pet-travel FAQ
                            </a>

                            <h2 id="destination-decision" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                4. Check the written reply against your plans
                            </h2>
                            <p>
                                Check that each answer covers a permanent move, the correct dog and the actual address. If the reply mentions a visitor exception or a different municipality, ask for clarification before paying.
                            </p>
                            <p>
                                If you need a permit, find out when it must be issued. Keep the permit itself as well as the correspondence. A local vet can help you check the chip and health records.
                            </p>

                            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 my-8 not-prose">
                                <Link to="/blog/breed-restrictions-germany" className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    German breed rules explained
                                </Link>
                                <Link to="/vets/berlin" className="guide-secondary-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    English-speaking vets in Berlin
                                </Link>
                                <Link to="/vets/hamburg" className="guide-secondary-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    English-speaking vets in Hamburg
                                </Link>
                                <Link to="/vets/munich" className="guide-secondary-action inline-flex min-h-11 items-center justify-center px-5 py-2.5 font-bold text-sm transition-colors">
                                    English-speaking vets in Munich
                                </Link>
                            </div>

                            <h2 id="go-no-go" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                5. What to carry on the day
                            </h2>
                            <div className="guide-entry my-6 not-prose space-y-5">
                                {decisionFile.map((step, index) => (
                                    <div key={step.title} className="flex items-start gap-4">
                                        <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                            {index + 1}
                                        </span>
                                        <div>
                                            <p className="font-bold text-primary">{step.title}</p>
                                            <p className="text-primary/70 text-sm mt-1">{step.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="guide-entry my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Entry-information notice</h3>
                                <p className="text-sm text-primary/70">
                                    This checklist is for owners travelling with their own dog. For a sale, adoption involving a transfer of ownership or unaccompanied transport, ask the official vet which rules apply. This page cannot give legal clearance.
                                </p>
                            </div>
                        </div>

                        <GuideFaq items={questions} />
            </ArticleLayout>
        </div>
    );
}
