/* @guide
{
    "url": "/guides/emergency-vets-bremen",
    "title": "Emergency Vet Bremen: Official Duty Number & Hours",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "When to leave for Tierklinik Posthausen immediately and how to call Bremen’s city duty service before visiting the practice on duty.",
    "topics": ["emergency", "vet-care", "costs", "bremen", "dog", "cat"],
    "order": 10
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { WARNING_SIGNS_URL } from '../content/emergencySources';
import { EmergencyCall, EmergencyFees } from '../components/EmergencyGuideSections';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vet Bremen: Official Duty Number & Hours (2026)';
const DESCRIPTION = 'Find the number to call before visiting Bremen’s duty practice and how to reach Tierklinik Posthausen immediately in a life-threatening emergency.';
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-bremen';
const DATE_PUBLISHED = '2026-07-26';
const DATE_MODIFIED = '2026-12-31';

const DUTY_PHONE = '0421 43 81 67';
const DUTY_PHONE_HREF = 'tel:+49421438167';
const CHAMBER_URL = 'https://tieraerztekammer-bremen.org/notdienst/';
const BREMEN_GOV_URL = 'https://www.gesundheit.bremen.de/das-ressort/stabsbereich-landesbeauftragte-fuer-den-tierschutz/tiernotfall-46575';

const ARTICLE_SCHEMA = {
    ...generateArticleSchema(TITLE, DESCRIPTION, URL, DATE_PUBLISHED, DATE_MODIFIED),
    url: URL,
};

const POSTHAUSEN = {
    name: 'Tierklinik Posthausen',
    phone: '04297 168990',
    phoneHref: 'tel:+494297168990',
    website: 'https://tierklinik-posthausen.de/notdienst-infos/',
    description: 'Posthausen treats severe and life-threatening emergencies around the clock. If your pet’s life is in danger, leave immediately and phone the clinic as soon as it is safe.',
};

const FALLBACK_CLINICS = [
    POSTHAUSEN,
    {
        name: 'Klinik für Kleintiere Sottrum',
        phone: '04264 2240',
        phoneHref: 'tel:+4942642240',
        website: 'https://klinik-fuer-kleintiere.de/kontakt/',
        description: 'The clinic publishes a 24-hour emergency service. Telephone contact remains the first step.',
    },
    {
        name: 'TiHo Hannover Small Animal Clinic',
        phone: '0511 953-6200',
        phoneHref: 'tel:+495119536200',
        website: 'https://www.tiho-hannover.de/notdienst',
        description: 'TiHo publishes round-the-clock emergency access for its Small Animal Clinic in Hannover.',
    },
];

const WARNING_SIGNS = [
    'Unconsciousness or collapse',
    'Difficulty breathing',
    'Very pale or white mucous membranes',
    'Heavy or uncontrolled bleeding',
    'Repeated or prolonged seizures',
    'Sudden paralysis',
    'Difficulty or inability to urinate',
    'Persistent bloody vomiting or diarrhoea with increasing weakness',
    'Eye injuries',
    'Suspected poisoning or a swallowed foreign object',
    'Heatstroke, burns, or scalds',
    'A serious traffic accident or bite injury',
];

const CALL_HEADING = 'Register with Bremen’s duty practice';

const TABLE_OF_CONTENTS = [
    { id: 'official-service', label: 'Official Bremen duty service' },
    { id: 'hours', label: 'Current service hours' },
    { id: 'outside-hours', label: 'Help outside those hours' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: CALL_HEADING },
    { id: 'fees', label: 'Official emergency fees' },
    { id: 'regular-vets', label: 'Regular and nearby vet guides' },
];

export default function EmergencyVetBremenGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Bremen, Tierarzt Notdienst Bremen, veterinary emergency Bremen, night vet Bremen, weekend vet Bremen"
                />
                <link rel="canonical" href={URL} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={URL} />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <script type="application/ld+json">{JSON.stringify(ARTICLE_SCHEMA)}</script>
            </Helmet>

            <ArticleLayout>
                        <span className="text-sm font-bold uppercase tracking-wider text-accent-ink">
                            Emergency Guide
                        </span>
                        <h1 className="mb-6 mt-2 text-4xl font-bold leading-tight text-primary md:text-5xl">
                            {TITLE}
                        </h1>
                        <p className="mb-8 text-sm text-primary/60">
                            Bremen duty hours and Posthausen arrival instructions checked on 13 December 2026. Other clinic details, warning signs and fees checked against official sources on 26 July 2026.
                        </p>

                        <section aria-labelledby="posthausen-intake" className="guide-urgent mb-6">
                            <h2 id="posthausen-intake" className="mb-2 text-lg font-bold text-red-900">
                                Life-threatening emergency
                            </h2>
                            <p className="mb-4 text-red-900">
                                If your pet’s life is in danger, leave for Tierklinik Posthausen immediately. Ask a passenger to call on the way. If you’re travelling alone, call as soon as it’s safe.
                            </p>
                            <a href={POSTHAUSEN.phoneHref} className="guide-action inline-flex min-h-11 w-full items-center justify-center px-5 py-3 text-center font-bold sm:w-auto">
                                Call {POSTHAUSEN.name} {POSTHAUSEN.phone}
                            </a>
                        </section>

                        <section aria-labelledby="bremen-duty-intake" className="guide-emphasis mb-8 text-secondary">
                            <h2 id="bremen-duty-intake" className="mb-2 text-lg font-bold">
                                Bremen city duty service
                            </h2>
                            <p className="mb-5 text-lg leading-relaxed">
                                Call to register and find out which practice is on duty before you travel. The city line is open weekdays from 18:00 to 22:00 and weekends and public holidays from 08:00 to 22:00.
                            </p>
                            <a
                                href={DUTY_PHONE_HREF}
                                aria-label="Call the official Bremen veterinary duty service"
                                className="guide-action inline-flex min-h-11 w-full items-center justify-center px-5 py-3 text-center font-black transition-colors sm:w-auto"
                            >
                                Call {DUTY_PHONE}
                            </a>
                        </section>

                        <div className="guide-urgent mb-8">
                            <p className="mb-2 text-lg font-bold text-red-900">
                                If your animal may be in danger, contact a veterinary professional now.
                            </p>
                            <p className="text-red-900/80">
                                Do not use this page to decide that a symptom is safe to delay. The duty service or receiving clinic should assess the urgency.
                            </p>
                        </div>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                Use the <a href="#call">German phrases for this call</a> if you need help explaining the emergency.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="official-service" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Bremen&apos;s official veterinary duty service
                            </h2>
                            <p>
                                The Bremen Veterinary Chamber publishes <strong>{DUTY_PHONE}</strong> as the official central number for the city&apos;s veterinary duty service. It describes the service as an on-call rota, so the receiving practice can change.
                            </p>
                            <p>
                                Telephone registration is mandatory. Do not travel to a practice based only on an old directory entry, search result, or saved address.
                            </p>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href={CHAMBER_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Official Bremen veterinary duty service"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Official Bremen veterinary duty service
                                </a>
                                <a
                                    href={BREMEN_GOV_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Official Bremen animal-emergency guidance"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Official Bremen animal-emergency guidance
                                </a>
                            </div>

                            <h2 id="hours" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Current Bremen duty-service hours
                            </h2>
                            <div className="my-6 grid gap-4 not-prose sm:grid-cols-2">
                                <div className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink">
                                        Monday to Friday
                                    </p>
                                    <p className="mt-2 text-2xl font-black text-primary">18:00 to 22:00</p>
                                </div>
                                <div className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink">
                                        Saturday, Sunday, and public holidays
                                    </p>
                                    <p className="mt-2 text-2xl font-black text-primary">08:00 to 22:00</p>
                                </div>
                            </div>
                            <p>
                                These hours come from the Bremen Veterinary Chamber. Recheck the official page when you need help because duty arrangements can change.
                            </p>

                            <h2 id="outside-hours" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Help outside the Bremen duty-service hours
                            </h2>
                            <p>
                                The Bremen Veterinary Chamber directs owners to clinics outside the city when its central duty service is closed. The three contacts below are the chamber-listed options, and each provider currently publishes emergency access on its own website.
                            </p>
                            <div className="my-8 grid gap-5 not-prose">
                                {FALLBACK_CLINICS.map((clinic) => (
                                    <section key={clinic.name} className="guide-entry">
                                        <h3 className="text-xl font-bold text-primary">{clinic.name}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-primary/70">{clinic.description}</p>
                                        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                            <a
                                                href={clinic.phoneHref}
                                                aria-label={`Call ${clinic.name}`}
                                                className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 font-bold transition-colors"
                                            >
                                                {clinic.phone}
                                            </a>
                                            <a
                                                href={clinic.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Official emergency information for ${clinic.name}`}
                                                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                            >
                                                Official emergency information
                                            </a>
                                        </div>
                                    </section>
                                ))}
                            </div>
                            <p>
                                Capacity can change during a shift. Follow the receiving clinic’s arrival instructions.
                            </p>

                            <h2 id="warning-signs" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency warning signs
                            </h2>
                            <p>
                                The German Federal Chamber of Veterinarians publishes these examples of veterinary emergencies. This list is not a diagnosis and is not complete.
                            </p>
                            <ul className="guide-urgent my-6 grid gap-2 text-red-900 md:grid-cols-2">
                                {WARNING_SIGNS.map((sign) => (
                                    <li key={sign}>{sign}</li>
                                ))}
                            </ul>
                            <a
                                href={WARNING_SIGNS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Official German veterinary emergency warning signs"
                                className="my-5 inline-flex min-h-11 items-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent no-underline transition-colors hover:border-accent"
                            >
                                Official German veterinary emergency warning signs
                            </a>

                            <EmergencyCall
                                heading={CALL_HEADING}
                                context="Use this for the city rota. If your pet’s life is in danger, follow the Posthausen instructions above immediately."
                                phrases={[
                                    ['Ich möchte mein Tier für den Bremer Notdienst anmelden.', 'I’d like to register my pet for the Bremen emergency service.'],
                                    ['Können wir jetzt kommen?', 'Can we come now?'],
                                ]}
                            />

                            <ArticleCover
                                image="bremen-emergency-setter-compass"
                                alt="A black-and-white setter beside a brass compass."
                            />

                            <EmergencyFees />

                            <h2 id="regular-vets" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Find regular and nearby veterinary help
                            </h2>
                            <p>
                                After a visit to Posthausen, ask for a discharge report (Entlassungsbericht) to take to your vet in Bremen.
                            </p>
                            <div className="my-6 grid gap-3 sm:grid-cols-2 not-prose">
                                <Link
                                    to="/vets/bremen"
                                    aria-label="Browse English-speaking vets in Bremen"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-sm font-bold transition-colors"
                                >
                                    English-speaking vets in Bremen
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-hannover"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency vet help in Hannover
                                </Link>
                                <Link
                                    to="/blog/emergency-vet-hamburg-english"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency vet help in Hamburg
                                </Link>
                                <Link
                                    to="/guides/pet-emergency-germany"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Germany-wide emergency guide
                                </Link>
                            </div>
                        </div>

                        <GuideDisclaimer />
            </ArticleLayout>
        </div>
    );
}
