/* @guide
{
    "url": "/guides/pet-emergency-germany",
    "title": "Emergency Vet Germany: Night & Weekend Help",
    "emoji": "🚑",
    "category": "Emergency",
    "desc": "Find your local emergency vet, check when to call or go straight in, and see how night and weekend fees work.",
    "topics": ["emergency", "vet-care", "costs", "dog", "cat"],
    "relatedTopics": ["emergency", "language", "vet-care", "billing", "directory"],
    "order": 1
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import GuideDisclaimer from '../components/GuideDisclaimer';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = 'Emergency Vet Germany (2026): Night, Weekend and 24-Hour Help';
const ARTICLE_DESCRIPTION = 'Find an emergency vet in Germany. Check when to call or go directly, what to say in German and how much the night or weekend fee adds to your bill.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/guides/pet-emergency-germany';
const DATE_PUBLISHED = '2025-01-01';
const DATE_MODIFIED = '2026-12-31';

const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishspeakinggermany.online/' },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://englishspeakinggermany.online/blog' },
        { '@type': 'ListItem', position: 3, name: 'Emergency Vet Germany', item: ARTICLE_URL },
    ],
};

const regionalGuides = [
    ['Berlin', '/guides/emergency-vets-berlin', 'Valera asks you to come straight in for life-threatening cases. Call Bärenwiese first after hours.'],
    ['Bonn', '/guides/emergency-vets-bonn', 'The rota is for patients of member practices. Check membership and call the duty vet.'],
    ['Bremen', '/guides/emergency-vets-bremen', 'Call first for city duty. Heading to Posthausen with a life-threatening case? Leave immediately and call when safe.'],
    ['Cologne', '/guides/emergency-vets-cologne', 'Call the assigned duty practice first. Köln-Süd accepts direct arrivals in acute emergencies.'],
    ['Dresden', '/guides/emergency-vets-dresden', 'Stay on the line after the announcement to reach the duty practice.'],
    ['Düsseldorf', '/guides/emergency-vets-duesseldorf', 'Call AniCura if you can. If nobody answers, check the alternatives without waiting for a callback.'],
    ['Essen and Dortmund (Ruhr)', '/guides/emergency-vets-ruhr', 'Call Dr Apelt in Essen or check Dortmund’s rota. For Recklinghausen, check the clinic’s arrival instructions.'],
    ['Frankfurt', '/guides/emergency-vets-frankfurt', 'Call Kalbach first. Hofheim’s phone is unstaffed at night and on weekends. Check its admission rules.'],
    ['Hamburg', '/blog/emergency-vet-hamburg-english', 'Use the duty line, then call the assigned practice before leaving.'],
    ['Hannover', '/guides/emergency-vets-hannover', 'TiHo has different emergency contacts for dogs and cats than for exotic pets.'],
    ['Karlsruhe', '/guides/emergency-vets-karlsruhe', 'Call the practice named on the recording. Use the duty line overnight.'],
    ['Leipzig', '/guides/emergency-vets-leipzig', 'Go straight to the university small-animal clinic for life-threatening emergencies.'],
    ['Mainz', '/guides/emergency-vets-mainz', 'Call the practice on today’s rota. Check when Hofheim accepts direct arrivals and when you need a referral.'],
    ['Munich', '/guides/emergency-vets-munich', 'For a dog or cat emergency at LMU, go directly. Check its current treatment limits.'],
    ['Münster', '/guides/emergency-vets-muenster', 'Check the start times on the duty calendar. Two practices can share a shift. Call before travelling.'],
    ['Nuremberg', '/guides/emergency-vets-nuremberg', 'Go directly to Hafen for an acute life-threatening emergency. After hours it only sees critical cases.'],
    ['Stuttgart', '/guides/emergency-vets-stuttgart', 'Call the vet named by the city service. Plieningen accepts direct emergency arrivals.'],
] as const;

const emergencySigns = [
    'Loss of consciousness or collapse',
    'Difficulty breathing',
    'Heavy or uncontrolled bleeding',
    'Very pale gums or other mucous membranes',
    'Seizures',
    'Difficulty urinating',
    'Persistent bloody diarrhoea or bloody vomiting with increasing weakness',
    'Sudden paralysis of the legs',
    'Eye injuries',
    'Swallowed foreign objects or toxins',
    'Scalds, burns, heatstroke, or a serious traffic accident',
];

const preparationItems = [
    'Save your regular vet’s phone number and ask which service covers nights and weekends.',
    'Keep a secure carrier or lead where you can reach it quickly.',
    'Save your pet insurance details, medication list, and important medical records.',
    'Ask the receiving practice which payment methods it accepts.',
];

const tableOfContents = [
    { id: 'find-help', label: 'Find your city' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call-first', label: 'What to say in German' },
    { id: 'fees', label: 'Official GOT emergency fees' },
    { id: 'same-day', label: 'Same-day appointments' },
    { id: 'prepare', label: 'Prepare before an emergency' },
];

export default function PetEmergencyGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta name="keywords" content="emergency vet Germany, night vet Germany, weekend vet Germany, veterinary duty service Germany, Tierarzt Notdienst" />
                <meta property="og:title" content={ARTICLE_TITLE} />
                <meta property="og:description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={ARTICLE_URL} />
                <link rel="canonical" href={ARTICLE_URL} />
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
            </Helmet>

            <ArticleLayout>
                        <ArticleHeader
                            eyebrow="Emergency guide"
                            title={ARTICLE_TITLE}
                            review="Local routes, warning signs and fees checked on 14 December 2026."
                        />
                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <div className="guide-urgent my-6 not-prose">
                                <p className="font-bold text-red-900 text-lg mb-2">
                                    Where should you go for emergency vet care in Germany?
                                </p>
                                <p>
                                    If your pet may be in danger, seek veterinary help now. If the emergency clinic says to
                                    <strong> go straight in</strong>, do not wait for someone to answer the phone.
                                    For a rotating service, call the duty practice before travelling.
                                </p>
                                <a className="mt-3 inline-flex min-h-11 items-center font-bold underline" href="#find-help">
                                    Find emergency help near you
                                </a>
                            </div>
                            <TableOfContents items={tableOfContents} />

                            <h2 id="find-help" className="text-3xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Choose the city where you are now
                            </h2>
                            <p>
                                There’s no single nationwide veterinary emergency number for local duty services.
                                Check the date, time and type of animal. A clinic can have a team on site overnight even when its phone is unstaffed.
                            </p>
                            <p>
                                <strong>Outside these areas?</strong> Your vet’s voicemail may name the duty practice.
                                You can also find your region in the{' '}
                                <a href="https://bundestieraerztekammer.de/btk/mitglieder/" aria-label="German state veterinary chambers"
                                    target="_blank" rel="noopener noreferrer">German state veterinary chambers</a> list
                                and look for <span lang="de">Notdienst</span> (emergency service).
                            </p>
                            <nav aria-label="Regional emergency guides" className="grid md:grid-cols-2 gap-x-5 my-6 not-prose">
                                {regionalGuides.map(([city, path, guidance]) => {
                                    const descriptionId = path.split('/').pop();
                                    return (
                                        <Link
                                            key={path}
                                            to={path}
                                            aria-label={city + ' emergency vet guide'}
                                            aria-describedby={descriptionId}
                                            className="guide-resource transition-colors"
                                        >
                                            <strong className="block mb-1">{city}</strong>
                                            <span className="block text-sm leading-relaxed" id={descriptionId}>{guidance}</span>
                                        </Link>
                                    );
                                })}
                            </nav>

                            <h2 id="warning-signs" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Warning signs in the official veterinary guide
                            </h2>
                            <p>
                                The German Federal Chamber of Veterinarians lists these examples in its{' '}
                                <a href="https://www.bundestieraerztekammer.de/tierhalter/" target="_blank" rel="noopener noreferrer"
                                    aria-label="Official German veterinary emergency guide">official German veterinary emergency guide</a>.
                                Look for <span lang="de">Schnelle Hilfe für Hund, Katze &amp; Co.</span> on the page.
                                If you are unsure, ask a vet immediately, even if your pet’s symptoms are missing from this list.
                            </p>
                            <div className="guide-entry my-8 not-prose">
                                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-primary/80">
                                    {emergencySigns.map((sign) => (
                                        <li key={sign} className="flex gap-3">
                                            <span className="text-red-600" aria-hidden="true">●</span>
                                            <span>{sign}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p>
                                If your pet may have swallowed something dangerous, tell the vet what it was and when it happened.
                                Follow the vet’s instructions for getting there safely.
                            </p>

                            <h2 id="call-first" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                What can I say on the phone?
                            </h2>
                            <p>
                                Say what happened, where you are and how soon you can get there. Ask whether the team can treat
                                your animal and which entrance to use. English may not be available on every shift.
                            </p>
                            <div className="guide-emphasis text-secondary my-8 not-prose">
                                <p className="text-lg mb-3" lang="de">
                                    Mein Tier hat einen Notfall. Können wir jetzt zu Ihnen kommen?
                                    Welchen Eingang sollen wir nehmen? Spricht jemand Englisch?
                                </p>
                                <p>
                                    My pet has an emergency. Can we come to you now? Which entrance should we use?
                                    Does anyone speak English?
                                </p>
                            </div>

                            <ArticleCover
                                image="emergency-vet-greyhound-phone"
                                alt="A greyhound rests a paw on a phone showing a call symbol."
                            />

                            <h2 id="fees" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                What does an emergency visit cost?
                            </h2>
                            <p>
                                The standard emergency charge is <strong>€50 net, or €59.50 gross</strong> with 19% VAT.
                                That is the fixed fee alone. For qualifying emergency care, the vet also charges
                                <strong> two to four times the GOT rate</strong> for each veterinary service.
                                The GOT is Germany’s veterinary fee schedule. Medicines and materials can add to the bill.
                            </p>
                            <p>
                                The vet may charge the fixed fee only once for the same matter, even if several of your animals need care.
                                A vet can waive it in a justified individual case by prior written agreement.
                            </p>
                            <h3>When does the emergency fee apply?</h3>
                            <ul className="guide-entry space-y-2">
                                <li><strong>Nights</strong> from 18:00 to 08:00 the following day</li>
                                <li><strong>Weekends</strong> from Friday 18:00 to Monday 08:00</li>
                                <li><strong>Public holidays</strong> all day, from midnight to midnight</li>
                            </ul>
                            <p>
                                These are billing periods. Each practice sets its own opening hours.
                                The charge applies to emergency service during those periods.
                                A regular consultation does not automatically incur the fee just because it falls on an evening or weekend.
                            </p>
                            <div className="flex flex-wrap gap-x-5 text-base font-bold">
                                <a href="https://www.gesetze-im-internet.de/got_2022/__2.html" target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center underline">Federal GOT section 2</a>
                                <a href="https://www.gesetze-im-internet.de/got_2022/__4.html" target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center underline">Federal GOT section 4</a>
                                <a href="https://www.gesetze-im-internet.de/ustg_1980/__12.html" target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center underline">VAT Act section 12</a>
                            </div>

                            <h2 id="same-day" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Can you book a same-day vet appointment online?
                            </h2>
                            <p>
                                Some practices offer online booking, but a same-day appointment is never guaranteed and
                                an online calendar should never delay emergency care. For a non-emergency same-day
                                request, find a nearby practice and call to ask about current availability. For urgent
                                symptoms, use the emergency route above instead.
                            </p>
                            <Link
                                to="/"
                                className="guide-action inline-flex min-h-11 items-center font-bold px-6 py-3 no-underline transition-colors"
                            >
                                Find a regular English-speaking vet
                            </Link>

                            <h2 id="prepare" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Prepare before an emergency
                            </h2>
                            <div className="guide-entry my-8 not-prose">
                                <ul className="space-y-4 text-primary/80">
                                    {preparationItems.map((item) => (
                                        <li key={item} className="flex gap-3">
                                            <span className="text-green-700" aria-hidden="true">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <GuideDisclaimer emergency />
            </ArticleLayout>
        </div>
    );
}
