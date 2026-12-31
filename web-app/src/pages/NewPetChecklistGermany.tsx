/* @guide
{
    "url": "/blog/new-pet-checklist-germany",
    "title": "Your first 30 days with a dog or cat in Germany",
    "emoji": "✅",
    "category": "New Pet",
    "desc": "What to do when you bring a pet home, from local dog tax deadlines and chip records to your first vet visit and travel dates.",
    "topics": ["new-pet", "registration", "insurance", "vet-care", "dog", "cat"],
    "relatedTopics": ["new-pet", "registration", "vet-care", "costs", "adoption"],
    "order": 37
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { trackAffiliateClick } from '../utils/analytics';
import { generateArticleSchema } from '../utils/schema';

const title = 'Your first 30 days with a dog or cat in Germany';
const description = 'What to do when you bring a pet home, from local dog tax deadlines and chip records to your first vet visit and travel dates.';
const url = 'https://englishspeakinggermany.online/blog/new-pet-checklist-germany';
const faqs = [
    { question: 'The shelter already had my pet chipped. What do I need to do?', answer: 'Ask which lost-pet register holds the chip number and arrange a change of keeper. Check the confirmation for your name, phone number and address. A finder can then reach you through the register.' },
    { question: 'What if I missed my city’s dog tax deadline?', answer: 'Contact the office on your municipality’s dog tax form now. Give the date you took the dog in or moved there, ask how to file, and keep the confirmation. The office can tell you what tax is due and whether it will take further action.' },
    { question: 'Should I wait for a routine appointment if my pet seems ill?', answer: 'Call a practice and describe what you have noticed. If it is closed, follow its out-of-hours instructions. For a routine first visit, ask what records to bring and tell the practice about any medication due before the appointment.' },
];

export default function NewPetChecklistGermany() {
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
            <ArticleHeader eyebrow="New pet checklist" title={title} review="Handover checklist updated 31 December 2026"
                lead="Ask the person handing over your dog or cat for the chip number, vaccination record and the last vet’s contact details. With a dog, check the local tax deadline today. With a cat, check local rules before letting them roam outside." />
            <ArticleCover
                image="new-pet-checklist-dog-welcome-mat"
                alt="A cream-and-caramel dog resting its paws on a mat with a coral paw print."
            />

            <TableOfContents items={[
                { id: 'checklist', label: 'Your first-month checklist' },
                { id: 'dog-vs-cat', label: 'Which paperwork applies?' },
                { id: 'mistakes', label: 'Dog tax deadlines and travel dates' },
                { id: 'faq', label: 'Questions after the handover' },
            ]} />
            <div className="prose">
                <h2 id="checklist">What to do in the first month</h2>
                <p>Still choosing a dog or cat at a <em>Tierheim</em> (animal shelter)? <Link to="/blog/adopting-pet-tierheim-germany">How to apply and what adoption costs</Link>.</p>
                <h3>Before you leave with your pet</h3>
                <p>Write down the last vet’s name and the next appointment, if one is booked. If your pet takes medication, ask for the written instructions and the time of the last dose.</p>
                <p>Say your adult cat comes with a chip number. Ask which register holds it and who will start the change of keeper. Keep the confirmation so you can check that the phone number is yours.</p>
                <h3>The day your pet comes home</h3>
                <ul>
                    <li><strong>If you have a dog, check the local deadline.</strong> Search your town’s website for <em>Hundesteuer anmelden</em> (register for dog tax). Have the date your dog joined your household ready. If your state requires dog liability insurance, check when cover must start. <Link to="/blog/dog-liability-insurance-germany">Dog liability insurance guide</Link></li>
                    <li><strong>Update the lost-pet register.</strong> Follow up with the register the previous keeper used. If the chip has no entry, you can register it free with TASSO. <a href="https://www.tasso.net/Tierregister/Tier-registrieren/Informationen-zur-kostenlosen-Registrierung">TASSO registration and changes of keeper</a></li>
                    <li><strong>Save a vet’s number and the after-hours instructions.</strong> Ask whether the practice takes new patients and where to call when it’s closed. Save both numbers in your phone. <Link to="/blog/first-vet-visit-germany">What to ask at the first visit</Link> · <Link to="/guides/pet-emergency-germany">Finding help after hours</Link></li>
                    <li><strong>Bringing home a puppy?</strong> Have the date of birth and vaccination record ready when you call. <Link to="/blog/puppy-first-year-germany#timeline">Check the next visit by your puppy’s age</Link>.</li>
                    <li><strong>If you have travel booked, check the passport today.</strong> Take your dates and destination to the vet while there is still time to change the booking. <a href="#rabies-travel">Check the rabies dates below</a>.</li>
                </ul>
                <h3>During the first week</h3>
                <ul>
                    <li>Give the practice the dates in the <em>Impfpass</em> (vaccination record), the names of any medicines and how much you have left. Ask when your pet should come in. <Link to="/blog/pet-vaccination-costs-germany">Vaccination records and boosters</Link></li>
                    <li>Ask what your pet ate before the move, including the brand and usual portion. Keep the label handy if you want to discuss a change at the first visit. <Link to="/blog/best-dog-food-germany">Dog food labels</Link> · <Link to="/blog/best-cat-food-germany">Cat food labels</Link></li>
                </ul>
                <div id="optional-cat-treats" className="guide-note not-prose my-4 scroll-mt-24">
                    <p className="text-sm leading-6">
                        <strong>Optional cat treats.</strong>{' '}
                        <span id="rumblebox-disclosure">Affiliate link. We may earn a commission if you buy through it.</span>
                    </p>
                    <a
                        href={AFFILIATE_LINKS.rumblebox.first30Days}
                        aria-describedby="rumblebox-disclosure"
                        onClick={() => trackAffiliateClick('RumbleBox', 'First30Days_Week1')}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-2"
                    >
                        Browse RumbleBox’s cat treats
                    </a>
                </div>
                <h3>Before the month is out</h3>
                <ul>
                    <li>Check which confirmations you’re still waiting for. Follow up with the town or the chip register and keep their replies with the vaccination record.</li>
                    <li>If you are considering insurance for vet bills, ask for the cover start date, any waiting periods and the exclusions in writing. <Link to="/blog/pet-insurance-germany">Comparing pet health policies</Link></li>
                </ul>

                <h2 id="dog-vs-cat">Which paperwork applies to my pet?</h2>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>What to check with the town, the register and the insurer</caption>
                    <thead><tr><th scope="col">Paperwork</th><th scope="col">Dog</th><th scope="col">Cat</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">Local registration</th><td>Look up dog tax, exemptions and any separate dog register.</td><td>Dog tax does not apply. Before giving your cat unsupervised outdoor access, check your town’s cat protection ordinance.</td></tr>
                        <tr><th scope="row">Pet ID</th><td>Check the chip rules where you live. Keep your details current in the lost-pet register too.</td><td>Local outdoor-cat rules can require identification and registration. Check which register your town accepts.</td></tr>
                        <tr><th scope="row">Liability cover</th><td>Check your state’s rules and when your cover starts.</td><td>Ask your private liability insurer whether your policy covers damage caused by your cat.</td></tr>
                        <tr><th scope="row">Local transport</th><td>Look up ticket, lead and muzzle rules for your route.</td><td>Check the operator’s carrier and ticket rules before boarding.</td></tr>
                    </tbody>
                </table></div>
                <p>For an outdoor cat, search for your town’s <em>Katzenschutzverordnung</em> (cat protection ordinance). Check whether it covers your address and whether your cat must be neutered, chipped or registered before going outside. <a href="https://www.gesetze-im-internet.de/tierschg/__13b.html">Legal basis for local cat protection rules</a> · <Link to="/blog/cat-registration-germany">Cat registration guide</Link> · <Link to="/blog/neutering-cost-germany">Getting a neutering estimate</Link></p>

                <h2 id="mistakes">Which dates could change my plans?</h2>
                <h3>Dog tax depends on where you live</h3>
                <p><strong>Berlin.</strong> If Berlin is your dog’s permanent home, enter the dog in the city’s central register as soon as you start keeping it there. This also registers the dog for dog tax. Failing to enter the dog in the central register can carry a fine of up to €10,000. <a href="https://www.hunderegister.berlin.de/faq/">Berlin dog register</a></p>
                <p>Berlin’s tax deadline is normally one month after taking in a dog or moving there with one. If the puppy is under three months old at that point, the tax deadline falls within its first four months of life. If the dog lives in Berlin permanently, the city register entry is still due when you start keeping the dog. <a href="https://www.berlin.de/sen/finanzen/steuern/informationen-fuer-steuerzahler-/faq-steuern/artikel.8848.php">Berlin tax office deadlines and exemptions</a></p>
                <p><strong>Munich.</strong> Register for dog tax within two weeks of taking a dog into your household or moving to Munich with one. If your own dog gives birth and you keep a puppy, the two weeks start when the puppy turns four months old. Munich says failure to register can lead to a warning fee or a fine. <a href="https://stadt.muenchen.de/service/info/ska-42-grund-zweitwohnungs-hundesteuer/1074315/">Munich dog tax registration</a> · <a href="https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/985.pdf#page=4">Munich dog tax bylaw, section 10 (PDF)</a></p>
                <p>Elsewhere, look up your own town’s registration form. If the deadline has passed, give the office the actual date you took in the dog and ask how to catch up. <Link to="/blog/hundesteuer-dog-tax-germany">Dog tax paperwork</Link></p>

                <h3 id="rabies-travel">Before a private trip within the EU</h3>
                <p>Show an authorised vet the pet passport and your itinerary. For the usual EU travel rules, the vet must implant or read the microchip before giving the rabies vaccine. A dog or cat must be at least 12 weeks old for its first dose. Allow at least 21 days after completion of the primary rabies vaccination and check the valid-from date in the passport. <a href="https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travelling-pet-within-eu_en">European Commission rules for travel within the EU</a></p>
                <p>A booster given while the previous vaccination is still valid keeps cover continuous, without a new wait. If the previous vaccination expires first, the next dose counts as a primary vaccination and the waiting period starts again. Germany requires even young pets arriving from another EU country to have valid rabies cover. Check the rules for each destination and your return before booking. <a href="https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm">EU pet travel rules and destination exceptions</a> · <Link to="/blog/eu-pet-passport-germany">Getting a pet passport</Link></p>

                <h2 id="faq">Questions after the handover</h2>
                {faqs.map(({ question, answer }) => <details className="guide-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
                <p><Link to="/">Find an English-speaking vet near you</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
