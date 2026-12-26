/* @guide
{
    "url": "/guides/emergency-vets-karlsruhe",
    "title": "Emergency Vet Karlsruhe: Official 24-Hour Duty Line",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Karlsruhe's official 24-hour duty number, rotating-practice instructions, Durlach centre hours, warning signs and GOT fees.",
    "topics": ["emergency", "vet-care", "costs", "karlsruhe", "dog", "cat"],
    "order": 14
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vet Karlsruhe: Official 24-Hour Duty Line (2026)';
const DESCRIPTION = 'Need an emergency vet in Karlsruhe? Find the official 24-hour duty number, rotating-practice instructions, Durlach centre hours, warning signs, and GOT fees.';
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-karlsruhe';
const DATE_PUBLISHED = '2026-07-26';
const DATE_MODIFIED = '2026-12-13';

const DUTY_PHONE = '0721 49 55 66';
const DUTY_PHONE_HREF = 'tel:+49721495566';
const CITY_URL = 'https://www.karlsruhe.de/stadt-rathaus/service-buergerinformation/notrufnummern';
const DUTY_URL = 'https://www.tierarzt-notdienst-karlsruhe.de/';
const DURLACH_URL = 'https://tierarzt-karlsruhe-durlach.de/tierarzt-notdienst-karlsruhe/';
const DURLACH_PHONE = '0721 75088610';
const DURLACH_ADDRESS = 'Bergwaldstraße 30, 76227 Karlsruhe';
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(DURLACH_ADDRESS)}`;
const WARNING_SIGNS_URL = 'https://www.bundestieraerztekammer.de/d.php?id=8659';
const GOT_URL = 'https://www.gesetze-im-internet.de/got_2022/__4.html';

const ARTICLE_SCHEMA = {
    ...generateArticleSchema(TITLE, DESCRIPTION, URL, DATE_PUBLISHED, DATE_MODIFIED),
    url: URL,
};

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

const CALL_DETAILS = [
    ['Animal', 'Species, breed, age, and approximate weight'],
    ['Problem', 'What happened, when it began, and whether it is getting worse'],
    ['Medical details', 'Medication, health conditions, and possible exposure to toxins'],
    ['Journey', 'Where you are and how quickly you can reach the assigned practice'],
    ['Contact', 'A phone number where the veterinarian can reach you'],
];

const GERMAN_PHRASES = [
    ['Mein Tier hat einen Notfall.', 'My pet has an emergency.'],
    ['Welcher Tierarzt hat gerade Notdienst?', 'Which veterinarian is currently on duty?'],
    ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
    ['Mein Tier kann nicht richtig atmen.', 'My pet cannot breathe properly.'],
    ['Wir sind in ungefähr 20 Minuten da.', 'We will arrive in about 20 minutes.'],
];

const TABLE_OF_CONTENTS = [
    { id: 'duty-line', label: 'Official 24-hour duty line' },
    { id: 'durlach', label: 'Durlach centre hours' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: 'Information to prepare' },
    { id: 'fees', label: 'Official emergency fees' },
    { id: 'regular-vets', label: 'Regular and national vet guides' },
];

export default function EmergencyVetKarlsruheGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Karlsruhe, Tierarzt Notdienst Karlsruhe, veterinary emergency Karlsruhe, Kleintierzentrum Karlsruhe Durlach"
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
                            Duty line and Durlach hours checked on 13 December 2026. Warning signs and fees checked on 26 July 2026.
                        </p>

                        <section className="guide-emphasis mb-8 text-secondary">
                            <p className="mb-2 text-xs font-black uppercase tracking-widest text-accent">
                                Call before travelling
                            </p>
                            <p className="mb-3 text-lg leading-relaxed">
                                Listen to the recording for the name of the vet on duty. Then <strong>call the practice before travelling</strong> and ask where to go.
                            </p>
                            <p className="mb-5 text-sm leading-relaxed text-secondary/75">
                                From 22:00 to 07:00, use this duty line. The Durlach centre closes at 22:00.
                            </p>
                            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <a
                                    href={DUTY_PHONE_HREF}
                                    aria-label={`Call ${DUTY_PHONE} for the Karlsruhe duty recording`}
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-black transition-colors"
                                >
                                    Call {DUTY_PHONE}
                                </a>
                                <a
                                    href={DUTY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-secondary/30 px-5 py-3 text-center font-bold text-secondary transition-colors hover:border-accent hover:text-accent"
                                >
                                    How the duty recording works
                                </a>
                            </div>
                        </section>

                        <div className="guide-urgent mb-8">
                            <p className="mb-2 text-lg font-bold text-red-900">
                                Do not travel to an old or saved duty address.
                            </p>
                            <p className="text-red-900/80">
                                The practice on duty can change. Even if you went there last time, check the address with the vet who answers.
                            </p>
                        </div>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                If you need help asking for an English speaker, use the German phrases below.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="duty-line" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Official 24-hour veterinary duty line
                            </h2>
                            <p>
                                The City of Karlsruhe lists <strong>{DUTY_PHONE}</strong> for veterinary emergencies. The recording runs 24 hours a day, 365 days a year. Kleintierzentrum Arndt explains how to reach the vet on duty.
                            </p>
                            <ol className="guide-entry my-6 space-y-3">
                                <li>Call the central duty number and listen to the full recording.</li>
                                <li>Note the practice name and any phone number you hear.</li>
                                <li>Call that veterinarian before leaving home.</li>
                                <li>Say what happened, your pet&apos;s species, breed and age, and how soon you can arrive. Give your name and mobile number.</li>
                                <li>Travel only to the destination confirmed by the receiving practice.</li>
                            </ol>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href={CITY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Official City of Karlsruhe veterinary emergency number"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    City emergency-number page
                                </a>
                                <a
                                    href={DUTY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Kleintierzentrum Arndt’s duty instructions
                                </a>
                            </div>

                            <h2 id="durlach" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Karlsruhe-Durlach emergency centre
                            </h2>
                            <p>
                                Kleintierzentrum Arndt in Durlach takes emergencies from <strong>07:00 to 22:00</strong> every day, including weekends and public holidays. You must <strong>call ahead</strong> and confirm the team can see your pet before you set off.
                            </p>
                            <address className="my-6 rounded-2xl border border-primary/10 bg-white p-6 not-italic">
                                <strong className="block text-lg text-primary">Kleintierzentrum Arndt, Karlsruhe-Durlach</strong>
                                <span className="block">{DURLACH_ADDRESS}</span>
                            </address>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href="tel:+4972175088610"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-black"
                                >
                                    Call Durlach {DURLACH_PHONE} (07:00 to 22:00)
                                </a>
                                <a
                                    href={DURLACH_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Official Karlsruhe-Durlach emergency information"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Official Durlach emergency information
                                </a>
                                <a
                                    href={DIRECTIONS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Directions to Bergwaldstraße 30
                                </a>
                            </div>

                            <p>
                                <strong>Between 22:00 and 07:00</strong>, call the{' '}
                                <a href={DUTY_PHONE_HREF}>overnight duty line {DUTY_PHONE}</a>.
                                The centre reports there is no fixed 24-hour clinic in Karlsruhe. Call the practice named on the recording and follow its directions.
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

                            <h2 id="call" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Information to prepare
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
                                image="karlsruhe-emergency-silver-tabby-telephone"
                                alt="A silver tabby beside a teal rotary telephone."
                            />

                            <h2 id="fees" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Official emergency fees
                            </h2>
                            <p>
                                Qualifying out-of-hours treatment is governed by section 4 of Germany&apos;s federal veterinary fee schedule.
                            </p>
                            <div className="guide-entry my-6 not-prose">
                                <ul className="space-y-3 text-sm text-primary/80">
                                    <li>There is a €59.50 gross emergency-service fee (€50 net).</li>
                                    <li>Emergency treatment is billed at two to four times the GOT rate.</li>
                                    <li>Diagnostics, treatment, medication, consumables, hospitalisation, and VAT can add to the total.</li>
                                    <li>Ask the receiving practice which payment methods it accepts.</li>
                                </ul>
                                <a
                                    href={GOT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Federal GOT section 4"
                                    className="mt-5 inline-flex min-h-11 items-center font-bold text-accent underline"
                                >
                                    Federal GOT section 4
                                </a>
                            </div>

                            <h2 id="regular-vets" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Regular veterinary care in Karlsruhe
                            </h2>
                            <p>
                                Save your regular practice&apos;s out-of-hours instructions before an emergency occurs. The directory separately verifies English-language signals for routine practices in Karlsruhe.
                            </p>
                            <div className="my-6 grid gap-4 not-prose sm:grid-cols-2">
                                <Link
                                    to="/vets/karlsruhe"
                                    aria-label="Browse English-speaking vets in Karlsruhe"
                                    className="guide-action flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold transition-colors"
                                >
                                    English-speaking vets in Karlsruhe
                                </Link>
                                <Link
                                    to="/guides/pet-emergency-germany"
                                    className="flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Germany-wide pet emergency guide
                                </Link>
                            </div>

                            <GuideDisclaimer />
                        </div>
            </ArticleLayout>
        </div>
    );
}
