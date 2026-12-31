/* @guide
{
    "url": "/guides/emergency-vets-leipzig",
    "title": "Emergency Vet Leipzig: Night & Weekend Help",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Current night and weekend care, Leipzig University's critical-patient service, the Saxon veterinary duty service, bird and reptile access, warning signs and GOT fees.",
    "topics": ["emergency", "vet-care", "costs", "leipzig", "exotic-pets", "dog", "cat"],
    "order": 11
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import GuideDisclaimer from '../components/GuideDisclaimer';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Emergency Vet Leipzig: University Clinic and Duty Service';
const DESCRIPTION = "Where to take a critically ill pet in Leipzig, how to call the Saxon veterinary duty service, and where to find night, weekend and exotic-pet care.";
const URL = 'https://englishspeakinggermany.online/guides/emergency-vets-leipzig';
const DATE_PUBLISHED = '2026-07-26';
const DATE_MODIFIED = '2026-11-29';

const NIGHT_CLINIC_PHONE = '0341 99991740';
const NIGHT_CLINIC_PHONE_HREF = 'tel:+4934199991740';
const NIGHT_CLINIC_URL = 'https://notfalltierarzt-leipzig.de/';
const SAXON_DUTY_PHONE = '01805 843736';
const SAXON_DUTY_PHONE_HREF = 'tel:+491805843736';
const SAXON_DUTY_URL = 'https://www.notdienst-tierarzt-leipzig.de/';
const UNIVERSITY_PHONE = '0341 9738711';
const UNIVERSITY_PHONE_HREF = 'tel:+493419738711';
const UNIVERSITY_URL = 'https://kleintierklinik.uni-leipzig.de/';
const BIRD_REPTILE_PHONE = '+49 175 1956835';
const BIRD_REPTILE_PHONE_HREF = 'tel:+491751956835';
const BIRD_REPTILE_URL = 'https://www.vetmed.uni-leipzig.de/klinik-fuer-voegel-und-reptilien/klinik/dienstleistungen/notdienst';
const GOT_URL = 'https://www.gesetze-im-internet.de/got_2022/__4.html';

const ARTICLE_SCHEMA = {
    ...generateArticleSchema(TITLE, DESCRIPTION, URL, DATE_PUBLISHED, DATE_MODIFIED),
    url: URL,
};

const WARNING_SIGNS = [
    'Difficulty breathing',
    'Heavy or uncontrolled bleeding',
    'Very pale or white mucous membranes',
    'A suddenly swollen abdomen with unproductive retching in a dog',
    'Repeated seizures in one day',
    'Unconsciousness, collapse, or heatstroke',
    'Difficulty or inability to urinate',
    'Persistent bloody vomiting or diarrhoea with increasing weakness',
    'Sudden complete paralysis of the legs',
    'Eye injuries',
    'Suspected poisoning, a swallowed foreign object, or burns',
    'A serious accident',
];

const CALL_DETAILS = [
    ['Animal', 'Species, breed, age, and approximate weight'],
    ['Problem', 'What happened, when it began, and whether it is getting worse'],
    ['Medical details', 'Medication, health conditions, and possible exposure to toxins'],
    ['Arrival', 'Your location and how quickly you can reach the receiving clinic'],
];

const GERMAN_PHRASES = [
    ['Mein Tier hat einen Notfall.', 'My pet has an emergency.'],
    ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
    ['Mein Tier kann nicht richtig atmen.', 'My pet cannot breathe properly.'],
    ['Welche Praxis hat heute Notdienst?', 'Which practice is on duty today?'],
    ['Können wir jetzt kommen?', 'Can we come now?'],
];

const TABLE_OF_CONTENTS = [
    { id: 'night-clinic', label: 'Night and weekend clinic' },
    { id: 'local-duty', label: 'Saxon veterinary duty service' },
    { id: 'university', label: 'University critical-patient service' },
    { id: 'birds-reptiles', label: 'Bird and reptile emergencies' },
    { id: 'warning-signs', label: 'Emergency warning signs' },
    { id: 'call', label: 'What to say when calling' },
    { id: 'fees', label: 'Official emergency fees' },
    { id: 'regular-vets', label: 'Regular and nearby vet guides' },
];

export default function EmergencyVetLeipzigGuide() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="emergency vet Leipzig, Tierarzt Notdienst Leipzig, night vet Leipzig, weekend vet Leipzig, Leipzig University veterinary clinic"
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
                            University access and Saxon duty service checked on 29 November 2026. Night-clinic and exotic-pet information last checked on 26 July 2026.
                        </p>

                        <section aria-label="Emergency care in Leipzig" className="guide-emphasis mb-8 text-secondary">
                            <h2 className="mb-2 text-xl font-bold">Life-threatening emergency</h2>
                            <p className="mb-5 text-lg leading-relaxed">
                                Go straight to Leipzig University’s 24-hour small-animal emergency department at <strong>An den Tierkliniken 23, 04103 Leipzig</strong>.
                            </p>
                            <h2 className="mb-2 text-xl font-bold">Urgent care outside normal practice hours</h2>
                            <p className="mb-4 leading-relaxed">
                                Call before travelling to the on-duty practice. The Saxon veterinary duty service connects you to the practice covering your area.
                            </p>
                            <a
                                href={SAXON_DUTY_PHONE_HREF}
                                className="guide-action inline-flex min-h-11 w-full items-center justify-center px-5 py-3 text-center font-black transition-colors sm:w-auto"
                            >
                                Call the Saxon veterinary duty service on {SAXON_DUTY_PHONE}
                            </a>
                        </section>

                        <div className="guide-caution mb-8">
                            <p className="font-bold text-amber-950">
                                English availability is not guaranteed.
                            </p>
                            <p className="mt-2 text-sm text-amber-900/80">
                                None of the official emergency pages promises English coverage on every shift. Ask when you call and keep the German phrases below ready.
                            </p>
                        </div>

                        <TableOfContents items={TABLE_OF_CONTENTS} />

                        <div className="prose prose-lg max-w-none text-primary/80">
                            <h2 id="night-clinic" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Leipzig-Stötteritz night and weekend clinic
                            </h2>
                            <p>
                                The Tierärztliche Notfallambulanz at Papiermühlstraße 6, 04299 Leipzig publishes the following emergency opening hours:
                            </p>
                            <div className="my-6 grid gap-4 not-prose sm:grid-cols-2">
                                <div className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink">
                                        Monday to Thursday
                                    </p>
                                    <p className="mt-2 text-2xl font-black text-primary">19:00 to 08:00</p>
                                </div>
                                <div className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink">
                                        Weekend
                                    </p>
                                    <p className="mt-2 text-2xl font-black text-primary">Friday 19:00 to Monday 08:00</p>
                                </div>
                            </div>
                            <p>
                                The clinic states that it treats small animals, provides emergency surgery, and requires advance telephone notice. Capacity and instructions can change during a shift, so call before travelling whenever it is safe to do so.
                            </p>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href={NIGHT_CLINIC_PHONE_HREF}
                                    aria-label="Call Leipzig-Stötteritz veterinary emergency clinic"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 font-bold transition-colors"
                                >
                                    {NIGHT_CLINIC_PHONE}
                                </a>
                                <a
                                    href={NIGHT_CLINIC_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Official Leipzig-Stötteritz emergency information"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Official Leipzig-Stötteritz emergency information
                                </a>
                            </div>

                            <h2 id="local-duty" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Saxon veterinary duty service
                            </h2>
                            <p>
                                For less urgent problems during normal hours, contact your regular vet. For an urgent problem outside those hours, the Saxon duty line connects you to the on-duty practice for your location. Call to register before you travel.
                            </p>
                            <a
                                href={SAXON_DUTY_PHONE_HREF}
                                className="guide-action my-5 inline-flex min-h-11 items-center justify-center px-5 py-3 font-bold no-underline transition-colors"
                            >
                                Call the Saxon veterinary duty service on {SAXON_DUTY_PHONE}
                            </a>
                            <p>
                                <a href={SAXON_DUTY_URL} target="_blank" rel="noopener noreferrer">Saxon veterinary duty service instructions</a>
                            </p>

                            <h2 id="university" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Leipzig University Small Animal Clinic
                            </h2>
                            <p>
                                For a life-threatening emergency, go directly to the university clinic at the address below. Its emergency department receives critically ill small animals around the clock.
                            </p>
                            <section className="guide-entry my-8 not-prose">
                                <p className="text-xs font-black uppercase tracking-widest text-red-700">
                                    Critical patients only
                                </p>
                                <h3 className="mt-2 text-xl font-bold text-primary">
                                    Universität Leipzig, Klinik für Kleintiere
                                </h3>
                                <p className="mt-2 text-sm text-primary/70">
                                    An den Tierkliniken 23, 04103 Leipzig
                                </p>
                                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                    <a
                                        href={UNIVERSITY_PHONE_HREF}
                                        className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 font-bold transition-colors"
                                    >
                                        Call university reception and appointments on {UNIVERSITY_PHONE}
                                    </a>
                                    <a
                                        href={UNIVERSITY_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Official Leipzig University small-animal emergency guidance"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                    >
                                        Official Leipzig University small-animal emergency guidance
                                    </a>
                                </div>
                            </section>

                            <h2 id="birds-reptiles" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Bird and reptile emergencies
                            </h2>
                            <p>
                                Leipzig University&apos;s specialist clinic offers a separate service on Saturday, Sunday, and public holidays from 09:30 to 13:00 and from 14:00 to 17:30. It can accept only birds and reptiles with life-threatening conditions during these emergency hours.
                            </p>
                            <p>
                                Call <strong>{BIRD_REPTILE_PHONE}</strong>. The university also asks owners of sick poultry, waterfowl, birds of prey, or zoo birds to call before arrival because of current avian-influenza controls.
                            </p>
                            <div className="my-6 flex flex-col gap-3 not-prose sm:flex-row sm:flex-wrap">
                                <a
                                    href={BIRD_REPTILE_PHONE_HREF}
                                    aria-label="Call Leipzig University bird and reptile emergency service"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 font-bold transition-colors"
                                >
                                    {BIRD_REPTILE_PHONE}
                                </a>
                                <a
                                    href={BIRD_REPTILE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Official Leipzig University bird and reptile emergency guidance"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center font-bold text-accent transition-colors hover:border-accent"
                                >
                                    Official Leipzig University bird and reptile emergency guidance
                                </a>
                            </div>

                            <h2 id="warning-signs" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Emergency warning signs
                            </h2>
                            <p>
                                Leipzig University republishes these examples from the German Federal Chamber of Veterinarians. This list is not a diagnosis and is not complete.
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
                                image="leipzig-emergency-budgerigar-carrier"
                                alt="A green budgerigar beside a teal travel carrier."
                            />

                            <h2 id="fees" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Official emergency fees
                            </h2>
                            <p>
                                Qualifying out-of-hours treatment is billed under section 4 of Germany&apos;s federal veterinary fee schedule. Leipzig University&apos;s bird and reptile clinic also publishes the statutory surcharge and higher emergency rate.
                            </p>
                            <div className="guide-entry my-6 not-prose">
                                <ul className="space-y-3 text-sm text-primary/80">
                                    <li>There is a €59.50 gross emergency-service fee (€50 net).</li>
                                    <li>Emergency treatment is billed at two to four times the GOT rate.</li>
                                    <li>Diagnostics, treatment, medication, consumables, and VAT can add to the total.</li>
                                    <li>Ask the receiving clinic which payment methods it accepts.</li>
                                </ul>
                                <a
                                    href={GOT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 inline-flex min-h-11 items-center font-bold text-accent underline transition-colors hover:text-primary"
                                >
                                    Official federal GOT section 4
                                </a>
                            </div>

                            <h2 id="regular-vets" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">
                                Find regular and nearby veterinary help
                            </h2>
                            <p>
                                Save your regular practice&apos;s out-of-hours instructions before an emergency occurs. The directory can help you find routine veterinary care in Leipzig.
                            </p>
                            <div className="my-6 grid gap-3 sm:grid-cols-2 not-prose">
                                <Link
                                    to="/vets/leipzig"
                                    aria-label="Browse English-speaking vets in Leipzig"
                                    className="guide-action inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-sm font-bold transition-colors"
                                >
                                    English-speaking vets in Leipzig
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-berlin"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency vet help in Berlin
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-hannover"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/15 px-5 py-3 text-center text-sm font-bold text-primary transition-colors hover:border-accent hover:text-accent"
                                >
                                    Emergency vet help in Hannover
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
