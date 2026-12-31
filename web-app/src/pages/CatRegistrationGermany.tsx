/* @guide
{
    "url": "/blog/cat-registration-germany",
    "title": "Do I need to register my cat in Germany?",
    "emoji": "🐱",
    "category": "Safety",
    "desc": "Check the outdoor-cat rule for your town, find the right register and update your details after a move.",
    "topics": ["cat", "registration", "safety", "moving"],
    "order": 27
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Cat registration in Germany: Do I need to tell the Bürgeramt?';
const description = 'Find out where to register an outdoor cat in Berlin, Hamburg, Frankfurt, Cologne or Düsseldorf, and how to keep the chip record up to date.';
const url = 'https://englishspeakinggermany.online/blog/cat-registration-germany';
const sections = [
    { id: 'city-rules', label: 'Which rule applies in my town?' },
    { id: 'how-to', label: 'Register a cat or change the keeper' },
    { id: 'faq', label: 'Update your details after a move' },
];

export default function CatRegistrationGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{`${title} | EnglishSpeakingVets`}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={url} />
                <link rel="canonical" href={url} />
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(title, description, url, '2025-01-01', '2026-12-06'))}</script>
            </Helmet>
            <ArticleLayout sourcesId="sources">
                <h1>Do I need to tell the Bürgeramt about my cat?</h1>
                <p className="text-sm text-primary/70">Reviewed 6 December 2026</p>
                <p id="no-tax" className="guide-note">No. You do not list your cat when you register your address at the Bürgeramt. And the <em lang="de">Hundesteuer</em> is a dog tax. The question for cat owners is whether your town requires a separate registration before you let your cat roam outdoors.</p>
                <p>If your cat is missing now, start with the <Link to="/blog/lost-dog-cat-germany">missing-pet checklist and German messages for neighbours</Link>.</p>
                <ArticleCover
                    image="cat-registration-charcoal-cat-form"
                    alt="A charcoal longhaired cat holding a registration form with a coral check mark."
                />

                <TableOfContents items={sections} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="city-rules">Which rule applies in my town?</h2>
                    <p id="mandatory-rules">Search your town’s official website for <em lang="de">Katzenschutzverordnung</em>. Check the area it covers, what counts as unsupervised outdoor access (<em lang="de">unkontrollierter Freigang</em>), and which register it accepts. Berlin, for example, treats a balcony enclosed by a secure cat net as controlled access.</p>
                    <ul>
                        <li><strong>Berlin.</strong> Since 9 June 2022, a cat allowed to roam freely must be unable to reproduce, microchipped and registered. The city accepts TASSO, FINDEFIX or IFTA. <a href="https://www.berlin.de/sen/verbraucherschutz/aufgaben/tierschutz/katzenschutzverordnung/artikel.1206331.php">Berlin’s rules and register list</a></li>
                        <li><strong>Hamburg.</strong> Since 1 January 2026, cats given unsupervised outdoor access need a microchip and registration with TASSO or FINDEFIX. The city gives five months as the age for neutering these cats. If yours is already registered with one of the two, you can keep that record. <a href="https://www.hamburg.de/politik-und-verwaltung/behoerden/bjv/themen/verbraucherschutz/tiere/katzenschutzverordnung-1006006">Hamburg’s outdoor-cat FAQ</a></li>
                        <li><strong>Frankfurt am Main.</strong> Since 1 October 2024, a cat aged five months or older may roam freely only if it cannot reproduce, has a tattoo or microchip, and is registered. The city can ask you for proof. <a href="https://frankfurt.de/-/media/frankfurtde/service-und-rathaus/verwaltung/aemter-und-institutionen/rechtsamt/pdf/satzungen/katzenschutzverordnung.pdf">Frankfurt’s ordinance, sections 1 and 2 (PDF)</a></li>
                        <li><strong>Cologne.</strong> Identify a free-roaming cat with a microchip or ear tattoo and register it with a cooperating pet registry. Cats aged five months or older that can reproduce must be kept from roaming freely. <a href="https://www.stadt-koeln.de/mediaasset/content/satzungen/katzenschutzverordnung-20180216.pdf">Cologne’s ordinance, sections 3 and 4 (PDF)</a></li>
                        <li><strong>Düsseldorf.</strong> The city keeps its own register of outdoor cats. Use the city form for each cat, even if you have already registered the chip privately. The form accepts a chip or tattoo number. Cats that can reproduce must be kept from roaming freely from five months of age. <a href="https://www.duesseldorf.de/formulare/anmeldung-einer-freigaenger-katze">Düsseldorf outdoor-cat registration form</a> · <a href="https://www.duesseldorf.de/umweltamt/umwelt-und-verbraucherthemen-von-a-z/veterinaerwesen/tierschutz/verordnung-zum-schutz-freilebender-katzen">Düsseldorf’s rules</a></li>
                    </ul>
                    <h2 id="how-to">Register a cat or change the keeper</h2>
                    <p id="why-register">A vet or shelter can scan a chip and read its number. To reach you, they need a registry record that connects that number to your current contact details. This can help if an indoor cat slips out, too.</p>
                    <ol id="tasso-v-findefix">
                        <li><strong>Find the number.</strong> Check the sticker in the vaccination booklet or passport. If the number is missing or hard to read, ask a vet to scan the cat. <Link to="/blog/cat-microchipping-germany#what-it-involves">What to ask at the microchip appointment</Link></li>
                        <li><strong>Check the handover papers.</strong> A shelter or previous keeper may already have registered your cat. Ask which register they used. For an existing record, use the register’s change-of-keeper process (<em lang="de">Halterwechsel</em>).</li>
                        <li><strong>For a new record, have the number, your cat’s description and your contact details ready.</strong> TASSO and FINDEFIX offer free registration. Use a register accepted where you live and keep its confirmation. <a href="https://www.tasso.net/Tierregister/Tier-registrieren">Register with TASSO</a> · <a href="https://www.findefix.com/haustier-online-registrieren/">Register with FINDEFIX</a></li>
                    </ol>
                    <h2 id="faq">What if I move or change my phone number?</h2>
                    <p>Update every register that holds your cat’s details. Your own change of address at the Bürgeramt does not update those records. If your cat will go outdoors at your new home, check the new town’s rules before letting it out.</p>
                    <p><a href="https://www.tasso.net/Tierregister/Daten-aendern">Change contact or keeper details at TASSO</a> · <a href="https://www.findefix.com/haustier-daten-aendern/">Change contact or keeper details at FINDEFIX</a></p>
                    <h2 id="sources">The two rules behind the paperwork</h2>
                    <p>The <a href="https://www.gesetze-im-internet.de/bmg/__17.html">Federal Registration Act, section 17</a> covers people moving into a home. <a href="https://www.gesetze-im-internet.de/tierschg/__13b.html">Section 13b of the Animal Welfare Act</a> allows authorities to set outdoor-cat rules for defined areas. The city links above take you to the local requirements.</p>
                </div>
            </ArticleLayout>
        </div>
    );
}
