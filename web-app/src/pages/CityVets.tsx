import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { hasEmergencyCare } from '../utils/emergency';

import { DirectoryMasthead } from '../components/DirectoryMasthead';
import InformationPage from '../components/InformationPage';
import { LocalDirectoryHeading } from '../components/vet/LocalDirectoryHeading';
import { directoryEmergencyGuide } from '../content/directoryEmergencyGuide';
import Footer from '../components/Footer';
import { slugify, titleCaseSlug } from '../utils/url';
import { countDirectoryEvidence, describeDirectoryEvidence } from '../utils/directoryEvidence';
import { parseCityContent, type Block } from '../utils/cityMarkdown';
import type { CityPageData } from '../utils/cityPageData';
import type { PracticeVisit } from '../utils/citySummary';
import type { Vet } from '../types/vet';
import { NearbyCityLinks } from '../components/vet/NearbyCityLinks';
import { CityVetFinder } from '../components/vet/CityVetFinder';
import { CityEvidenceOverview } from '../components/vet/CityEvidenceOverview';
import { LocalCityCare } from '../components/vet/LocalCityCare';
import { LOCAL_CITY_CARE } from '../content/localCityCare';
import { shouldIndexDistrict } from '../utils/directoryIndexPolicy';


function renderBlocks(blocks: Block[]) {
    const seg = (s: { bold: boolean; text: string }, k: number) =>
        s.bold ? <strong key={k}>{s.text}</strong> : <span key={k}>{s.text}</span>;
    return blocks.map((b, i) =>
        b.type === 'list' ? (
            <ul key={i} className="list-disc pl-5 space-y-2">
                {b.items!.map((item, j) => <li key={j}>{item.map(seg)}</li>)}
            </ul>
        ) : (
            <p key={i}>{b.segments!.map(seg)}</p>
        ),
    );
}

const CITY_CONFIG: Record<string, {
    guides: Array<{ href: string; label: string; icon: string }>;
}> = {
    'Berlin': {
        guides: [{ href: '/blog/public-transport-with-dogs-berlin', label: 'Public transport with dogs in Berlin', icon: '🚆' }],
    },
    'Hamburg': {
        guides: [{ href: '/blog/public-transport-with-dogs-hamburg', label: 'Public transport with dogs in Hamburg', icon: '🚆' }],
    },
    'Frankfurt': {
        guides: [{ href: '/blog/public-transport-with-dogs-frankfurt', label: 'Public transport with dogs in Frankfurt', icon: '🚆' }],
    },
    'Munich': {
        guides: [{ href: '/blog/public-transport-with-dogs-munich', label: 'Public transport with dogs in Munich', icon: '🚆' }],
    },
    'Stuttgart': {
        guides: [
            { href: '/guides/emergency-vets-stuttgart', label: 'Emergency vet help in Stuttgart', icon: '🏥' },
            { href: '/blog/public-transport-with-dogs-stuttgart', label: 'Public transport with dogs in Stuttgart', icon: '🚆' },
        ],
    },
    'Hannover': {
        guides: [{ href: '/guides/emergency-vets-hannover', label: 'Emergency vet help in Hannover', icon: '🏥' }],
    },
    'Bremen': {
        guides: [{ href: '/guides/emergency-vets-bremen', label: 'Emergency vet help in Bremen', icon: '🏥' }],
    },
    'Leipzig': {
        guides: [{ href: '/guides/emergency-vets-leipzig', label: 'Emergency vet help in Leipzig', icon: '🏥' }],
    },
    'Dresden': {
        guides: [{ href: '/guides/emergency-vets-dresden', label: 'Emergency vet help in Dresden', icon: '🏥' }],
    },
    'Nuremberg': {
        guides: [{ href: '/guides/emergency-vets-nuremberg', label: 'Emergency vet help in Nuremberg', icon: '🏥' }],
    },
    'Karlsruhe': {
        guides: [{ href: '/guides/emergency-vets-karlsruhe', label: 'Emergency vet help in Karlsruhe', icon: '🏥' }],
    },
    'Bonn': {
        guides: [{ href: '/guides/emergency-vets-bonn', label: 'Emergency vet help in Bonn', icon: '🏥' }],
    },
    'Münster': {
        guides: [{ href: '/guides/emergency-vets-muenster', label: 'Emergency vet help in Münster', icon: '🏥' }],
    },
    'Mainz': {
        guides: [{ href: '/guides/emergency-vets-mainz', label: 'Emergency vet help in Mainz', icon: '🏥' }],
    },
    'Cologne': {
        guides: [
            { href: '/guides/emergency-vets-cologne', label: 'Emergency vet help in Cologne', icon: '🏥' },
            { href: '/blog/public-transport-with-dogs-cologne', label: 'Public transport with dogs in Cologne', icon: '🚆' },
        ],
    },
    'Essen': {
        guides: [{ href: '/guides/emergency-vets-ruhr', label: 'Emergency vet help in Essen and the Ruhr area', icon: '🏥' }],
    },
    'Dortmund': {
        guides: [{ href: '/guides/emergency-vets-ruhr', label: 'Emergency vet help in Dortmund and the Ruhr area', icon: '🏥' }],
    },
    'Düsseldorf': {
        guides: [{ href: '/guides/emergency-vets-duesseldorf', label: 'Emergency vet help in Düsseldorf', icon: '🏥' }],
    },
};

const EVIDENCE_FIRST_CITIES = new Set([
    'Berlin',
    'Hamburg',
    'Munich',
    'Cologne',
    'Frankfurt',
    'Stuttgart',
    'Leipzig',
]);

function BookingHelp({ vet, cityKey, visit }: { vet: Vet; cityKey: string; visit?: PracticeVisit }) {
    const phrase = visit ? [visit.de, visit.en] : vet.home_visits_only
        ? ['Bieten Sie Hausbesuche in meiner Straße an? Ist die Beratung auf Englisch möglich?',
            'Do you make home visits on my street? Could we speak English during the visit?']
        : vet.practice_focus
        ? ['Brauche ich eine Überweisung? Ist eine Beratung auf Englisch möglich?',
            'Do I need a referral? Could we have the consultation in English?']
        : ['Nehmen Sie neue Patienten auf? Ich hätte gern einen Termin auf Englisch.',
            'Are you taking new patients? I’d like an appointment in English.'];
    return (
        <section className="local-call-help" id={cityKey + '-booking'}>
            <h2>{visit ? 'What to say in German' : vet.home_visits_only ? 'Ask for a home visit' : 'Booking in English'}</h2>
            <p lang="de">{phrase[0]}</p>
            <p>{phrase[1]}</p>
            <Link to="/blog/german-vet-survival-kit-phrases">More German vet phrases</Link>
            {visit?.alternative && (
                <div className="local-alternative">
                    <p>{visit.alternative}</p>
                    <a href="/cities">Browse other cities</a>
                </div>
            )}
        </section>
    );
}

export default function CityVets({ data }: { data?: CityPageData }) {
    const { city } = useParams();
    const cityKey = data?.cityKey ?? city?.toLowerCase() ?? '';
    const cityVets = data?.cityVets ?? [];
    const nearbyCities = data?.nearbyCities ?? [];
    const summary = data?.summary;
    const capitalizedCity = cityVets[0]?.city || titleCaseSlug(cityKey);
    const counts = countDirectoryEvidence(cityVets);
    const clinicBookings = cityVets.filter(vet => vet.booking?.action?.kind === 'clinic').length;
    const evidenceSummary = describeDirectoryEvidence(counts);
    const emergencyVets = cityVets.filter(
        vet => hasEmergencyCare(vet.verification?.emergency_services),
    );
    const listingTitle = summary?.visit?.title ?? `${cityVets.length} English-Speaking ${cityVets.length === 1 ? 'Vet' : 'Vets'} in ${capitalizedCity}`;
    const single = cityVets.length === 1 ? cityVets[0] : null;
    const listingDescription = single && summary ? summary.content
        : `See ${cityVets.length} veterinary practices listed in ${capitalizedCity}. Check English support and find contact details.`;

    if (!summary) {
        return (
            <>
                <Helmet>
                    <title>City not found | EnglishSpeakingVets</title>
                    <meta name="robots" content="noindex" />
                </Helmet>
                <InformationPage title="City not found" lead={`There are no practices listed for ${capitalizedCity}. Try a nearby city or search by postcode.`}
                    actions={<Link className="info-primary" to="/">Search the directory</Link>} />
            </>
        );
    }

    const cityData = {
        title: listingTitle,
        description: listingDescription,
    };
    const [bookingNote, ...localDetails] = parseCityContent(summary.content);

    // JSON-LD Structured Data
    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://englishspeakinggermany.online"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": capitalizedCity,
                "item": `https://englishspeakinggermany.online/vets/${cityKey}`
            }
        ]
    };

    const updated = summary.visit?.updated;
    const collectionLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        ...(updated && single && { dateModified: single.verification.last_scanned > updated ? single.verification.last_scanned : updated }),
        "name": cityData.title,
        "description": cityData.description,
        "url": `https://englishspeakinggermany.online/vets/${cityKey}`,
        "inLanguage": "en",
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": cityVets.length,
            "itemListOrder": "https://schema.org/ItemListUnordered",
            "itemListElement": cityVets.map((vet: Vet, index: number) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                    "@type": "VeterinaryCare",
                    "name": vet.practice_name,
                    ...(vet.home_visits_only ? { areaServed: vet.city, telephone: vet.contact.phone } : {
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: vet.address,
                            addressLocality: vet.city,
                            addressCountry: "DE"
                        }
                    })
                }
            }))
        }
    };

    const faqLd = single ? null : {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": `Do vets in ${capitalizedCity} speak English?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `${evidenceSummary} When you book in ${capitalizedCity}, ask who can see your pet in English at that appointment.`
                }
            },
            {
                "@type": "Question",
                "name": `How do I find a practice in ${capitalizedCity}?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `Use the ${capitalizedCity} directory to search by practice or district. Each card shows where the English information comes from and how to contact the practice.`
                }
            },
            ...(emergencyVets.length ? [{
                "@type": "Question",
                "name": `Where can I find emergency vet care in ${capitalizedCity}?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `${emergencyVets.slice(0, 3).map(vet => vet.practice_name).join(', ')} ${emergencyVets.length === 1 ? 'lists' : 'list'} emergency care in ${capitalizedCity}. Follow the published arrival instructions and check when the service is available.`
                }
            }] : [])
        ]
    };

    const districtDirectory = (() => {
        const districtCounts = new Map<string, { name: string; count: number }>();
        cityVets.forEach((v: Vet) => {
            if (!v.district || v.district === 'Unknown') return;
            const dSlug = slugify(v.district);
            if (dSlug === cityKey) return; // mirrors prerender/sitemap rule
            const entry = districtCounts.get(dSlug);
            if (entry) entry.count += 1;
            else districtCounts.set(dSlug, { name: v.district, count: 1 });
        });
        if (districtCounts.size < 2) return null;
        const sortedDistricts = [...districtCounts.entries()]
            .sort((a, b) => b[1].count - a[1].count || a[1].name.localeCompare(b[1].name));
        const indexableDistricts = sortedDistricts.filter(([, district]) =>
            shouldIndexDistrict(district.count),
        );
        const singlePracticeDistricts = sortedDistricts.filter(([, district]) =>
            !shouldIndexDistrict(district.count),
        );
        return (
            <section className="mb-10">
                <h2 className="text-xl font-bold text-primary mb-2">Browse {capitalizedCity} by district</h2>
                {indexableDistricts.length > 0 && (
                    <>
                        <p className="mb-4 text-sm leading-relaxed text-primary/70">
                            Open a district with two or more practices to see its listings together.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {indexableDistricts.map(([dSlug, d]) => (
                                <Link
                                    key={dSlug}
                                    to={`/vets/${cityKey}/${dSlug}`}
                                    className="px-4 py-2 bg-white border border-primary/10 rounded-2xl text-sm font-bold text-primary hover:border-accent/40 hover:text-accent transition-all"
                                    title={`English-speaking vets in ${d.name}, ${capitalizedCity}`}
                                >
                                    {d.name} <span className="text-primary/40 font-normal">({d.count})</span>
                                </Link>
                            ))}
                        </div>
                    </>
                )}
                {singlePracticeDistricts.length > 0 && (
                    <div className="mt-5 rounded-2xl border border-primary/10 bg-white/50 p-4">
                        <h3 className="text-sm font-bold text-primary">Single-practice areas</h3>
                        <p className="mt-1 text-xs leading-relaxed text-primary/65">
                            Use the district filter above to find the practice in one of these areas.
                        </p>
                        <p className="mt-2 text-xs font-semibold text-primary/75">
                            {singlePracticeDistricts.map(([, district]) => `${district.name} (${district.count})`).join(' · ')}
                        </p>
                    </div>
                )}
            </section>
        );
    })();
    const nearbyDirectory = <NearbyCityLinks currentCity={capitalizedCity} cities={nearbyCities} singlePractice={Boolean(single)} />;
    const hasRail = Boolean(districtDirectory || nearbyCities.length);
    const practiceSection = (
        <section id="city-practices" className="scroll-mt-24">
            {!single && <h2 className="text-2xl font-bold text-primary mb-6">Find a practice</h2>}
            <CityVetFinder city={capitalizedCity} vets={cityVets} visit={summary.visit} />
            {single && <BookingHelp vet={single} cityKey={cityKey} visit={summary.visit} />}
        </section>
    );

    return (
        <div className={single ? "local-directory directory-page local-one" : "local-directory directory-page"}>
            <Helmet>
                <title>{`${cityData.title} | EnglishSpeakingVets`}</title>
                <meta name="description" content={cityData.description} />
                <meta name="keywords" content={`English speaking vet ${capitalizedCity}, veterinarian ${capitalizedCity}, pet care ${capitalizedCity}, animal hospital ${capitalizedCity}, English vet Germany`} />
                <link rel="canonical" href={`https://englishspeakinggermany.online/vets/${cityKey}`} />
                <meta property="og:title" content={`${cityData.title} | EnglishSpeakingVets`} />
                <meta property="og:description" content={cityData.description} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`https://englishspeakinggermany.online/vets/${cityKey}`} />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`${cityData.title} | EnglishSpeakingVets`} />
                <meta name="twitter:description" content={cityData.description} />
                <script type="application/ld+json">{JSON.stringify(breadcrumbLd)}</script>
                <script type="application/ld+json">{JSON.stringify(collectionLd)}</script>
                {faqLd && <script type="application/ld+json">{JSON.stringify(faqLd)}</script>}
            </Helmet>

            <DirectoryMasthead directoryArea />
            <main className="local-frame">
                <LocalDirectoryHeading title={cityData.title} city={capitalizedCity}>
                    {!single && (clinicBookings > 0
                        ? `You can book a clinic visit online at ${clinicBookings} ${clinicBookings === 1 ? 'practice' : 'practices'}. Check the first-visit notes and ask for an English-speaking vet.`
                        : 'Find a practice near you and check where its English information comes from.')}
                </LocalDirectoryHeading>
                <nav className="local-jumps" aria-label={capitalizedCity + ' page sections'}>
                    {districtDirectory && <a href={'#' + cityKey + '-districts'}>Districts</a>}
                    <a href={LOCAL_CITY_CARE[capitalizedCity] ? '#local-booking-notes' : '#' + cityKey + '-booking'}>Booking advice</a>
                    {single && (nearbyCities.length
                        ? <a href="#nearby-city-directories-heading">Nearby vets</a>
                        : <a href="/cities" aria-label="Search all cities">All cities</a>)}
                    <Link to={directoryEmergencyGuide(cityKey)}>Emergency care</Link>
                </nav>
                <div className={hasRail ? 'local-columns' : 'local-columns local-single-column'}>
                    {practiceSection}
                    {districtDirectory ? (
                        <aside id={cityKey + '-districts'} className="local-rail local-districts" aria-label={capitalizedCity + ' districts'} tabIndex={-1}>
                            {districtDirectory}
                        </aside>
                    ) : nearbyCities.length > 0 && (
                        <aside className="local-nearby-rail" aria-labelledby="nearby-city-directories-heading">{nearbyDirectory}</aside>
                    )}
                </div>
                {!single && <div id={cityKey + '-booking'} className="local-booking-intro">{bookingNote && renderBlocks([bookingNote])}</div>}
                {EVIDENCE_FIRST_CITIES.has(capitalizedCity) && (
                    <CityEvidenceOverview
                        city={capitalizedCity}
                        counts={counts}
                    />
                )}

                {districtDirectory && nearbyDirectory}
                <LocalCityCare city={capitalizedCity} />

                {(!single || CITY_CONFIG[capitalizedCity]) && <section className="mt-16 max-w-3xl">
                    {!single && <h2 className="text-2xl font-bold text-primary mb-4">Practice details for {capitalizedCity}</h2>}
                    {!single && <div className="prose prose-lg max-w-none text-primary/80 space-y-4">
                        {renderBlocks(localDetails)}
                    </div>}
                    {CITY_CONFIG[capitalizedCity]?.guides.length > 0 && (
                        <div className="mt-8 flex flex-wrap gap-3">
                            {CITY_CONFIG[capitalizedCity].guides.filter(guide => guide.href !== LOCAL_CITY_CARE[capitalizedCity]?.emergencyGuide).map((guide) => (
                                <Link
                                    key={guide.href}
                                    to={guide.href}
                                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent/10 px-6 py-3 font-bold text-accent transition-colors hover:bg-accent/20"
                                >
                                    <span aria-hidden="true">{guide.icon}</span>
                                    <span>{guide.label}</span>
                                    <span aria-hidden="true">→</span>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>}

                <section className="mt-16 bg-primary/5 p-8 rounded-2xl border border-primary/10">
                    <h2 className="text-2xl font-bold text-primary mb-4">Know a practice we should list in {capitalizedCity}?</h2>
                    <p className="text-primary/70 mb-6">
                        Tell us where you used English or where the practice says it offers English appointments.
                    </p>
                    <Link
                        to="/contact?topic=submit_vet"
                        className="inline-block px-6 py-3 bg-primary text-secondary rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                        Suggest a practice
                    </Link>
                </section>
            </main>

            <Footer />
        </div>
    );
}
