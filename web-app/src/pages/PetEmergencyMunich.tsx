/* @guide
{
    "url": "/guides/emergency-vets-munich",
    "title": "24-Hour Emergency Vet Munich: LMU Guide",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Official LMU dog-and-cat emergency access, current service limits, location, phone guidance and GOT fees.",
    "topics": ["emergency", "vet-care", "costs", "munich", "dog", "cat"],
    "order": 3
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import GuideDisclaimer from '../components/GuideDisclaimer';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = '24-Hour Emergency Vet Munich (2026): LMU Location, Phone and Limits';
const ARTICLE_DESCRIPTION = 'Need an emergency vet in Munich? Find the LMU 24-hour route, phone, service limits, GOT fees and English information.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/guides/emergency-vets-munich';
const DATE_PUBLISHED = '2025-01-01';
const DATE_MODIFIED = '2026-12-10';
const LMU_EMERGENCY_ENGLISH = 'https://www.vetmed.lmu.de/kleintierklinik/en/for-pet-owners/emergency/';
const LMU_EMERGENCY_GERMAN = 'https://www.vetmed.lmu.de/kleintierklinik/de/fuer-tierhalterinnen-und-tierhalter/notfaelle/';

const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED,
);

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishspeakinggermany.online/' },
        { '@type': 'ListItem', position: 2, name: 'Emergency guides', item: 'https://englishspeakinggermany.online/guides/pet-emergency-germany' },
        { '@type': 'ListItem', position: 3, name: 'Emergency Vet Munich', item: ARTICLE_URL },
    ],
};

const arrivalSteps = [
    {
        title: 'Go directly for a life-threatening emergency',
        text: 'LMU instructs owners to come immediately with a dog or cat when symptoms are life-threatening.',
    },
    {
        title: 'Find the small-animal clinic on campus',
        text: 'Enter the campus from Veterinärstraße 13 and follow the signs to the Kleintierklinik.',
    },
    {
        title: 'Expect clinical prioritisation',
        text: 'The most serious cases are treated first, so less critical patients may have a longer wait.',
    },
    {
        title: 'Expect emergency stabilisation',
        text: 'The emergency service focuses on acute care and stabilisation. A full specialist work-up may require a later appointment.',
    },
];

export default function PetEmergencyMunich() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <meta name="keywords" content="emergency vet Munich, 24-hour vet Munich, LMU emergency vet, Tiernotdienst München, Kleintierklinik LMU" />
                <meta property="og:title" content={ARTICLE_TITLE} />
                <meta property="og:description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={ARTICLE_URL} />
                <link rel="canonical" href={ARTICLE_URL} />
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
            </Helmet>

            <ArticleLayout>
                        <nav className="text-sm text-accent-ink font-bold mb-6">
                            <Link to="/guides/pet-emergency-germany" className="hover:text-primary transition-colors">
                                ← Germany emergency guide
                            </Link>
                        </nav>

                        <span className="text-accent-ink font-bold tracking-wider text-sm uppercase">
                            Munich Emergency Guide
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mt-2 mb-6 leading-tight">
                            {ARTICLE_TITLE}
                        </h1>
                        <p className="text-sm text-primary/60 mb-8">
                            Emergency access checked against the clinics’ own instructions on 10 December 2026.
                        </p>

                        <p className="text-xl leading-relaxed text-primary mb-8">
                            <strong>Need an emergency vet in Munich?</strong> For a dog or cat emergency at LMU, go directly to the Small Animal Clinic. The emergency team cannot take emergency calls from owners.
                        </p>

                        <div className="guide-urgent my-8 not-prose">
                            <p className="font-bold text-red-900 text-lg mb-2">
                                Life-threatening emergency: go directly to the LMU Small Animal Clinic.
                            </p>
                            <p className="text-red-900/80 mb-0">
                                Follow signs for the Kleintierklinik on campus. The phone number below is for routine appointments on weekdays from 07:30 to 16:30.
                            </p>
                        </div>

                        <div className="guide-entry my-8 not-prose">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-green-700 font-bold mb-2">
                                        Official 24-hour service
                                    </p>
                                    <h2 className="text-2xl font-bold text-primary mb-3">
                                        LMU Small Animal Clinic
                                    </h2>
                                    <p className="text-primary/75 mb-1">Veterinärstraße 13</p>
                                    <p className="text-primary/75 mb-0">80539 Munich</p>
                                    <a className="guide-action inline-flex min-h-11 items-center font-bold px-4 py-2" href="https://www.google.com/maps/dir/?api=1&destination=48.1520803,11.5870728">Directions to the LMU Small Animal Clinic</a>
                                </div>
                                <a
                                    href="tel:+498921802650"
                                    className="inline-flex min-h-11 items-center text-primary underline px-3"
                                >
                                    LMU routine appointments
                                </a>
                            </div>

                            <div className="guide-caution mt-6">
                                <p className="font-bold text-amber-900 mb-2">Current service limits</p>
                                <p className="text-sm text-amber-900/80 mb-0">
                                    This clinic treats dogs and cats only. Its current German emergency page says it cannot
                                    offer dental and eye emergency care at present. Check the official page because temporary
                                    exclusions can change.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3 mt-6">
                                <a
                                    href={LMU_EMERGENCY_ENGLISH}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center text-center border border-primary/15 text-primary font-bold px-4 py-3 rounded-xl"
                                >
                                    Official LMU emergency information in English
                                </a>
                                <a
                                    href={LMU_EMERGENCY_GERMAN}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center justify-center text-center border border-primary/15 text-primary font-bold px-4 py-3 rounded-xl"
                                >
                                    Official LMU emergency information in German
                                </a>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold text-primary mt-14 mb-6">Emergency clinics in Oberhaching and Haar</h2>
                        <div className="guide-entry">
                            <h3>Tierklinik Oberhaching</h3>
                            <p>Call ahead on <a href="tel:+498963893020">089 63893020</a>. From 08:00 to 20:00, use the ground-floor left entrance at Bajuwarenring 12a. From 20:00 to 08:00, go to Bajuwarenring 10, including on weekends and holidays. <a href="https://tierklinik-oberhaching.de/kontakt-anfahrt/">Clinic entrance instructions</a></p>
                            <p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Bajuwarenring%2012a%2C%2082041%20Oberhaching">Day clinic directions</a> · <a href="https://www.google.com/maps/dir/?api=1&amp;destination=48.0321973,11.5817977">Night clinic directions</a></p>
                            <h3>AniCura Tierklinik Haar</h3>
                            <p>Emergency intake is open 24 hours at Keferloher Straße 25. The clinic lists <a href="tel:+498946148510">089 46148510</a> for emergencies and treats dogs, cats and small mammals. It directs owners of reptiles, other exotic pets and birds to specialists. <a href="https://www.anicura.de/standorte/tierklinik-haar/informationen/informationen-zum-notdienst/">Haar emergency instructions</a></p>
                        </div>

                        <h2 className="text-3xl font-bold text-primary mt-14 mb-6">
                            What to do and what to expect
                        </h2>
                        <div className="grid md:grid-cols-2 gap-5 my-8 not-prose">
                            {arrivalSteps.map((step) => (
                                <section key={step.title} className="guide-entry">
                                    <h3 className="font-bold text-primary mb-2">{step.title}</h3>
                                    <p className="text-sm text-primary/75 mb-0">{step.text}</p>
                                </section>
                            ))}
                        </div>

                        <ArticleCover
                            image="munich-emergency-schnauzer-map"
                            alt="A grey schnauzer beside a folded map with a coral paw pin."
                        />

                        <div className="guide-entry my-10 not-prose">
                            <h2 className="text-2xl font-bold text-primary mb-4">LMU emergency fees</h2>
                            <p className="text-primary/75 mb-4">
                                During the statutory emergency-service periods, LMU publishes a €50 net fixed fee,
                                which is €59.50 gross at 19 percent VAT. Emergency services are billed at two to four
                                times the GOT rate. Treatment, diagnostics, medicines, materials, and other invoice
                                items are additional.
                            </p>
                            <p className="text-primary/75 mb-0">
                                LMU states that veterinary services are billed immediately and instalment payment is
                                unavailable. Ask about accepted payment methods if the animal’s condition allows.
                            </p>
                        </div>

                        <div className="guide-note my-12 text-center not-prose">
                            <h2 className="text-2xl font-bold text-primary mb-3">Need regular veterinary care?</h2>
                            <p className="mb-6 text-primary/75">
                                For appointments, vaccinations, follow-up care, or another Munich practice, use the
                                directory and confirm English availability when booking.
                            </p>
                            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                                <Link
                                    to="/vets/munich"
                                    className="guide-action inline-flex min-h-11 items-center justify-center font-bold py-3 px-6"
                                >
                                    Browse English-speaking vets in Munich
                                </Link>
                                <Link
                                    to="/guides/emergency-vets-stuttgart"
                                    className="inline-flex min-h-11 items-center justify-center border border-primary/15 text-primary font-bold py-3 px-6 rounded-xl"
                                >
                                    Emergency vet help in Stuttgart
                                </Link>
                            </div>
                        </div>

                        <GuideDisclaimer />
            </ArticleLayout>
        </div>
    );
}
