/* @guide
{
    "url": "/blog/english-speaking-vet-hamburg",
    "title": "English-Speaking Vets in Hamburg: How to Find and Book",
    "emoji": "🩺",
    "category": "Vet Care",
    "desc": "Compare current Hamburg listings, confirm English and new-patient availability, and keep the official veterinary emergency number ready.",
    "topics": ["vet-care", "emergency", "hamburg", "dog", "cat"],
    "order": 20
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import vetsData from '../data/vets.json';
import { countDirectoryEvidence, describeDirectoryEvidence } from '../utils/directoryEvidence';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { getVetDirectoryCounts } from '../utils/vetDirectoryStats';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'English-Speaking Vets in Hamburg (2026): How to Find and Book';
const DESCRIPTION = "Looking for an English-speaking vet in Hamburg? Compare current listings, confirm new-patient and English availability, and keep Hamburg's official emergency number ready.";
const URL = 'https://englishspeakinggermany.online/blog/english-speaking-vet-hamburg';
const DATE = '2026-11-09';

const HAMBURG_EMERGENCY_URL = 'https://tieraerztekammer-hamburg.de/was-ist-ein-notfall';
const HAMBURG_DUTY_ROTA_URL = 'https://tieraerztekammer-hamburg.de/aktueller-notdienstplan';
const HAMBURG_EMERGENCY_NUMBER = '040 434379';

const TABLE_OF_CONTENTS = [
    { id: 'quick-answer', label: 'Quick answer' },
    { id: 'directory', label: 'Use the Hamburg directory' },
    { id: 'booking-checks', label: 'Ask before booking' },
    { id: 'evidence', label: 'Understand the evidence labels' },
    { id: 'emergency', label: 'Emergency care in Hamburg' },
];

const bookingChecks = [
    {
        title: 'Do you accept new patients?',
        text: 'A practice can offer English support and still be full. Ask whether it can take your dog or cat now, and whether you need a first appointment before routine treatment.',
    },
    {
        title: 'Will English support be available at the appointment?',
        text: 'Confirm English availability for the appointment itself, not only the website or booking form. Ask whether an English-speaking vet or staff member will be present.',
    },
    {
        title: 'What should I bring?',
        text: 'Have the pet passport, vaccination record, medication list, insurance details and a short timeline of symptoms ready. This helps the practice triage you before arrival.',
    },
    {
        title: 'What will the visit cost?',
        text: 'Ask whether the practice can give an estimate and whether emergency, weekend or laboratory charges may apply. Emergency care is billed under the German GOT rules.',
    },
];

const articleSchema = generateArticleSchema(TITLE, DESCRIPTION, URL, DATE, '2026-12-05');

const displayableVets = filterDisplayableVets(vetsData as Vet[]);
const hamburgVets = displayableVets.filter((vet) => vet.city === 'Hamburg');
const evidenceCounts = countDirectoryEvidence(hamburgVets);
const directoryCounts = getVetDirectoryCounts(vetsData as Vet[]);

export default function EnglishSpeakingVetHamburg() {
    return (
        <ArticleLayout>
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta name="keywords" content="English-speaking vet Hamburg, English veterinarian Hamburg, vet Hamburg expat, emergency vet Hamburg English" />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={URL} />
                <link rel="canonical" href={URL} />
                <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
            </Helmet>

            <div className="article-content">
                <ArticleHeader
                    eyebrow="Hamburg Vet-Finding Guide"
                    title="English-Speaking Vets in Hamburg: How to Find and Book"
                    review="Published 9 November 2026 · Evidence labels updated 5 December 2026"
                />

                <p className="guide-note mb-8 text-xl text-primary/80">
                    Use the Hamburg listings to find English-speaking care. When you book, ask which clinician is available and whether the practice can take a new patient.
                </p>

                <div className="prose prose-lg text-primary/80 max-w-none">
                    <section id="quick-answer" className="scroll-mt-24">
                        <h2>Quick answer</h2>
                        <p>
                            Our directory currently lists {hamburgVets.length} practices in Hamburg. {describeDirectoryEvidence(evidenceCounts)} Across Germany, the directory covers {directoryCounts.mapped} practices in {directoryCounts.cities} cities.
                        </p>
                        <div className="not-prose grid gap-4 sm:grid-cols-3 my-8">
                            <div className="guide-entry">
                                <p className="text-3xl font-black text-accent">{hamburgVets.length}</p>
                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary/55">Hamburg listings</p>
                            </div>
                            <div className="guide-entry">
                                <p className="text-3xl font-black text-accent">{evidenceCounts.directory_research}</p>
                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary/55">Directory research</p>
                            </div>
                            <div className="guide-entry">
                                <p className="text-3xl font-black text-accent">{HAMBURG_EMERGENCY_NUMBER}</p>
                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary/55">Hamburg emergency line</p>
                            </div>
                        </div>
                    </section>

                    <ArticleCover
                        image="hamburg-vet-poodle-stethoscope"
                        alt="A silver poodle beside a teal stethoscope."
                    />

                    <TableOfContents className="not-prose" items={TABLE_OF_CONTENTS} />

                    <section id="directory" className="scroll-mt-24">
                        <h2>Use the Hamburg directory as your shortlist</h2>
                        <p>
                            Filter by district, emergency information and evidence labels, then open the practice website or call before you book. Each listing shows how the directory checked English support.
                        </p>
                        <div className="not-prose my-6 flex flex-wrap gap-3">
                            <Link to="/vets/hamburg" className="guide-action inline-flex min-h-11 items-center px-5 py-3 text-sm font-bold transition">
                                Browse all Hamburg listings
                            </Link>
                            <Link to="/quality-promise" className="guide-secondary-action inline-flex min-h-11 items-center px-5 py-3 text-sm font-bold transition hover:text-accent-ink">
                                See how evidence is reviewed
                            </Link>
                        </div>
                    </section>

                    <section id="booking-checks" className="scroll-mt-24">
                        <h2>Ask these questions before booking</h2>
                        <div className="not-prose grid gap-4 sm:grid-cols-2 my-8">
                            {bookingChecks.map((check) => (
                                <div key={check.title} className="guide-entry">
                                    <h3 className="text-lg font-bold text-primary">{check.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-primary/70">{check.text}</p>
                                </div>
                            ))}
                        </div>
                        <p>
                            For ordinary appointments, keep the practice confirmation in writing if the language requirement is important. If your pet has an urgent symptom, do not wait for an email reply. Call the practice or the official emergency service.
                        </p>
                    </section>

                    <section id="evidence" className="scroll-mt-24">
                        <h2>Understand the evidence labels</h2>
                        <p>
                            <strong>English support checked by EnglishSpeakingVets</strong> means the directory editor personally reviewed online evidence for that practice. Other labels identify a statement from the practice, a government source or a reviewed visitor report. Ask who can see your pet in English when booking.
                        </p>
                        <p>
                            The Hamburg directory is a living list. If a practice has changed its website, stopped accepting new patients or no longer offers English support, please report it so we can review the listing rather than silently presenting stale information.
                        </p>
                    </section>

                    <section id="emergency" className="scroll-mt-24">
                        <h2>Emergency care in Hamburg</h2>
                        <p>
                            The Hamburg Veterinary Chamber publishes the current duty rota and provides the official veterinary emergency number {HAMBURG_EMERGENCY_NUMBER}. The rota changes, so check the chamber page and call before travelling.
                        </p>
                        <div className="guide-urgent not-prose my-6 text-red-950">
                            <p className="font-bold">Keep the official route ready</p>
                            <p className="mt-2 text-sm leading-relaxed">
                                Hamburg&apos;s veterinary duty service generally covers weekday nights from 20:00 to 08:00 and weekends or public holidays from 08:00 to 08:00 the following day. A directory listing is not a substitute for emergency triage.
                            </p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                <a href={HAMBURG_EMERGENCY_URL} target="_blank" rel="noopener noreferrer" className="guide-urgent-action inline-flex min-h-11 items-center px-4 py-2 text-sm font-bold">
                                    Hamburg veterinary emergency service
                                </a>
                                <a href={HAMBURG_DUTY_ROTA_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action inline-flex min-h-11 items-center px-4 py-2 text-sm font-bold text-red-900">
                                    Hamburg current duty rota
                                </a>
                            </div>
                        </div>
                        <p>
                            The chamber notes that emergency treatment carries the statutory GOT emergency fee and higher out-of-hours rates. Call ahead, explain the symptoms, and follow the duty practice&apos;s instructions about where to go and how to pay.
                        </p>
                    </section>

                    <section className="guide-note not-prose my-10">
                        <h2 className="text-2xl font-bold text-primary">Need another city or want to help?</h2>
                        <p className="mt-3 text-primary/70">Browse the full directory for Berlin, Munich, Frankfurt and other German cities, or send us a practice we should review.</p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <Link to="/" className="guide-action inline-flex min-h-11 items-center px-5 py-3 text-sm font-bold">Find a vet near you</Link>
                            <Link to="/contact?topic=submit_vet" className="guide-secondary-action inline-flex min-h-11 items-center px-5 py-3 text-sm font-bold">Submit an English-speaking vet</Link>
                        </div>
                    </section>
                </div>
            </div>
        </ArticleLayout>
    );
}
