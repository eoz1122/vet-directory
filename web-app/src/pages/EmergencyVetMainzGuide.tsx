/* @guide
{
    "url": "/guides/emergency-vets-mainz",
    "title": "Emergency Vet Mainz: Who to Call and When to Go to Hofheim",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Find the duty vet in Mainz and check Hofheim’s emergency admission rules, phone hours and directions.",
    "topics": ["emergency", "vet-care", "costs", "mainz", "hofheim", "dog", "cat"],
    "order": 17
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vet Mainz: Who to Call and When to Go to Hofheim';
const DESCRIPTION = 'Find the duty vet in Mainz, call before travelling and check when to go directly to Tierklinik Hofheim, when a referral is needed and how to get there.';
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-mainz';
const DATE_PUBLISHED = '2026-07-26';
const DATE_MODIFIED = '2026-12-13';

const MAINZ_ROTA_URL = 'https://www.mainzer-marktplatz.de/notdienste/tieraerzte.htm';
const MAINZ_CITY_SOURCE_URL = 'https://www.mainz.de/vv/produkte/z_haeufig-gesuchte-nichtstaedtische-dienstleistungen/tier-im-tierheim-abgeben';
const MAINZ_CALL_AHEAD_SOURCE_URL = 'https://www.tierarztpraxis-rodelberg.de/notfall';
const HOFHEIM_EMERGENCY_URL = 'https://www.tierklinik-hofheim.de/die-klinik/notfallambulanz.html';
const HOFHEIM_PARKING_URL = 'https://www.tierklinik-hofheim.de/die-klinik/anfahrt.html';
const HOFHEIM_PHONE = '06192 290 290';
const HOFHEIM_PHONE_HREF = 'tel:+496192290290';
const HOFHEIM_DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=Katharina-Kemmler-Stra%C3%9Fe+7%2C+65719+Hofheim';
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
    ['Journey', 'Where you are and how quickly you can reach the receiving practice'],
    ['Contact', 'A phone number where the veterinarian can reach you'],
];

const GERMAN_PHRASES = [
    ['Mein Tier hat einen Notfall.', 'My pet has an emergency.'],
    ['Haben Sie heute Notdienst?', 'Are you on duty today?'],
    ['Kann ich jetzt zu Ihnen kommen?', 'May I come to you now?'],
    ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
    ['Wir sind in ungefähr 20 Minuten da.', 'We will arrive in about 20 minutes.'],
];

const TABLE_OF_CONTENTS = [
    { id: 'mainz-rota', label: 'Find today\'s Mainz practice' },
    { id: 'mainz-hours', label: 'Local hours and call-ahead rule' },
    { id: 'hofheim', label: 'Hofheim emergency admissions' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: 'Information to prepare' },
    { id: 'fees', label: 'Fees and payment' },
    { id: 'regular-vets', label: 'Regular and national vet guides' },
];

export default function EmergencyVetMainzGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Mainz, Tierarzt Notdienst Mainz, veterinary emergency Mainz, Mainz emergency vet rota"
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
                            Mainz rota and Hofheim admissions checked on 13 December 2026. Warning signs and fees checked on 26 July 2026.
                        </p>

                        <section className="guide-emphasis mb-8 text-secondary">
                            <p className="mb-2 text-xs font-black uppercase tracking-widest text-accent">
                                Who is on duty in Mainz?
                            </p>
                            <p className="mb-3 text-lg leading-relaxed">
                                Find today&apos;s date on the Mainz rota and <strong>call the practice listed for that date before travelling</strong>.
                            </p>
                            <p className="mb-5 text-sm leading-relaxed text-secondary/75">
                                Ask if they can see your pet now and confirm the address. The practice may be outside Mainz.
                            </p>
                            <a
                                href={MAINZ_ROTA_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open the Mainz city-linked veterinary emergency rota"
                                className="guide-action inline-flex min-h-11 w-full items-center justify-center px-5 py-3 text-center font-black transition-colors sm:w-auto"
                            >
                                Open today&apos;s Mainz rota
                            </a>
                        </section>

                        <div className="guide-urgent mb-8">
                            <p className="mb-2 text-lg font-bold text-red-900">
                                Heading to Tierklinik Hofheim with a life-threatening emergency?
                            </p>
                            <p className="text-red-900/80">
                                At night and on weekends, go directly to the clinic. Its phone is unstaffed then.{' '}
                                <a className="font-bold underline" href="#hofheim">When to go to Hofheim</a>
                            </p>
                        </div>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                Neither the rotating Mainz service nor the Hofheim emergency department promises English coverage on every shift. Keep the German phrases below ready.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="mainz-rota" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Find today&apos;s Mainz duty practice
                            </h2>
                            <p>
                                The City of Mainz links to a daily rota compiled with local vets. Use the dated entries at the top. The list underneath is a directory of practices.
                            </p>
                            <ol className="guide-entry my-6 space-y-3">
                                <li>Open the live rota and match the current date.</li>
                                <li>Note the practice name, phone number, and address shown for that date.</li>
                                <li>Call before travelling and ask whether the practice is currently receiving your type of emergency.</li>
                                <li>Confirm the exact entrance and any arrival instructions.</li>
                                <li>If they cannot see your pet, ask where to go instead.</li>
                            </ol>
                            <div className="my-6 grid gap-3 not-prose sm:grid-cols-2">
                                <a
                                    href={MAINZ_CITY_SOURCE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="City of Mainz emergency-service source"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    City of Mainz source
                                </a>
                                <a
                                    href={MAINZ_CALL_AHEAD_SOURCE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Mainz practice call-ahead guidance"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Local call-ahead guidance
                                </a>
                            </div>

                            <h2 id="mainz-hours" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Local hours and the call-ahead rule
                            </h2>
                            <p>
                                The calendar does not publish one universal set of local duty hours. Tierarztpraxis am Rodelberg, one of the participating practices, asks owners to call first even in an emergency.
                            </p>
                            <p>
                                <strong lang="de">Haben Sie heute Notdienst? Kann ich jetzt zu Ihnen kommen?</strong>
                                <br />
                                Are you on duty today? Can I come in now?
                            </p>

                            <h2 id="hofheim" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                When can I go straight to Tierklinik Hofheim?
                            </h2>
                            <p>
                                Hofheim is outside Mainz. Its emergency team is on site 24 hours a day, all year.
                                The clinic treats dogs, cats and other small pets. It does not treat birds or reptiles.
                            </p>
                            <p>
                                <strong>For a life-threatening emergency, you can go to Hofheim at any time.</strong>{' '}
                                Do not wait for a referral. The team sees the most urgent cases first.
                            </p>
                            <p>
                                For other cases, check the clinic’s <strong lang="de">Notfallambulanz</strong> indicator.
                                If it says <span lang="de">Stark frequentiert</span> (very busy) or <span lang="de">Überlastet</span> (overloaded),
                                the clinic says other acute emergencies require a <strong>written referral</strong> from a vet.
                                Hand the referral and any records to reception. If the light is red, also check whether another duty practice or clinic can see your pet.
                            </p>

                            <div className="my-6 grid gap-4 not-prose sm:grid-cols-2">
                                <div className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink">
                                        Monday to Friday, 08:00 to 19:00
                                    </p>
                                    <p className="mt-2 text-lg font-black text-primary">
                                        Call first when possible
                                    </p>
                                    <p className="mt-2 text-sm text-primary/65">
                                        Tell the team what happened and when you expect to arrive.
                                    </p>
                                </div>
                                <div className="guide-caution">
                                    <p className="text-xs font-black uppercase tracking-widest text-amber-700">
                                        Nights and weekends
                                    </p>
                                    <p className="mt-2 text-lg font-black text-amber-950">
                                        Go directly for a life-threatening emergency
                                    </p>
                                    <p className="mt-2 text-sm text-amber-900/75">
                                        The phone is unstaffed. Bring any records you have with you.
                                    </p>
                                </div>
                            </div>

                            <address className="my-6 rounded-2xl border border-primary/10 bg-white p-6 not-italic">
                                <strong className="block text-lg text-primary">Tierklinik Hofheim</strong>
                                <span className="block">Katharina-Kemmler-Straße 7, 65719 Hofheim</span>
                            </address>

                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href={HOFHEIM_PHONE_HREF}
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold transition-colors"
                                >
                                    Call Hofheim {HOFHEIM_PHONE} (Mon to Fri, 08:00 to 19:00)
                                </a>
                                <a
                                    href={HOFHEIM_EMERGENCY_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Tierklinik Hofheim live emergency information and capacity"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Live capacity and instructions
                                </a>
                                <a
                                    href={HOFHEIM_DIRECTIONS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Get directions to Tierklinik Hofheim"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Directions to Hofheim
                                </a>
                            </div>

                            <p>
                                On the A66, take the <strong>Hofheim (Nord) / Frankfurt Zeilsheim</strong> exit.
                                Head towards Hofheim and turn right at the first traffic light towards Rhein-Main-Therme.
                                Turn left just before the fire station, then immediately left again into the clinic car park.{' '}
                                <a href={HOFHEIM_PARKING_URL} target="_blank" rel="noopener noreferrer">Hofheim parking instructions</a>
                            </p>

                            <h2 id="warning-signs" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency warning signs
                            </h2>
                            <p>
                                German veterinary guidance uses these as examples of possible emergencies. This list is not a diagnosis and is not complete. When in doubt, call a veterinary professional who can ask follow-up questions.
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
                            <div className="guide-note my-6 space-y-3 not-prose">
                                {GERMAN_PHRASES.map(([german, english]) => (
                                    <div key={german} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                                        <span className="font-bold italic text-accent sm:min-w-72">{german}</span>
                                        <span className="text-sm text-primary/70">{english}</span>
                                    </div>
                                ))}
                            </div>

                            <ArticleCover
                                image="mainz-emergency-golden-terrier-car"
                                alt="A golden terrier beside a small teal car."
                            />

                            <h2 id="fees" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency fees and payment
                            </h2>
                            <p>
                                Ask the receiving practice which payment methods it accepts and whether a deposit may be required. Charges depend on the examination, diagnostics, treatment, medication, and hospital care needed.
                            </p>
                            <div className="guide-entry my-6 not-prose">
                                <ul className="space-y-3 text-sm text-primary/80">
                                    <li>There is a €59.50 gross emergency-service fee (€50 net).</li>
                                    <li>Emergency treatment is billed at two to four times the GOT rate.</li>
                                    <li>Medication, consumables, diagnostics, hospitalisation, and VAT can add to the total.</li>
                                    <li>Payment arrangements can differ between the rotating practices and the fallback clinic.</li>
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
                                Regular veterinary care in Mainz
                            </h2>
                            <p>
                                Save your regular veterinarian&apos;s phone number before an emergency occurs. The directory separately verifies English-language signals for routine practices in Mainz.
                            </p>
                            <div className="my-6 grid gap-4 not-prose sm:grid-cols-2">
                                <Link
                                    to="/vets/mainz"
                                    aria-label="Browse English-speaking vets in Mainz"
                                    className="guide-action flex min-h-11 items-center justify-center px-5 py-3 text-center font-bold transition-colors"
                                >
                                    English-speaking vets in Mainz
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
