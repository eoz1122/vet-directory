/* @guide
{
    "url": "/blog/puppy-first-year-germany",
    "title": "Your puppy’s first year in Germany",
    "emoji": "🐶",
    "category": "New Pet",
    "desc": "Use your puppy’s vaccination record to plan the next visit, check local paperwork and work out your first-year costs.",
    "topics": ["new-pet", "dog", "registration", "health", "costs"],
    "order": 36
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { trackAffiliateClick } from '../utils/analytics';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Your puppy’s first year in Germany';
const description = 'Use your puppy’s vaccination record to plan the next visit, check local paperwork and work out your first-year costs.';
const url = 'https://englishspeakinggermany.online/blog/puppy-first-year-germany';
const faqs = [
    { question: 'What if the vaccination record is incomplete?', answer: 'Give the practice the puppy’s age, the dates you can document and any vaccine labels. The vet can plan the remaining doses for that puppy. Ask them to write down the next due date before you leave.' },
    { question: 'What should I ask a vet practice when budgeting?', answer: 'Ask how many visits are still due and what each estimate includes. Check the examination, vaccine, injection, documentation and VAT. If the puppy came with a recent vaccination record, have it to hand when you call.' },
    { question: 'Does registering the chip take care of dog tax?', answer: 'TASSO uses the chip number to contact you if your puppy is found. Check your municipality’s dog tax procedure separately. In Berlin, registering with the official city dog register also counts as tax registration.' },
];

export default function PuppyFirstYearGermany() {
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
            <ArticleHeader eyebrow="New puppy" title={title} review="Puppy vaccination milestones checked 31 December 2026"
                lead="How old will your puppy be when you bring them home? Count from their date of birth, then compare the vaccination record with the ages below. Your vet can tell you which visits to book and what to budget for each one." />
            <ArticleCover
                image="puppy-first-year-spaniel-growth-chart"
                alt="A chocolate-and-cream spaniel puppy beside a growth chart marked with a coral paw print."
            />

            <TableOfContents items={[
                { id: 'first-week', label: 'The first week' }, { id: 'timeline', label: 'Vaccinations by age' },
                { id: 'budget', label: 'Your first-year budget' }, { id: 'hundeschule', label: 'Puppy classes' },
                { id: 'faq', label: 'Records, estimates and dog tax' },
            ]} />
            <div className="prose">
                <h2 id="first-week">What to do in the first week</h2>
                <p>A puppy born on 1 March turns 12 weeks on 24 May. If you bring them home on 17 May, that’s just one week away. Call with the vaccination record and ask the vet whether that date fits your puppy’s course.</p>
                <ul>
                    <li><strong>Check the dates.</strong> Read out the entries in the <em>Impfpass</em> (vaccination record) or pet passport. Ask which visits are still due and what each will cost. <Link to="/blog/first-vet-visit-germany">What to bring to a first vet visit</Link></li>
                    <li><strong>Ask about puppy classes.</strong> Find out what proof of vaccination the school wants. Show the vet the start date before paying for the course.</li>
                    <li><strong>Check liability cover before the handover.</strong> Ask when your cover starts and which rules apply where you live. <Link to="/blog/dog-liability-insurance-germany#state-rules">Dog liability rules in five states</Link></li>
                </ul>
                <p>Check local registration as soon as you take the puppy home. For dog tax, chip records and finding a practice, use the <Link to="/blog/new-pet-checklist-germany#checklist">First-month checklist for a new dog or cat</Link>.</p>
                <div className="guide-entry my-6 not-prose">
                    <p className="text-sm font-bold">Dog liability insurance</p>
                    <a href={AFFILIATE_LINKS.helden.puppyLiability} target="_blank" rel="noopener noreferrer sponsored"
                        className="guide-action inline-flex min-h-11 items-center" onClick={() => trackAffiliateClick('Helden', 'PuppyFirstYear_Week1')}>
                        Compare Dog Liability Cover at helden.de
                    </a>
                    <p className="text-sm">Affiliate link. We may earn a commission at no extra cost to you.</p>
                </div>

                <h2 id="timeline">Which vaccinations are due, and when?</h2>
                <p>Germany’s Standing Committee on Veterinary Vaccination (StIKo Vet) gives these ages for puppies starting on schedule. If a date is missing or different, ask your vet to write down the next visit for your puppy.</p>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Standard core vaccination schedule for puppies in Germany</caption>
                    <thead><tr><th scope="col">Puppy’s age</th><th scope="col">Protection due</th><th scope="col">Example for a puppy born on 1 March</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">8 weeks</th><td>Distemper, parvovirus and leptospirosis</td><td>26 April</td></tr>
                        <tr><th scope="row">12 weeks</th><td>Distemper, parvovirus and leptospirosis</td><td>24 May</td></tr>
                        <tr><th scope="row">16 weeks</th><td>Distemper and parvovirus</td><td>21 June</td></tr>
                        <tr><th scope="row">15 months</th><td>Distemper, parvovirus and leptospirosis. This visit after the first birthday completes the primary course.</td><td>1 June the following year</td></tr>
                    </tbody>
                </table></div>
                <p>Set a reminder for when your puppy turns 15 months. <a href="https://www.tieraerzteverband.de/bpt/berufspolitik/leitlinien/dokumente/impfleitlinien/Impfleitlinie_Kleintiere_2025-01-06.pdf#page=8">StIKo Vet dog vaccination schedule (German PDF)</a> · <Link to="/blog/pet-vaccination-costs-germany#dog-schedule">Full dog vaccination schedule and boosters</Link></p>
                <p>Planning to cross a border? Give the vet your route and travel date. For ordinary private EU travel, the microchip must be read or implanted before the rabies vaccination. The puppy must be at least 12 weeks old for its first rabies dose, and the usual wait is at least 21 days after completion of the primary rabies vaccination. Ask the vet to show you the valid-from date in the passport. <a href="https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm">EU pet travel rules and destination exceptions</a></p>

                <h3>From six months to the first birthday</h3>
                <p>As your puppy grows, check the fit of its harness and whether it can still turn around comfortably in its carrier. At the next vet visit, take the food label and ask when to change the portion or switch to adult food for your dog’s expected size. Before the first birthday, check what your insurance will cost at renewal and when any training or registration paperwork is due.</p>

                <h2 id="budget">How much should I set aside?</h2>
                <p>Hesse’s animal-welfare checklist suggests about €100 to €300 a month for the running costs of a dog. Over 12 months that works out to €1,200 to €3,600. Use it as a starting point for regular spending. Add the purchase or <Link to="/blog/adopting-pet-tierheim-germany">shelter adoption fee</Link>, initial equipment and a reserve for unexpected treatment separately. <a href="https://tierschutz.hessen.de/sites/tierschutz.hessen.de/files/2025-02/hund_fibel-checkliste_kosten.pdf">Hesse’s dog cost checklist (German PDF)</a></p>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Figures to use when working out your own budget</caption>
                    <thead><tr><th scope="col">Expense</th><th scope="col">What to put in your budget</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">Equipment, once</th><td>Hesse allows €60 to €100 for a harness or collar and lead, and about €20 for bowls. Check what comes with the puppy before buying more.</td></tr>
                        <tr><th scope="row">Food and treats</th><td>Hesse’s estimate spans €20 to €300 a month. Use the daily portion for your puppy’s food and the price per kilogram to narrow that down. <Link to="/blog/best-dog-food-germany">Reading food labels</Link></td></tr>
                        <tr><th scope="row">Routine vet visits</th><td>Ask for an estimate for the doses still due. At the basic German veterinary fee rate, an examination with advice (€23.62) and one injection (€11.50) total €35.12 before VAT. The vaccine, materials and any certificate cost extra. Routine service fees generally range from one to three times the basic rate. <a href="https://www.gesetze-im-internet.de/got_2022/anlage.html">Official fee schedule, items 16 and 221</a> · <a href="https://www.gesetze-im-internet.de/got_2022/__2.html">How the rate is set</a></td></tr>
                        <tr><th scope="row">Dog tax and insurance</th><td>Use the municipal rate and your insurer’s quote. Budget separately for <Link to="/blog/pet-insurance-germany">cover for vet bills</Link>. For example, Berlin’s standard rate is €120 a year for a first dog. That is the tax alone. <a href="https://www.berlin.de/sen/finanzen/steuern/informationen-fuer-steuerzahler-/faq-steuern/artikel.8848.php">Berlin dog tax rates and exemptions</a></td></tr>
                        <tr><th scope="row">Puppy classes</th><td>Hesse allows €40 to €80 per month for training. Check the course price and count only the months you plan to attend.</td></tr>
                    </tbody>
                </table></div>
                <p>Food, routine visits, tax, liability cover and training are already categories in Hesse’s monthly estimate. Replace them with your own figures as you get quotes. If you and your vet decide on neutering, request a separate estimate including anaesthesia, medicines and VAT. <Link to="/blog/neutering-cost-germany">How to read a neutering estimate</Link></p>

                <h2 id="hundeschule">Choosing a puppy class</h2>
                <p>Ask a <em>Hundeschule</em> how many puppies are in a group and whether the price covers one session or the whole course. If you need a <em>Sachkundenachweis</em> (proof of competence), check the deadlines before you get your puppy. In Lower Saxony, owners who must take the tests need the theory exam before they start keeping the dog and the practical exam within their first year of ownership. <a href="https://www.ml.niedersachsen.de/startseite/themen/tiergesundheit_tierschutz/tierschutz_allgemein/mit-dem-zentralen-register-und-dem-sachkundenachweis-sind-seit-dem-1-juli-2013-alle-regelungen-des-hundegesetzes-in-kraft-getreten-93854.html">Lower Saxony’s dog ownership rules and exemptions</a> · <Link to="/blog/german-dog-etiquette-rules">Walking your dog in Germany</Link></p>

                <h2 id="faq">Records, estimates and dog tax</h2>
                {faqs.map(({ question, answer }) => <details className="guide-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
                <p><Link to="/blog/hundesteuer-dog-tax-germany">How to register for dog tax</Link> · <a href="https://www.hunderegister.berlin.de/faq/">Berlin dog register</a> · <a href="https://www.tasso.net/Tierregister/Tier-registrieren/Informationen-zur-kostenlosen-Registrierung">TASSO registration</a></p>
                <p><Link to="/">Find a vet for your puppy’s first visit</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
