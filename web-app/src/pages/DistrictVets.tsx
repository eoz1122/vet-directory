import { DirectorySearchInput } from '../components/vet/DirectorySearchInput';
import { useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { DirectoryMasthead } from '../components/DirectoryMasthead';
import { DistrictDirectory } from '../components/vet/DistrictDirectory';
import Footer from '../components/Footer';
import { slugify, titleCaseSlug } from '../utils/url';
import { isMobileAddress, isMobileService, patchDirectoryParams, readDirectoryFilters, type DirectoryPatch } from '../utils/directoryFilters';
import { isVetVerified } from '../utils/verifiedLabel';
import { generateDistrictContent } from '../utils/districtContent';
import type { CityPageData } from '../utils/cityPageData';
import type { Vet } from '../types/vet';
import { NearbyCityLinks } from '../components/vet/NearbyCityLinks';
import { shouldIndexDistrict } from '../utils/directoryIndexPolicy';


function generateDistrictCollectionSchema(
    districtVets: Vet[],
    name: string,
    description: string,
    url: string,
) {
    if (districtVets.length === 0) return null;

    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name,
        description,
        url,
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: districtVets.length,
            itemListElement: districtVets.map((vet, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                    '@type': 'VeterinaryCare',
                    name: vet.practice_name,
                    ...(vet.home_visits_only ? { areaServed: vet.city } : vet.address && vet.address !== 'Unknown' && !isMobileAddress(vet.address) ? {
                        address: {
                            '@type': 'PostalAddress',
                            streetAddress: vet.address,
                            addressLocality: vet.city,
                            addressCountry: 'DE',
                        },
                    } : {}),
                    ...(vet.contact?.website ? { url: vet.contact.website } : {}),
                },
            })),
        },
    };
}

export default function DistrictVets({ data }: { data?: CityPageData }) {
    const { city, district } = useParams<{ city: string; district: string }>();

    // Normalize params
    const cityKey = data?.cityKey ?? city?.toLowerCase() ?? '';
    const cityVetsAll = data?.cityVets ?? [];
    const districtSlug = district?.toLowerCase() || '';            // raw URL slug == canonical form
    // Prefer real names from the data ("Friedrichshain / Others"); fall back to titled slugs.
    const sampleVet = cityVetsAll.find(v => slugify(v.district) === districtSlug);
    const cityDisplay = sampleVet?.city || titleCaseSlug(cityKey);
    const districtRaw = sampleVet?.district || titleCaseSlug(districtSlug);
    const districtDisplay = districtRaw.charAt(0).toUpperCase() + districtRaw.slice(1);

    const [params, setParams] = useSearchParams();
    const { verified: showVerifiedOnly, mobile: showMobileOnly, search: searchTerm } = readDirectoryFilters(params, [cityDisplay]);
    const update = (patch: DirectoryPatch, replace = false) =>
        setParams(patchDirectoryParams(params, patch), { replace, preventScrollReset: true });

    const districtVets = cityVetsAll.filter(vet =>
        slugify(vet.district) === districtSlug &&
        ((vet.practice_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (vet.address || "").toLowerCase().includes(searchTerm.toLowerCase())) &&
        (!showVerifiedOnly || isVetVerified(vet)) &&
        (!showMobileOnly || isMobileService(vet))
    );

    const districtVetsAll = cityVetsAll.filter(v => slugify(v.district) === districtSlug);
    const generated = generateDistrictContent(districtDisplay, cityDisplay, districtVetsAll, cityVetsAll);

    const count = districtVetsAll.length;
    const nearbyCities = data?.nearbyCities ?? [];

    const content = {
        title: count > 0
            ? `${count} English-Speaking ${count === 1 ? 'Vet' : 'Vets'} in ${districtDisplay}, ${cityDisplay}`
            : `No practices listed in ${districtDisplay}, ${cityDisplay}`,
        description: count > 0
            ? `See the ${count} veterinary ${count === 1 ? 'practice' : 'practices'} listed in ${districtDisplay}, ${cityDisplay}. Check English support and find contact details.`
            : `No practices are currently listed in ${districtDisplay}, ${cityDisplay}. Browse the ${cityDisplay} directory for nearby options.`,
    };
    const detailParagraphs = generated.intro.split(/\n\s*\n/);
    const canonicalUrl = `https://englishspeakinggermany.online/vets/${cityKey}/${districtSlug}`;
    const indexableDistrict = shouldIndexDistrict(count);
    const collectionLd = indexableDistrict
        ? generateDistrictCollectionSchema(
            districtVetsAll,
            content.title,
            content.description,
            canonicalUrl,
        )
        : null;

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
                "name": cityDisplay,
                "item": `https://englishspeakinggermany.online/vets/${cityKey}`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": districtDisplay,
                "item": canonicalUrl
            }
        ]
    };

    const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": generated.faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
    };

    const filters = (
        <div className="local-district-filter">
            <div className="relative flex-1 group/filter">
                <DirectorySearchInput
                    type="text"
                    aria-label={'Search ' + districtDisplay + ' listings'}
                    placeholder="Practice name or address"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent/30 text-sm font-medium transition-all shadow-sm"
                    value={searchTerm}
                    onChange={e => update({ s: e.target.value }, true)}
                />
                <svg className="w-4.5 h-4.5 text-primary/20 absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within/filter:text-accent/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <div className="flex gap-2">
                <label className="flex items-center gap-2 px-3 bg-white border border-primary/5 rounded-2xl cursor-pointer hover:bg-white/80 transition-all shadow-sm group">
                    <input
                        type="checkbox"
                        data-directory-field="mobile"
                        checked={showMobileOnly}
                        onChange={e => update({ mobile: e.target.checked ? '1' : null })}
                        className="w-4 h-4 rounded-lg border-primary/20 text-accent focus:ring-accent accent-accent transition-all cursor-pointer"
                    />
                    <span className="text-[10px] font-black text-primary/40 group-hover:text-primary/70 transition-colors uppercase tracking-[0.1em] whitespace-nowrap">
                        Mobile service
                    </span>
                </label>
                <label className="flex items-center gap-2 px-3 bg-white border border-primary/5 rounded-2xl cursor-pointer hover:bg-white/80 transition-all shadow-sm group">
                    <input
                        type="checkbox"
                        data-directory-field="verified"
                        checked={showVerifiedOnly}
                        onChange={e => update({ verified: e.target.checked ? '1' : null })}
                        className="w-4 h-4 rounded-lg border-primary/20 text-accent focus:ring-accent accent-accent transition-all cursor-pointer"
                    />
                    <span className="text-[10px] font-black text-primary/40 group-hover:text-primary/70 transition-colors uppercase tracking-[0.1em]">
                        Practice, government or verified visitor report
                    </span>
                </label>
            </div>
        </div>
    );
    const faqSection = generated.faqs.length > 0 && (
        <section className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Booking and emergency questions</h2>
            <div className="space-y-4">
                {generated.faqs.map((f, i) => (
                    <details key={i} className="group bg-white p-6 rounded-2xl border border-primary/5 shadow-sm">
                        <summary className="font-bold text-primary cursor-pointer list-none flex justify-between items-center gap-4">
                            <span>{f.q}</span>
                            <span className="text-accent text-xl transition-transform group-open:rotate-45 shrink-0">+</span>
                        </summary>
                        <p className="mt-3 text-primary/70 leading-relaxed">{f.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );

    return (
        <div className="local-directory directory-page">
            <Helmet>
                <title>{content.title}</title>
                <meta name="description" content={content.description} />
                <link rel="canonical" href={canonicalUrl} />
                {!indexableDistrict && <meta name="robots" content="noindex" />}
                <meta property="og:title" content={`${content.title} | EnglishSpeakingVets`} />
                <meta property="og:description" content={content.description} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`${content.title} | EnglishSpeakingVets`} />
                <meta name="twitter:description" content={content.description} />
                <script type="application/ld+json">{JSON.stringify(breadcrumbLd)}</script>
                {collectionLd && (
                    <script type="application/ld+json">{JSON.stringify(collectionLd)}</script>
                )}
                <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
            </Helmet>

            <DirectoryMasthead directoryArea />
            <DistrictDirectory
                city={cityDisplay} district={districtDisplay} title={content.title}
                vets={districtVets} total={count} cityTotal={cityVetsAll.length} filters={filters}
                filtersActive={Boolean(searchTerm || showMobileOnly || showVerifiedOnly)}
                onReset={() => setParams(patchDirectoryParams(params, {}, true), { preventScrollReset: true })}
            >
                <details className="local-disclosure">
                    <summary>About vet care in {districtDisplay}</summary>
                    {detailParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </details>
                {count === 1 && <section aria-labelledby="district-visit-planning-heading">
                    <h2 id="district-visit-planning-heading">Prepare for your appointment</h2>
                    <p>{districtVetsAll[0].home_visits_only
                        ? 'Ask whether the service covers your address and what care it can provide at home.'
                        : 'Check how to book and which records to have ready.'}</p>
                </section>}
                {faqSection}
                <NearbyCityLinks currentCity={cityDisplay} cities={nearbyCities} />
            </DistrictDirectory>
            <Footer />
        </div >
    );
}
