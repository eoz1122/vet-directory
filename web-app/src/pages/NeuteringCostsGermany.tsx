/* @guide
{
    "url": "/blog/neutering-cost-germany",
    "title": "Neutering and spaying costs in Germany",
    "emoji": "✂️",
    "category": "Health",
    "desc": "Look up the surgery fee for a cat or dog, compare itemised estimates and check local rules for free-roaming cats.",
    "topics": ["health", "vet-care", "costs", "dog", "cat"],
    "relatedTopics": ["vet-care", "costs", "health", "insurance"],
    "order": 39
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import EstimateQuestion from '../components/EstimateQuestion';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Neutering and spaying costs in Germany';
const description = 'Compare official German surgery fees for dogs and cats, see a worked cat spay example and ask for an estimate including anaesthesia, medicines and VAT.';
const url = 'https://englishspeakinggermany.online/blog/neutering-cost-germany';
const surgeryFees = [
    ['Male cat', 'Removal of testicles', '378', '€30.32'],
    ['Male dog', 'Removal of testicles', '377', '€70.60'],
    ['Female cat', 'Removal of ovaries', '601', '€56.48'],
    ['Female cat', 'Removal of ovaries and uterus', '605', '€89.00'],
    ['Female dog', 'Removal of ovaries', '600', '€128.27'],
    ['Female dog', 'Removal of ovaries and uterus', '604', '€192.00'],
];
const faqs = [
    { question: 'What will I pay when I collect my pet?', answer: 'Ask the practice how much is due at collection and whether the wound check and any take-home medicines will be billed separately. If you paid a deposit, check that the estimate shows the remaining balance.' },
    { question: 'Will my pet insurance pay?', answer: 'Check the terms for Kastration and ask the insurer whether it covers the reason for the operation. If the insurer requests a vet’s estimate, send it before you book.' },
];

export default function NeuteringCostsGermany() {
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
            <ArticleHeader eyebrow="Vet costs" title={title} review="Fees checked 31 December 2026 · Cat rules checked 4 December 2026"
                lead="For a female cat, the basic surgery fee is €56.48 to remove the ovaries or €89 to remove the ovaries and uterus. Neither figure includes anaesthesia or VAT. Check the name of the operation before comparing quotes." />
            <ArticleCover
                image="neutering-costs-cat-recovery-cone"
                alt="A grey-and-cream cat wearing a sage recovery cone."
            />

            <TableOfContents items={[
                { id: 'prices', label: 'Surgery fees' }, { id: 'whats-included', label: 'A cat spay estimate' },
                { id: 'mandatory', label: 'Local cat rules' }, { id: 'kastration-vs', label: 'German terms' },
                { id: 'budgeting', label: 'Comparing quotes' }, { id: 'faq', label: 'Costs and insurance' },
            ]} />
            <div className="prose">
                <h2 id="prices">Which surgery fee applies?</h2>
                <p>Germany’s veterinary fee schedule (<em>Gebührenordnung für Tierärztinnen und Tierärzte</em>, or GOT) gives each procedure an item number. For routine care, vets generally charge between one and three times the basic fee for a service, taking account of factors such as time and difficulty. For a female animal, ask which of the two operations your vet proposes. <a href="https://www.gesetze-im-internet.de/got_2022/anlage.html">Official GOT procedure list</a> · <a href="https://www.gesetze-im-internet.de/got_2022/BJNR140100022.html">How the rates and additional charges work, sections 1, 2 and 7</a></p>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Surgery alone at the basic (1×) rate, before VAT</caption>
                    <thead><tr><th scope="col">Animal and procedure</th><th scope="col" className="whitespace-nowrap">GOT item</th><th scope="col">Fee</th></tr></thead>
                    <tbody>{surgeryFees.map(([animal, procedure, item, fee]) => (
                        <tr key={item}>
                                <th scope="row">{animal}<span className="block font-normal">{procedure}</span></th>
                                <td className="whitespace-nowrap">{item}</td>
                                <td className="whitespace-nowrap">{fee}</td>
                            </tr>
                    ))}</tbody>
                </table></div>

                <h2 id="whats-included">How €56.48 becomes part of a larger cat spay bill</h2>
                <p>The German Federal Veterinary Chamber illustrates a routine spay with four services at the basic rate. The examination is €23.62, an injection €11.50, injectable anaesthesia €23.44 and removal of the ovaries €56.48. Those four services total <strong>€115.04 before VAT</strong>. Medicines and consumables still need to be added.</p>
                <p>Ask what monitoring the practice plans, whether your pet needs pre-operative tests, and whether you pay separately for take-home pain relief and the wound check. A different anaesthetic plan or an unexpected finding can change the total. <a href="https://www.tieraerztekammer-wl.de/fileadmin/user_upload/tak/04_Fuer_Tierhalter/04.1_Von_A_bis_Z/Informationen_GOT-allgemein_Tierhalterinnen.pdf">Veterinary chamber’s worked example (German PDF)</a></p>

                <EstimateQuestion
                    german="Was kostet der Eingriff einschließlich Narkose, Schmerzmitteln, Nachkontrolle und Mehrwertsteuer?"
                    english="How much does the operation cost including anaesthesia, pain relief, the follow-up check and VAT?"
                />

                <h2 id="mandatory">Does my cat have to be neutered?</h2>
                <p>Check the rules where the cat goes outdoors. Section 13b of Germany’s Animal Welfare Act allows restrictions in designated areas to protect free-living cats. In Berlin, for example, a fertile cat aged five months or older must be kept from roaming beyond the handler’s control. The city also explains the identification and registration requirements for cats given uncontrolled outdoor access. Your local veterinary authority (<em>Veterinäramt</em>) can tell you which rule applies at your address. <a href="https://www.gesetze-im-internet.de/tierschg/__13b.html">Federal legal basis</a> · <a href="https://www.berlin.de/sen/verbraucherschutz/aufgaben/tierschutz/katzenschutzverordnung/artikel.1206331.php">Berlin’s cat protection rules</a></p>
                <p>For a dog or an indoor cat, discuss the reason and timing with your vet. Section 6 sets out the permitted grounds for the intervention, including veterinary indications and preventing uncontrolled reproduction. If you are <Link to="/blog/adopting-pet-tierheim-germany">adopting from a shelter</Link>, check the animal’s records and your adoption agreement. <a href="https://www.gesetze-im-internet.de/tierschg/__6.html">Animal Welfare Act, section 6</a></p>

                <h2 id="kastration-vs">Why a vet says “Kastration” for a female cat</h2>
                <p><em>Kastration</em> means removal of the testicles or ovaries. For females, <em>Ovarektomie</em> means removal of the ovaries and <em>Ovariohysterektomie</em> means removal of the ovaries and uterus. <em>Sterilisation</em> blocks reproduction while leaving the ovaries or testicles in place. Knowing the name of the operation makes the fee easier to find.</p>

                <h2 id="budgeting">What to ask when comparing two estimates</h2>
                <p>Check the item numbers first. If one cat estimate lists 601 and the other lists 605, the practices have quoted for different operations. Ask each vet why they recommend that procedure for your cat.</p>
                <p>Compare the GOT items, the rate used and what you would pay on the day. If an item is missing from one estimate, ask whether it is included elsewhere or billed later. If you have <Link to="/blog/pet-insurance-germany">pet insurance</Link>, check your cover before agreeing to the procedure.</p>

                <h2 id="faq">Costs and insurance</h2>
                {faqs.map(({ question, answer }) => <details className="guide-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
                <p><Link to="/">Find a vet to discuss the procedure and request an estimate</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
