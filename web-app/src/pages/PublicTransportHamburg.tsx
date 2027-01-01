/* @guide
{
    "url": "/blog/public-transport-with-dogs-hamburg",
    "title": "Taking your dog on public transport in Hamburg",
    "emoji": "🚢",
    "category": "Transport",
    "desc": "Dogs travel free on Hamburg’s HVV. Check which dogs can board, when a muzzle is required and how to take a dog on a harbour ferry.",
    "topics": ["dog", "transport", "legal", "hamburg"],
    "order": 31
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Taking your dog on public transport in Hamburg';
const description = 'Dogs travel free on Hamburg’s HVV. Check the leash and muzzle rules, breed restrictions and what to do when boarding a harbour ferry.';
const url = 'https://englishspeakinggermany.online/blog/public-transport-with-dogs-hamburg';
const sections = [
    { id: 'ticket-rules', label: 'Tickets' },
    { id: 'hvv-hop', label: 'hvv hop in Harburg' },
    { id: 'leash-muzzle', label: 'Leashes and muzzles' },
    { id: 'dangerous-breeds', label: 'Breed restrictions' },
    { id: 'ferries', label: 'Harbour ferries' },
    { id: 'small-pets', label: 'Cats and small pets' },
    { id: 'navigation', label: 'Planning a vet trip' },
];

export default function PublicTransportHamburg() {
    return (
        <ArticleLayout>
            <Helmet>
                <title>{title + ' | EnglishSpeakingVets'}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={url} />
                <link rel="canonical" href={url} />
                <script type="application/ld+json">
                    {JSON.stringify(generateArticleSchema(title, description, url, '2025-01-01', '2027-01-01'))}
                </script>
            </Helmet>
            <ArticleHeader eyebrow="Hamburg transport" title={title} review="Sources checked 1 January 2027"
                lead="Your dog travels free on Hamburg’s HVV buses, trains and harbour ferries. You need your own ticket. In Harburg, the hvv hop shuttle charges passengers an extra €2 for a single ride. The usual dog rules still apply." />
            <ArticleCover
                image="hamburg-dog-transport-spaniel-ferry"
                alt="A golden spaniel beside a harbour ferry."
            />

            <TableOfContents items={sections} />
            <div className="prose">
                <h2 id="ticket-rules">Which ticket should I buy?</h2>
                <p>Buy the HVV ticket you need for your journey. If you already have a valid Deutschlandticket, you can board local HVV services with your dog. For a trip beyond the HVV area, check the dog fare for the next part of your journey. <a href="https://www.hvv.de/de/deutschlandticket-faq">HVV’s ticket FAQ (in German)</a></p>

                <h2 id="hvv-hop">What does hvv hop cost in Harburg?</h2>
                <p>For a single ride, add <strong>€2 per passenger</strong> to the usual HVV fare. If you have a Deutschlandticket, you pay just the €2 supplement. Your dog travels free under the same dog rules as on the bus, including the leash, muzzle and breed restrictions below.</p>
                <p>When you book in the app, choose <strong>Harburg Stadt/Ost</strong> or <strong>Harburg West</strong>. Check which area covers your stops on the <a href="https://vhh-mobility.de/hop/on-demand-shuttle-harburg/">Harburg map and fare page</a>.</p>
                <p><a href="https://vhh-mobility.de/hop/">hvv hop ticket and animal rules</a></p>

                <h2 id="leash-muzzle">When does my dog need a muzzle?</h2>
                <p>Keep the leash short enough for other passengers to get past. HVV requires a muzzle if your dog could endanger another passenger or falls under section 2(3) of Hamburg’s dog law. Keep your dog off the seats.</p>

                <h2 id="dangerous-breeds">Which dogs are barred from boarding?</h2>
                <p>HVV bars American Pit Bull Terriers, American Staffordshire Terriers, Staffordshire Bull Terriers, Bull Terriers and crosses involving any of these breeds under section 2(1) of Hamburg’s dog law. A muzzle does not lift that restriction. HVV expressly allows guide dogs accompanying blind passengers. <a href="https://www.hvv.de/de/service/fragen-und-antworten/verkehrsmittel-und-haltestellen">HVV’s passenger FAQ and section 12 of its conditions (in German)</a></p>

                <h2 id="ferries">Taking a dog on a harbour ferry</h2>
                <p>The same HVV rules apply on HADAG’s public ferries. Keep your dog beside you when you board and leave the entrance and stairs clear for the passengers behind you. <a href="https://hadag.de/de/faq/">HADAG’s onboard rules (in German)</a></p>

                <h2 id="small-pets">Taking a cat or another small pet</h2>
                <p>Bring your cat, rabbit or other small pet in a suitable carrier. Keep it off the passenger seats and clear of the aisle.</p>

                <h2 id="navigation">Planning a trip to the vet</h2>
                <p>Once you’ve chosen a <Link to="/vets/hamburg">vet in Hamburg</Link>, check step-free access at both stops if stairs are difficult for your dog or you have a heavy carrier. <a href="https://www.hvv.de/en/service/out-and-about-barrier-free">HVV’s accessibility information</a></p>
                <p>Travelling on to Berlin? Read the <Link to="/blog/public-transport-with-dogs-berlin">Berlin dog transport guide</Link> before you buy tickets there. If a Hamburg rule has changed, <Link to="/contact?topic=tips">send us the updated source</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
