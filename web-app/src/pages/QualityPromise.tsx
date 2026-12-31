import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import InformationPage, { InformationSection } from '../components/InformationPage';
import RelatedPosts from '../components/RelatedPosts';
import { evidenceLabels } from '../utils/directoryEvidence';

const description = 'Read the English-language evidence on a vet listing, see what the directory editor checked and find out how to send a correction.';

export default function QualityPromise() {
    return (
        <>
            <Helmet>
                <title>Our Quality Promise | EnglishSpeakingVets</title>
                <meta name="description" content={description} />
                <link rel="canonical" href="https://englishspeakinggermany.online/quality-promise" />
                <meta property="og:title" content="Our Quality Promise | EnglishSpeakingVets" />
                <meta property="og:description" content={description} />
                <meta property="og:url" content="https://englishspeakinggermany.online/quality-promise" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            </Helmet>
            <InformationPage title="Our Quality Promise" lead="When you find a vet, look for the English-language evidence on the listing. The label tells you who the information came from. The practice can tell you who’s available for your visit." media={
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
                <InformationSection id="our-heart" title="How to read a listing">
                    <p>Start with the practice name and address. Under the address, look for the evidence label. Where you see “View source”, you can open the page behind the claim. On our About page, you can follow one Leipzig listing back to the vet’s own language profile.</p>
                    <Link to="/about#sources">See the Leipzig example</Link>
                </InformationSection>

                <InformationSection id="how-we-check" title="What the labels mean">
                    <div className="info-method-steps">
                        <div>
                            <h3>{evidenceLabels.official_website}</h3>
                            <p>The practice names English on its own website, for example in a vet’s staff profile.</p>
                        </div>
                        <div>
                            <h3>{evidenceLabels.practice_confirmed}</h3>
                            <p>A representative of the practice told us directly that it offers care in English.</p>
                        </div>
                        <div>
                            <h3>{evidenceLabels.government_source}</h3>
                            <p>A government veterinary resource names the practice as a place to get help in English.</p>
                        </div>
                        <div>
                            <h3>{evidenceLabels.community}</h3>
                            <p>We reviewed a pet owner’s report of speaking English during a visit. It describes that person’s experience with the staff they saw.</p>
                        </div>
                        <div>
                            <h3>{evidenceLabels.directory_research}</h3>
                            <p>Our directory editor personally reviewed online evidence of English-speaking care, such as a practice page, an individual review, a Reddit thread or an expat forum. When we have a source note, the listing explains what the editor found.</p>
                        </div>
                        <div>
                            <h3>{evidenceLabels.unspecified}</h3>
                            <p>We still need to check the evidence for English-speaking care. Ask the practice directly before arranging a visit.</p>
                        </div>
                    </div>
                </InformationSection>

                <InformationSection id="take-part" title="Help us correct a listing">
                    <p>We review listings periodically. If a practice has moved, a phone number no longer works or your experience differs from the listing, tell us the practice name, city and what changed.</p>
                    <ul className="space-y-2 list-disc list-inside">
                        <li><Link to="/contact?topic=report_issue">Send a correction</Link> or choose “Report issue” on the practice’s card.</li>
                        <li><Link to="/contact?topic=submit_vet">Recommend a practice</Link> where you and your vet spoke English. Tell us when you visited.</li>
                        <li><Link to="/contact?topic=vet_owner">Confirm English support for your practice</Link> and tell us what someone should ask for when booking.</li>
                    </ul>
                </InformationSection>

                <InformationSection id="transparency" title="Before you book">
                    <p><Link to="/english-speaking-vet-access-germany">See directory coverage by city</Link> and how we count practices.</p>
                    <p>“Record scan” is the date the directory record was scanned. On a listing with the editor’s research label, “Research recorded on” tells you when the editor confirmed the research.</p>
                    <p>Staff and rotas can change between checks. If you need to discuss treatment in English, ask reception which vet can see your pet and whether that vet is available at the time offered.</p>
                    <p>For symptoms, fees or urgent care, contact the practice directly. Our team maintains the directory and its guides.</p>
                </InformationSection>

                <RelatedPosts currentPath="/quality-promise" />
            </InformationPage>
        </>
    );
}
