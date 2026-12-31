/* @guide
{
    "url": "/blog/public-transport-with-dogs-berlin",
    "title": "Does my dog need a ticket on Berlin public transport?",
    "emoji": "🚇",
    "category": "Transport",
    "desc": "Check when your dog travels free, which reduced ticket to buy and where the Deutschlandticket covers a dog.",
    "topics": ["dog", "transport", "legal", "berlin"],
    "order": 30
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import AffiliateCallout from '../components/AffiliateCallout';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { generateArticleSchema } from '../utils/schema';

const title = 'Does my dog need a ticket on Berlin public transport?';
const description = 'Check when your dog travels free, which reduced ticket to buy and where the Deutschlandticket covers a dog.';
const url = 'https://englishspeakinggermany.online/blog/public-transport-with-dogs-berlin';

export default function PublicTransportBerlin() {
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
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(title, description, url, '2025-01-01', '2026-12-31'))}</script>
            </Helmet>
            <ArticleHeader eyebrow="Berlin transport" title={title} review="BVG and VBB fares checked 31 December 2026"
                lead="A small dog in a closed carrier travels free. If your dog is outside a carrier and you use a single ticket, buy your dog a reduced-fare ticket. A Berlin 24-hour ticket or a Deutschlandticket covers one dog on your Berlin journey." />
            <ArticleCover
                image="berlin-dog-transport-ticket"
                alt="A Dalmatian peeks over a paper rail ticket."
            />

            <TableOfContents items={[
                { id: 'ticket-rules', label: 'Dog fares and day tickets' },
                { id: 'park-trip', label: 'A return trip to Tempelhofer Feld' },
                { id: 'deutschland-ticket', label: 'Travelling beyond Berlin' },
                { id: 'muzzle-leash', label: 'Carriers, leashes and muzzles' },
                { id: 'navigation', label: 'Buying and validating a ticket' },
                { id: 'etiquette', label: 'At the station and on board' },
            ]} />
            <div className="prose">
                <h2 id="ticket-rules">Which ticket should I buy?</h2>
                <p>At the ticket machine, choose <em lang="de">ermäßigt</em> (reduced fare) for a dog outside a carrier. Match the ticket to the journey. For example, if you and your dog travel from central Berlin to Potsdam on single tickets, you each need Berlin ABC. Yours is the passenger ticket and the dog’s is the reduced ticket.</p>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Berlin single-trip fares for a dog outside a carrier</caption>
                    <thead><tr><th scope="col">Journey</th><th scope="col">Dog fare</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">Berlin AB single</th><td>€2.50</td></tr>
                        <tr><th scope="row">Berlin ABC single</th><td>€3.50 through 31 December 2026, €3.60 from 1 January 2027</td></tr>
                        <tr><th scope="row">Short trip (<em lang="de">Kurzstrecke</em>)</th><td>€2.10</td></tr>
                    </tbody>
                </table></div>
                <p>The AB and ABC singles allow changes for up to 120 minutes in one direction. A short trip covers up to three stops on the U-Bahn or S-Bahn. You can change trains within those three stops without breaking your journey. On a bus or tram, you can ride up to six stops without changing. <a href="https://www.bvg.de/en/subscriptions-and-tickets/all-tickets/single-tickets/single-ticket">BVG single-ticket fares</a> · <a href="https://www.bvg.de/en/subscriptions-and-tickets/all-tickets/single-tickets/short-trip-ticket">Short-trip conditions</a> · <a href="https://www.bvg.de/en/subscriptions-and-tickets/tariff-zones-and-information">Berlin fare zones</a></p>
                <p><strong>Already have a pass?</strong> Berlin 24-hour tickets (including the small-group ticket), 7-day tickets and monthly tickets include one dog in their fare area. A group shares its one-dog allowance. Buy a reduced ticket for each additional dog outside a carrier. With an ordinary single or four-trip ticket, you pay for the first dog outside a carrier too. <a href="https://www.bvg.de/en/tourists/tickets">Which BVG tickets include a dog</a></p>

                <section aria-labelledby="park-trip">
                    <h2 id="park-trip">To Tempelhofer Feld and back</h2>
                    <p>From 1 January 2027, suppose one adult takes one dog outside a carrier to Tempelhofer Feld and back within 24 hours. Both journeys stay in Berlin AB, neither qualifies as a short trip and you have no pass.</p>
                    <p><strong>Two singles each.</strong> You pay €4.00 for yourself and €2.50 for your dog each way. That comes to <strong>€13.00</strong> in total. You need new tickets for the return even if you head home within 120 minutes.</p>
                    <p><strong>One Berlin AB 24-hour ticket.</strong> You pay <strong>€11.50</strong> and your dog travels with you on that ticket. You save €1.50. If your dog travels free in a closed carrier, the two adult singles cost just €8.00.</p>
                    <p><a href="https://www.vbb.de/tickets/einzelfahrausweise/einzelfahrausweis/">VBB single fares</a> · <a href="https://www.vbb.de/tickets/tagestickets/24-stunden-karte/">VBB 24-hour prices</a></p>
                    <p><Link to="/blog/best-dog-parks-berlin#kreuzberg-neukolln">Find the fenced runs at Tempelhofer Feld</Link> and check the entrance before you travel.</p>
                </section>

                <h2 id="deutschland-ticket">How far does the Deutschlandticket cover my dog?</h2>
                <p>You can take one dog free within the VBB area (Berlin and Brandenburg) on services covered by your Deutschlandticket. If you continue into another transport association, check its dog fare before boarding. The allowance can change along the route. <a href="https://www.bvg.de/en/deutschland-ticket/faq">BVG Deutschlandticket FAQ</a></p>

                <h2 id="muzzle-leash">Do I need a carrier or a muzzle?</h2>
                <p>For the free carrier option, BVG allows a harmless pet up to the size of a domestic cat in a secure, closed container you can carry as hand luggage. If your dog travels outside the carrier, even for a short ride, put its muzzle and leash on before boarding and keep them on throughout the journey. <a href="https://www.bvg.de/en/subscriptions-and-tickets/conditions-of-carriage">BVG rules for animals on board</a></p>
                <p>Guide dogs accompanying blind passengers and recognised assistance dogs travel free and are exempt from the ordinary pet muzzle rule. The tariff gives the identification requirements for assistance dogs and the separate entitlements for passengers with a disability pass. See Part A §12 and Part B §5.1.2 in the <a href="https://www.bvg.de/en/subscriptions-and-tickets/tariff-zones-and-information">VBB tariff available from BVG</a>.</p>

                <h2 id="navigation">Before boarding</h2>
                <p>If your paper ticket needs a stamp, validate it on the platform before boarding the U-Bahn or S-Bahn. On buses and trams, use the onboard validator. If your app ticket needs activation, activate it before you travel. Check the dog’s ticket as well as your own. <a href="https://www.bvg.de/en/tourists/tickets">BVG ticket validation instructions</a></p>

                <h2 id="etiquette">At the station and on board</h2>
                <p>If you need a lift (<em>Aufzug</em>), check the stations on your route before leaving. Keep your dog close as you board so the doors cannot close between you. Leave the aisle clear and keep your dog and its carrier off the seats.</p>
                <p>Need to ask another owner for space? <Link to="/blog/german-dog-etiquette-rules#phrases">German phrases for walking your dog</Link>.</p>
                <p>Going to an appointment? <Link to="/vets/berlin">Find a vet in Berlin</Link>. For a trip to Hamburg, check the <Link to="/blog/public-transport-with-dogs-hamburg">Hamburg dog transport rules</Link> for that leg.</p>
                <AffiliateCallout
                    ariaLabel="Sponsored Hund unterwegs transport option"
                    description="Hund unterwegs sells dog-walking and travel supplies. Check that the product suits your dog and the operator’s rules before ordering."
                    href={AFFILIATE_LINKS.hundUnterwegs.transportGuide}
                    linkLabel="Browse dog travel supplies"
                    provider="Hund unterwegs"
                    title="Dog travel supplies"
                    trackingLocation="HundUnterwegs_TransportGuide"
                />
            </div>
        </ArticleLayout>
    );
}
