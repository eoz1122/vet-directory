/* @guide
{
    "url": "/blog/pet-vaccination-costs-germany",
    "title": "Dog and cat vaccinations in Germany",
    "emoji": "💉",
    "category": "Health",
    "desc": "Check the puppy or kitten schedule, when rabies protection counts for travel and which fees go into a vaccination visit.",
    "topics": ["health", "vet-care", "costs", "travel", "dog", "cat"],
    "relatedTopics": ["vet-care", "costs", "health", "new-pet"],
    "order": 40
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import EstimateQuestion from '../components/EstimateQuestion';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Dog and cat vaccinations in Germany';
const description = 'Find the German puppy and kitten vaccination schedules, rabies travel requirements and an itemised example of vaccination fees.';
const url = 'https://englishspeakinggermany.online/blog/pet-vaccination-costs-germany';
const guideline = 'https://www.tieraerzteverband.de/bpt/berufspolitik/leitlinien/dokumente/impfleitlinien/Impfleitlinie_Kleintiere_2025-01-06.pdf';
const faqs = [
    { question: 'What if I have missed a vaccination or have no records?', answer: 'Bring any dated records and vaccine labels you have. Tell the vet your pet’s age, where it has lived and whether you plan to travel. The catch-up schedule depends on the vaccine and the documented doses.' },
    { question: 'Does an adult pet need every vaccine each year?', answer: 'Each component has its own interval. Ask the practice to write the next due date for each one in the vaccination record, especially the expiry date of rabies protection if you travel.' },
];

export default function VaccinationCostsGermany() {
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
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(title, description, url, '2026-07-11', '2026-12-31'))}</script>
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org', '@type': 'FAQPage',
                    mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
                })}</script>
            </Helmet>
            <ArticleHeader eyebrow="Health and prevention" title={title} review="Fees checked 31 December 2026 · Vaccination guidance checked 4 December 2026"
                lead="At the basic rate, an examination and one injection cost €35.12 before VAT. The vaccine costs extra. Bring your pet’s vaccination record so the vet can check how many visits you’ll need." />
            <ArticleCover
                image="pet-vaccination-kitten-record"
                alt="A grey kitten leaning on an open vaccination record with a coral vaccine sticker."
            />

            <TableOfContents items={[
                { id: 'costs', label: 'What the visit costs' },
                { id: 'who-decides', label: 'Reading the record' }, { id: 'dog-schedule', label: 'Puppies and adult dogs' },
                { id: 'cat-schedule', label: 'Kittens and adult cats' }, { id: 'rabies', label: 'Rabies and travel' },
                { id: 'faq', label: 'Missed doses and boosters' },
            ]} />
            <div className="prose">
                <h2 id="costs">What a vaccination visit costs</h2>
                <p>The German veterinary fee schedule (GOT) lists a fee for each service. For example, a general examination with advice for a dog or cat (item 16) is €23.62 at the basic rate. One injection under the skin (item 221) is €11.50. Together those two services come to <strong>€35.12 before VAT</strong> at the basic rate, or €70.24 at twice that rate.</p>
                <p>The vaccine, materials and any identification or documentation fees are additional to that subtotal. A vaccination certificate (item 87) has a basic fee of €6.16. Routine service fees generally use one to three times the basic rate.</p>
                <p><a href="https://www.gesetze-im-internet.de/got_2022/anlage.html">Official GOT fee items</a> · <a href="https://www.gesetze-im-internet.de/got_2022/BJNR140100022.html">Billing rules, sections 1, 2 and 7</a></p>
                <EstimateQuestion
                    german="Gilt der Preis für einen Termin oder für die ganze Impfserie? Sind Impfstoff und Mehrwertsteuer enthalten?"
                    english="Does the price cover one visit or the full course? Does it include the vaccine and VAT?"
                />
                <p>For a puppy or kitten, ask the practice to price each visit in the series. Mention any travel plans when you call. If you have <Link to="/blog/pet-insurance-germany">pet insurance</Link>, check your policy’s preventive-care allowance before budgeting for a series of visits.</p>

                <h2 id="who-decides">What to look for in the vaccination record</h2>
                <p>The <em>Impfpass</em> records the vaccines your pet has received. Germany’s Standing Committee on Veterinary Vaccination (StIKo Vet) identifies core protection for each species. Your vet uses the dates and products in the record, your pet’s health and its contact with other animals to decide what is due. <a href={guideline}>StIKo Vet small-animal guideline, sixth edition, January 2025 (German PDF)</a></p>

                <h2 id="dog-schedule">Puppies and adult dogs</h2>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Core puppy vaccinations by age</caption>
                    <thead><tr><th scope="col">Age</th><th scope="col">Protection in the standard course</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">8 weeks</th><td>Distemper, parvovirus and leptospirosis</td></tr>
                        <tr><th scope="row">12 weeks</th><td>Distemper, parvovirus and leptospirosis</td></tr>
                        <tr><th scope="row">16 weeks</th><td>Distemper and parvovirus</td></tr>
                        <tr><th scope="row">15 months</th><td>Distemper, parvovirus and leptospirosis</td></tr>
                    </tbody>
                </table></div>
                <p>After the primary course, leptospirosis protection is boosted annually. For distemper and parvovirus, the product information gives intervals of one to three years. You may see hepatitis (HCC) on a combination vaccine label. StIKo Vet classifies HCC as non-core, so ask whether it makes sense for your dog. <a href={guideline + '#page=8'}>Dog schedule and booster guidance, pp. 8–12</a></p>
                <p>If your dog boards in kennels or travels with you, mention that when you book. You can also ask about <Link to="/blog/tick-season-germany-pets">tick protection</Link> for the places you visit.</p>

                <h2 id="cat-schedule">Kittens and adult cats</h2>
                <p>Look for <strong>RCP</strong> in your kitten’s record. It covers feline herpesvirus and calicivirus, two causes of cat flu (<em>Katzenschnupfen</em>), and feline panleukopenia (<em>Katzenseuche</em>).</p>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Core kitten vaccinations by age</caption>
                    <thead><tr><th scope="col">Age</th><th scope="col">Protection in the standard course</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">8 weeks</th><td>RCP</td></tr>
                        <tr><th scope="row">12 weeks</th><td>RCP</td></tr>
                        <tr><th scope="row">16 weeks</th><td>RCP</td></tr>
                        <tr><th scope="row">15 months</th><td>RCP</td></tr>
                    </tbody>
                </table></div>
                <p>After the primary course, the guideline gives booster intervals of up to three years. The product and the cat’s exposure matter. If your cat meets unfamiliar cats outdoors, ask about feline leukaemia virus (FeLV) and whether testing and vaccination are appropriate. <a href={guideline + '#page=13'}>Cat schedule, boosters and FeLV guidance, pp. 13–17</a></p>

                <h2 id="rabies">Before you book cross-border travel</h2>
                <p>StIKo Vet classifies rabies as non-core for dogs and cats living in Germany. For a private trip between EU countries, the usual requirements are an EU pet passport, identification and valid rabies protection. Check the rules for the destination, transit and return journey. <a href="https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm">EU pet travel rules by route</a></p>
                <ol>
                    <li>Have the vet read or implant the microchip before giving the travel vaccination and record both in the passport. They can do this at the same appointment. A clearly readable tattoo applied before 3 July 2011 can also qualify.</li>
                    <li>For a first rabies vaccination, the animal must be at least 12 weeks old. Allow at least 21 days after completion of the primary course and check the recorded valid-from date. Germany does not accept the young-animal exemption. For entry into Germany, the earliest age is normally 15 weeks.</li>
                    <li>Book the booster within the previous vaccination’s validity period to keep travel protection continuous. If it has expired, the new dose counts as a primary vaccination for travel and the waiting period starts again.</li>
                </ol>
                <p><a href="https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/young-animals_en">Young-animal entry rules by country</a> · <Link to="/blog/eu-pet-passport-germany">Pet passport guide</Link></p>

                <h3>Entering or returning from outside the EU</h3>
                <p>Check whether your departure country is on the EU list exempt from the rabies antibody blood test. For a pet starting its rabies course in a country where the test is required for entry, the vet takes the sample at least 30 days after the primary vaccination. With a satisfactory result, at least 90 days must have passed from sampling before the animal health certificate can be issued.</p>
                <p>If your pet normally lives in the EU, have the vet record a satisfactory test result in the passport before it leaves the EU. For a pet that meets this condition and stays up to date with boosters, the 90-day wait does not apply on return. Check which passport or certificate is accepted for your route. <a href="https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/bringing-pet-eu-non-eu-country_en">European Commission rules for bringing a pet into the EU</a></p>

                <h2 id="faq">Missed doses and boosters</h2>
                {faqs.map(({ question, answer }) => <details className="guide-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
                <p><Link to="/">Find a vet to review your pet’s vaccination record</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
