import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RelatedPosts from '../components/RelatedPosts';
import BrandLogo from '../components/BrandLogo';

export default function QualityPromise() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>Our Quality Promise | EnglishSpeakingVets</title>
                <meta name="description" content="How we verify English-speaking vets in Germany: practice confirmations, community reports, English-language signals, and honest listings. Our quality standards explained." />
                <link rel="canonical" href="https://englishspeakinggermany.online/quality-promise" />
                <meta property="og:title" content="Our Quality Promise | EnglishSpeakingVets" />
                <meta property="og:description" content="How we verify English-speaking vets in Germany: practice confirmations, community reports, English-language signals, and honest listings. Our quality standards explained." />
                <meta property="og:url" content="https://englishspeakinggermany.online/quality-promise" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            </Helmet>
            {/* Header / Nav */}
            {/* Header / Nav */}
            <Header />

            <main className="max-w-3xl mx-auto p-6 md:p-12 space-y-12">

                {/* Hero Section */}
                <section className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
                        Our Quality Promise
                    </h1>
                    <p className="text-xl text-primary/70 max-w-2xl mx-auto italic">
                        Keeping the Connection Strong
                    </p>

                    <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-2xl mx-auto border-8 border-white group">
                        <img
                            src="/images/cat-hero-768.webp"
                            srcSet="/images/cat-hero-480.webp 480w, /images/cat-hero-768.webp 768w, /images/cat-hero-1024.webp 1024w"
                            sizes="(min-width: 720px) 656px, calc(100vw - 64px)"
                            width={1024}
                            height={1024}
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            alt="A calm, happy cat sitting on a sofa"
                            className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 text-white text-left">
                            <p className="text-sm font-bold uppercase tracking-widest opacity-80">Our Inspiration</p>
                            <p className="text-2xl font-serif italic italic font-medium">"For the love of our little friends."</p>
                        </div>
                    </div>
                </section>

                {/* Our Heart */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                        Our Heart
                    </h2>
                    <p className="text-lg leading-relaxed text-primary/80">
                        <span className="inline-flex items-center gap-1.5 align-baseline">
                            <BrandLogo alt="" className="h-5 w-auto self-center" />
                            <span className="font-bold tracking-tight">
                                <span className="text-primary">EnglishSpeaking</span>
                                <span className="text-accent">Vets</span>
                            </span>
                        </span> was born out of a simple need: to help expats and their pets feel at home. We know that in a medical emergency, every second counts and clear communication is a lifeline. We see ourselves as a bridge—connecting you with the people who speak your language when it matters most.
                    </p>
                </section>

                {/* How We Care */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                        How We Care For This Service
                    </h2>
                    <p className="text-primary/80">
                        A directory is only as good as its last update. We use periodic freshness checks to review contact details, location information, and evidence of English-language support.
                    </p>
                    <p className="text-primary/80">
                        We keep evidence levels distinct: <strong>Practice Confirmed</strong> means a practice representative has confirmed English support directly, while <strong>Community Confirmed</strong> means a pet owner reported a real experience. Neither label guarantees that a particular clinician will be available at every appointment, so please confirm when booking.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mt-4">
                        <div className="bg-white/50 p-6 rounded-xl border border-primary/10">
                            <h3 className="font-bold text-lg mb-2">Staying Current</h3>
                            <p className="text-sm text-primary/70">
                                We review listings periodically and record the latest verification evidence we find. If something looks outdated between reviews, community reports help us investigate it sooner.
                            </p>
                        </div>

                        <div className="bg-white/50 p-6 rounded-xl border border-primary/10">
                            <h3 className="font-bold text-lg mb-2">The "Warm Outreach" Protocol</h3>
                            <p className="text-sm text-primary/70">
                                Before we ever hide a listing, we look for "English Signals." If a practice appears to have shifted focus away from international services, we move them to a "verification queue" while we gather more information.
                            </p>
                        </div>

                        <div className="bg-white/50 p-6 rounded-xl border border-primary/10">
                            <h3 className="font-bold text-lg mb-2">Technical Wellness</h3>
                            <p className="text-sm text-primary/70">
                                We work behind the scenes to ensure the site is lightning-fast and secure. Whether you're in the middle of a park in Berlin or a busy street in Frankfurt, our mobile experience is built to be your reliable companion.
                            </p>
                        </div>

                        <div className="bg-white/50 p-6 rounded-xl border border-primary/10">
                            <h3 className="font-bold text-lg mb-2">Community-Led Growth</h3>
                            <p className="text-sm text-primary/70">
                                We don't just rely on AI. We listen to you. Your "Report" clicks and "New Vet" submissions are what make this site human and truly accurate.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Be a Part of the Story */}
                <section className="bg-primary/5 p-8 rounded-2xl border border-dashed border-primary/20 space-y-4">
                    <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                        Be a Part of the Story
                    </h2>
                    <p className="text-primary/80">
                        This site belongs to the community. You are our "eyes and ears" on the ground:
                    </p>
                    <ul className="space-y-4 list-disc list-inside text-primary/80">
                        <li>
                            <strong>Share a Success:</strong> Found a vet who was incredibly patient with your English? <Link to="/contact?topic=submit_vet" className="text-accent hover:underline">Tell us about them</Link>.
                        </li>
                        <li>
                            <strong>Help Us Stay Sharp:</strong> Notice a typo or an old address? Tap the "Update Info" icon on any card.
                        </li>
                        <li>
                            <strong>Request a Change:</strong> Are you a vet owner who wants to update your details? <Link to="/contact?topic=vet_owner" className="text-accent hover:underline">Contact our team</Link>.
                        </li>
                    </ul>
                </section>

                {/* Transparency Note */}
                <section className="border-t border-primary/10 pt-8 space-y-2">
                    <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                        Transparency Note
                    </h2>
                    <p className="text-sm text-primary/60 max-w-2xl">
                        We are a community resource focused on language accessibility. While we work hard to verify English services, we are not medical experts. Please always confirm details directly with the practice before your visit.
                    </p>
                </section>

                <RelatedPosts currentPath="/quality-promise" />
            </main>

            <Footer />
        </div>
    );
}
