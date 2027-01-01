/* @guide
{
    "url": "/blog/pet-gps-tracker-germany",
    "title": "What does a pet GPS tracker cost in Germany?",
    "emoji": "📡",
    "category": "Safety",
    "desc": "What a collar tracker adds to a registered chip, what the plans cost in Germany and when the map can lose your pet.",
    "topics": ["safety", "products", "dog", "cat"],
    "relatedTopics": ["safety", "registration", "products", "dog", "cat"],
    "order": 34
}
*/
import { guideTitleFor } from '../content/guideCatalog';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import ArticleHeader from '../components/ArticleHeader';
import AffiliateCallout from '../components/AffiliateCallout';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { generateArticleSchema } from '../utils/schema';

const DESCRIPTION = 'What a collar tracker adds to a microchip, how Tractive and Kippy charge for mobile service, and how an AirTag finds lost items.';
const URL = 'https://englishspeakinggermany.online/blog/pet-gps-tracker-germany';
const TITLE = guideTitleFor(URL);
const tractiveDog = 'https://tractive.com/de/pd/gps-tracker-dog?shopCountry=DE';
const tractivePlans = 'https://tractive.com/de/c/plans?shopCountry=DE';
const tractiveCat = 'https://tractive.com/de/pd/gps-tracker-cat?shopCountry=DE';
const kippyDog = 'https://kippy.eu/de-de/products/kippy-dog';
const kippyCat = 'https://kippy.eu/de-de/products/kippy-cat';
const apple = 'https://www.apple.com/de/newsroom/2026/01/apple-introduces-new-airtag-with-expanded-range-and-improved-findability/';

const questions = [
    { question: 'Does my microchip still work if the tracker goes flat?', answer: 'Yes. The vet or shelter supplies the scanner that reads the chip. Keep your phone number up to date with the registry so it can reach you when someone finds your pet.' },
    { question: 'Will I see my dog on the map if there is no mobile signal?', answer: 'A cellular tracker needs a network connection to send you a new position. Check the time of the last update before you set off for the pin on the map.' },
    { question: 'Can I try a subscription for just one month?', answer: 'Tractive lists a monthly Basic plan. Kippy’s monthly option has a four-month minimum. For either brand, check the amount due and the renewal terms for your chosen plan before activating it.' },
];
const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
};

export default function PetGpsTrackerGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{`${TITLE} | EnglishSpeakingVets`}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={URL} />
                <link rel="canonical" href={URL} />
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(TITLE, DESCRIPTION, URL, '2026-07-16', '2026-12-06'))}</script>
                <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
            </Helmet>
            <ArticleLayout>
                <ArticleHeader
                    eyebrow="Devices and subscriptions"
                    title={TITLE}
                    lead="If your pet is microchipped, a vet or shelter can scan the chip after someone finds them. A collar tracker gives you somewhere to look while they’re still missing. Open the app and check where, and when, the collar last appeared on the map."
                    review="German prices, plans and coverage checked 6 December 2026"
                />
                <p className="guide-note">Is your pet missing now? <Link to="/blog/lost-dog-cat-germany">Report a missing dog or cat in Germany</Link>. The checklist includes both registries’ phone numbers.</p>
                <p>For Tractive and Kippy, add the cost of the plan to the price of the collar tracker. <a href="#comparison">Compare device prices and subscriptions</a>.</p>
                <ArticleCover
                    image="pet-gps-shiba-tracker"
                    alt="A Shiba Inu beside a pet tracker with a coral location pin."
                />

                <TableOfContents items={[
                    { id: 'why', label: 'What the chip does' },
                    { id: 'how-they-work', label: 'Will the tracker work on my walk?' },
                    { id: 'comparison', label: 'Device prices and subscription terms' },
                    { id: 'cats', label: 'Choosing a collar for a cat' },
                    { id: 'faq', label: 'Common questions' },
                ]} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="why">What happens when someone scans the chip?</h2>
                    <p>The scanner reads an identification number. If you have registered that number with TASSO or FINDEFIX, the registry can use your contact details to reach you. A chip has no GPS or battery. It still identifies your pet if they slip out of the collar. <Link to="/blog/cat-microchipping-germany">How to check a cat’s chip and registration</Link> · <a href="https://www.tasso.net/findernetwork/fragen-und-antworten-ortungstechnik">TASSO’s tracking questions</a></p>

                    <h2 id="how-they-work">Will the tracker work on my walk?</h2>
                    <p>Tractive and Kippy use satellites to find the collar and a mobile network to send its position to your phone. In a patch of forest without a usable mobile signal, the last pin could be the place your dog left ten minutes ago. Check the timestamp. Try the tracker on a familiar walk with your dog on the lead before relying on it there.</p>
                    <p>With Tractive Basic, you choose one country at activation. If your walks cross a border, check the destination and the Premium plan. Kippy lists European coverage for DOG and CAT, subject to a compatible local network. Having reception on your own phone does not guarantee the collar has it. <a href={tractiveDog}>Tractive’s country coverage checker</a> · <a href={kippyCat}>Kippy’s coverage notes</a></p>
                    <p>An AirTag sends a Bluetooth signal. A nearby Apple device on the Find My network can relay an approximate location. On an empty trail, you could go a long time without an update. Apple designed it to find belongings, such as a bag or keys. <a href={apple}>How Apple’s Find My network works</a></p>

                    <h2 id="comparison">What do I pay for the device and the plan?</h2>
                    <p>These are the manufacturers’ regular German device prices, before temporary offers. The plan costs extra. For example, a €69 Tractive tracker plus a year of Basic service starting at €84 comes to €153 at those prices.</p>
                    <div className="guide-table overflow-x-auto">
                        <table>
                            <caption>German list prices, checked 6 December 2026</caption>
                            <thead><tr><th scope="col">Model and device price</th><th scope="col">Subscription</th></tr></thead>
                            <tbody>
                                <tr>
                                    <th scope="row"><a href={tractiveDog}>Tractive DOG 6</a><br /><a href={tractiveCat}>CAT 6 Mini</a><br /><span className="font-normal">€69 each</span></th>
                                    <td>
                                        <ul className="plan-terms">
                                            <li>Basic monthly from €13</li>
                                            <li>From €84 for one year</li>
                                            <li>From €120 for two years (€5 per month)</li>
                                            <li>For cross-border walks, check <a href={tractivePlans}>Premium plan prices</a>.</li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href={kippyDog}>Kippy DOG</a><br /><a href={kippyCat}>Kippy CAT</a><br /><span className="font-normal">€69.99 each</span></th>
                                    <td>
                                        <ul className="plan-terms">
                                            <li>€10.99 monthly for at least four months (€43.96 minimum)</li>
                                            <li>€69.99 upfront for one year</li>
                                            <li>€99.99 upfront for two years</li>
                                            <li>€199.99 upfront for five years (€3.33 per month)</li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href={apple}>Apple AirTag</a><br /><span className="font-normal">€35 for one</span></th>
                                    <td>No mobile plan. You need a compatible Apple device and Find My. Updates depend on nearby devices.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-sm">Affiliate links updated 10 September 2026.</p>
                    <AffiliateCallout
                        ariaLabel="Sponsored Kippy GPS tracker option"
                        title="Kippy GPS tracker option"
                        description="Kippy sells GPS and activity trackers for cats and dogs. Check the current device weight, pet compatibility, mobile coverage, subscription terms, returns policy, and total price before choosing."
                        href={AFFILIATE_LINKS.kippy.gpsGuide}
                        linkLabel="Check the current Kippy offer"
                        provider="Kippy"
                        trackingLocation="PetGps_KippyOffer"
                    />
                    <h2 id="cats">Will the collar fit my cat?</h2>
                    <p>Weigh your cat before you order. Tractive lists its CAT 6 Mini for cats from 3 to 8 kg. Kippy recommends its CAT for adult cats over 4 kg. Check the collar size and how to set its safety release for your cat. <a href={tractiveCat}>Tractive collar fit</a> · <a href={kippyCat}>Kippy collar fit and release</a></p>
                    <p id="safety">A breakaway collar is designed to come off if it snags. If your cat sheds it, the pin shows where the collar is. Keep the chip registration current even if your cat wears the tracker every day. <Link to="/blog/cat-registration-germany">Check your cat’s registration</Link>.</p>
                    <p>If you have a chip number in your paperwork but are unsure it belongs to your pet, <Link to="/">find a vet who can scan it</Link>. If you have just brought your pet home, the <Link to="/blog/new-pet-checklist-germany">first 30 days checklist</Link> covers the other records to update.</p>
                    <h2 id="faq">Common questions</h2>
                    {questions.map(({ question, answer }) => (
                        <details key={question} className="guide-faq">
                            <summary>{question}</summary>
                            <p>{answer}</p>
                        </details>
                    ))}
                </div>
            </ArticleLayout>
        </div>
    );
}
