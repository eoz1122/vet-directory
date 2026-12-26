/* @guide
{
    "url": "/blog/lost-dog-cat-germany",
    "title": "Lost Your Dog or Cat in Germany? What to Do First",
    "category": "Safety",
    "desc": "Report a missing pet to TASSO or FINDEFIX, contact the local shelter and ask neighbours for sightings in German.",
    "topics": ["safety", "registration", "dog", "cat"]
}
*/
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Lost Your Dog or Cat in Germany? What to Do First';
const description = 'Report a missing pet to TASSO or FINDEFIX, contact the local shelter and ask neighbours for sightings in German.';
const canonical = 'https://englishspeakinggermany.online/blog/lost-dog-cat-germany';
const tassoReport = 'https://www.tasso.net/Tierregister/Tier-vermisst/Tier-vermisst-melden';
const findefixReport = 'https://www.findefix.com/haustier-vermisst-gefunden/haustier-vermisst-melden-suchplakat/';
const references = [
    { name: 'TASSO reporting instructions', href: 'https://www.tasso.net/Tierregister/Tier-vermisst' },
    { name: 'FINDEFIX reporting form and search poster', href: findefixReport },
    { name: 'Deutscher Tierschutzbund missing-pet advice', href: 'https://www.tierschutzbund.de/tiere-themen/tiernotfaelle/tier-vermisst/' },
    { name: 'TASSO advice on searching for a dog', href: 'https://www.tasso.net/Service/Wissensportal/Hundehaltung/Suchtipps-fuer-entlaufenen-Hund' },
    { name: 'TASSO guidance for fireworks', href: 'https://www.tasso.net/Service/Wissensportal/Tierhaltung/Silvester-mit-Heimtier' },
];

export default function LostPetGermany() {
    return (
        <ArticleLayout references={references}>
            <Helmet>
                <title>{title} | EnglishSpeakingVets</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={canonical} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={canonical} />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <script type="application/ld+json">
                    {JSON.stringify(generateArticleSchema(title, description, canonical, '2026-11-30'))}
                </script>
            </Helmet>
            <ArticleHeader eyebrow="Safety guide" title={title} review="Sources checked 30 November 2026" />
            <div className="prose">
                <h2 id="first-steps">What to do right now</h2>
                <ol>
                    <li><strong>Note the last sighting.</strong> Write down the time, street or nearest landmark, and which way your pet went. Pick a recent photo that shows their markings.</li>
                    <li>
                        <strong>Tell your pet registry.</strong> Both numbers below are staffed around the clock. If you are unsure where your pet is registered or cannot sign in, call for help.
                        <div className="my-3 flex flex-wrap gap-2">
                            <a className="guide-action" href={tassoReport}>Report to TASSO online</a>
                            <a className="guide-secondary-action" href="tel:+496190937300" aria-label="Call TASSO at +49 6190 937300">Call +49 6190 937300</a>
                        </div>
                        <div className="my-3 flex flex-wrap gap-2">
                            <a className="guide-action" href={findefixReport}>Report to FINDEFIX online</a>
                            <a className="guide-secondary-action" href="tel:+492286049635" aria-label="Call FINDEFIX at +49 228 6049635">Call +49 228 6049635</a>
                        </div>
                    </li>
                    <li><strong>Call the shelter for the area where your pet disappeared.</strong> Search for <span lang="de">Tierheim</span> and the town or postcode. Ask whether someone has brought your pet in and where to send a photo.</li>
                </ol>
                <p>Give the registry a number you can answer. To find the microchip number, look for the barcode sticker in your pet passport or vaccination booklet. You can start calling shelters and checking nearby places while someone looks for the paperwork.</p>
                <p>In your TASSO account, choose your pet under <span lang="de">Meine Tiere</span>, then <span lang="de">Tier vermisst melden</span>. The FINDEFIX form asks where your pet went missing and can create a search poster for you.</p>
            </div>
            <TableOfContents items={[
                { id: 'local-search', label: 'Where to look' },
                { id: 'german-messages', label: 'German messages to copy' },
                { id: 'home-again', label: 'When your pet is home' },
                { id: 'fireworks', label: 'New Year’s Eve' },
            ]} />
            <div className="prose">
                <h2 id="local-search">Where to look and what to ask neighbours</h2>
                <p><strong>For a cat, ask people to open doors.</strong> A neighbour may have closed a cellar, shed or garage without seeing the cat slip inside. Give them a photo and ask them to look behind boxes and under shelves while you wait nearby.</p>
                <p><strong>For a dog, ask for sightings.</strong> If someone sees your dog, ask for a pin on a map, the time and the direction of travel. Ask them to keep their distance. Chasing a frightened dog can send them further away.</p>
                <p>Ask nearby veterinary practices and the shelter if they will display the registry’s poster. For a public post, share the registry notice. Keep your home address and the full chip number private.</p>

                <ArticleCover
                    image="lost-pet-dachshund-poster"
                    alt="A dachshund beside a pinned missing-pet poster."
                />

                <h2 id="german-messages">German messages you can copy</h2>
                <p>Replace the words in brackets. The first two messages work for neighbours. The third is a question you can read aloud when you call a shelter.</p>
                <h3>Ask about a missing dog</h3>
                <p lang="de">Mein Hund [Name] ist heute gegen [Uhrzeit] in [Ort] entlaufen. Falls Sie ihn sehen, laufen Sie ihm bitte nicht hinterher. Können Sie mir sagen, wann und wo Sie ihn gesehen haben und in welche Richtung er gelaufen ist?</p>
                <p>My dog [name] ran off around [time] today in [place]. If you see him, please don’t chase him. Can you tell me when and where you saw him and which way he went?</p>
                <h3>Ask a neighbour to check for a cat</h3>
                <p lang="de">Ich vermisse meine Katze [Name] seit [Tag]. Könnten Sie bitte in Ihrem Keller, in Ihrer Garage oder in Ihrem Schuppen nachsehen? Ich kann Ihnen ein Foto zeigen.</p>
                <p>My cat [name] has been missing since [day]. Could you please check your cellar, garage or shed? I can show you a photo.</p>
                <h3>Call the local shelter</h3>
                <p lang="de">Guten Tag, ich vermisse mein Haustier. Hat jemand ein Tier aus [Ort oder Stadtteil] bei Ihnen abgegeben? Ich kann Ihnen ein Foto schicken. An welche Adresse soll ich es senden?</p>
                <p>Hello, my pet is missing. Has anyone brought in an animal from [town or district]? I can send you a photo. What address should I send it to?</p>

                <h2 id="home-again">When your pet is home</h2>
                <p>Close the report with each registry you contacted. Let the shelter, vets and neighbours know the search is over. Take down posters and update the original online post so people stop sharing it.</p>

                <h2 id="fireworks">If your pet goes missing around New Year’s Eve</h2>
                <p>Over New Year’s Eve and New Year’s Day in 2025/26, TASSO received missing reports for 376 dogs and 507 cats. If your pet bolts during fireworks, use the same reporting numbers above. Both lines take calls on holidays. <a href="https://www.tasso.net/Presse/Pressemitteilungen/2026/120-000-Hunde-und-Katzen-entlaufen?lang=de-DE">Read TASSO’s figures</a>.</p>
                <p>In the days around <span lang="de">Silvester</span> (New Year’s Eve), walk your dog on a secure lead. Bring outdoor cats inside before fireworks start and check that visitors know which doors to keep shut.</p>
            </div>
        </ArticleLayout>
    );
}
