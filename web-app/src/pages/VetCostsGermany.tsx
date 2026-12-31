/* @guide
{
    "url": "/blog/vet-costs-germany",
    "title": "💶 Vet Costs in Germany: GOT Fees Explained",
    "emoji": "💶",
    "category": "Bureaucracy",
    "desc": "Understand GOT base fees, ordinary 1x-3x rates, emergency 2x-4x billing, invoice items, VAT and estimates.",
    "topics": ["vet-care", "costs", "billing", "insurance", "dog", "cat"],
    "relatedTopics": ["vet-care", "costs", "health", "insurance"],
    "order": 38
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import EstimateQuestion from '../components/EstimateQuestion';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Vet Costs in Germany (2026): GOT Fees, Prices and Estimates';
const DESCRIPTION = 'How much does a vet cost in Germany? Understand GOT 1x-3x fees, emergency billing, VAT, invoice items and estimates.';
const URL = 'https://englishspeakinggermany.online/blog/vet-costs-germany';

const ARTICLE_SCHEMA = generateArticleSchema(
    TITLE,
    DESCRIPTION,
    URL,
    '2026-07-11',
    '2026-12-31',
);

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishspeakinggermany.online/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://englishspeakinggermany.online/blog' },
        { '@type': 'ListItem', position: 3, name: 'Vet Costs in Germany', item: URL },
    ],
};

const FAQ_ITEMS = [
    {
        question: 'Why are there two different rates on the same bill?',
        answer: 'The vet sets the rate for each service. A straightforward examination and a difficult procedure can have different multipliers. Ask which part of the treatment took extra time or was more complex.',
    },
    {
        question: 'Has the practice already added VAT?',
        answer: 'Look for “netto” (before tax), “MwSt.” (VAT) and “brutto” (including tax). If the estimate gives a gross total, the VAT shown separately is already in that figure.',
    },
    {
        question: 'Will the lab send me a separate bill?',
        answer: 'Ask who bills for the analysis and whether the estimate includes it. A charge for collecting a blood sample alone does not tell you what the laboratory will charge to test it.',
    },
];

const FAQ_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
        },
    })),
};

const TABLE_OF_CONTENTS = [
    { id: 'quick-answer', label: 'What are you booking?' },
    { id: 'got-basics', label: 'What the GOT regulates' },
    { id: 'ordinary-rates', label: 'Ordinary 1x to 3x rates' },
    { id: 'exam-example', label: 'What “Faktor 2,0” means' },
    { id: 'emergency', label: 'Emergency 2x to 4x billing' },
    { id: 'invoice', label: 'How to read the invoice' },
    { id: 'estimate', label: 'Estimates and written agreements' },
    { id: 'control-costs', label: 'Comparing estimates' },
    { id: 'sources', label: 'Official sources' },
    { id: 'faq', label: 'Frequently asked questions' },
];

export default function VetCostsGermany() {
    return (
        <ArticleLayout sourcesId="sources" references={[
            { name: 'German veterinary fee regulation', href: 'https://www.gesetze-im-internet.de/got_2022/' },
        ]}>
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="vet costs Germany, GOT fees Germany, Tierarzt Kosten, veterinary invoice Germany, emergency vet fees Germany, GOT multiplier"
                />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={URL} />
                <link rel="canonical" href={URL} />
                <script type="application/ld+json">
                    {JSON.stringify(ARTICLE_SCHEMA)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(FAQ_SCHEMA)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(BREADCRUMB_SCHEMA)}
                </script>
            </Helmet>

            <div className="article-content">
                        <ArticleHeader
                            eyebrow="Care guide"
                            title="What does a vet visit cost in Germany?"
                            lead={<>A general examination has a GOT 1x base fee of €23.62 net for a dog, cat, or ferret. The final bill depends on the selected rate, other services, medicines, materials and VAT.</>}
                            review="Published 11 July 2026 · Fee examples checked 31 December 2026"
                        />

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <nav className="cost-jumps" aria-label="Guide tasks">
                                <a href="#quick-answer">Treatment costs</a>
                                <a href="#estimate">Ask for an estimate</a>
                                <a href="#invoice">Read your invoice</a>
                            </nav>

                            <section aria-labelledby="exam-price-heading" className="not-prose mb-8 border-b border-primary/15 pb-5">
                                <h2 id="exam-price-heading" className="text-xl font-bold text-primary">What the examination line can cost</h2>
                                <table className="cost-rates">
                                    <caption>Examination only, including 19% VAT</caption>
                                    <thead><tr><th scope="col">Rate</th><th scope="col">Fee</th></tr></thead>
                                    <tbody>{[['1×', '€28.11'], ['2×', '€56.22'], ['3×', '€84.32']].map(([rate, amount]) => (
                                        <tr key={rate}><th scope="row">{rate}</th><td>{amount}</td></tr>
                                    ))}</tbody>
                                </table>
                                <p className="mt-4 text-sm leading-relaxed text-primary/75"><strong>Examination only, not a complete visit price.</strong> If your pet needs a test or treatment, look for a separate charge. Emergency rates differ.</p>
                                <a href="https://www.gesetze-im-internet.de/got_2022/anlage.html" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-accent-ink underline underline-offset-4">Check GOT examination item 16</a>
                            </section>

                            <ArticleCover
                                image="vet-costs-cat-invoice"
                                alt="A black-and-white cat rests a paw on an itemised vet bill."
                            />

                            <section id="quick-answer" className="mb-10 not-prose" aria-labelledby="quick-answer-heading">
                                <h2 id="quick-answer-heading" className="text-3xl font-bold text-primary mt-10 mb-6 scroll-mt-24">
                                    What are you booking?
                                </h2>
                                <nav aria-label="Treatment costs">
                                    <Link className="guide-resource" to="/blog/pet-vaccination-costs-germany#costs" aria-label="Vaccination cost guide">
                                        <strong>Vaccination cost guide</strong>
                                        <span className="block mt-1">Check what one visit covers and how many appointments to budget for.</span>
                                    </Link>
                                    <Link className="guide-resource" to="/blog/neutering-cost-germany#whats-included" aria-label="Neutering cost guide">
                                        <strong>Neutering cost guide</strong>
                                        <span className="block mt-1">See how anaesthesia and the exam add to the cost of a cat spay.</span>
                                    </Link>
                                    <Link className="guide-resource" to="/blog/pet-dental-care-germany#worked-examples" aria-label="Dental cost and GOT fee guide">
                                        <strong>Dental cost and GOT fee guide</strong>
                                        <span className="block mt-1">Compare a cleaning with a procedure that includes X-rays and extractions.</span>
                                    </Link>
                                </nav>
                            </section>

                            <nav aria-label="Related vet-cost guides" className="guide-entry mb-8 not-prose">
                                <p className="text-xs font-bold uppercase tracking-wider text-accent-ink">Planning a visit</p>
                                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                                    <Link to="/blog/pet-insurance-germany" className="inline-flex min-h-11 items-center text-accent-ink underline underline-offset-4">Compare pet insurance</Link>
                                    <Link to="/blog/first-vet-visit-germany" className="inline-flex min-h-11 items-center text-accent-ink underline underline-offset-4">Prepare for your first vet visit</Link>
                                    <Link to="/guides/pet-emergency-germany" className="inline-flex min-h-11 items-center text-accent-ink underline underline-offset-4">Prepare for a pet emergency</Link>
                                </div>
                            </nav>

                            <TableOfContents items={TABLE_OF_CONTENTS} />

                            <h2 id="got-basics" className="scroll-mt-24">What the GOT regulates</h2>
                            <p>
                                The German veterinary fee schedule (<em>Gebührenordnung für Tierärztinnen und Tierärzte</em>, or GOT) gives each service a number and a basic fee. GOT base fees are not fixed total prices. Listed GOT amounts exclude VAT.
                            </p>
                            <p>
                                Medicine, consumable materials, laboratory work and travel can appear as separate charges. For example, a blood test can involve both a fee for taking the sample and a lab charge for analysing it.
                            </p>

                            <h2 id="ordinary-rates" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                How the vet chooses a rate
                            </h2>
                            <p>
                                For ordinary veterinary services, the statutory range is generally one to three times the GOT base fee. You might also see a rate such as 1.5×.
                            </p>
                            <p>
                                Section 2 tells the veterinarian to consider the difficulty, time required, timing of the service, value of the animal, and local circumstances. A longer examination can therefore cost more even if the item number is the same.
                            </p>

                            <h2 id="exam-example" className="scroll-mt-24">What “Faktor 2,0” means on your bill</h2>
                            <p>
                                Look for item 16, a general examination with consultation for a dog, cat, or ferret. Its basic fee is €23.62 net. If the bill says <strong>Faktor 2,0</strong>, the practice has doubled that fee to €47.24. Adding 19% VAT brings the examination to €56.22.
                            </p>
                            <p>That figure is for one line of the bill. It is not a typical or guaranteed total for a visit.</p>

                            <h2 id="emergency" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                When emergency rates apply
                            </h2>
                            <p>
                                During qualifying emergency service, veterinary services generally use two to four times the GOT rate and add a <strong>€50 net emergency-service fee</strong>. VAT is added to the fee. The fee can be charged only once for the same matter, even when several animals belonging to one keeper need treatment, and the regulation permits it to be waived in a justified individual case.
                            </p>
                            <p>
                                The statutory time windows cover nights from 18:00 to 08:00, weekends from Friday 18:00 to Monday 08:00, and public holidays. However, timing alone does not make every appointment an emergency. A regular scheduled consultation during a practice&apos;s regular opening hours is not automatically emergency service.
                            </p>

                            <aside className="guide-urgent my-8 not-prose">
                                <h3 className="font-bold text-primary mb-2">Do not delay urgent care because of cost</h3>
                                <p className="text-sm leading-relaxed text-primary/75">
                                    If you are unsure whether your pet needs immediate treatment, call the veterinary provider for instructions. Use our{' '}
                                    <Link to="/guides/pet-emergency-germany" className="text-accent-ink font-bold hover:underline">
                                        Pet emergency guide
                                    </Link>{' '}
                                    for warning signs and current city contacts.
                                </p>
                            </aside>

                            <h2 id="invoice" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                How to read a German veterinary invoice
                            </h2>
                            <p>
                                Under section 7, the invoice must show the treatment date, species, diagnosis or reason for consultation, billed service, GOT service number, invoice amount, and VAT. You can request an itemised invoice if you need more detail.
                            </p>

                            <ul>
                                <li><strong>Leistung</strong> is the service. Match the GOT number to the work described on your estimate.</li>
                                <li><strong>Anzahl</strong> is the quantity. For X-rays, check how many images the team took.</li>
                                <li><strong>Faktor</strong> is the rate applied to each unit. Multiply the basic fee by the rate and quantity to check the net charge.</li>
                                <li><strong>Gesamtbetrag</strong> is the total. Check where the practice has added VAT before comparing it with your estimate.</li>
                            </ul>

                            <h2 id="estimate" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                How to ask for a written estimate
                            </h2>
                            <EstimateQuestion
                                german="Könnten Sie mir bitte einen schriftlichen Kostenvoranschlag inklusive Mehrwertsteuer geben?"
                                english="Could I have a written estimate including VAT?"
                                showInvoiceLink={false}
                            />
                            <p>
                                An estimate is not binding. Ask what could change once the vet examines your pet. Agree when the team should call you before doing extra non-urgent work.
                            </p>
                            <p>
                                A different fee agreement has its own rules. In a justified individual case, a rate below the 1x rate or above the 3x rate can be agreed in text before treatment under section 5.
                            </p>

                            <h2 id="control-costs" className="scroll-mt-24">How to compare two estimates</h2>
                            <p>
                                There is no universal average vet bill. Compare the same services side by side. If one practice includes a follow-up visit and the other lists only the procedure, ask what the second practice would charge for the follow-up.
                            </p>
                            <p>
                                Ask how much you need to pay on the day and which payment methods the practice accepts. If you have insurance, check the reimbursement rate, deductible and exclusions in your policy. Our <Link to="/blog/pet-insurance-germany">Pet insurance comparison guide</Link> explains what to look for.
                            </p>
                            <Link className="guide-resource" to="/">Browse the Germany vet directory</Link>

                            <h2 id="sources" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Official sources
                            </h2>
                            <ul>
                                <li>
                                    <a
                                        href="https://www.gesetze-im-internet.de/got_2022/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Official German veterinary fee regulation
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://www.gesetze-im-internet.de/got_2022/__2.html"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Official GOT section 2 on ordinary fees
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://www.gesetze-im-internet.de/got_2022/__4.html"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Official GOT section 4 on emergency fees
                                    </a>
                                </li>
                                <li><a href="https://www.gesetze-im-internet.de/got_2022/__5.html">Official GOT section 5 on fee agreements</a></li>
                                <li><a href="https://www.gesetze-im-internet.de/ustg_1980/__12.html">German VAT rates under section 12</a></li>
                                <li>
                                    <a
                                        href="https://www.gesetze-im-internet.de/got_2022/__7.html"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Official GOT section 7 on invoices
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://www.bundestieraerztekammer.de/tieraerzte/beruf/got/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Bundestierärztekammer GOT guide for pet owners
                                    </a>
                                </li>
                            </ul>

                            <h2 id="faq" className="text-3xl font-bold text-primary mt-16 mb-6">
                                Frequently asked questions
                            </h2>
                            <div className="space-y-4 my-8 not-prose">
                                {FAQ_ITEMS.map((item) => (
                                    <details key={item.question} className="guide-faq group">
                                        <summary className="font-bold text-primary cursor-pointer list-none flex justify-between items-center gap-4">
                                            {item.question}
                                            <span className="text-accent transition-transform group-open:rotate-45 shrink-0">+</span>
                                        </summary>
                                        <p className="text-primary/70 text-sm mt-3 leading-relaxed">{item.answer}</p>
                                    </details>
                                ))}
                            </div>

                            <div className="guide-note my-12 text-center not-prose">
                                <Link
                                    to="/"
                                    className="guide-action min-h-11 inline-flex items-center justify-center font-bold py-3 px-7 transition-colors"
                                >
                                    English-speaking vets in Germany
                                </Link>
                            </div>
                        </div>
            </div>
        </ArticleLayout>
    );
}
