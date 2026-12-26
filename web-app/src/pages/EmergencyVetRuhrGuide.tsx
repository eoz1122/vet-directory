/* @guide
{
    "url": "/guides/emergency-vets-ruhr",
    "title": "Emergency Vets in Essen and Dortmund: Who to Call at Night",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Essen’s paid duty line, Dortmund’s rota and two 24-hour clinics in the Ruhr area with phone numbers and directions.",
    "topics": ["emergency", "vet-care", "costs", "essen", "dortmund", "ruhr", "dog", "cat"],
    "order": 6
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vets in Essen and Dortmund: Who to Call at Night';
const DESCRIPTION = 'Find Essen’s paid duty line, Dortmund’s rota and two 24-hour emergency clinics in the Ruhr area with phone numbers and directions.';
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-ruhr';
const DATE_PUBLISHED = '2026-07-25';
const DATE_MODIFIED = '2026-12-13';

const ESSEN_DUTY_PHONE = '01806 451300';
const ESSEN_DUTY_PHONE_HREF = 'tel:+491806451300';
const NORDRHEIN_INFO_URL = 'https://www.tieraerztekammer-nordrhein.de/informationen-zum-tieraerztlichen-notdienst/';
const DORTMUND_DUTY_URL = 'https://www.tiernotdienst-dortmund.de/';
const WESTFALEN_DUTY_URL = 'https://www.tieraerztekammer-wl.de/fuer-tierhalter/notdienst-finder/';

const OVERNIGHT_CLINICS = [
    {
        name: 'Tierärztliche Klinik für Kleintiere Dr. Jan Apelt',
        address: 'Stankeitstraße 11, 45326 Essen',
        advice: 'The clinic asks you to call ahead outside regular hours. Regular consultations run Monday to Friday from 08:30 to 18:00.',
        call: 'Call Dr Apelt 0201 342604',
        phoneHref: 'tel:+49201342604',
        directions: 'Directions to Dr Apelt in Essen',
        source: 'Official Essen clinic emergency information',
        sourceUrl: 'https://tieraerztliche-klinik.de/kontakt/',
    },
    {
        name: 'AniCura Tierärztliche Klinik für Kleintiere Recklinghausen',
        address: 'Am Stadion 113, 45659 Recklinghausen',
        advice: 'Call ahead if possible. The emergency team prioritises urgent cases. You may wait several hours or need a regular appointment for less urgent tests.',
        call: 'Call AniCura 02361 9045 980',
        phoneHref: 'tel:+4923619045980',
        directions: 'Directions to AniCura Recklinghausen',
        destination: '51.5966291,7.1853074',
        source: 'AniCura emergency information',
        sourceUrl: 'https://www.anicura.de/standorte/recklinghausen-tieraerztliche-klinik-fuer-kleintiere/kontakt/',
    },
];

const ARTICLE_SCHEMA = {
    ...generateArticleSchema(
        TITLE,
        DESCRIPTION,
        URL,
        DATE_PUBLISHED,
        DATE_MODIFIED,
    ),
    url: URL,
};

const WARNING_SIGNS = [
    'Unconsciousness or collapse',
    'Difficulty breathing',
    'Heavy or uncontrolled bleeding',
    'Very pale mucous membranes',
    'Seizures',
    'Difficulty or inability to urinate',
    'Persistent bloody diarrhoea or vomiting',
    'Sudden paralysis or serious coordination problems',
    'Eye injuries',
    'Swallowed foreign objects or suspected poisoning',
    'Heatstroke, burns, or scalds',
    'A traffic accident or other serious trauma',
];

const CALL_DETAILS = [
    ['Animal', 'Species, breed, age, and approximate weight'],
    ['Problem', 'What happened, when it began, and whether it is getting worse'],
    ['Medical details', 'Medication, health conditions, and possible exposure to toxins'],
    ['Arrival', 'Your location and how quickly you can reach the requested practice'],
];

const GERMAN_PHRASES = [
    ['Mein Tier hat einen Notfall.', 'My pet has an emergency.'],
    ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
    ['Mein Tier kann nicht richtig atmen.', 'My pet cannot breathe properly.'],
    ['Können wir jetzt kommen?', 'Can we come now?'],
    ['Wie lautet die Adresse?', 'What is the address?'],
];

const TABLE_OF_CONTENTS = [
    { id: 'essen', label: 'Emergency help in Essen' },
    { id: 'dortmund', label: 'Emergency help in Dortmund' },
    { id: 'overnight', label: '24-hour clinics' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: 'What to say when calling' },
    { id: 'fees', label: 'Official emergency fees' },
    { id: 'regular-vets', label: 'Find a regular local vet' },
];

export default function EmergencyVetRuhrGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Essen, emergency vet Dortmund, emergency vet Ruhr, 24 hour vet Essen, Tierarzt Notdienst Essen, Tierarzt Notdienst Dortmund"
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
                            Duty services and overnight clinics checked on 13 December 2026. Fees checked on 25 July 2026.
                        </p>

                        <section className="guide-emphasis mb-8 text-secondary">
                            <p className="mb-2 text-xs font-black uppercase tracking-widest text-accent">
                                Call before you travel
                            </p>
                            <p className="mb-5 text-lg leading-relaxed">
                                In <strong>Essen</strong>, use the paid duty line to find the vet on call.
                                In <strong>Dortmund</strong>, the rota covers weekdays from 18:00 to 22:00 and weekends and public holidays from 10:00 to 18:00.
                            </p>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <a
                                    href={ESSEN_DUTY_PHONE_HREF}
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-black transition-colors"
                                >
                                    Call Essen duty line {ESSEN_DUTY_PHONE} (paid)
                                </a>
                                <a
                                    href={DORTMUND_DUTY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-5 py-3 text-center font-bold text-white transition-colors hover:bg-white/10"
                                >
                                    Dortmund practice on duty
                                </a>
                            </div>
                            <p className="mt-4 leading-relaxed">
                                Is the Dortmund rota closed or is nobody answering?{' '}
                                <a className="font-bold underline" href="#overnight">Call a 24-hour clinic in Essen or Recklinghausen</a>.
                            </p>
                        </section>

                        <div className="guide-urgent mb-8">
                            <p className="mb-2 text-lg font-bold text-red-900">
                                If your pet may be in danger, contact a veterinary professional now.
                            </p>
                            <p className="text-red-900/80">
                                Do not use this page to decide that a symptom can safely wait. Emergency services triage by medical urgency, so less critical patients may wait longer.
                            </p>
                        </div>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                Ask whether an English-speaking team member is available when you call. An English form or directory listing does not verify the language coverage of an emergency shift.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="essen" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency veterinary help in Essen
                            </h2>
                            <p>
                                The Nordrhein Veterinary Chamber lists <strong>{ESSEN_DUTY_PHONE}</strong> for Essen.
                                The cost of the call depends on your network. Register by phone with the vet on duty and confirm the address before you leave.
                            </p>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href={ESSEN_DUTY_PHONE_HREF}
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold"
                                >
                                    Call {ESSEN_DUTY_PHONE} (paid)
                                </a>
                                <a
                                    href={NORDRHEIN_INFO_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Official Nordrhein emergency service information
                                </a>
                            </div>

                            <h2 id="dortmund" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency veterinary help in Dortmund
                            </h2>
                            <p>
                                Find today’s date on the Dortmund rota. <strong>Call the practice on that row before travelling.</strong> Use the number next to the address, even if the practice website will not open.
                            </p>
                            <div className="my-6 grid gap-4 md:grid-cols-2 not-prose">
                                <div className="guide-entry">
                                    <p className="font-bold text-primary">Weekdays</p>
                                    <p className="mt-2 text-sm text-primary/70">Monday to Friday, 18:00 to 22:00.</p>
                                </div>
                                <div className="guide-entry">
                                    <p className="font-bold text-primary">Weekends and public holidays</p>
                                    <p className="mt-2 text-sm text-primary/70">Weekends and public holidays, 10:00 to 18:00.</p>
                                </div>
                            </div>
                            <p>
                                The practice changes with the rota. If you have an emergency overnight, use the 24-hour clinics below.
                            </p>
                            <div className="my-6 flex flex-col gap-3 sm:flex-row not-prose">
                                <a
                                    href={DORTMUND_DUTY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold transition-colors"
                                >
                                    Official Dortmund duty schedule
                                </a>
                                <a
                                    href={WESTFALEN_DUTY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Westfalen-Lippe veterinary duty finder
                                </a>
                            </div>

                            <h2 id="overnight" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                24-hour clinics in Essen and Recklinghausen
                            </h2>
                            <p>
                                Both clinics provide emergency care overnight. Call to ask if the team can see your pet now.
                                If you cannot reach one clinic, try the other. Both are outside Dortmund.
                            </p>
                            <div className="my-6 grid gap-5 not-prose">
                                {OVERNIGHT_CLINICS.map(clinic => (
                                    <section className="guide-entry" key={clinic.phoneHref}>
                                        <h3 className="text-xl font-bold text-primary">{clinic.name}</h3>
                                        <address className="mt-2 not-italic">{clinic.address}</address>
                                        <p className="mt-3 leading-relaxed">{clinic.advice}</p>
                                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                            <a
                                                href={clinic.phoneHref}
                                                className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold"
                                            >
                                                {clinic.call}
                                            </a>
                                            <a
                                                href={`https://www.google.com/maps/dir/?api=1&destination=${clinic.destination ?? encodeURIComponent(clinic.address)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent"
                                            >
                                                {clinic.directions}
                                            </a>
                                        </div>
                                        <a className="mt-3 inline-block font-bold underline" href={clinic.sourceUrl} target="_blank" rel="noopener noreferrer">
                                            {clinic.source}
                                        </a>
                                    </section>
                                ))}
                            </div>

                            <h2 id="warning-signs" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency warning signs
                            </h2>
                            <p>
                                The Nordrhein Veterinary Chamber lists examples that require urgent professional assessment. This list is not a diagnosis and is not complete.
                            </p>
                            <ul className="guide-urgent my-6 grid gap-2 text-red-900 md:grid-cols-2">
                                {WARNING_SIGNS.map((sign) => (
                                    <li key={sign}>{sign}</li>
                                ))}
                            </ul>

                            <h2 id="call" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                What to say when you call
                            </h2>
                            <div className="guide-entry my-6 space-y-3 not-prose">
                                {CALL_DETAILS.map(([label, detail], index) => (
                                    <div key={label} className="flex items-start gap-3">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">
                                            {index + 1}
                                        </span>
                                        <div>
                                            <p className="font-bold text-primary">{label}</p>
                                            <p className="text-sm text-primary/70">{detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="guide-note my-6 space-y-3 not-prose">
                                {GERMAN_PHRASES.map(([german, english]) => (
                                    <div key={german} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                                        <span className="font-bold italic text-accent sm:min-w-72">{german}</span>
                                        <span className="text-sm text-primary/70">{english}</span>
                                    </div>
                                ))}
                            </div>

                            <ArticleCover
                                image="ruhr-emergency-grey-cat-torch"
                                alt="A grey cat beside a torch with a soft amber beam."
                            />

                            <h2 id="fees" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Official emergency fees
                            </h2>
                            <p>
                                The Nordrhein Veterinary Chamber explains that qualifying out-of-hours emergency work is billed under section 4 of the federal GOT fee schedule. The emergency periods include nights from 18:00 to 08:00, Friday 18:00 to Monday 08:00, and public holidays.
                            </p>
                            <div className="guide-entry my-6 not-prose">
                                <ul className="space-y-3 text-sm text-primary/80">
                                    <li>There is a €59.50 gross emergency-service fee (€50 net).</li>
                                    <li>Emergency treatment is billed at two to four times the GOT rate.</li>
                                    <li>Diagnostics, treatment, medication, consumables, and VAT can add to the total.</li>
                                </ul>
                                <a
                                    href={NORDRHEIN_INFO_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 inline-flex min-h-11 items-center font-bold text-accent underline transition-colors hover:text-primary"
                                >
                                    Official Nordrhein emergency and fee information
                                </a>
                            </div>

                            <h2 id="regular-vets" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Find a regular English-speaking vet
                            </h2>
                            <p>
                                A regular practice can maintain your pet&apos;s records and explain its own out-of-hours arrangement. Save the relevant duty route before an emergency occurs.
                            </p>
                            <div className="my-6 grid gap-3 sm:grid-cols-2 not-prose">
                                <Link
                                    to="/vets/essen"
                                    aria-label="Browse English-speaking vets in Essen"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-sm font-bold transition-colors"
                                >
                                    English-speaking vets in Essen
                                </Link>
                                <Link
                                    to="/vets/dortmund"
                                    aria-label="Browse English-speaking vets in Dortmund"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-sm font-bold transition-colors"
                                >
                                    English-speaking vets in Dortmund
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-duesseldorf"
                                    aria-label="Emergency vet help in Düsseldorf"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency vet help in Düsseldorf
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
