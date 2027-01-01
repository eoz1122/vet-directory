/* @guide
{
    "url": "/blog/eu-pet-passport-germany",
    "title": "EU pet passport or health certificate for your next trip?",
    "emoji": "🛂",
    "category": "Bureaucracy",
    "desc": "Check whether your entry certificate covers your next trip, when to ask a German vet for a passport and what changes when you leave the EU.",
    "topics": ["moving", "travel", "legal", "vet-care", "dog", "cat"],
    "order": 25
}
*/
import { guideTitleFor } from '../content/guideCatalog';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const description = 'Travelling from Germany with a dog, cat or ferret? Check the entry date, rabies expiry and destination to see when your EU animal health certificate covers onward travel.';
const url = 'https://englishspeakinggermany.online/blog/eu-pet-passport-germany';
const title = guideTitleFor(url);
const entryRules = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/bringing-pet-eu-non-eu-country_en';
const onwardRules = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travelling-pet-within-eu_en';
const passportFaq = 'https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/faqs_en';
const germanPortal = 'https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99110021012000/herausgeber/RP-209009522/region/070000000000';

export default function EUPetPassport() {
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
                <ArticleHeader
                    eyebrow="Pet travel"
                    title={title}
                    lead="If you entered the EU with your dog, cat or ferret on the current EU animal health certificate, you can use it again for private trips together within the EU. It can cover up to six months from the first EU entry check. If the recorded rabies vaccination expires sooner, use that earlier date."
                    review="EU travel rules and German passport guidance checked 6 December 2026"
                />
                <p className="guide-note">Driving from Berlin to Prague? Take the checked certificate and its accompanying paperwork. If it covers your travel dates, crossing that border alone does not mean another certificate or vet appointment. <a href={onwardRules}>European Commission guidance on onward travel</a></p>
                <p>Still planning your move? Start with <Link to="/blog/moving-to-germany-with-pet">bringing your pet to Germany</Link>.</p>
                <ArticleCover
                    image="pet-passport-terrier"
                    alt="A terrier peeks out of a teal carrier with a pet passport in its pocket."
                />
                <TableOfContents items={[
                    { id: 'why-need-one', label: 'Find the dates on your certificate' },
                    { id: 'what-is-it', label: 'Decide when to get a passport' },
                    { id: 'how-to', label: 'Prepare for a German vet appointment' },
                    { id: 'tapeworm', label: 'Check the destination and return trip' },
                ]} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="why-need-one">Which date should I count from?</h2>
                    <ol>
                        <li><strong>For first entry into the EU,</strong> the usual window is ten days from official issue or endorsement to the document and identity checks at the designated entry point. Sea travel adds the length of the sea journey.</li>
                        <li><strong>Once inside the EU,</strong> find the date the entry authority checked your pet and papers. Count six months from that date on the current form, then look for the rabies vaccination’s “valid until” date. Use whichever comes first.</li>
                    </ol>
                    <p>For example, if the entry check was on 2 November and the rabies record expires on 15 January, the certificate can cover a December weekend in Prague. You cannot rely on that paperwork for a February trip. If the entry-check date is missing or illegible, ask the authority that checked your pet to confirm it. <a href={entryRules}>EU entry and validity rules</a></p>
                    <p><strong>Holding an older form?</strong> Look for “577/2013” on the certificate. The EU transition accepts that model if issued before 1 October 2026 and ends on 31 March 2027. If your copy gives a shorter period, ask the entry authority to confirm your last travel date before relying on it. The transition deadline itself does not extend an expired rabies vaccination. <a href="https://eur-lex.europa.eu/eli/reg_impl/2026/705/oj/eng">Certificate models and transition, Article 6</a></p>

                    <h2 id="what-is-it">When does it make sense to get an EU pet passport?</h2>
                    <p>If Germany is now your primary place of residence and your pet lives with you, an authorised vet can issue an <em lang="de">EU-Heimtierausweis</em>. It records the pet’s identification and rabies vaccination for future trips. Book ahead if you expect to travel after the certificate runs out. If you normally live outside the EU and are visiting Germany, a visit to a German practice does not by itself qualify you for an EU passport. <a href={passportFaq}>Commission guidance on residence and eligibility</a></p>

                    <h2 id="how-to">What should I ask the German vet?</h2>
                    <p>When booking, ask <span lang="de">“Stellen Sie EU-Heimtierausweise aus?”</span> (“Do you issue EU pet passports?”). Tell the practice your destination and dates. Bring your pet, the checked entry certificate, the chip number and the original rabies record. Ask what proof of residence or ID the practice needs and which records the vet can certify. <a href={germanPortal}>German passport appointment guidance</a></p>
                    <p>The vet checks that the chip matches the records. For travel, the pet must have been identified or had the chip read before the rabies vaccination, which can happen at the same appointment. After a primary course, allow at least 21 days and follow the recorded validity date. An on-time booster keeps protection continuous. A booster after a lapse starts a new primary waiting period. <a href={onwardRules}>EU vaccination requirements</a> · <Link to="/blog/pet-vaccination-costs-germany">Vaccination guide</Link></p>
                    <h3 id="cost">What will the appointment cost?</h3>
                    <p>Ask the practice for an estimate covering the booklet, the work to identify your pet and complete the record, and any vaccination needed. Tell them if your pet is already chipped and vaccinated so they can quote for your visit. <a href="https://www.gesetze-im-internet.de/got_2022/anlage.html">German veterinary fee schedule</a> · <Link to="/">Find a vet in Germany</Link></p>

                    <h2 id="tapeworm">Does the destination require anything else?</h2>
                    <p>For a dog travelling directly from Germany to Finland, Ireland, Malta, Northern Ireland or Norway, arrange the required tapeworm treatment with a vet 24 to 120 hours before scheduled entry. Ask the vet to enter the date and time in the travel document. Count back from arrival when booking. <a href={onwardRules}>EU dog treatment rules and route exceptions</a> · <a href="https://mattilsynet.no/dyr/kjaeledyr/reise-med-kjaeledyr/reise-til-norge-med-hund-fra-eu-eos">Norway’s rules for dogs arriving from the EU</a></p>
                    <h3 id="travel-back">What if we leave the EU and come back?</h3>
                    <p>The onward-travel period covers movement within the EU. Check both borders before leaving the EU. For a pet normally living with you in Germany, an EU passport can cover return from a short stay abroad if it already documents the required rabies vaccination and, where required, a rabies antibody test before departure. If you are relying on an entry certificate, check the paperwork for a fresh EU entry before setting off. <a href={passportFaq}>EU rules for returning after a short stay</a></p>
                    <p>For England, Scotland or Wales, follow the <a href="https://www.gov.uk/bring-pet-to-great-britain">Great Britain pet entry checklist</a>. For the United States, check the requirements for your species and destination state. The CDC has <a href="https://www.cdc.gov/importation/dogs/index.html">separate entry rules for dogs</a> and <a href="https://www.cdc.gov/importation/bringing-an-animal-into-the-us/index.html">guidance for other pets</a>.</p>
                    <h2 id="sources">Travel documents to check before booking</h2>
                    <p>Use the <a href={entryRules}>EU entry checklist</a> for the border crossing from outside the EU and the <a href={onwardRules}>within-EU checklist</a> for your next leg.</p>
                </div>
            </ArticleLayout>
        </div>
    );
}
