/* @guide
{
    "url": "/guides/emergency-vets-muenster",
    "title": "Emergency Vet Münster: Duty Rota and Phone List",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Match the chamber calendar to the phone list, check split shifts and call the duty practice before travelling.",
    "topics": ["emergency", "vet-care", "costs", "münster", "muenster", "dog", "cat"],
    "order": 16
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import PhraseList from '../components/PhraseList';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vet Münster: Duty Rota and Phone List';
const DESCRIPTION = 'Find the emergency vet on duty in Münster. Match the chamber calendar to the phone list, check the handover time and call before travelling.';
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-muenster';
const DATE_PUBLISHED = '2026-07-26';
const DATE_MODIFIED = '2026-12-31';

const FINDER_URL = 'https://www.tieraerztekammer-wl.de/fuer-tierhalter/notdienst-finder/';
const CHAMBER_FILES = 'https://www.tieraerztekammer-wl.de/fileadmin/user_upload/tak/04_Fuer_Tierhalter/04.3_Notdienst-Finder/';
const DUTY_DOCUMENTS = [
    { year: 2027, calendar: 'Tieraerztlicher_Notdienst_2027_161226.pdf', phones: 'NamenslisteKollegenNotdienst27.pdf' },
    { year: 2026, calendar: 'NotdienstMuenster2026_240926.pdf', phones: 'NamenslisteKollegenNotdienstMuenster2025Neu.pdf' },
] as const;
const INSTRUCTIONS_URL = CHAMBER_FILES + 'Was_tun_im_Notfall.pdf';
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
    'Sudden paralysis or coordination problems',
    'Difficulty or inability to urinate',
    'Persistent bloody vomiting or diarrhoea',
    'Eye injuries',
    'Suspected poisoning or a swallowed foreign object',
    'Heatstroke, burns, or scalds',
    'A serious traffic accident or other major injury',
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
    ['Haben Sie jetzt Notdienst, oder hat eine andere Praxis übernommen?', 'Are you on duty now, or has another practice taken over?'],
    ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
    ['Mein Tier kann nicht richtig atmen.', 'My pet cannot breathe properly.'],
    ['Wir sind in ungefähr 20 Minuten da.', 'We will arrive in about 20 minutes.'],
] as const;

const TABLE_OF_CONTENTS = [
    { id: 'find-practice', label: 'Find the current practice' },
    { id: 'hours', label: 'Duty hours and call-ahead rule' },
    { id: 'transport', label: 'Transport and arrival' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: 'Information to prepare' },
    { id: 'fees', label: 'Fees and payment' },
    { id: 'regular-vets', label: 'Regular and national vet guides' },
];

export default function EmergencyVetMuensterGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Münster, Tierarzt Notdienst Münster, veterinary emergency Münster, Münster Notdienstplan"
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
                            Duty calendars and phone lists checked on 31 December 2026.
                        </p>

                        <section className="guide-emphasis mb-8 text-secondary">
                            <p className="mb-2 text-xs font-black uppercase tracking-widest text-accent">
                                Which practice is on duty now?
                            </p>
                            <p className="mb-3">
                                On weekends and public holidays, use Münster time.
                                <strong> Before 08:00, check yesterday’s date. From 08:00, check today’s date.</strong>
                                {' '}If you see two start times, switch to the second practice at the later time.
                            </p>
                            <p className="mb-4">
                                Match the name to the same year’s phone list. <strong>Call before travelling.</strong>
                            </p>
                            {DUTY_DOCUMENTS.map(({ year, calendar, phones }) => (
                                <div key={year} role="group" aria-label={`${year} Münster duty documents`} className="mb-3 grid grid-cols-2 gap-3">
                                    <a className="guide-action text-center text-sm font-bold" href={CHAMBER_FILES + calendar} target="_blank" rel="noopener noreferrer">
                                        {year} calendar (PDF)
                                    </a>
                                    <a className="guide-action text-center text-sm font-bold" href={CHAMBER_FILES + phones} target="_blank" rel="noopener noreferrer">
                                        {year} phone list (PDF)
                                    </a>
                                </div>
                            ))}
                            <p className="mt-4">
                                <strong>Before 08:00 on 1 January 2027,</strong> use 31 December 2026. Switch to the 2027 files at 08:00.
                            </p>
                            <p className="mt-4">
                                For updates or a missing file, look for <strong lang="de">Kreisstelle Münster</strong> in the{' '}
                                <a href={FINDER_URL} target="_blank" rel="noopener noreferrer" className="underline"
                                    aria-label="Chamber finder for Westfalen-Lippe veterinary emergencies">chamber finder</a>.
                            </p>
                        </section>

                        <div className="guide-urgent mb-8">
                            <p className="mb-2 text-lg font-bold text-red-900">
                                Can’t match the name?
                            </p>
                            <p className="text-red-900/80">
                                Call your regular vet or a nearby Münster practice. Your regular veterinarian’s voicemail may identify the current duty practice. Listen to the full message.
                                Confirm the address with the team before you set off.
                            </p>
                        </div>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                The chamber rota does not promise English coverage at every participating practice. Keep the German phrases below ready.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="find-practice" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                How to match the calendar to the phone list
                            </h2>
                            <p>
                                The Westfalen-Lippe Veterinary Chamber does not publish a central duty number for Münster.
                                Check the name and start time together. On 21 March and 21 November 2027, the calendar lists one practice from 08:00 and a second from 18:00.
                                At 18:00, call the second practice. It also covers the early hours of Monday until 08:00.
                            </p>
                            <ol className="guide-entry my-6 space-y-3">
                                <li>Find the month and day in the calendar. For example, at 07:30 on Sunday, use Saturday’s entry. At 08:00, switch to Sunday’s.</li>
                                <li>Match the name in the practice list. For example, look for “Radev/Schilp” in the row marked “R/S”.</li>
                                <li>Call the number in the <strong lang="de">Tel</strong> column. Ask whether the practice is on duty, describe the emergency and confirm where and when to arrive.</li>
                            </ol>

                            <p className="text-sm">
                                The 2027 calendar is dated 16 December 2026 and its phone list is dated 4 December 2026.
                                For the last shift of 2026, the chamber links to the calendar updated on 24 September 2026 and a phone list dated 10 June 2025.
                            </p>

                            <h2 id="hours" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Duty hours and telephone registration
                            </h2>
                            <div className="guide-entry my-6 not-prose">
                                <p className="text-xs font-black uppercase tracking-widest text-accent-ink">
                                    Weekend and public holiday duty
                                </p>
                                <p className="mt-2 text-2xl font-black text-primary">
                                    08:00 until the following day at 08:00
                                </p>
                                <p className="mt-3 text-sm text-primary/65">
                                    Two practices may share these hours. Check the times beside each name and arrange your visit by phone before setting off.
                                </p>
                            </div>
                            <p>
                                Calling ahead lets the vet assess the emergency and tell you how to bring your pet in safely.
                            </p>
                            <a
                                href={INSTRUCTIONS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Official Münster veterinary emergency instructions"
                                className="my-5 inline-flex min-h-11 items-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent no-underline transition-colors hover:border-accent"
                            >
                                Official Münster emergency instructions
                            </a>

                            <h2 id="transport" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Transport and arrival
                            </h2>
                            <p>
                                The Münster instructions state that house visits are not available during the emergency service. You must organise transport and bring the animal to the receiving practice.
                            </p>
                            <ul className="guide-entry my-6 space-y-3">
                                <li>Ask for the exact entrance and parking instructions when calling.</li>
                                <li>Bring the pet&apos;s medication, vaccination record, and relevant medical documents when available.</li>
                                <li>Use a secure carrier, lead, blanket, or other restraint appropriate for the animal.</li>
                                <li>Follow-up care is normally transferred back to your regular veterinarian.</li>
                            </ul>

                            <h2 id="warning-signs" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency warning signs
                            </h2>
                            <p>
                                German veterinary chambers publish these examples of veterinary emergencies. This list is not a diagnosis and is not complete.
                            </p>
                            <ul className="guide-urgent my-6 grid gap-2 text-red-900 md:grid-cols-2">
                                {WARNING_SIGNS.map((sign) => (
                                    <li key={sign}>{sign}</li>
                                ))}
                            </ul>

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
                            <div className="guide-note my-6 not-prose">
                                <PhraseList pairs={GERMAN_PHRASES} />
                            </div>
                            <p className="text-sm">
                                Warning signs, transport and fees checked against official chamber sources on 26 July 2026.
                            </p>

                            <ArticleCover
                                image="muenster-emergency-spaniel-rota-leaflet"
                                alt="A black-and-tan spaniel beside a folded rota leaflet."
                            />

                            <h2 id="fees" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency fees and payment
                            </h2>
                            <p>
                                Münster&apos;s instructions say payment is usually made immediately and in cash. Ask the assigned practice about accepted payment methods before travelling.
                            </p>
                            <div className="guide-entry my-6 not-prose">
                                <ul className="space-y-3 text-sm text-primary/80">
                                    <li>There is a €59.50 gross emergency-service fee (€50 net).</li>
                                    <li>Emergency treatment is billed at two to four times the GOT rate.</li>
                                    <li>Diagnostics, treatment, medication, consumables, hospitalisation, and VAT can add to the total.</li>
                                    <li>Payment arrangements can differ between participating practices.</li>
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
                                Regular veterinary care in Münster
                            </h2>
                            <p>
                                Save your regular veterinarian&apos;s phone number before an emergency occurs. The directory separately verifies English-language signals for routine practices in Münster.
                            </p>
                            <div className="my-6 grid gap-4 not-prose sm:grid-cols-2">
                                <Link
                                    to="/vets/münster"
                                    aria-label="Browse English-speaking vets in Münster"
                                    className="guide-action flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold transition-colors"
                                >
                                    English-speaking vets in Münster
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
