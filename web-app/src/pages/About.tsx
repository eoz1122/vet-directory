import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
    const description = 'What EnglishSpeakingVets does, where its listings come from, how the site is funded, and how to send a correction.';
    return <div className="min-h-screen bg-secondary font-sans text-primary">
        <Helmet>
            <title>About EnglishSpeakingVets | English-speaking vets in Germany</title>
            <meta name="description" content={description} />
            <link rel="canonical" href="https://englishspeakinggermany.online/about" />
            <meta property="og:title" content="About EnglishSpeakingVets" />
            <meta property="og:description" content={description} />
            <meta property="og:url" content="https://englishspeakinggermany.online/about" />
            <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            <script type="application/ld+json">{JSON.stringify({
                '@context': 'https://schema.org', '@type': 'AboutPage',
                url: 'https://englishspeakinggermany.online/about',
                mainEntity: { '@type': 'Organization', name: 'EnglishSpeakingVets', url: 'https://englishspeakinggermany.online', logo: 'https://englishspeakinggermany.online/logo.png' },
            })}</script>
        </Helmet>
        <Header />
        <main className="mx-auto max-w-3xl space-y-10 px-6 py-10 md:px-12 md:py-12">
            <section className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">About the directory</p>
                <h1 className="break-words text-3xl font-bold tracking-tight md:text-4xl">About EnglishSpeakingVets</h1>
                <p className="text-lg leading-relaxed text-primary/80">
                    EnglishSpeakingVets helps English-speaking pet owners find veterinary practices in Germany.
                    You can search by city, district or postal code, check the evidence behind a listing, and contact the practice directly.
                </p>
                <Link to="/" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 py-2 text-sm font-bold text-secondary">Find a vet</Link>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold">Where the listings come from</h2>
                <p className="leading-relaxed text-primary/80">
                    Listings draw on practice websites, published resources, reviews and reports from pet owners or practice representatives.
                    The evidence label on each listing explains what kind of support we have for its English-language service.
                </p>
                <p className="leading-relaxed text-primary/80">
                    A practice confirmation is different from a visitor reporting that English was available at an appointment.
                    We keep those labels separate. Staff and services can change, so please check with the practice when you book.
                </p>
                <Link to="/quality-promise" className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4">How we check listings</Link>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold">What this site can and cannot do</h2>
                <p className="leading-relaxed text-primary/80">
                    This is a directory, not a veterinary practice. We do not book appointments or provide veterinary advice.
                    The practice is the right place to ask about treatment, fees and who will be available to speak English.
                </p>
                <p className="leading-relaxed text-primary/80">
                    The guides cover practical questions about pet care and life in Germany, including vet costs, transport and moving with a pet.
                    They are there to help you prepare, not replace advice about your own animal.
                </p>
                <Link to="/blog" className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4">Browse the guides</Link>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold">How the site is funded</h2>
                <p className="leading-relaxed text-primary/80">
                    The directory is free to browse. Some guides contain advertising or affiliate links.
                    If you buy through an affiliate link, we may receive a commission at no extra cost to you.
                    You do not need to use those links to use the directory.
                </p>
                <p className="leading-relaxed text-primary/80">
                    Commercial links are labelled separately from the English-support evidence on practice listings.
                </p>
            </section>

            <section className="space-y-4 border-t border-primary/15 pt-8">
                <h2 className="text-2xl font-bold">Spotted something wrong?</h2>
                <p className="leading-relaxed text-primary/80">
                    An old phone number or an incorrect address makes a directory less useful.
                    Use the report button on a listing or send a correction. Include the practice name and what needs changing so we can check it.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <Link to="/contact?topic=report_issue" className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4">Send a correction</Link>
                    <Link to="/impressum" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Operator and contact details</Link>
                </div>
            </section>
        </main>
        <Footer />
    </div>;
}
