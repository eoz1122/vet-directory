/* @guide
{
    "url": "/guides/emergency-vets-ruhr",
    "title": "Emergency Vets in Essen and Dortmund: Who to Call at Night",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Call Dr Apelt in Essen, find the practice on duty in Dortmund or get directions to the 24-hour emergency clinic in Recklinghausen.",
    "topics": ["emergency", "vet-care", "costs", "essen", "dortmund", "ruhr", "dog", "cat"],
    "order": 6
}
*/
import { useSyncExternalStore } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { NORDRHEIN_INFO_URL } from '../content/emergencySources';
import { EmergencyCall, EmergencyFees } from '../components/EmergencyGuideSections';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vets in Essen and Dortmund: Who to Call at Night';
const DESCRIPTION = 'Call Dr Apelt in Essen, find the practice on duty in Dortmund or get directions to the 24-hour emergency clinic in Recklinghausen.';
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-ruhr';
const DATE_PUBLISHED = '2026-07-25';
const DATE_MODIFIED = '2026-12-31';

const DORTMUND_DUTY_URL = 'https://www.tiernotdienst-dortmund.de/';
const WESTFALEN_DUTY_URL = 'https://www.tieraerztekammer-wl.de/fuer-tierhalter/notdienst-finder/';

const ESSEN_CLINIC = {
    id: 'apelt',
    name: 'Tierärztliche Klinik für Kleintiere Dr. Jan Apelt',
    address: 'Stankeitstraße 11, 45326 Essen',
    advice: 'The clinic asks you to call ahead outside regular hours. Regular consultations run Monday to Friday from 08:30 to 18:00.',
    phone: '0201 342604',
    phoneHref: 'tel:+49201342604',
    directions: 'Directions to Dr Apelt in Essen',
    source: 'Official Essen clinic emergency information',
    sourceUrl: 'https://tieraerztliche-klinik.de/kontakt/',
};

const OVERNIGHT_CLINICS = [
    ESSEN_CLINIC,
    {
        id: 'recklinghausen',
        name: 'AniCura Tierärztliche Klinik für Kleintiere Recklinghausen',
        address: 'Am Stadion 113, 45659 Recklinghausen',
        advice: 'AniCura reports 24-hour emergency care on site but says you cannot reach the team by phone. Do not wait for a callback. Check the clinic’s notice for changes. The team sees the most urgent cases first.',
        directions: 'Directions to AniCura Recklinghausen',
        destination: '51.5966291,7.1853074',
        source: 'AniCura emergency information',
        sourceUrl: 'https://www.anicura.de/standorte/recklinghausen-tieraerztliche-klinik-fuer-kleintiere/kontakt/',
    },
];

const MARL_SHIFTS = [
    ['2027-01-02T14:00:00+01:00', '2027-01-02T17:00:00+01:00'],
    ['2027-01-03T11:00:00+01:00', '2027-01-03T14:00:00+01:00'],
].map(([start, end]) => ({ start: Date.parse(start), end: Date.parse(end) }));

function marlStatus() {
    const now = Date.now();
    if (window.__ESV_PRERENDER__ || now < Date.parse('2026-12-31T00:00:00+01:00')) return 'hidden';
    if (MARL_SHIFTS.some(({ start, end }) => start <= now && now < end)) return 'on-duty';
    return MARL_SHIFTS.some(({ start }) => start > now) ? 'scheduled' : 'hidden';
}

function subscribeToMarlShifts(refresh: () => void) {
    if (marlStatus() === 'hidden') return () => {};
    const now = Date.now();
    const timers = MARL_SHIFTS.flatMap(({ start, end }) => [start, end])
        .filter(time => time > now)
        .map(time => window.setTimeout(refresh, time - now));
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
        timers.forEach(timer => window.clearTimeout(timer));
        window.removeEventListener('pageshow', refresh);
        document.removeEventListener('visibilitychange', refresh);
    };
}

function RecklinghausenWeekendDuty() {
    const status = useSyncExternalStore(subscribeToMarlShifts, marlStatus, () => 'hidden');
    const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'Europe/Berlin' });
    const time = new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone: 'Europe/Berlin' });

    return (
        <section className="guide-entry">
            <h3 className="text-xl font-bold text-primary">Extra weekend cover in the Recklinghausen district</h3>
            <p className="mt-3">Local practices take turns providing extra care. AniCura’s 24-hour emergency team remains on site.</p>
            {status !== 'hidden' && (
                <>
                    <p>Tierarztpraxis Christiana Brathe in Marl covers these two shifts (German time).</p>
                    <ul>
                        {MARL_SHIFTS.map(({ start, end }) => (
                            <li key={start}>{date.format(start)}, {time.format(start)} to {time.format(end)}</li>
                        ))}
                    </ul>
                    {status === 'on-duty' && (
                        <a className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold" href="tel:+491722867688">
                            <span>Call the Marl duty practice <span className="whitespace-nowrap">0172 28 67 688</span></span>
                        </a>
                    )}
                </>
            )}
            <a className="mt-3 flex min-h-11 items-center font-bold underline" href="https://www.anicura.de/standorte/recklinghausen-tieraerztliche-klinik-fuer-kleintiere/informationen/ringnotdienst-der-niedergelassenen-tierarzte-im-kreis-re/" target="_blank" rel="noopener noreferrer">
                Check the district rota and phone numbers
            </a>
        </section>
    );
}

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

const CALL_HEADING = 'Check the Dortmund rota by phone';

const TABLE_OF_CONTENTS = [
    { id: 'essen', label: 'Emergency help in Essen' },
    { id: 'dortmund', label: 'Emergency help in Dortmund' },
    { id: 'overnight', label: '24-hour clinics' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: CALL_HEADING },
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
                            Duty services, clinic instructions and emergency fees checked on 31 December 2026.
                        </p>

                        <section className="guide-emphasis mb-8 text-secondary">
                            <p className="mb-2 text-xs font-black uppercase tracking-widest text-accent">
                                Where to go in the Ruhr area
                            </p>
                            <p className="mb-5 text-lg leading-relaxed">
                                In <a className="underline" href="#essen">Essen</a>, call Dr Apelt’s 24-hour clinic before travelling outside regular hours.
                                In <a className="underline" href="#dortmund">Dortmund</a>, the rota covers weekdays from 18:00 to 22:00 and weekends and public holidays from 10:00 to 18:00.
                            </p>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <a
                                    href={ESSEN_CLINIC.phoneHref}
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-black transition-colors"
                                >
                                    <span>Call the Essen clinic <span className="whitespace-nowrap">{ESSEN_CLINIC.phone}</span></span>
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
                                In <a className="underline" href="#recklinghausen">Recklinghausen</a>, AniCura is open for emergencies but says you cannot reach the team by phone.{' '}
                                <a className="font-bold underline" href="#overnight">See both 24-hour clinics and directions</a>.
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
                                Use the <a href="#call">German phrases for this call</a> if you need help explaining the emergency.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="essen" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency veterinary help in Essen
                            </h2>
                            <p>
                                The Nordrhein Veterinary Chamber is updating Essen’s duty number. For 24-hour care, contact
                                <a href="#apelt"> Dr Apelt’s clinic on Stankeitstraße</a>. Call ahead outside regular consultations (Monday to Friday, 08:30 to 18:00).
                            </p>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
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
                                Travelling from Dortmund? Both clinics are outside the city. Check the arrival instructions for your destination.
                            </p>
                            <div className="my-6 grid gap-5 not-prose">
                                {OVERNIGHT_CLINICS.map(clinic => (
                                    <section id={clinic.id} className="guide-entry scroll-mt-24" key={clinic.id}>
                                        <h3 className="text-xl font-bold text-primary">{clinic.name}</h3>
                                        <address className="mt-2 not-italic">{clinic.address}</address>
                                        <p className="mt-3 leading-relaxed">{clinic.advice}</p>
                                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                            {'phoneHref' in clinic && (
                                                <a
                                                    href={clinic.phoneHref}
                                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold"
                                                >
                                                    <span>Call Dr Apelt <span className="whitespace-nowrap">{clinic.phone}</span></span>
                                                </a>
                                            )}
                                            <a
                                                href={`https://www.google.com/maps/dir/?api=1&destination=${'destination' in clinic ? clinic.destination : encodeURIComponent(clinic.address)}`}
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
                                <RecklinghausenWeekendDuty />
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

                            <EmergencyCall
                                heading={CALL_HEADING}
                                context="Call the number on today’s Dortmund rota. Confirm the street before you set off."
                                phrases={[
                                    ['Haben Sie heute in Dortmund Notdienst?', 'Are you on emergency duty in Dortmund today?'],
                                    ['Wie lautet die Adresse?', 'What is the address?'],
                                ]}
                            />

                            <ArticleCover
                                image="ruhr-emergency-grey-cat-torch"
                                alt="A grey cat beside a torch with a soft amber beam."
                            />

                            <EmergencyFees northRhine />

                            <h2 id="regular-vets" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Find a regular English-speaking vet
                            </h2>
                            <p>
                                If you travelled from Dortmund to an overnight clinic, ask whether your own vet can handle the next check before making the trip again.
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
