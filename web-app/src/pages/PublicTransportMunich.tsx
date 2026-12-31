/* @guide
{
    "url": "/blog/public-transport-with-dogs-munich",
    "title": "Dogs on Munich Public Transport",
    "emoji": "🥨",
    "category": "Transport",
    "desc": "Taking two dogs on the U-Bahn? See what the second dog costs and what changes on a regional train or MVV FLEX.",
    "topics": ["dog", "transport", "legal", "munich"],
    "order": 28
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Dogs on Munich Public Transport: MVV Tickets and Rules';
const DESCRIPTION = 'Taking two dogs on the Munich U-Bahn? Check the MVV child fare for a second dog, the regional train muzzle rule and the exceptions on MVV FLEX.';
const URL = 'https://englishspeakinggermany.online/blog/public-transport-with-dogs-munich';
const MVV_RULES_URL = 'https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/all-about-tickets/tariff-structure/carry-on-baggage-rules/';
const MVV_CONDITIONS_URL = 'https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/all-about-tickets/tariff-structure/conditions-of-carriage-and-fare-rules/';
const MVV_TARIFF = 'https://www.mvv-muenchen.de/fileadmin/mediapool/downloads/tickets/tarif/261126_MVV-Gemeinschaftstarif_2027_Bek_1_Neuausgabe.pdf';
const MVV_FLEX_URL = 'https://www.mvv-muenchen.de/en/vernetzte-mobilitaet/on-demand-services-ods/flex-line-1/';
const DB_DOG_RULES_URL = 'https://www.bahn.de/angebot/zusatzticket/hund';
const DB_DEUTSCHLANDTICKET_URL = 'https://int.bahn.de/en/faq/deutschlandticket-dogs';
const MUNICH_DANGEROUS_DOGS_URL = 'https://stadt.muenchen.de/service/en-GB/info/hauptabteilung-i-sicherheit-und-ordnung-pravention/10423889/';

const tableOfContents = [
    { id: 'ticket-rules', label: 'Does Your Dog Need a Ticket?' },
    { id: 'leash-muzzle', label: 'Leash, Muzzle and Exclusions' },
    { id: 'transport-types', label: 'U-Bahn, S-Bahn, Tram and Bus' },
    { id: 'deutschlandticket', label: 'Deutschlandticket and Travel Beyond MVV' },
    { id: 'flex', label: 'MVV FLEX Exception' },
    { id: 'checklist', label: 'Before You Travel' },
    { id: 'faq', label: 'Frequently Asked Questions' },
];

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Do dogs need a ticket on Munich public transport?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'One dog travels free when the accompanying passenger has a valid MVV ticket or Deutschlandticket. For a second dog on a lead, pay the child fare. Small dogs in suitable carriers travel free.',
            },
        },
        {
            '@type': 'Question',
            name: 'Does my dog need a muzzle on Munich public transport?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'On the U-Bahn, trams and regular buses, use a muzzle if your dog could endanger other passengers. On a regional train covered by MVV, a pet dog outside a suitable carrier needs a short lead and a muzzle even if it is calm.',
            },
        },
        {
            '@type': 'Question',
            name: 'Does the Deutschlandticket include a dog in Munich?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Within the MVV fare area, one dog may travel free with a valid Deutschlandticket. Outside MVV, the local transport association or train operator sets the dog rule, and the Deutschlandticket does not automatically cover a dog that requires a fare.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can dogs use MVV FLEX?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Dogs are generally not permitted on MVV FLEX. The official exceptions are guide dogs, assistance dogs and dogs carried in a suitable carrier. State the requirement when booking.',
            },
        },
    ],
};

const articleSchema = generateArticleSchema(
    TITLE,
    DESCRIPTION,
    URL,
    '2025-01-01',
    '2027-01-01',
);

export default function PublicTransportMunich() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={URL} />
                <link rel="canonical" href={URL} />
                <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
                <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
            </Helmet>

            <ArticleLayout sourcesId="sources">
                        <span className="text-accent-ink font-bold tracking-wider text-sm uppercase">Expat Guide</span>
                        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-6 leading-tight">
                            {TITLE}
                        </h1>
                        <p className="text-sm font-semibold text-primary/70 mb-8">
                            Official rules reviewed 1 January 2027
                        </p>

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <p className="guide-note text-xl">
                                Two dogs on the U-Bahn? If both are pets on leads, your valid MVV ticket covers one. A child single for the second costs €2.10. On MVV regional trains, pet dogs outside carriers need a muzzle. Guide dogs and disability assistance dogs travel free and are exempt from the muzzle rule.
                            </p>

                            <ArticleCover
                                image="munich-dog-transport-dachshund-tram"
                                alt="A dachshund beside a blue-and-cream tram."
                            />

                            <TableOfContents className="not-prose" items={tableOfContents} />

                            <h2 id="ticket-rules" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Does Your Dog Need an MVV Ticket?
                            </h2>
                            <p>
                                One dog travels free when you have a valid MVV ticket or Deutschlandticket within the MVV fare area. If two people each have a ticket, each can take one dog free.
                            </p>
                            <p>
                                Each additional dog on a lead needs a child ticket. The price is the same across all MVV zones. If you already use a strip ticket, validate one strip per extra dog. That works out at €1.95 on a digital <span lang="de">Streifenkarte</span> or €2.10 on paper.
                            </p>

                            <div className="overflow-x-auto not-prose my-6">
                                <table className="w-full text-left border-collapse guide-table">
                                    <thead>
                                        <tr className="bg-primary/5">
                                            <th className="p-4 border border-primary/10" scope="col">Who travels</th>
                                            <th className="p-4 border border-primary/10" scope="col">Dog fare</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm text-primary/80">
                                        <tr>
                                            <td className="p-4 border border-primary/10 font-semibold">First dog</td>
                                            <td className="p-4 border border-primary/10">Free with your MVV ticket or Deutschlandticket</td>
                                        </tr>
                                        <tr>
                                            <td className="p-4 border border-primary/10 font-semibold">Each extra dog on a lead</td>
                                            <td className="p-4 border border-primary/10">Child single, €2.10</td>
                                        </tr>
                                        <tr>
                                            <td className="p-4 border border-primary/10 font-semibold">Small dog in a suitable basket or bag</td>
                                            <td className="p-4 border border-primary/10">No additional dog ticket required</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p className="guide-entry not-prose text-sm text-primary/80">
                                <a href={`${MVV_TARIFF}#page=66`} target="_blank" rel="noopener noreferrer" className="text-accent-ink font-bold hover:underline">
                                    MVV child fares for 2027 (PDF)
                                </a>{' · '}
                                <a href={MVV_RULES_URL} target="_blank" rel="noopener noreferrer" className="text-accent-ink font-bold hover:underline">
                                    Read the official MVV rule
                                </a>
                            </p>

                            <h2 id="leash-muzzle" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Leash, Muzzle and Exclusions
                            </h2>
                            <p>
                                Dogs must be kept on a lead on MVV vehicles and in S-Bahn and U-Bahn stations. On the U-Bahn, trams and regular buses, keep a dog outside a suitable carrier on a short lead. Use a muzzle if there is a risk to passengers.
                            </p>
                            <p>
                                MVV excludes dogs classified as dangerous from its vehicles. If your dog may fall under Bavaria's fighting-dog categories, check the official Munich classification before travelling.
                            </p>
                            <p className="guide-caution not-prose text-sm text-amber-950">
                                <strong>Changing to a regional train?</strong> On an MVV regional train, a pet dog outside a suitable carrier must wear a muzzle and stay on a short lead. Guide dogs and disability assistance dogs are exempt from the muzzle rule.
                            </p>
                            <p>
                                <a href={`${MVV_TARIFF}#page=21`} target="_blank" rel="noopener noreferrer" className="text-accent-ink font-bold hover:underline">
                                    MVV animal carriage rules, section 12 (PDF)
                                </a>{' · '}
                                <a href={MUNICH_DANGEROUS_DOGS_URL} target="_blank" rel="noopener noreferrer" className="text-accent-ink font-bold hover:underline">
                                    Munich's official dangerous-dog categories
                                </a>
                            </p>

                            <h2 id="transport-types" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                U-Bahn, S-Bahn, Tram and Bus
                            </h2>
                            <p>
                                For a U-Bahn to S-Bahn connection within MVV, you only need to work out the dog fare once. Keep your dog close when changing platforms and off the seats on board.
                            </p>
                            <p>
                                Check the train type in your route planner. If it says RE (Regional-Express) or RB (Regionalbahn), have the muzzle on before boarding with a dog on a lead.
                            </p>
                            <p>
                                <a href={MVV_CONDITIONS_URL} target="_blank" rel="noopener noreferrer" className="text-accent-ink font-bold hover:underline">
                                    Read the binding MVV conditions
                                </a>
                            </p>

                            <h2 id="deutschlandticket" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Deutschlandticket and Travel Beyond MVV
                            </h2>
                            <p>
                                Within the MVV fare area, one dog travels free with a valid Deutschlandticket. This local exception applies even if the Deutschlandticket was purchased from a provider outside the MVV network.
                            </p>
                            <p>
                                Do not assume that rule follows you beyond MVV. Deutsche Bahn states that the Deutschlandticket does not automatically include a dog that is subject to a fare. The relevant regional tariff or train operator decides what ticket the dog needs.
                            </p>
                            <p>
                                On DB trains, small dogs and other small pets up to the size of a domestic cat can travel free in a suitable closed carrier. Larger dogs generally need a dog ticket and must be leashed and muzzled. Check the specific connection because regional offers and other operators can differ.
                            </p>
                            <div className="not-prose flex flex-col sm:flex-row gap-3 my-6">
                                <a href={DB_DEUTSCHLANDTICKET_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action min-h-11 inline-flex items-center justify-center px-5 py-3 font-bold transition-colors">
                                    Deutschlandticket dog limits
                                </a>
                                <a href={DB_DOG_RULES_URL} target="_blank" rel="noopener noreferrer" className="guide-secondary-action min-h-11 inline-flex items-center justify-center px-5 py-3 font-bold transition-colors">
                                    Check DB dog ticket and carrier rules
                                </a>
                            </div>

                            <h2 id="flex" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                MVV FLEX Is an Exception
                            </h2>
                            <p>
                                MVV FLEX is an on-demand minibus service, not an ordinary bus. On MVV FLEX, dogs are generally not permitted. The official exceptions are guide dogs, assistance dogs and dogs carried in a suitable carrier. State the requirement when booking so an appropriate vehicle can be assigned.
                            </p>
                            <p>
                                <a href={MVV_FLEX_URL} target="_blank" rel="noopener noreferrer" className="text-accent-ink font-bold hover:underline">
                                    Read the MVV FLEX rules
                                </a>
                            </p>

                            <h2 id="checklist" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Before You Travel
                            </h2>
                            <ul className="space-y-2">
                                <li>Each ticket holder can take one dog free. Count any extra dogs on leads before buying tickets.</li>
                                <li>Use a secure lead and bring a properly fitted muzzle.</li>
                                <li>Check whether the whole journey stays inside the MVV fare area.</li>
                                <li>Review the operator's rules before using regional, long-distance or on-demand services.</li>
                                <li><Link to="/blog/german-dog-etiquette-rules#phrases" className="font-bold text-accent-ink underline">German phrases for asking other dog owners for space</Link></li>
                            </ul>

                            <h2 id="faq" className="text-2xl font-bold text-primary mt-12 mb-6 scroll-mt-24">
                                Frequently Asked Questions
                            </h2>
                            <div className="space-y-4 not-prose">
                                {faqSchema.mainEntity.map((item) => (
                                    <details key={item.name} className="guide-faq group">
                                        <summary className="font-bold text-primary cursor-pointer list-none flex justify-between items-center gap-4">
                                            {item.name}
                                            <span className="text-accent group-open:rotate-45 transition-transform shrink-0">+</span>
                                        </summary>
                                        <p className="text-primary/80 text-sm mt-3 leading-relaxed">{item.acceptedAnswer.text}</p>
                                    </details>
                                ))}
                            </div>

                            <section className="guide-emphasis not-prose text-secondary my-14">
                                <h2 className="text-3xl font-bold text-accent mt-0 mb-4">Need veterinary care in Munich?</h2>
                                <p className="text-lg leading-relaxed mb-6">
                                    Browse local practices and their English-language evidence, then confirm language availability when booking.
                                </p>
                                <Link
                                    to="/vets/munich"
                                    aria-label="English-speaking vets in Munich"
                                    className="guide-action min-h-11 inline-flex items-center justify-center px-6 py-3 font-bold transition-colors"
                                >
                                    Browse Munich vets
                                </Link>
                            </section>

                            <section className="text-sm text-primary/70 mt-12 not-prose">
                                <h2 id="sources" className="font-bold text-primary mb-4 text-lg">Official sources</h2>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><a href={MVV_RULES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink underline">Official MVV dog carriage rules</a></li>
                                    <li><a href={MVV_CONDITIONS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink underline">Official MVV fare conditions</a></li>
                                    <li><a href={MVV_FLEX_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink underline">Official MVV FLEX dog rules</a></li>
                                    <li><a href={DB_DOG_RULES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink underline">Deutsche Bahn dog travel rules</a></li>
                                    <li><a href={MUNICH_DANGEROUS_DOGS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink underline">Munich's official dangerous-dog categories</a></li>
                                </ul>
                            </section>
                        </div>
            </ArticleLayout>
        </div>
    );
}
