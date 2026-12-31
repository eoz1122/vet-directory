import { Link } from 'react-router-dom';
import { cityBookingGuide } from '../../content/guideTopics';
import { directoryReviewLabel } from '../../utils/verifiedLabel';
import type { countDirectoryEvidence } from '../../utils/directoryEvidence';

interface CityEvidenceOverviewProps {
    city: string;
    counts: ReturnType<typeof countDirectoryEvidence>;
}

const evidenceDetails = [
    {
        key: 'official_website' as const,
        label: 'Official website',
        description: 'The practice lists English support on its own website.',
    },
    {
        key: 'government_source' as const,
        label: 'Government source',
        description: 'A government veterinary source lists English for the practice.',
    },
    {
        key: 'practice_confirmed' as const,
        label: 'Practice confirmed',
        description: 'Someone from the practice confirmed that they offer help in English.',
    },
    {
        key: 'community' as const,
        label: 'Community confirmed',
        description: 'Pet owners said they used English with the practice.',
    },
    {
        key: 'directory_research' as const,
        label: directoryReviewLabel,
        description: 'We checked online evidence, such as a staff profile or a review that describes using English.',
    },
    {
        key: 'unspecified' as const,
        label: 'Awaiting directory review',
        description: 'A review of English support is still pending.',
    },
];

const bookingSteps = [
    {
        title: 'Check the evidence source',
        description: 'Each listing shows how English support was checked. Follow the source link when one is available.',
    },
    {
        title: 'Confirm English for your appointment',
        description: 'Ask who can see your pet in English at the time you want to book.',
    },
    {
        title: 'Confirm services, hours and likely fees',
        description: 'Tell the practice what your pet needs. Ask about available times, the likely cost and how to pay.',
    },
];

export function CityEvidenceOverview({ city, counts }: CityEvidenceOverviewProps) {
    const evidenceHeadingId = `city-evidence-${city.toLowerCase()}`;
    const guide = cityBookingGuide(city);
    const bookingHeadingId = `city-booking-${city.toLowerCase()}`;

    return (
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <section
                aria-labelledby={evidenceHeadingId}
                className="rounded-3xl border border-primary/10 bg-white p-5 sm:p-7"
            >
                <h2 id={evidenceHeadingId} className="text-2xl font-bold text-primary">
                    How we verify {city} listings
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-primary/75">
                    These totals show where the English information for {city} listings comes from.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {evidenceDetails
                        .filter((detail) => counts[detail.key] > 0)
                        .map((detail) => {
                            const count = counts[detail.key];
                            return (
                                <article
                                    key={detail.key}
                                    className="rounded-2xl border border-primary/10 bg-secondary/40 p-4"
                                >
                                    <p className="text-sm font-bold text-primary">{detail.label}</p>
                                    <p className="mt-1 text-lg font-black text-accent">
                                        {count} {count === 1 ? 'listing' : 'listings'}
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed text-primary/70">
                                        {detail.description}
                                    </p>
                                </article>
                            );
                        })}
                </div>
                <Link
                    to="/quality-promise"
                    className="mt-5 inline-flex min-h-11 items-center font-bold text-accent hover:underline"
                >
                    Read our Quality Promise
                </Link>
            </section>

            <section
                aria-labelledby={bookingHeadingId}
                className="rounded-3xl border border-primary/10 bg-primary p-5 text-secondary sm:p-7"
            >
                <h2 id={bookingHeadingId} className="text-2xl font-bold">
                    Before booking a vet in {city}
                </h2>
                <ol className="mt-5 space-y-5">
                    {bookingSteps.map((step, index) => (
                        <li key={step.title} className="flex gap-3">
                            <span
                                aria-hidden="true"
                                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-black text-primary"
                            >
                                {index + 1}
                            </span>
                            <div>
                                <p className="font-bold">{step.title}</p>
                                <p className="mt-1 text-sm leading-relaxed text-secondary/85">
                                    {step.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
                {guide && (
                    <Link to={guide.url} className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-2">
                        {guide.title}
                    </Link>
                )}
            </section>
        </div>
    );
}
