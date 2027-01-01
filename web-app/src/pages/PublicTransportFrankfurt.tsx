/* @guide
{
    "url": "/blog/public-transport-with-dogs-frankfurt",
    "title": "Taking your dog on public transport in Frankfurt",
    "emoji": "🚆",
    "category": "Transport",
    "desc": "Dogs travel free on regular RMV services in Frankfurt. Check when a muzzle is required, how to carry other pets and where the local fare ends.",
    "topics": [
        "dog",
        "transport",
        "legal",
        "frankfurt"
    ],
    "order": 32
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Taking your dog on public transport in Frankfurt';
const description = 'Dogs travel free on regular RMV services in Frankfurt. Check when a muzzle is required, how to carry other pets and where the local fare ends.';
const url = 'https://englishspeakinggermany.online/blog/public-transport-with-dogs-frankfurt';
const sections = [
    { id: 'ticket-rules', label: 'Tickets on RMV' },
    { id: 'knut', label: 'Knut night shuttle' },
    { id: 'leash-muzzle', label: 'Leashes and muzzles' },
    { id: 'deutschland-ticket', label: 'Crossing the RMV boundary' },
    { id: 'navigation', label: 'Boarding with a dog' },
    { id: 'small-pets', label: 'Cats and other pets' },
];

export default function PublicTransportFrankfurt() {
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
            <ArticleHeader eyebrow="Frankfurt transport" title={title} review="Sources checked 1 January 2027"
                lead="Your dog travels free on Frankfurt’s regular RMV trains, trams and buses. Keep your dog on a lead. The Knut night shuttle doesn’t take pet dogs on a lead." />
            <ArticleCover
                image="frankfurt-dog-transport-pug-ticket-machine"
                alt="A black pug beside a ticket machine."
            />

            <TableOfContents items={sections} />
            <div className="prose">
                <h2 id="ticket-rules">Which ticket do I need?</h2>
                <p>Buy the RMV ticket that covers your trip. There is no separate dog fare, whether you are taking the tram to your vet or the S-Bahn across town. <a href="https://www.rmv.de/c/de/tickets/regeln/tarifinformationen/befoerderung-von-sachen-und-tieren">RMV’s rules for animals</a></p>

                <h2 id="knut">Can I take my dog on the Knut night shuttle?</h2>
                <p>If you’re heading home to northern Frankfurt or Bad Vilbel with a pet dog on a lead, choose a regular bus or train. Adding a muzzle won’t make your dog eligible for Knut.</p>
                <p>Knut allows guide dogs and other necessary assistance animals. A small pet can also travel in a suitable carrier if it fits in the footwell without taking up a seat.</p>
                <p><a href="https://www.rmv.de/c/de/start/frankfurt/mobilitaet-vor-ort/verkehrsmittel/knut-on-demand-shuttle">Knut service area and pet FAQ</a> · <a href="https://www.rmv.de/c/de/tickets/regeln/befoerderungsbedingungen-tarifbestimmungen/on-demand-verkehre-befoerderung-und-tarif">RMV shuttle rules, section 9</a></p>

                <h2 id="leash-muzzle">When does my dog need a muzzle?</h2>
                <p>The person holding the lead must be able to control the dog. The muzzle rule applies when the dog could put another passenger at risk. Guide dogs accompanying blind passengers are always admitted. <a href="https://www.rmv.de/c/de/tickets/regeln/befoerderungsbedingungen-tarifbestimmungen/gemeinsame-befoerderungsbedingungen">RMV passenger conditions, section 11</a></p>

                <h2 id="deutschland-ticket">What if I have a Deutschlandticket?</h2>
                <p>Your dog still rides free within the RMV area. If the trip continues into another transport network, check that network’s dog fare before you leave. The ticket in your wallet stays the same, but the rule for your dog can change. <a href="https://www.rmv.de/c/de/service/infos/faq-haeufig-gestellte-fragen/faq-deutschland-ticket">RMV’s Deutschlandticket FAQ</a></p>

                <h2 id="navigation">Boarding with a dog or carrier</h2>
                <p>Leave room at the doors and keep your dog on the floor beside you. If the carriage is too crowded to do that safely, staff can decide where your dog can travel or whether you can board.</p>

                <h2 id="small-pets">Taking a cat or another small pet to the vet</h2>
                <p>Bring a suitable carrier and keep it off the passenger seats. Animals admitted under the RMV rules travel free. <a href="https://www.rmv.de/c/de/tickets/regeln/befoerderungsbedingungen-tarifbestimmungen/tarifbestimmungen">RMV fare conditions</a></p>
                <p><Link to="/vets/frankfurt">Find a vet in Frankfurt</Link>. For paperwork before an international move, see our <Link to="/blog/moving-to-germany-with-pet">guide to moving to Germany with a pet</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
