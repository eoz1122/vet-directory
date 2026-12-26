/* @guide
{
    "url": "/blog/english-speaking-vet-berlin",
    "title": "English-Speaking Vets in Berlin: How to Find and Book",
    "emoji": "🩺",
    "category": "Vet Care",
    "desc": "Use current Berlin listings, evidence labels, booking questions and the official veterinary emergency number when you need care in English.",
    "topics": ["vet-care", "emergency", "berlin", "dog", "cat"],
    "order": 19
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import TableOfContents from '../components/TableOfContents';
import vetsData from '../data/vets.json';
import { countDirectoryEvidence, describeDirectoryEvidence } from '../utils/directoryEvidence';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { getVetDirectoryCounts } from '../utils/vetDirectoryStats';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'English-Speaking Vets in Berlin (2026): How to Find and Book';
const DESCRIPTION = 'Looking for an English-speaking vet in Berlin? Compare local practices, check the language evidence, and keep the official emergency number ready.';
const URL = 'https://englishspeakinggermany.online/blog/english-speaking-vet-berlin';
const DATE = '2026-11-09';

const BERLIN_EMERGENCY_URL = 'https://tieraerztekammer-berlin.de/notdienst/';
const BERLIN_LICENSING_URL = 'https://service.berlin.de/dienstleistung/325553/en/';
const BERLIN_EMERGENCY_NUMBER = '030 8322 9000';

const TABLE_OF_CONTENTS = [
    { id: 'quick-answer', label: 'Quick answer' },
    { id: 'directory', label: 'Use the Berlin directory' },
    { id: 'booking-checks', label: 'Ask before booking' },
    { id: 'evidence', label: 'Understand the evidence labels' },
    { id: 'emergency', label: 'Emergency care in Berlin' },
];

const bookingChecks = [
    {
        title: 'Do you accept new patients?',
        text: 'A practice can offer English support and still be full. Ask whether it can take your dog or cat now, and whether you need a first appointment before routine treatment.',
    },
    {
        title: 'Can the appointment be handled in English?',
        text: 'Confirm English availability for the appointment itself, not only the website or booking form. Ask whether an English-speaking vet or staff member will be present.',
    },
    {
        title: 'What should I bring?',
        text: 'Have the pet passport, vaccination record, medication list, insurance details and a short timeline of symptoms ready. This helps the practice triage you before arrival.',
    },
    {
        title: 'What will the visit cost?',
        text: 'Ask whether the practice can give an estimate and whether emergency, weekend or laboratory charges may apply. Our GOT fee guide explains the usual German billing structure.',
    },
];

const articleSchema = generateArticleSchema(TITLE, DESCRIPTION, URL, DATE, '2026-12-05');

const displayableVets = filterDisplayableVets(vetsData as Vet[]);
const berlinVets = displayableVets.filter((vet) => vet.city === 'Berlin');
const evidenceCounts = countDirectoryEvidence(berlinVets);
const directoryCounts = getVetDirectoryCounts(vetsData as Vet[]);

export default function EnglishSpeakingVetBerlin() {
    return (
        <ArticleLayout>
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta name="keywords" content="English-speaking vet Berlin, English veterinarian Berlin, vet Berlin expat, emergency vet Berlin English" />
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
                    eyebrow="Berlin Vet-Finding Guide"
                    title="English-Speaking Vets in Berlin: How to Find and Book"
                    review="Published 9 November 2026 · Evidence labels updated 5 December 2026"
                />

                <p className="guide-note mb-8 text-xl text-primary/80">
                    Use the Berlin listings to find English-speaking care. When you book, ask which clinician is available and whether the practice can take a new patient.
                </p>

                <ArticleCover
                    image="vet-finding-berlin-map"
                    alt="A spaniel peeks over a folded street map with a coral paw pin."
                />

                <TableOfContents items={TABLE_OF_CONTENTS} />

                <div className="prose prose-lg text-primary/80 max-w-none">
                    <section id="quick-answer" className="scroll-mt-24">
                        <h2>Quick answer</h2>
                        <p>
                            Our directory currently lists {berlinVets.length} practices in Berlin. {describeDirectoryEvidence(evidenceCounts)} Across Germany, the directory covers {directoryCounts.mapped} practices in {directoryCounts.cities} cities.
                        </p>
                        <div className="not-prose grid gap-4 sm:grid-cols-3 my-8">
                            <div className="guide-entry">
                                <p className="text-3xl font-black text-accent">{berlinVets.length}</p>
                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary/55">Berlin listings</p>
                            </div>
                            <div className="guide-entry">
                                <p className="text-3xl font-black text-accent">{evidenceCounts.directory_research}</p>
                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary/55">Directory research</p>
                            </div>
                            <div className="guide-entry">
                                <p className="text-3xl font-black text-accent">{BERLIN_EMERGENCY_NUMBER}</p>
                                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary/55">Berlin emergency line</p>
                            </div>
                        </div>
                    </section>

                    <section id="directory" className="scroll-mt-24">
                        <h2>Use the Berlin directory as your shortlist</h2>
                        <p>
                            Filter by district, emergency information and evidence labels, then open the practice website or call before you book. Each listing shows how the directory checked English support.
                        </p>
                        <div className="not-prose my-6 flex flex-wrap gap-3">
                            <Link
                                to="/vets/berlin"
                                className="guide-action inline-flex min-h-11 items-center px-5 py-3 text-sm font-bold transition"
                            >
                                Browse all Berlin listings
                            </Link>
                            <Link
                                to="/quality-promise"
                                className="guide-secondary-action inline-flex min-h-11 items-center px-5 py-3 text-sm font-bold transition hover:text-accent-ink"
                            >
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
                            The Berlin directory is a living list. If a practice has changed its website, stopped accepting new patients or no longer offers English support, please report it so we can review the listing rather than silently presenting stale information.
                        </p>
                    </section>

                    <section id="emergency" className="scroll-mt-24">
                        <h2>Emergency care in Berlin</h2>
                        <p>
                            The Berlin Police emergency-information page lists the Berlin Veterinary Chamber&apos;s recorded emergency service number as {BERLIN_EMERGENCY_NUMBER}. The chamber&apos;s own page should be checked for the current duty pathway before you travel.
                        </p>
                        <div className="guide-urgent not-prose my-6 text-red-950">
                            <p className="font-bold">Keep the official route ready</p>
                            <p className="mt-2 text-sm leading-relaxed">
                                A directory listing is not a substitute for emergency triage. Call ahead, explain the symptoms, and follow the service&apos;s instructions about where to go.
                            </p>
                            <a
                                href={BERLIN_EMERGENCY_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="guide-urgent-action mt-4 inline-flex min-h-11 items-center px-4 py-2 text-sm font-bold"
                            >
                                Berlin veterinary emergency service
                            </a>
                        </div>
                        <p>
                            Berlin also regulates veterinary practice through professional licensing. The city&apos;s licensing information is useful context, but it cannot confirm whether an individual practice accepts new patients or offers appointments in English.
                        </p>
                        <p>
                            <a
                                href={BERLIN_LICENSING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-accent-ink underline underline-offset-4"
                            >
                                Berlin veterinary licensing information
                            </a>
                        </p>
                    </section>

                    <section className="guide-note not-prose my-10">
                        <h2 className="text-2xl font-bold text-primary">Need another city or want to help?</h2>
                        <p className="mt-3 text-primary/70">
                            Browse the full directory for Hamburg, Munich, Frankfurt and other German cities, or send us a practice we should review.
                        </p>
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
