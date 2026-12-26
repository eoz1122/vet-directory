/* @guide
{
    "url": "/guides/emergency-vets-duesseldorf",
    "title": "Emergency Vet Düsseldorf: 24/7 Clinic Help",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "A current 24/7 Düsseldorf clinic, the chamber's hotline status, warning signs, English phrases and GOT fees.",
    "topics": ["emergency", "vet-care", "costs", "düsseldorf", "duesseldorf", "dog", "cat"],
    "order": 7
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vet Düsseldorf: 24/7 Clinic Help (2026)';
const DESCRIPTION = "Need an emergency vet in Düsseldorf? Call a current 24/7 clinic, see the chamber's hotline status, GOT fees, warning signs, and English phrases.";
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-duesseldorf';
const DATE_PUBLISHED = '2026-07-25';
const DATE_MODIFIED = '2026-12-13';

const CLINIC_PHONE = '0211 62 68 68';
const CLINIC_PHONE_HREF = 'tel:+49211626868';
const CLINIC_ADDRESS = 'Münsterstraße 359, 40470 Düsseldorf';
const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=51.2534945,6.802864799999999';
const CLINIC_URL = 'https://www.anicura.de/standorte/tierklinik-duesseldorf/kontakt/';
const CLINIC_ENGLISH_URL = 'https://www.anicura.de/en/our-clinics/tierklinik-duesseldorf/';
const NORDRHEIN_INFO_URL = 'https://www.tieraerztekammer-nordrhein.de/informationen-zum-tieraerztlichen-notdienst/';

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
    ['Arrival', 'Your location and how quickly you can reach the clinic'],
];

const GERMAN_PHRASES = [
    ['Mein Tier hat einen Notfall.', 'My pet has an emergency.'],
    ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
    ['Mein Tier kann nicht richtig atmen.', 'My pet cannot breathe properly.'],
    ['Können wir jetzt kommen?', 'Can we come now?'],
    ['Wie lautet die Adresse?', 'What is the address?'],
];

const TABLE_OF_CONTENTS = [
    { id: 'clinic', label: 'Current 24-hour clinic' },
    { id: 'hotline', label: 'Düsseldorf duty-line status' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: 'What to say when calling' },
    { id: 'fees', label: 'Official emergency fees' },
    { id: 'regular-vets', label: 'Find a regular local vet' },
];

function ClinicActions() {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={CLINIC_PHONE_HREF} className="guide-action min-h-11 items-center justify-center px-5 py-3 text-center font-bold">
                Call {CLINIC_PHONE}
            </a>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer"
                className="guide-secondary-action min-h-11 items-center justify-center px-5 py-3 text-center font-bold">
                Directions to AniCura Düsseldorf
            </a>
        </div>
    );
}

export default function EmergencyVetDuesseldorfGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Düsseldorf, 24 hour vet Düsseldorf, Tierarzt Notdienst Düsseldorf, animal hospital Düsseldorf, English emergency vet Düsseldorf"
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
                            Clinic hours, phone and directions checked on 13 December 2026. Fees checked against official sources on 25 July 2026.
                        </p>

                        <section className="guide-emphasis mb-8 text-secondary">
                            <p className="mb-2 text-xs font-black uppercase tracking-widest text-accent">
                                AniCura Düsseldorf · 24-hour emergency care
                            </p>
                            <p className="mb-3 text-lg leading-relaxed">
                                <strong>Call ahead if you can.</strong> Tell the team what happened and how soon you can get there so they can prepare.
                            </p>
                            <p className="mb-3 font-bold">{CLINIC_ADDRESS}</p>
                            <ClinicActions />
                            <p className="mt-4 leading-relaxed">
                                <strong>If nobody answers promptly,</strong> listen for another number on the recorded message or check the{' '}
                                <a className="underline" href={CLINIC_URL}>clinic contact page</a>. If your pet needs urgent help, do not wait for a callback. Go to the nearest available emergency clinic.
                            </p>
                            <a className="mt-1 inline-flex min-h-11 items-center font-bold underline" href="https://www.anicura.de/notfallkliniken-und-praxen/">
                                Find another emergency clinic
                            </a>
                        </section>

                        <div className="guide-urgent mb-8">
                            <p className="mb-2 text-lg font-bold text-red-900">
                                If your pet may be in danger, contact a veterinary professional now.
                            </p>
                            <p className="text-red-900/80">
                                Do not use this page to decide that a symptom can safely wait. Emergency teams triage by medical urgency, so another patient may be treated before yours.
                            </p>
                        </div>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                The clinic provides an official English page, but that does not verify English coverage on every emergency shift. Ask when you call.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="clinic" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                A current 24-hour emergency clinic in Düsseldorf
                            </h2>
                            <p>
                                AniCura Tierklinik Düsseldorf currently publishes emergency availability every day, 00:00 to 24:00. Its official English page also describes a 24/7 emergency service for small animals, birds, reptiles, and exotic pets.
                            </p>
                            <section className="guide-entry my-8 not-prose">
                                <p className="text-xs font-black uppercase tracking-widest text-red-700">
                                    Clinic-published 24/7 service
                                </p>
                                <h3 className="mt-2 text-xl font-bold text-primary">
                                    AniCura Tierklinik Düsseldorf
                                </h3>
                                <p className="mt-2 text-sm text-primary/70">
                                    {CLINIC_ADDRESS}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-primary/70">
                                    If you can call ahead, tell the team which animal you’re bringing. Specialist availability varies by shift.
                                </p>
                                <div className="mt-5">
                                    <ClinicActions />
                                </div>
                                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                    <a
                                        href="https://www.anicura.de/leistungen/andere-tierarten/notfaelle-tiere/"
                                        className="inline-flex min-h-11 items-center font-bold underline"
                                    >
                                        AniCura’s advice on emergency calls
                                    </a>
                                    <a
                                        href={CLINIC_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                    >
                                        Official Düsseldorf clinic emergency information
                                    </a>
                                    <a
                                        href={CLINIC_ENGLISH_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                    >
                                        Official English clinic page
                                    </a>
                                </div>
                            </section>

                            <h2 id="hotline" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Is there an official Düsseldorf veterinary duty number?
                            </h2>
                            <p>
                                The Nordrhein Veterinary Chamber does not currently publish a central Düsseldorf emergency phone number. Its current entry for the Düsseldorf district states that there are no current publications or data and no central number.
                            </p>
                            <p>
                                This means you should not rely on an unofficial city hotline copied from another directory. Call your regular vet for its out-of-hours instructions or contact the clinic above directly.
                            </p>
                            <a
                                href={NORDRHEIN_INFO_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="my-5 inline-flex min-h-11 items-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent no-underline transition-colors hover:border-accent"
                            >
                                Official Nordrhein emergency service information
                            </a>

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
                                image="duesseldorf-emergency-siamese-car-key"
                                alt="A Siamese cat beside a car key with a coral button."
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
                                A regular practice can maintain your pet&apos;s records and explain its own out-of-hours arrangement. Save the relevant route before an emergency occurs.
                            </p>
                            <div className="my-6 grid gap-3 sm:grid-cols-2 not-prose">
                                <Link
                                    to="/vets/düsseldorf"
                                    aria-label="Browse English-speaking vets in Düsseldorf"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-sm font-bold transition-colors"
                                >
                                    English-speaking vets in Düsseldorf
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-ruhr"
                                    aria-label="Emergency help in Essen and the Ruhr area"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency help in Essen and the Ruhr area
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-cologne"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency help in Cologne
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
