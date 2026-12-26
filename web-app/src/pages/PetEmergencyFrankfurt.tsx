/* @guide
{
    "url": "/guides/emergency-vets-frankfurt",
    "title": "Emergency vets in Frankfurt and Hofheim",
    "emoji": "🏥",
    "category": "Emergency",
    "desc": "Emergency contacts, clinic details, call-ahead guidance, and what to expect from out-of-hours veterinary care in Frankfurt.",
    "topics": ["emergency", "vet-care", "costs", "frankfurt", "dog", "cat"],
    "order": 4
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import GuideDisclaimer from '../components/GuideDisclaimer';
import { generateArticleSchema } from '../utils/schema';

const title = 'Emergency vets in Frankfurt and Hofheim';

export default function PetEmergencyFrankfurt() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{title + ' | EnglishSpeakingVets'}</title>
                <meta name="description" content="Find Tierklinik Kalbach and Tierklinik Hofheim, their emergency phone numbers and each clinic’s instructions for arriving out of hours." />
                <meta name="keywords" content="emergency vet Frankfurt, 24/7 veterinary Frankfurt, Tierklinik Hofheim, Tierklinik Kalbach, English vet emergency Frankfurt" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content="Find Tierklinik Kalbach and Tierklinik Hofheim, their emergency phone numbers and each clinic’s instructions for arriving out of hours." />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content="https://englishspeakinggermany.online/guides/emergency-vets-frankfurt" />
                <link rel="canonical" href="https://englishspeakinggermany.online/guides/emergency-vets-frankfurt" />
                <script type="application/ld+json">
                    {JSON.stringify(generateArticleSchema(
                        title,
                        "Find Tierklinik Kalbach and Tierklinik Hofheim, their emergency phone numbers and each clinic’s instructions for arriving out of hours.",
                        "https://englishspeakinggermany.online/guides/emergency-vets-frankfurt",
                        "2025-01-01", "2026-12-04"
                    ))}
                </script>
            </Helmet>

            <ArticleLayout>
                        <nav className="text-sm text-accent font-bold mb-6 flex items-center gap-2">
                            <Link to="/guides/pet-emergency-germany" className="hover:text-primary transition-colors">← EMERGENCY GUIDE</Link>
                        </nav>

                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                            {title}
                        </h1>

                        <p className="text-xl text-primary/70 mb-8 italic">
                            For Kalbach, call before you travel. At Hofheim, the emergency team is on site at night and on weekends even when the phone is unstaffed.
                        </p>

                        <h2 className="text-3xl font-bold text-primary mt-12 mb-8 text-center">Where to go in an emergency</h2>

                        <div className="space-y-8 not-prose">
                            {/* Tierklinik Hofheim */}
                            <div className="guide-entry">
                                <h3 className="text-2xl font-bold text-primary mb-4">Tierklinik Hofheim</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <p className="flex items-start gap-3">
                                            <span className="text-accent">📍</span>
                                            <span className="text-sm font-medium">Katharina-Kemmler-Straße 7, 65719 Hofheim am Taunus</span>
                                        </p>
                                        <p>Outside regular hours, Hofheim accepts life-threatening emergencies and other acute cases with a written referral from a vet. On weekdays from 08:00 to 19:00, call ahead if possible. At night and on weekends, go directly to the clinic. The phone is unstaffed then.</p>
                                        <p className="flex items-start gap-3">
                                            <span className="text-accent">📞</span>
                                            <a href="tel:+496192290290" className="text-sm font-bold text-primary hover:text-accent transition-colors">06192 290 290</a>
                                        </p>
                                        <p className="flex items-start gap-4 mt-4">
                                            <span className="px-3 py-1 bg-green-50 text-green-700 text-[10px] font-black rounded-full uppercase tracking-widest border border-green-100">24/7 Emergency</span>
                                            <span className="px-3 py-1 guide-badge text-[10px] font-black rounded-full uppercase tracking-widest border border-primary/10">Specialist Clinic</span>
                                        </p>
                                    </div>
                                    <div className="guide-note">
                                        <p><a href="https://www.tierklinik-hofheim.de/die-klinik/notfallambulanz.html">Hofheim emergency admissions</a></p>
                                    </div>
                                </div>
                            </div>

                            {/* Tierklinik Kalbach */}
                            <div className="guide-entry">
                                <h3 className="text-2xl font-bold text-primary mb-4">Tierklinik Kalbach</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <p className="flex items-start gap-3">
                                            <span className="text-accent">📍</span>
                                            <span className="text-sm font-medium">Max-Holder-Straße 37, 60437 Frankfurt am Main</span>
                                        </p>
                                        <p>Call before you travel so the team knows you are coming. Kalbach treats life-threatening emergencies around the clock.</p>
                                        <p className="flex items-start gap-3">
                                            <span className="text-accent">📞</span>
                                            <a href="tel:+4969300651550" className="text-sm font-bold text-primary hover:text-accent transition-colors">069 300 651 550</a>
                                        </p>
                                        <p className="flex items-start gap-4 mt-4">
                                            <span className="px-3 py-1 bg-green-50 text-green-700 text-[10px] font-black rounded-full uppercase tracking-widest border border-green-100">24/7 Emergency</span>
                                        </p>
                                    </div>
                                    <div className="guide-note">
                                        <p><a href="https://www.tierklinik-kalbach.de/kontakt">Kalbach address and directions</a> · <a href="https://www.tierklinik-kalbach.de/fuer-tierhalter">Emergency arrival instructions</a></p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <ArticleCover
                            image="frankfurt-emergency-tabby-clipboard"
                            alt="A ginger tabby beside a veterinary clipboard."
                        />

                        <div className="guide-entry my-12 not-prose">
                            <h4 className="text-red-600 font-bold mb-3 uppercase tracking-widest text-xs">💰 Emergency Costs</h4>
                            <p className="text-sm opacity-70 mb-4 font-medium leading-relaxed">
                                During statutory out-of-hours emergency service, the usual flat fee is <strong>€50 before VAT</strong>, plus treatment at two to four times the base rate. <a href="https://www.gesetze-im-internet.de/got_2022/__4.html">German veterinary fee rules, section 4</a>
                            </p>
                            <Link to="/blog/pet-insurance-germany" className="text-accent hover:underline text-xs font-bold uppercase tracking-widest">Learn about Insurance Coverage →</Link>
                        </div>

                        <div className="guide-note my-16 text-center not-prose">
                            <h3 className="text-2xl font-bold text-primary mb-4">View All Frankfurt Vets</h3>
                            <p className="mb-8 text-primary/80 italic font-medium">
                                For non-emergencies, vaccinations, or routine checkups, browse the Frankfurt directory and ask the practice about English availability when you book.
                            </p>
                            <Link
                                to="/vets/frankfurt"
                                className="guide-action inline-block font-black py-4 px-10 transition-all"
                            >
                                Find a Frankfurt Vet →
                            </Link>
                        </div>

                        <GuideDisclaimer />
            </ArticleLayout>
        </div>
    );
}
