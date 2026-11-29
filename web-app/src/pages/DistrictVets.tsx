import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { DirectoryMasthead } from '../components/DirectoryMasthead';
import { MitteDirectory } from '../components/vet/MitteDirectory';
import Header from '../components/Header';
import Footer from '../components/Footer';
import vetsData from '../data/vets.json';
import { filterDisplayableVets } from '../utils/activeVets';
import { slugify, titleCaseSlug } from '../utils/url';
import { isVetVerified } from '../utils/verifiedLabel';
import { generateDistrictContent } from '../utils/districtContent';
import type { Vet } from '../types/vet';
import { VetCard } from '../components/vet/VetCard';
import { NearbyCityLinks } from '../components/vet/NearbyCityLinks';
import { shouldIndexDistrict } from '../utils/directoryIndexPolicy';
import { buildNearbyCityMap } from '../utils/nearbyCities';

const vets = filterDisplayableVets(vetsData as Vet[]);
const nearbyCitiesByCity = buildNearbyCityMap(vets);

interface DistrictContent {
    title: string;
    description: string;
    content: string;
}

const hasPhysicalAddress = (vet: Vet): boolean =>
    Boolean(vet.address) &&
    vet.address !== 'Unknown' &&
    !vet.address.includes('Mobile Service') &&
    !vet.address.includes('Home Visits');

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
                    ...(hasPhysicalAddress(vet) ? {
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

const DISTRICT_CONTENT: Record<string, DistrictContent> = {
    'prenzlauer berg': {
        title: "English-Speaking Vets in Prenzlauer Berg",
        description: "Find verified English-speaking veterinarians in Berlin's Prenzlauer Berg. Trusted practices near Mauerpark, Kollwitzplatz, and Winsviertel.",
        content: `Prenzlauer Berg is a haven for expat families and pet owners, known for its beautiful Altbau apartments and dog-friendly parks like Mauerpark and Volkspark Friedrichshain. Finding a vet who speaks fluent English in this neighborhood is essential for peace of mind.

Our directory lists verified practices in the Helmholtzkiez, Kollwitzkiez, and Winsviertel areas. These vets are accustomed to serving Berlin's international community, ensuring you can discuss your pet's health—from vaccinations to emergencies—without any language barriers.`
    },
    'kreuzberg': {
        title: "English-Speaking Vets in Kreuzberg",
        description: "Discover top-rated English-speaking vets in Kreuzberg. Verified clinics near Görlitzer Park, Bergmannkiez, and Schlesisches Tor.",
        content: `Kreuzberg's vibrant, diverse atmosphere makes it one of Berlin's most popular districts for international residents. Whether you're walking your dog along the Landwehr Canal or hanging out in Görlitzer Park, you need a local vet who understands your needs.

We've curated a list of English-speaking veterinary practices across Kreuzberg (SO36 and SW61). From routine check-ups in the Bergmannkiez to emergency care near Schlesisches Tor, connect with trusted professionals who speak your language.`
    },
    'friedrichshain': {
        title: "English-Speaking Vets in Friedrichshain",
        description: "Locate English-speaking veterinarians in Friedrichshain. Trusted pet care near Boxhagener Platz, Volkspark, and Samariterviertel.",
        content: `Friedrichshain is bustling with young professionals and expats. With distinct neighborhoods like the Simon-Dach-Kiez and the quieter Samariterviertel, it's a fantastic place to have a pet.

Our directory features verified vets in Friedrichshain who specialize in treating dogs, cats, and small animals for the international community. Find a practice near Boxhagener Platz or Volkspark Friedrichshain where clear communication in English is the standard.`
    },
    'mitte': {
        title: "English-Speaking Vets in Berlin Mitte",
        description: "Find premium English-speaking veterinary care in Berlin Mitte. Clinics near Alexanderplatz, Torstraße, and Rosenthaler Platz.",
        content: `As the heart of Berlin, Mitte is home to a dense population of international residents and diplomats. The standard of veterinary care here is high, with many practices offering English services to cater to the global clientele.

Whether you live near Torstraße, Rosenthaler Platz, or Museum Island, finding a vet in Mitte is easy with our directory. We list practices that combine central locations with high-quality, English-speaking medical care for your pets.`
    },
    'neukölln': {
        title: "English-Speaking Vets in Neukölln",
        description: "Trusted English-speaking vets in Neukölln. Verified practices in Reuterkiez, Schillerkiez, and Rixdorf.",
        content: `Neukölln has rapidly become one of Berlin's trendiest and most international districts. From the bustling Reuterkiez to the leafy Schillerkiez near Tempelhofer Feld, pet owners here need reliable medical support.

Our Verified English-Speaking Vets in Neukölln are chosen based on community recommendations. Find a compassionate vet in northern Neukölln or Britz who can explain diagnoses and treatments clearly in English.`
    },
    'charlottenburg': {
        title: "English-Speaking Vets in Charlottenburg",
        description: "Premium English-speaking veterinary services in Charlottenburg. Clinics near Savignyplatz, Ku'damm, and Charlottenburg Palace.",
        content: `Charlottenburg offers a mix of elegance and green spaces, making it ideal for dog owners. If you reside in this historic western district, you have access to some of Berlin's most established veterinary practices.

Our list includes clinics near Savignyplatz, Kurfürstendamm, and Westend that have a long history of serving refined, international clientele. Expect top-tier medical care and fluent English communication.`
    },
    'schöneberg': {
        title: "English-Speaking Vets in Schöneberg",
        description: "Find reliable English-speaking vets in Schöneberg. Practices near Akazienkiez, Winterfeldtplatz, and Bayerischer Platz.",
        content: `Schöneberg is a beloved district with a strong sense of community and plenty of green pockets. For English-speaking residents in the Akazienkiez or around Winterfeldtplatz, finding a local vet is a priority.

We verify practices in Schöneberg that explicitly offer services in English. Connect with friendly, competent veterinarians who make you and your pet feel at home.`
    },
    'lindenthal': {
        title: "English-Speaking Vets in Lindenthal, Cologne",
        description: "Find verified English-speaking veterinarians in Cologne's Lindenthal. Trusted pet care near the University and Lindenthaler Tierpark.",
        content: `Lindenthal is one of Cologne's most academic and green districts, making it a popular choice for international residents. With the Lindenthaler Tierpark and sprawling parks nearby, life with a pet here is wonderful.

Our directory features verified English-speaking vets in Lindenthal who understand the needs of the international community. Whether you're a student, researcher, or expat family, find professional care that speaks your language.`
    },
    'ehrenfeld': {
        title: "English-Speaking Vets in Ehrenfeld, Cologne",
        description: "Discover top English-speaking vets in Cologne-Ehrenfeld. Verified practices in one of Köln's most vibrant and international districts.",
        content: `Ehrenfeld is the creative heart of Cologne, known for its street art, cafes, and diverse population. For pet owners in this bustling district, finding a vet who can communicate clearly in English is essential.

We list verified practices in Ehrenfeld and nearby Neuehrenfeld where language barriers are non-existent. Get the best care for your furry friend in one of Cologne's most welcoming neighborhoods.`
    },
    'list': {
        title: "English-Speaking Vets in Hannover-List",
        description: "Locate English-speaking veterinarians in Hannover's List district. Trusted care near the Eilenriede and Podbielskistraße.",
        content: `The List is one of Hannover's most sought-after neighborhoods, characterized by beautiful architecture and its proximity to the Eilenriede forest. For international families living here, English-speaking veterinary care is a must.

Our Hannover directory includes verified practices in the List district. Find a local vet near Podbielskistraße who can provide expert medical attention while ensuring you fully understand every step of your pet's treatment.`
    },
    'maxfeld': {
        title: "English-Speaking Vets in Maxfeld, Nuremberg",
        description: "Find verified English-speaking veterinary care in Nuremberg-Maxfeld. Trusted practices near the Stadtpark for international residents.",
        content: `Maxfeld is a central and green district of Nuremberg, popular with expats for its balance of city life and park access. Finding a vet who speaks fluent English in this neighborhood ensures your pet gets the best care without any translation issues.

Our Nuremberg directory features verified practices in Maxfeld, including major clinics with specialized emergency services. Connect with professionals who speak your language near the Stadtpark.`
    },
    'plagwitz': {
        title: "English-Speaking Vets in Leipzig-Plagwitz",
        description: "Discover English-speaking vets in Leipzig's trendy Plagwitz district. Verified pet care near the canals and Karl-Heine-Straße.",
        content: `Plagwitz is Leipzig's international hub for creativity and innovation. For the many English-speaking residents moving to this vibrant western district, having a local, trusted veterinarian is vital.

We verify practices in Plagwitz and Lindenau that offer services in English. Whether you're walking your dog along the canals or living in a converted industrial loft, find the right care for your pet nearby.`
    },
    'südvorstadt': {
        title: "English-Speaking Vets in Leipzig-Südvorstadt",
        description: "Find top-rated English-speaking veterinarians in Leipzig's Südvorstadt. Verified care near KarLi and Clara-Zetkin-Park.",
        content: `The Südvorstadt is a favorite among Leipzig's international community, known for the lively 'KarLi' and its proximity to the Clara-Zetkin-Park. Providing high-quality medical support for pets in English is standard for the practices we list here.

Find a compassionate, English-speaking vet in the heart of Leipzig's south. Our verified listings ensure that your pet's health is discussed clearly and professionally.`
    },
    'innere neustadt': {
        title: "English-Speaking Vets in Dresden-Neustadt",
        description: "Find verified English-speaking veterinarians in Dresden-Neustadt. Trusted pet care in Dresden's most vibrant district.",
        content: `Neustadt is the cultural heart of Dresden, attracting artists, students, and expats. For the international community living in this lively district, having a local vet who speaks English is a must.

Our directory connects you with verified practices in Innere Neustadt and Äußere Neustadt. Validated by the community, these vets ensure clear communication for your pet's needs.`
    },
    'löbtau': {
        title: "English-Speaking Vets in Dresden-Löbtau",
        description: "Trusted English-speaking vets in Dresden-Löbtau. Verified practices for your pet's health in western Dresden.",
        content: `Löbtau is a popular residential area for families and young professionals. Finding a veterinarian who can communicate effectively in English is crucial for international residents here.

We list verified practices in Löbtau that offer professional care and English-speaking services, ensuring you feel confident in your pet's treatment.`
    },
    'friedrichstadt': {
        title: "English-Speaking Vets in Dresden-Friedrichstadt",
        description: "Locate English-speaking veterinarians in Dresden-Friedrichstadt. Professional pet care near the Ostragehege.",
        content: `Friedrichstadt, with its historic charm and proximity to the Ostragehege park, is a great place for pet owners. For expats in the area, access to English-speaking veterinary care provides peace of mind.

Our directory lists verified vets in Friedrichstadt who are experienced in serving the international community.`
    },
    'blasewitz': {
        title: "English-Speaking Vets in Dresden-Blasewitz",
        description: "Find premium English-speaking veterinary care in Dresden-Blasewitz. Verified clinics in one of Dresden's most elegant districts.",
        content: `Blasewitz is known for its beautiful villas and the Blue Wonder bridge. For international residents enjoying this scenic part of Dresden, finding a high-quality, English-speaking vet is essential.

We verify practices in Blasewitz that meet the high standards of the community and offer services in English.`
    },
    'striesen': {
        title: "English-Speaking Vets in Dresden-Striesen",
        description: "Find trusted English-speaking vets in Dresden-Striesen. Verified care in this leafy, family-friendly district.",
        content: `Striesen is famous for its green streets and architecture, making it a wonderful area for dog owners. For the expat families living here, an English-speaking vet is a key part of the support network.

Our directory features verified veterinary practices in Striesen that welcome international clients.`
    },
    'coschütz': {
        title: "English-Speaking Vets in Dresden-Coschütz",
        description: "Find English-speaking veterinarians in Dresden-Coschütz. Verified pet care on the southern tech campus near TU Dresden.",
        content: `Coschütz, home to major tech hubs and the TU Dresden campus, attracts international researchers and students. For those with pets, finding a local vet who can communicate in English is essential.

Our directory lists verified practices in Coschütz that offer professional veterinary services in English.`
    },
    'langwasser': {
        title: "English-Speaking Vets in Nuremberg-Langwasser",
        description: "Find trusted English-speaking veterinarians in Nuremberg-Langwasser. Verified care for the local international community.",
        content: `Langwasser offers green living spaces and modern amenities for residents in southeast Nuremberg. For international pet owners, having a vet who speaks English nearby is a top priority.

We verify veterinary practices in Langwasser that provide compassionate care and clear communication in English.`
    },
    'oberhaching': {
        title: "English-Speaking Vets in Oberhaching (Munich)",
        description: "Premium English-speaking veterinary services in Oberhaching. Verified specialist care just south of Munich.",
        content: `Oberhaching is a sought-after residential area south of Munich, known for its high quality of life. Access to top-tier, English-speaking veterinary care—including specialist clinics—is a major benefit for residents here.

Our directory lists verified practices and clinics in Oberhaching that serve the international community with expertise.`
    },
    'neuhausen-nymphenburg': {
        title: "English-Speaking Vets in Neuhausen-Nymphenburg",
        description: "Find trusted English-speaking vets in Neuhausen-Nymphenburg, Munich. Verified care near Nymphenburg Palace.",
        content: `Neuhausen-Nymphenburg is one of Munich's most beautiful districts, popular with expats for its mix of royal history and lively neighborhoods. Finding a vet who speaks English here ensures your pet gets the best care.

We list verified practices in Neuhausen and Nymphenburg that offer professional services in English.`
    },
    'schwabing': {
        title: "English-Speaking Vets in Schwabing, Munich",
        description: "Locate English-speaking veterinarians in Munich-Schwabing. Trusted pet care in Munich's most famous artistic district.",
        content: `Schwabing is synonymous with Munich's bohemian history and modern student life. For the many international residents living near the English Garden, having an English-speaking vet is essential.

Our directory connects you with verified practices in Schwabing that welcome international clients.`
    }
};

export default function DistrictVets() {
    const { city, district } = useParams<{ city: string; district: string }>();

    // Normalize params
    const cityKey = city?.toLowerCase() || '';
    const districtSlug = district?.toLowerCase() || '';            // raw URL slug == canonical form
    const districtSpace = districtSlug.replace(/-/g, ' ');         // spaced form for DISTRICT_CONTENT lookup
    // Prefer real names from the data ("Friedrichshain / Others"); fall back to titled slugs.
    const sampleVet = vets.find(v => slugify(v.city) === cityKey && slugify(v.district) === districtSlug);
    const cityDisplay = sampleVet?.city || titleCaseSlug(cityKey);
    const districtRaw = sampleVet?.district || titleCaseSlug(districtSlug);
    const districtDisplay = districtRaw.charAt(0).toUpperCase() + districtRaw.slice(1);

    const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
    const [showMobileOnly, setShowMobileOnly] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const districtVets = vets.filter(vet =>
        slugify(vet.city) === cityKey &&
        slugify(vet.district) === districtSlug &&
        ((vet.practice_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (vet.address || "").toLowerCase().includes(searchTerm.toLowerCase())) &&
        (!showVerifiedOnly || isVetVerified(vet)) &&
        (!showMobileOnly || (vet.address && (vet.address.includes("Mobile Service") || vet.address.includes("Home Visits") || vet.address === 'Unknown')))
    );

    // Generate unique, data-driven content + FAQs (used for non-curated districts).
    const cityVetsAll = vets.filter(v => slugify(v.city) === cityKey);
    const districtVetsAll = cityVetsAll.filter(v => slugify(v.district) === districtSlug);
    const generated = generateDistrictContent(districtDisplay, cityDisplay, districtVetsAll, cityVetsAll);

    const vetNames = districtVetsAll.slice(0, 3).map(v => v.practice_name).join(', ');
    const count = districtVetsAll.length;
    const verifiedCount = districtVetsAll.filter(isVetVerified).length;
    const nearbyCities = nearbyCitiesByCity.get(cityDisplay) ?? [];

    const listingContent: DistrictContent = {
        title: count > 0
            ? `${count} English-Speaking ${count === 1 ? 'Vet' : 'Vets'} in ${districtDisplay}, ${cityDisplay}`
            : `English-Speaking Vets in ${districtDisplay}, ${cityDisplay}`,
        description: count > 0
            ? verifiedCount === count
                ? `Find ${count} verified English-speaking ${count === 1 ? 'veterinarian' : 'veterinarians'} in ${districtDisplay}, ${cityDisplay}, including ${vetNames}. Browse services and contact practices.`
                : `Find ${count} community-listed ${count === 1 ? 'practice' : 'practices'} in ${districtDisplay}, ${cityDisplay}; ${verifiedCount} ${verifiedCount === 1 ? 'is' : 'are'} currently marked Verified. Confirm English availability when booking.`
            : `No English-speaking veterinary practice is currently listed in ${districtDisplay}, ${cityDisplay}. Browse nearby districts and confirm English availability when booking.`,
        content: generated.intro,
    };
    const content = count > 0
        ? listingContent
        : DISTRICT_CONTENT[districtSpace] || listingContent;
    const [introParagraph, ...detailParagraphs] = content.content.split(/\n\s*\n/);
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

    const isMitte = cityKey === 'berlin' && districtSlug === 'mitte';
    const filters = (
        <div className={isMitte ? "local-district-filter" : "mt-8 flex flex-col md:flex-row gap-4"}>
            <div className="relative flex-1 group/filter">
                <input
                    type="text"
                    aria-label={isMitte ? "Search Mitte listings" : undefined}
                    placeholder={isMitte ? "Practice name or address" : "Search by practice name..."}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent/30 text-sm font-medium transition-all shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="w-4.5 h-4.5 text-primary/20 absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within/filter:text-accent/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <div className="flex gap-2">
                <label className="flex items-center gap-2 px-3 bg-white border border-primary/5 rounded-2xl cursor-pointer hover:bg-white/80 transition-all shadow-sm group">
                    <input
                        type="checkbox"
                        checked={showMobileOnly}
                        onChange={(e) => setShowMobileOnly(e.target.checked)}
                        className="w-4 h-4 rounded-lg border-primary/20 text-accent focus:ring-accent accent-accent transition-all cursor-pointer"
                    />
                    <span className="text-[10px] font-black text-primary/40 group-hover:text-primary/70 transition-colors uppercase tracking-[0.1em] whitespace-nowrap">
                        {isMitte ? 'Mobile service' : '🚐 Mobile'}
                    </span>
                </label>
                <label className="flex items-center gap-2 px-3 bg-white border border-primary/5 rounded-2xl cursor-pointer hover:bg-white/80 transition-all shadow-sm group">
                    <input
                        type="checkbox"
                        checked={showVerifiedOnly}
                        onChange={(e) => setShowVerifiedOnly(e.target.checked)}
                        className="w-4 h-4 rounded-lg border-primary/20 text-accent focus:ring-accent accent-accent transition-all cursor-pointer"
                    />
                    <span className="text-[10px] font-black text-primary/40 group-hover:text-primary/70 transition-colors uppercase tracking-[0.1em] whitespace-nowrap">
                        {isMitte ? 'Verified listings' : '🛡 Verified'}
                    </span>
                </label>
            </div>
        </div>
    );
    const faqSection = generated.faqs.length > 0 && (
        <section className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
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
        <div className={isMitte ? "local-directory directory-page" : "min-h-screen bg-secondary font-sans text-primary"}>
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

            {isMitte ? <DirectoryMasthead directoryArea /> : <Header />}

            {isMitte ? <MitteDirectory
                title={content.title} vets={districtVets} total={count} cityTotal={cityVetsAll.length} filters={filters}
                onReset={() => { setSearchTerm(''); setShowMobileOnly(false); setShowVerifiedOnly(false); }}
            >
                <details className="local-disclosure">
                    <summary>About vet care in Mitte</summary>
                    {[introParagraph, ...detailParagraphs].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </details>
                {faqSection}
                <NearbyCityLinks currentCity={cityDisplay} cities={nearbyCities} />
            </MitteDirectory> : <main className="max-w-6xl mx-auto p-6 md:p-12">
                <section className="mb-12">
                    <div className="flex items-center gap-2 text-sm text-primary/60 mb-4">
                        <Link to="/" className="hover:text-accent">Home</Link>
                        <span>→</span>
                        <Link to={`/vets/${cityKey}`} className="hover:text-accent">{cityDisplay}</Link>
                        <span>→</span>
                        <span>{districtDisplay}</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        {content.title}
                    </h1>

                    <div className="prose prose-lg max-w-none text-primary/80">
                        <p>{introParagraph}</p>
                        {detailParagraphs.length > 0 && (
                            <>
                                <details className="group mt-4 md:hidden">
                                    <summary className="min-h-11 cursor-pointer font-bold text-accent-ink inline-flex items-center">
                                        More about vet care in {districtDisplay}
                                    </summary>
                                    <div className="space-y-4 pt-3">
                                        {detailParagraphs.map((paragraph) => (
                                            <p key={paragraph}>{paragraph}</p>
                                        ))}
                                    </div>
                                </details>
                                <div className="hidden md:block space-y-4 mt-4">
                                    {detailParagraphs.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {filters}
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-primary mb-6">
                        {districtVets.length} {districtVets.length === 1 ? 'Practice' : 'Practices'} Listed in {districtDisplay}
                    </h2>

                    {districtVets.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-6">
                            {districtVets.map((vet: Vet) => (
                                <VetCard
                                    key={vet.id}
                                    vet={vet}
                                    analyticsLocation="DistrictVets_Page"
                                    headingLevel={3}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-white rounded-2xl border border-primary/5">
                            <div className="text-4xl mb-4">🔍</div>
                            <h3 className="text-xl font-bold text-primary mb-2">No vets found in {districtDisplay} yet</h3>
                            <p className="text-primary/60 mb-6">We are constantly adding new verified practices.</p>
                            <Link to={`/vets/${cityKey}`} className="text-accent-ink font-bold hover:underline">
                                View all vets in {cityDisplay} →
                            </Link>
                        </div>
                    )}
                </section>

                {!indexableDistrict && count > 0 && (
                    <>
                        <section
                            aria-labelledby="district-visit-planning-heading"
                            className="mt-10 rounded-3xl border border-primary/10 bg-white/60 p-6 md:p-8"
                        >
                            <h2
                                id="district-visit-planning-heading"
                                className="text-2xl font-bold text-primary"
                            >
                                Plan your visit
                            </h2>
                            <p className="mt-3 max-w-3xl leading-relaxed text-primary/75">
                                Only one practice is currently listed in {districtDisplay}. Use the city directory to compare more local options, then confirm the details below directly with the practice.
                            </p>
                            <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-primary/75 md:grid-cols-3">
                                <li className="rounded-2xl bg-secondary/60 p-4">
                                    Check the evidence label and the English-language signal on the listing.
                                </li>
                                <li className="rounded-2xl bg-secondary/60 p-4">
                                    Ask whether an English-speaking team member is available and whether the practice is accepting new patients.
                                </li>
                                <li className="rounded-2xl bg-secondary/60 p-4">
                                    Confirm services, opening hours, emergency arrangements, and the current address before travelling.
                                </li>
                            </ul>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    to={`/vets/${cityKey}`}
                                    className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-secondary transition-colors hover:bg-primary/90"
                                >
                                    Browse all vets in {cityDisplay}
                                </Link>
                                <Link
                                    to="/quality-promise"
                                    className="inline-flex min-h-11 items-center rounded-xl border border-primary/15 bg-white px-5 py-3 text-sm font-bold text-primary transition-colors hover:border-accent/40 hover:text-accent-ink"
                                >
                                    How our evidence labels work
                                </Link>
                            </div>
                        </section>
                        <NearbyCityLinks currentCity={cityDisplay} cities={nearbyCities} />
                    </>
                )}

                {faqSection}
            </main>}
            <Footer />
        </div >
    );
}
