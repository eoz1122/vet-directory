/* @guide
{
    "url": "/blog/hundesteuer-dog-tax-germany",
    "title": "How to register for dog tax (Hundesteuer) in Germany",
    "emoji": "💶",
    "category": "Bureaucracy",
    "desc": "Find the registration form, deadline and annual dog tax for Berlin, Hamburg, Munich, Frankfurt or Cologne.",
    "topics": ["dog", "legal", "registration", "costs"],
    "relatedTopics": ["registration", "legal", "dog", "new-pet"],
    "order": 26
}
*/
import { guideTitleFor } from '../content/guideCatalog';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { trackAffiliateClick } from '../utils/analytics';
import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const description = 'Find your city’s dog tax form, deadline and annual rate. Check when a Hunderegister entry covers the tax and when you need a separate permit.';
const url = 'https://englishspeakinggermany.online/blog/hundesteuer-dog-tax-germany';
const title = guideTitleFor(url);
const berlinTax = 'https://www.berlin.de/sen/finanzen/steuern/informationen-fuer-steuerzahler-/faq-steuern/artikel.8848.php';

export default function DogTaxGermany() {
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
                <ArticleHeader eyebrow="City forms and deadlines" title={title}
                    lead="If you’ve moved with your dog or just brought one home, start with the city where you keep the dog. In Berlin, enter your dog in the city register immediately. Hamburg also uses a dog register and gives most owners two weeks. In Munich and Frankfurt, go to the city tax office within two weeks. Cologne gives you four weeks. For a puppy, check the age rule under your city below."
                    review="City registration rules and annual rates checked 6 December 2026" />
                <div id="costs">
                    <ArticleCover
                        image="dog-tax-pinscher-tag"
                        alt="A black-and-tan miniature pinscher beside a brass dog tag with a paw print."
                    />

                    <TableOfContents items={[
                        { id: 'berlin', label: 'Berlin' }, { id: 'hamburg', label: 'Hamburg' },
                        { id: 'munich', label: 'Munich' }, { id: 'frankfurt', label: 'Frankfurt' },
                        { id: 'cologne', label: 'Cologne' }, { id: 'how-to', label: 'Other towns and missed deadlines' },
                    ]} />
                </div>
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <section aria-labelledby="berlin">
                        <h2 id="berlin">Berlin</h2>
                        <p><a href="https://service.berlin.de/dienstleistung/330785/">Register your dog in Berlin’s Hunderegister</a> immediately when you start keeping the dog in Berlin permanently. Have the microchip number ready. The register sends the details to the tax office. If you filed with the tax office first, you still need the register entry.</p>
                        <p><strong>€120 a year for the first dog, €180 for each additional dog.</strong> The tax deadline is one month after getting the dog or moving to Berlin. For a puppy under three months old at that point, the tax filing is due within its first four months of life. The earlier register deadline still applies. If you adopted from a shelter, you can ask the tax office for a five-year exemption. <a href={berlinTax}>Berlin tax office deadlines, rates and exemptions</a></p>
                    </section>
                    <section aria-labelledby="hamburg">
                        <h2 id="hamburg">Hamburg</h2>
                        <p><a href="https://www.hamburg.de/service/info/11259728/n0/">Register your dog in Hamburg’s Hunderegister</a> within two weeks of taking it in or bringing it to Hamburg. For a puppy, register by the time it turns three months old. Have the microchip number and proof of dog liability insurance ready.</p>
                        <p><strong>€90 a year per dog</strong>, or €600 for a dog classified as dangerous. Registering here also covers the tax filing. A tax return filed directly with the tax office leaves the register entry outstanding. Apply to the tax office separately for any reduction. <a href="https://www.hamburg.de/service/info/111153102/n0/">Hamburg tax rates and filing rules</a></p>
                    </section>
                    <section aria-labelledby="munich">
                        <h2 id="munich">Munich</h2>
                        <p><a href="https://stadt.muenchen.de/service/en-GB/info/ska-42-grund-zweitwohnungs-hundesteuer/10413168/">Register your dog with Munich’s city treasury</a> within two weeks of taking it in or moving to Munich with it. If your own dog has a litter and you keep a puppy, the two weeks start when it turns four months old. <a href="https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/985.pdf#page=4">Munich bylaw, section 10 (PDF)</a></p>
                        <p><strong>€100 a year per dog.</strong> For an ordinary household dog, use the tax form and choose an existing chip or a city tax tag for identification. If you choose the tag, your dog must wear it visibly outside your home or property. Munich charges €800 for a dog classed as a <em lang="de">Kampfhund</em> or presumed to be one without a <em lang="de">Negativzeugnis</em> (clearance certificate). Check the city’s permit requirements before taking in such a dog.</p>
                    </section>
                    <section aria-labelledby="frankfurt">
                        <h2 id="frankfurt">Frankfurt</h2>
                        <p><a href="https://verwaltung-online.frankfurt.de/civ.public/start.html?cc_key=AnmeldungHund&amp;mode=cc&amp;oe=00.00.F.02.21.03.03.01">Register your dog with Frankfurt’s Kassen- und Steueramt</a> using the city’s <em lang="de">Anmeldung eines Hundes</em> form. The deadline is two weeks after taking the dog into your household. If you keep a puppy from your own dog’s litter, file within two weeks after it turns three months old.</p>
                        <p><strong>€102 a year per dog.</strong> The tax office issues the tag. For a dangerous dog, you must also apply to the <em lang="de">Ordnungsamt</em> (public order office) for permission before acquiring it. The rate for a dog classified as permanently dangerous is €900, reduced to €225 with proof of a qualifying examination. <a href="https://frankfurt.de/service-und-rathaus/verwaltung/aemter-und-institutionen/kassen--und-steueramt/kommunale-steuern-gebuehren-und-beitraege/hundesteuer">Frankfurt registration and permit instructions</a> · <a href="https://frankfurt.de/-/media/frankfurtde/service-und-rathaus/verwaltung/aemter-und-institutionen/rechtsamt/pdf/satzungen/satzung-hundesteuer-ab-dem-01_04_2026.pdf">Frankfurt tax bylaw, sections 5 and 6 (PDF)</a></p>
                    </section>
                    <section aria-labelledby="cologne">
                        <h2 id="cologne">Cologne</h2>
                        <p><a href="https://www.stadt-koeln.de/service/produkt/anmeldung-eines-hundes">Register your dog with Cologne’s Steueramt</a> within four weeks of taking it in or moving to Cologne with it. If you keep a puppy from your own dog’s litter, file within four weeks after it turns six months old. <strong>€174 a year per dog.</strong> <a href="https://www.stadt-koeln.de/mediaasset/content/satzungen/hundesteuersatzung_20251217.pdf">Cologne tax bylaw, sections 3 and 8 (PDF)</a></p>
                        <p>If your dog will reach <strong>40 cm at the shoulder or 20 kg</strong> fully grown, you must also notify the public order office. Either threshold counts. You can make both filings through the city’s online form. Dangerous dogs and certain named breeds require a permit. <a href="https://www.stadt-koeln.de/service/produkte/00606/index.html">Cologne’s large-dog rule</a> · <a href="https://www.stadt-koeln.de/leben-in-koeln/klima-umwelt-tiere/tiere/wie-kann-ich-meinen-hund-oder-abmelden">Combined registration and permits</a></p>
                    </section>
                    <h2 id="how-to">What if I live elsewhere or missed the deadline?</h2>
                    <p>Search your town’s website for <em lang="de">Hundesteuer anmelden</em>. Have your address, the dog’s details and the date you took it in or moved ready. If that date has already passed, give the office the actual date and ask how to catch up. Keep the <em lang="de">Steuerbescheid</em> (tax notice) when it arrives. It tells you what to pay and when.</p>
                    <p>If a form or rate changes, <Link to="/contact">send us the correction</Link>. For the other paperwork after a move, see the <Link to="/blog/new-pet-checklist-germany">first 30 days checklist</Link> or the <Link to="/blog/eu-pet-passport-germany">EU pet passport guide</Link>.</p>
                    <h2 id="sources">Where can I check my city’s rules?</h2>
                    <p>For rates and exemptions, go to the municipal pages for <a href={berlinTax}>Berlin</a>, <a href="https://www.hamburg.de/service/info/111153102/n0/">Hamburg</a>, <a href="https://stadt.muenchen.de/service/info/ska-42-grund-zweitwohnungs-hundesteuer/1074315/">Munich</a>, <a href="https://frankfurt.de/service-und-rathaus/verwaltung/aemter-und-institutionen/kassen--und-steueramt/kommunale-steuern-gebuehren-und-beitraege/hundesteuer">Frankfurt</a> or <a href="https://www.stadt-koeln.de/artikel/06846/index.html">Cologne</a>.</p>
                    <h2 id="insurance">Which insurance does the form mean?</h2>
                    <p>If the form asks for <em lang="de">Hundehaftpflicht</em>, it means liability cover for harm your dog causes to someone else. A policy for your dog’s vet bills serves a different purpose. <Link to="/blog/dog-liability-insurance-germany">Dog liability insurance guide</Link></p>
                    <p className="text-sm">For vet bills, <a href="https://feather-insurance.com/pet-health-insurance?utm_source=EnglishSpeakingVets" rel="noopener noreferrer sponsored" target="_blank" onClick={() => trackAffiliateClick('Feather', 'DogTax_Page')}>Feather pet health insurance</a> is an affiliate link. We may earn a commission if you sign up, at no extra cost to you.</p>
                </div>
            </ArticleLayout>
        </div>
    );
}
