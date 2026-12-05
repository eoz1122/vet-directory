import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import InformationPage, { InformationSection } from '../components/InformationPage';
import RelatedPosts from '../components/RelatedPosts';
import BrandLogo from '../components/BrandLogo';

export default function QualityPromise() {
    return (
        <>
            <Helmet>
                <title>Our Quality Promise | EnglishSpeakingVets</title>
                <meta name="description" content="How we verify English-speaking vets in Germany: practice confirmations, community reports, English-language signals, and honest listings. Our quality standards explained." />
                <link rel="canonical" href="https://englishspeakinggermany.online/quality-promise" />
                <meta property="og:title" content="Our Quality Promise | EnglishSpeakingVets" />
                <meta property="og:description" content="How we verify English-speaking vets in Germany: practice confirmations, community reports, English-language signals, and honest listings. Our quality standards explained." />
                <meta property="og:url" content="https://englishspeakinggermany.online/quality-promise" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            </Helmet>
            <InformationPage title="Our Quality Promise" lead="How we check evidence of English-language support and how you can help keep a listing up to date." media={
                        <img
                            src="/images/quality-cat-768.webp"
                            srcSet="/images/quality-cat-480.webp 480w, /images/quality-cat-768.webp 768w, /images/quality-cat-1024.webp 1024w"
                            sizes="(min-width: 1120px) 448px, (min-width: 800px) 38vw, calc(100vw - 32px)"
                            width={1024}
                            height={539}
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            alt="A calm, happy cat sitting on a sofa"
                        />
            }>
                <InformationSection id="our-heart" title={'Our Heart'}>
                    <p className="text-lg leading-relaxed text-primary/80">
                        <span className="inline-flex items-center gap-1.5 align-baseline">
                            <BrandLogo alt="" className="h-5 w-auto self-center" />
                            <span className="font-bold tracking-tight">
                                <span className="text-primary">EnglishSpeaking</span>
                                <span className="text-accent">Vets</span>
                            </span>
                        </span> was born out of a simple need: to help expats and their pets feel at home. We know that in a medical emergency, every second counts and clear communication is a lifeline. We see ourselves as a bridge—connecting you with the people who speak your language when it matters most.
                    </p>
                </InformationSection>

                {/* How We Care */}
                <InformationSection id="how-we-check" title={'How We Care For This Service'} shortTitle="How we check listings">
                    <p className="text-primary/80">
                        A directory is only as good as its last update. We use periodic freshness checks to review contact details, location information, and evidence of English-language support.
                    </p>
                    <p className="text-primary/80">
                        The directory editor personally checked English support by reading practice websites, individual reviews, Reddit threads and expat forums. Listings marked <strong>English support checked by EnglishSpeakingVets</strong> reflect that research. Where the source was recorded, the listing identifies it.
                    </p>
                    <p className="text-primary/80">
                        <strong>Practice Confirmed</strong> means a practice representative has confirmed English support directly, while <strong>Community Confirmed</strong> means a pet owner reported a real experience. Neither label guarantees that a particular clinician will be available at every appointment, so please confirm when booking.
                    </p>

                    <div className="info-method-steps">
                        <div>
                            <h3 className="font-bold text-lg mb-2">Staying Current</h3>
                            <p className="text-sm text-primary/70">
                                We review listings periodically and record the latest verification evidence we find. If something looks outdated between reviews, community reports help us investigate it sooner.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold text-lg mb-2">The "Warm Outreach" Protocol</h3>
                            <p className="text-sm text-primary/70">
                                Before we ever hide a listing, we look for "English Signals." If a practice appears to have shifted focus away from international services, we move them to a "verification queue" while we gather more information.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold text-lg mb-2">Technical Wellness</h3>
                            <p className="text-sm text-primary/70">
                                We work behind the scenes to ensure the site is lightning-fast and secure. Whether you're in the middle of a park in Berlin or a busy street in Frankfurt, our mobile experience is built to be your reliable companion.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold text-lg mb-2">Community-Led Growth</h3>
                            <p className="text-sm text-primary/70">
                                We don't just rely on AI. We listen to you. Your "Report" clicks and "New Vet" submissions are what make this site human and truly accurate.
                            </p>
                        </div>
                    </div>
                </InformationSection>

                {/* Be a Part of the Story */}
                <InformationSection id="take-part" title={'Be a Part of the Story'} shortTitle="Suggest a change">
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
                </InformationSection>

                {/* Transparency Note */}
                <InformationSection id="transparency" title={'Transparency Note'}>
                    <p className="text-sm text-primary/60 max-w-2xl">
                        We are a community resource focused on language accessibility. While we work hard to verify English services, we are not medical experts. Please always confirm details directly with the practice before your visit.
                    </p>
                </InformationSection>

                <RelatedPosts currentPath="/quality-promise" />
            </InformationPage>
        </>
    );
}
