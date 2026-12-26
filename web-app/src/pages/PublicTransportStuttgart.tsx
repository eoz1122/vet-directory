/* @guide
{
    "url": "/blog/public-transport-with-dogs-stuttgart",
    "title": "Taking your dog on public transport in Stuttgart",
    "emoji": "🏎️",
    "category": "Transport",
    "desc": "Find the VVS dog fare in Stuttgart for a single journey, day ticket or Deutschlandticket, including the small-dog carrier exception.",
    "topics": [
        "dog",
        "transport",
        "legal",
        "stuttgart"
    ],
    "order": 29
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Taking your dog on public transport in Stuttgart';
const description = 'Find the VVS dog fare in Stuttgart for a single journey, day ticket or Deutschlandticket, including the small-dog carrier exception.';
const url = 'https://englishspeakinggermany.online/blog/public-transport-with-dogs-stuttgart';
const sections = [
    { id: 'ticket-rules', label: 'Which ticket to buy' },
    { id: 'ticket-prices', label: 'Single fares' },
    { id: 'deutschlandticket', label: 'Deutschlandticket' },
    { id: 'leash-muzzle', label: 'Leashes and muzzles' },
    { id: 'small-pets', label: 'Cats and small pets' },
    { id: 'practical-tips', label: 'Buying a ticket' },
    { id: 'summary-table', label: 'Day tickets and passes' },
    { id: 'faq', label: 'Other services' },
];

export default function PublicTransportStuttgart() {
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
                    {JSON.stringify(generateArticleSchema(title, description, url, '2025-01-01', '2026-12-04'))}
                </script>
            </Helmet>
            <ArticleHeader eyebrow="Stuttgart transport" title={title} review="Sources checked 4 December 2026"
                lead="On a single VVS journey in Stuttgart, buy a child fare for your dog. A small dog in a carrier travels free. If you have a Deutschlandticket or a VVS monthly pass, one dog travels with you for free within the area your pass covers." />
            <ArticleCover
                image="stuttgart-dog-transport-collie-rack-train"
                alt="A border collie beside a yellow rack railway car."
            />

            <TableOfContents items={sections} />
            <div className="prose">
                <h2 id="ticket-rules">Which ticket do I buy for one journey?</h2>
                <p>If your dog needs a ticket, look for <strong>EinzelTicket Kind</strong>, the child’s single ticket, for the zones you will cross. One section of a child’s four-trip ticket also covers one journey. VVS allows a small dog in a carrier to travel free. <a href="https://www.vvs.de/tickets-und-abos/mitnahmeregelung">VVS rules for travelling with a dog</a></p>

                <h2 id="ticket-prices">What does one zone cost?</h2>
                <p>For a one-zone journey, VVS lists the child’s single fare at €1.80 from a machine or €1.67 as a mobile ticket. For a longer journey, use the child fare for the number of zones on your route. <a href="https://www.vvs.de/tickets-und-abos/einzelticket">VVS single fares by zone and purchase method</a></p>

                <h2 id="deutschlandticket">Does my Deutschlandticket cover my dog?</h2>
                <p>It covers one dog within the VVS area. If you travel beyond the network, check the dog fare for the next part of your journey. <a href="https://www.vvs.de/tickets-und-abos/deutschland-ticket">VVS Deutschlandticket conditions</a></p>

                <h2 id="leash-muzzle">On the platform and on board</h2>
                <p>Keep your dog on a short leash and off the seats. VVS requires a muzzle for a dog that could endanger other passengers. Guide dogs travel free. For other assistance dogs, VVS lists a doctor’s certificate as proof of the need for accompaniment. <a href="https://www.vvs.de/service/befoerderungsbedingungen">VVS passenger conditions, section 12</a></p>

                <h2 id="small-pets">What about my cat or rabbit?</h2>
                <p>Take small animals in a suitable carrier. Keep it on your lap or at your feet so the seat and aisle stay clear.</p>

                <h2 id="practical-tips">Buying the ticket before a vet visit</h2>
                <p>You can buy the child fare in the VVS app or at a ticket machine. Check the return trip too. A single ticket covers one direction, even if the appointment is brief. <Link to="/vets/stuttgart">Find a vet in Stuttgart</Link>.</p>

                <h2 id="summary-table">What changes with a day ticket or pass?</h2>
                <div className="guide-table overflow-x-auto">
                    <table>
                        <caption>VVS dog fares by passenger ticket</caption>
                        <thead><tr><th scope="col">Your ticket or situation</th><th scope="col">Your dog’s fare</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">Single journey</th><td>Buy a child ticket for the zones you travel through.</td></tr>
                            <tr><th scope="row">Small dog in a carrier</th><td>Free.</td></tr>
                            <tr><th scope="row">Group day ticket</th><td>One dog can take the place of one person in the group.</td></tr>
                            <tr><th scope="row">Individual day ticket</th><td>A separate fare applies. You can buy a second individual day ticket for the dog.</td></tr>
                            <tr><th scope="row">Deutschlandticket or VVS season pass</th><td>One dog free within the pass’s VVS area.</td></tr>
                        </tbody>
                    </table>
                </div>

                <h2 id="faq">Can I use a VVS ticket on the Zacke?</h2>
                <p>Yes. VVS includes Stuttgart’s rack railway (the Zacke) and the cable car (Seilbahn) among the services covered by its tickets. Use the same dog fare you would use on a VVS bus or Stadtbahn.</p>
            </div>
        </ArticleLayout>
    );
}
