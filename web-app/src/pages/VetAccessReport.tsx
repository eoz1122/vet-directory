/* @guide
{
    "url": "/english-speaking-vet-access-germany",
    "title": "📊 Mapping English-Speaking Vets in Germany",
    "emoji": "📊",
    "category": "Report",
    "desc": "A coverage snapshot of our directory: where practices are listed, how the editor checked English support, and which cities have fewer options.",
    "topics": ["vet-care", "directory", "data", "dog", "cat"],
    "relatedTopics": ["language", "booking", "vet-care", "directory"],
    "order": 48
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import vetsData from '../data/vets.json';
import { filterDisplayableVets } from '../utils/activeVets';
import { slugify } from '../utils/url';
import { generateArticleSchema } from '../utils/schema';
import type { Vet } from '../types/vet';
import { countDirectoryEvidence } from '../utils/directoryEvidence';
import { getVetDirectoryCounts } from '../utils/vetDirectoryStats';

const vets = filterDisplayableVets(vetsData as Vet[]);
const evidenceCounts = countDirectoryEvidence(vets);
const directoryCounts = getVetDirectoryCounts(vetsData as Vet[]);
const reportReviewed = '2026-12-31';
const latestScan = vets.reduce((latest, vet) => {
    const scan = vet.verification.last_scanned;
    return /^\d{4}-\d{2}-\d{2}$/.test(scan) && scan > latest ? scan : latest;
}, '');
const homeVisits = vets.filter(vet => vet.home_visits_only).length;
const asDate = (date: string) => new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

const TITLE = "Mapping English-Speaking Vets Across Germany (2026)";
const DESCRIPTION = "A snapshot of our community directory's coverage of English-speaking veterinary practices in Germany: how many we have mapped, where coverage is strongest, and which cities we are still expanding into.";
const URL = "https://englishspeakinggermany.online/english-speaking-vet-access-germany";

// Germany's largest cities by population (rounded, public figures), used to show how far
// our mapping has reached so far. A low count means "not yet researched", not "none exist".
const BIG_CITIES: { city: string; pop: string }[] = [
    { city: 'Berlin', pop: '3.7M' }, { city: 'Hamburg', pop: '1.9M' }, { city: 'Munich', pop: '1.5M' },
    { city: 'Cologne', pop: '1.1M' }, { city: 'Frankfurt', pop: '770k' }, { city: 'Stuttgart', pop: '630k' },
    { city: 'Düsseldorf', pop: '620k' }, { city: 'Leipzig', pop: '600k' }, { city: 'Dortmund', pop: '590k' },
    { city: 'Essen', pop: '580k' }, { city: 'Bremen', pop: '570k' }, { city: 'Dresden', pop: '560k' },
];

function computeStats() {
    const counts = new Map<string, number>();
    for (const v of vets) counts.set(v.city, (counts.get(v.city) ?? 0) + 1);
    const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const districts = new Set(
        vets.filter((v) => v.district && v.district !== 'Unknown').map((v) => `${v.city}/${v.district}`),
    );
    const multi = ranked.filter(([, k]) => k >= 2);
    const single = ranked.filter(([, k]) => k === 1).map(([c]) => c).sort();
    const withSite = vets.filter((v) => v.contact?.website).length;
    const berlin = counts.get('Berlin') ?? 0;
    return {
        total: vets.length,
        cityCount: counts.size,
        districtCount: districts.size,
        multi,
        single,
        topMax: ranked[0]?.[1] ?? 1,
        withSitePct: Math.round((100 * withSite) / vets.length),
        berlinShare: Math.round((100 * berlin) / vets.length),
        bigGaps: BIG_CITIES.map((b) => ({ ...b, count: counts.get(b.city) ?? 0 })),
    };
}

export default function VetAccessReport() {
    const s = computeStats();

    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{`${TITLE} | EnglishSpeakingVets`}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta name="keywords" content="English-speaking vets Germany, veterinary coverage Germany, expat vet directory, English veterinarian Germany cities" />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={URL} />
                <link rel="canonical" href={URL} />
                <script type="application/ld+json">
                    {JSON.stringify(generateArticleSchema(TITLE, DESCRIPTION, URL, "2026-06-24", reportReviewed))}
                </script>
            </Helmet>

            <ArticleLayout>
                <span className="text-accent-ink font-bold tracking-wider text-sm uppercase">Coverage Snapshot</span>
                <h1 className="text-4xl md:text-5xl font-bold text-primary mt-2 mb-6 leading-tight">
                    Mapping English-Speaking Vets Across Germany
                </h1>

                <div className="mb-6 text-sm">
                    {latestScan && <p>Latest listing scan on <time dateTime={latestScan}>{asDate(latestScan)}</time></p>}
                    <p>Report reviewed on <time dateTime={reportReviewed}>{asDate(reportReviewed)}</time></p>
                </div>

                <p>
                    The directory covers {directoryCounts.cities} cities and {directoryCounts.mapped} listed practices, including {directoryCounts.communityVerified} community-verified listings.
                    The total includes {homeVisits} services offering home visits without map pins.
                </p>
                <p>
                    On {evidenceCounts.directory_research} listings, our editor checked the evidence for English.
                    A community-verified listing has a reviewed account from a pet owner who spoke English during a visit.
                </p>
                <div className="guide-caution my-6">
                    <h2>How to read the figures</h2>
                    <p>These figures describe our directory. A low count can mean we’ve done less research in that area.
                        The scan date is the most recent record check. Individual practices have their own check dates.</p>
                </div>

                <TableOfContents items={[
                    { id: 'coverage', label: 'What the map shows' },
                    { id: 'cities', label: 'Cities we have mapped' },
                    { id: 'reach', label: 'How far we have reached' },
                    { id: 'methodology', label: 'Methodology and limits' },
                ]} />

                {/* Headline stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10 not-prose">
                    {[
                        { n: directoryCounts.mapped, l: 'Practices listed' },
                        { n: evidenceCounts.directory_research, l: 'Directory research' },
                        { n: s.cityCount, l: 'Cities so far' },
                        { n: s.districtCount, l: 'Districts mapped' },
                    ].map((x) => (
                        <div key={x.l} className="guide-entry text-center">
                            <div className="text-3xl md:text-4xl font-black text-accent">{x.n}</div>
                            <div className="text-[11px] font-bold uppercase tracking-widest text-primary/50 mt-1">{x.l}</div>
                        </div>
                    ))}
                </div>

                <ArticleCover
                    image="vet-access-report-mixed-breed-germany-map"
                    alt="A sandy dog beside an illustrated outline of Germany."
                />

                <h2 id="coverage" className="text-2xl font-bold text-primary mt-14 mb-4">What the map shows</h2>
                <ul className="space-y-3 text-primary/80 leading-relaxed list-disc pl-5">
                    <li><strong>Coverage tracks the biggest expat communities.</strong> Berlin alone accounts for roughly {s.berlinShare}% of everything we have mapped, with Frankfurt and Hamburg close behind, which mirrors where we have focused our research first.</li>
                    <li><strong>{s.single.length} cities currently have a single listed practice.</strong> These are usually places a community member flagged one vet, with more almost certainly out there to add.</li>
                    <li><strong>Several large cities are still on our list to map</strong> (see below). A blank there is a to-do for us, not a verdict on the city.</li>
                    <li><strong>This is a living map.</strong> Every confirmation and submission makes it more complete, especially outside the classic expat hubs.</li>
                </ul>

                {/* Coverage ranking */}
                <h2 id="cities" className="text-2xl font-bold text-primary mt-14 mb-4">Cities we have mapped</h2>
                <p className="text-primary/70 mb-6">Practices per city, where we currently list two or more:</p>
                <div className="space-y-2 my-6 not-prose">
                    {s.multi.map(([city, count]) => (
                        <Link key={city} to={`/vets/${slugify(city)}`} className="flex items-center gap-3 group" title={`English-speaking vets in ${city}`}>
                            <span className="w-28 text-sm font-bold text-primary/70 group-hover:text-accent transition-colors text-right shrink-0">{city}</span>
                            <span className="flex-1 bg-primary/5 rounded-full h-6 overflow-hidden">
                                <span className="block h-full bg-accent/70 group-hover:bg-accent rounded-full transition-all" style={{ width: `${Math.max(5, (100 * count) / s.topMax)}%` }} />
                            </span>
                            <span className="w-8 text-sm font-black text-primary text-right shrink-0">{count}</span>
                        </Link>
                    ))}
                </div>
                {s.single.length > 0 && (
                    <p className="text-sm text-primary/60 leading-relaxed">
                        <strong>Plus {s.single.length} more cities</strong> with a single listed practice so far:{' '}
                        {s.single.map((c, i) => (
                            <span key={c}>
                                <Link to={`/vets/${slugify(c)}`} className="text-accent hover:underline">{c}</Link>{i < s.single.length - 1 ? ', ' : '.'}
                            </span>
                        ))}
                    </p>
                )}

                {/* Largest cities coverage */}
                <h2 id="reach" className="text-2xl font-bold text-primary mt-14 mb-4">How far we have reached</h2>
                <p className="text-primary/70 mb-6">Our coverage across Germany's twelve largest cities. The thin and blank rows are simply where our mapping has not reached yet, our priority list for expansion:</p>
                <div className="overflow-x-auto not-prose">
                    <table className="w-full text-left border-collapse guide-table">
                        <thead className="bg-primary text-secondary text-sm">
                            <tr>
                                <th className="px-4 py-3 font-bold">City</th>
                                <th className="px-4 py-3 font-bold">Population (approx.)</th>
                                <th className="px-4 py-3 font-bold">Practices listed</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {s.bigGaps.map((b) => (
                                <tr key={b.city} className="border-t border-primary/10">
                                    <td className="px-4 py-3 font-semibold">{b.city}</td>
                                    <td className="px-4 py-3 text-primary/70">{b.pop}</td>
                                    <td className={`px-4 py-3 font-bold ${b.count === 0 ? 'text-primary/40' : 'text-primary'}`}>
                                        {b.count === 0 ? 'Not yet mapped' : b.count}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Methodology */}
                <h2 id="methodology" className="text-2xl font-bold text-primary mt-14 mb-4">Methodology & limits</h2>
                <p className="text-primary/70 leading-relaxed">
                    Figures come from the EnglishSpeakingVets directory, a community-sourced list of veterinary practices in Germany identified as English-speaking. Practices are added through expat recommendations and research, then checked for English-language signals such as an English website, English-language reviews, or international staff.
                </p>
                <p className="text-primary/70 leading-relaxed">
                    Importantly, our research has so far concentrated on the cities with the largest international communities, so the map is densest there by design. A low or zero count for any city reflects how much we have mapped it, not how much English-speaking care exists there. These numbers therefore undercount true availability, particularly in cities we have not yet focused on.
                </p>

                {/* CTA */}
                <div className="guide-note mt-14 text-center not-prose">
                    <h3 className="text-2xl font-black text-primary mb-3">Help us fill in the map</h3>
                    <p className="text-primary/70 mb-6 max-w-xl mx-auto">Know an English-speaking vet we are missing, especially in a city we have not reached yet? Every submission makes the map more accurate for the next expat.</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link to="/" className="guide-action inline-block font-bold py-3 px-8 transition-all">Browse the directory</Link>
                        <Link to="/contact?topic=submit_vet" className="guide-secondary-action inline-block font-bold py-3 px-8 transition-all">Submit a vet</Link>
                    </div>
                </div>

                <p className="text-xs text-primary/40 mt-8 italic">
                    You can cite these figures with credit to EnglishSpeakingVets. Include the date you accessed the report and describe the figures as directory coverage.
                </p>
            </ArticleLayout>
        </div>
    );
}
