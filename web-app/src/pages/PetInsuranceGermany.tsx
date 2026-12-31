/* @guide
{
    "url": "/blog/pet-insurance-germany",
    "title": "Pet health insurance in Germany",
    "emoji": "💰",
    "category": "Bureaucracy",
    "desc": "Compare surgery-only and broader cover for dogs and cats. See how exclusions and reimbursement limits affect a vet bill.",
    "topics": ["insurance", "costs", "health", "dog", "cat"],
    "order": 42
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import GuideFaq from '../components/GuideFaq';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import ArticleHeader from '../components/ArticleHeader';
import TableOfContents from '../components/TableOfContents';
import AffiliateCallout from '../components/AffiliateCallout';
import { trackAffiliateClick } from '../utils/analytics';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'Pet Health Insurance in Germany: Vet Bills and Surgery';
const DESCRIPTION = 'Compare pet health and surgery insurance for dogs and cats in Germany. See how GOT limits, exclusions and deductibles affect what you pay at the vet.';
const URL = 'https://englishspeakinggermany.online/blog/pet-insurance-germany';

const ARTICLE_SCHEMA = generateArticleSchema(
    TITLE,
    DESCRIPTION,
    URL,
    '2025-01-01',
    '2026-12-31',
);

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://englishspeakinggermany.online/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://englishspeakinggermany.online/blog' },
        { '@type': 'ListItem', position: 3, name: 'Pet health insurance in Germany', item: URL },
    ],
};

const FAQ_ITEMS = [
    {
        question: 'Do I have to buy health insurance for a dog or cat in Germany?',
        answer: 'Pet health insurance is optional. If you choose to pay for care yourself, ask the practice when payment is due and plan for a bill you may have to settle on the day.',
    },
    {
        question: 'Can I claim for a scan if my pet does not need surgery?',
        answer: 'Look for diagnostic tests in the policy. A surgery-only policy may require a covered operation before it pays for related tests. Ask whether the scan is eligible on its own and whether you need approval first.',
    },
    {
        question: 'What is the difference between OP-only and full pet health insurance?',
        answer: 'OP-only insurance focuses on eligible surgery and related treatment defined by the policy. Fuller health insurance can add eligible consultations, diagnostics, medication, and other treatment. Both can still have exclusions, waiting periods, deductibles, reimbursement limits, and annual caps.',
    },
    {
        question: 'Which GOT reimbursement level should a policy cover?',
        answer: 'The normal German veterinary fee range is generally one to three times the GOT rate. During qualifying emergency service, fees generally run from two to four times the rate, plus the statutory emergency-service fee. Check that the policy wording covers the multiple and emergency treatment you need.',
    },
];

const TABLE_OF_CONTENTS = [
    { id: 'quick-answer', label: 'Check a sample vet bill' },
    { id: 'health', label: 'Surgery or broader cover?' },
    { id: 'got', label: 'GOT reimbursement' },
    { id: 'compare', label: 'Policy comparison checklist' },
    { id: 'decision', label: 'Insurance or emergency fund?' },
    { id: 'liability', label: 'Damage to someone else' },
    { id: 'commercial-links', label: 'Commercial links' },
    { id: 'sources', label: 'Sources and next steps' },
    { id: 'faq', label: 'Frequently asked questions' },
];

const POLICY_CHECKS = [
    {
        title: 'Eligibility and declarations',
        text: 'Check entry-age rules, health questions, medical records, breed restrictions, pre-existing conditions, waiting periods, and age limits. Answer health questions completely.',
    },
    {
        title: 'What treatment means',
        text: 'Read the definitions of illness, accident, operation, medically necessary treatment, diagnostics, medication, hospital care, rehabilitation, dental care, and preventive care.',
    },
    {
        title: 'Reimbursement and your share',
        text: 'Compare the covered GOT multiple, reimbursement percentage, fixed or percentage deductible, annual limit, per-condition limit, and any benefit schedule.',
    },
    {
        title: 'Exclusions and special limits',
        text: 'Look for hereditary or congenital conditions, bilateral conditions, alternative treatment, neutering, pregnancy, vaccinations, parasite control, dental treatment, and prescription diets.',
    },
    {
        title: 'Claims and vet access',
        text: 'Check free choice of vet, referrals, pre-authorisation, direct settlement, required documents, claim deadlines, foreign travel cover, and whether you must pay the clinic first.',
    },
    {
        title: 'Renewal and cancellation',
        text: 'Read notice periods, premium changes with age, what happens at renewal, and whether either you or the insurer can cancel after a claim. Do not rely on a sales summary.',
    },
];

export default function PetInsuranceGermany() {
    return (
        <ArticleLayout sourcesId="sources">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta
                    name="keywords"
                    content="pet insurance Germany, dog insurance Germany, cat insurance Germany, surgery insurance, Tierkrankenversicherung, OP insurance, GOT reimbursement"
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
                    {JSON.stringify(BREADCRUMB_SCHEMA)}
                </script>
            </Helmet>

            <div className="article-content">
                        <ArticleHeader
                            eyebrow="Insurance guide"
                            title={TITLE}
                            lead="Your cat needs a scan. Would the insurer still pay if the vet decides against surgery? Check whether tests are covered on their own before you compare premiums."
                            review="Published 1 January 2025 · Updated 31 December 2026 · Affiliate links updated 29 November 2026"
                        />

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <ArticleCover
                                image="pet-insurance-cat-umbrella"
                                alt="A ginger cat sits beneath a sage-green umbrella."
                            />

                            <TableOfContents items={TABLE_OF_CONTENTS} />

                            <h2 id="quick-answer" className="text-3xl font-bold text-primary mt-12 mb-6 scroll-mt-24">
                                How much of the bill would you get back?
                            </h2>
                            <p>
                                Ask the insurer which items on an estimate qualify for reimbursement. Check the percentage payable on those items and how any deductible or annual limit changes the result.
                            </p>
                            <p className="guide-note">
                                <strong>Example.</strong> Suppose a €500 bill includes €400 of eligible treatment.
                                At 80% reimbursement the insurer pays €320. You pay €180, made up of €100 in excluded costs and €80 as your share of the treatment.
                                This example assumes no further deductible or cap.
                            </p>
                            <p>
                                Check whether you have to pay the whole bill at the practice and claim later. This guide gives general information. Check the full terms for your pet with the insurer.
                            </p>

                            <h2 id="health" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Surgery-only or broader health cover?
                            </h2>
                            <p>
                                Pet health insurance is optional in Germany. On a German quote, look for <em lang="de">OP-Versicherung</em> for surgery and <em lang="de">Tierkrankenversicherung</em> for broader treatment. Ask about the same visit under each policy.
                            </p>

                            <div className="grid md:grid-cols-2 gap-5 my-8 not-prose">
                                <section className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-primary/50 mb-2">Narrower scope</p>
                                    <h3 className="text-xl font-bold text-primary mb-3">OP-only insurance</h3>
                                    <p className="text-sm leading-relaxed text-primary/70">
                                        Focuses on operations that meet the contract definition and may include specified diagnostics, anaesthesia, medication, hospital care, and follow-up around the procedure.
                                    </p>
                                </section>
                                <section className="guide-entry">
                                    <p className="text-xs font-black uppercase tracking-widest text-accent-ink mb-2">Broader scope</p>
                                    <h3 className="text-xl font-bold text-primary mb-3">Fuller health insurance</h3>
                                    <p className="text-sm leading-relaxed text-primary/70">
                                        Can add eligible consultations, diagnostics, medication, and non-surgical treatment. Preventive, dental, hereditary, and reproductive care may still be limited or excluded.
                                    </p>
                                </section>
                            </div>

                            <p>
                                Dental benefits may use separate limits, waiting periods, or exclusions. Review our{' '}
                                <Link to="/blog/pet-dental-care-germany" className="text-accent-ink font-bold hover:underline">
                                    Dental costs and insurance exclusions guide
                                </Link>{' '}
                                before comparing how a policy treats scaling, extractions, anaesthesia, imaging, and preventive care.
                            </p>

                            <p>
                                The{' '}
                                <a
                                    href="https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/krankenversicherungen-fuer-haustiere-sinnvoll-oder-ueberfluessig-10781"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent-ink font-bold hover:underline"
                                >
                                    Verbraucherzentrale pet health insurance guide
                                </a>{' '}
                                warns that exclusions and limits vary substantially. It highlights pre-existing conditions, waiting periods, age limits, reimbursement percentages, deductibles, annual caps, free choice of vet, and the insurer&apos;s cancellation rights as important comparison points.
                            </p>

                            <AffiliateCallout
                                ariaLabel="Sponsored pet-insurance option"
                                description="Explore Figo pet health insurance. Compare the full policy wording, waiting periods, exclusions, reimbursement limits, and price against other options before buying."
                                href={AFFILIATE_LINKS.figo.insuranceMidArticle}
                                linkLabel="Review Figo policy details"
                                provider="Figo"
                                title="Ready to compare one current option?"
                                trackingLocation="PetInsurance_MidArticle"
                            />

                            <h2 id="got" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                How the GOT fee rate affects reimbursement
                            </h2>
                            <p>
                                German veterinarians calculate professional fees under the <strong>Gebührenordnung für Tierärztinnen und Tierärzte</strong>, usually shortened to GOT. The fee schedule lists base fees, but the final invoice can also include medication, materials, laboratory work, imaging, travel, and VAT.
                            </p>

                            <div className="guide-table not-prose" role="region" aria-label="GOT reimbursement comparison">
                                <table>
                                    <caption>Compare the fee on the invoice with the maximum rate your policy covers.</caption>
                                    <thead>
                                        <tr>
                                            <th scope="col">Visit</th>
                                            <th scope="col">Fee and cover to check</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <th scope="row">Ordinary treatment</th>
                                            <td>Generally 1 to 3 times the GOT base rate. Check the maximum multiple as well as the percentage paid.</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">Emergency service</th>
                                            <td>Generally 2 to 4 times the rate, plus a €50 fee before VAT for qualifying emergency service. Ask if the separate fee is covered.</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">Written agreement</th>
                                            <td>Where a different fee is agreed in advance under GOT rules, check whether the insurer still caps payment at its stated multiple.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p>
                                Read the{' '}
                                <a
                                    href="https://www.gesetze-im-internet.de/got_2022/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent-ink font-bold hover:underline"
                                >
                                    Official German veterinary fee regulation
                                </a>{' '}
                                and our{' '}
                                <Link to="/blog/vet-costs-germany" className="text-accent-ink font-bold hover:underline">
                                    German vet costs and GOT guide
                                </Link>
                                . A policy advertising a high reimbursement percentage can still leave a large balance if its GOT reimbursement ceiling, annual limit, or deductible is restrictive.
                            </p>

                            <h2 id="compare" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Policy comparison checklist
                            </h2>
                            <p>
                                Compare the policy wording and product information document, not only the monthly premium or headline percentage.
                            </p>

                            <div className="grid md:grid-cols-2 gap-4 my-8 not-prose">
                                {POLICY_CHECKS.map((item, index) => (
                                    <section key={item.title} className="guide-entry">
                                        <p className="text-xs font-black text-accent-ink mb-2">
                                            {String(index + 1).padStart(2, '0')}
                                        </p>
                                        <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
                                        <p className="text-sm leading-relaxed text-primary/70">{item.text}</p>
                                    </section>
                                ))}
                            </div>

                            <aside className="guide-caution my-8 not-prose">
                                <h3 className="font-bold text-primary mb-3">Before you sign</h3>
                                <ul className="space-y-2 text-sm text-primary/75">
                                    <li>Save the quotation, product information document, policy wording, and health declaration.</li>
                                    <li>Ask the insurer to answer unclear exclusions in writing.</li>
                                    <li>Confirm the waiting period and the exact policy start date.</li>
                                    <li>Check whether the clinic must be paid before reimbursement.</li>
                                    <li>Do not cancel an existing policy until the replacement is confirmed and active.</li>
                                </ul>
                            </aside>

                            <h2 id="decision" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Insurance or an emergency fund?
                            </h2>
                            <p>
                                There is no universal best policy. Could you pay the full estimate today if the practice required it? Compare that amount with your available savings and with what you would still owe after a claim.
                                Some owners combine surgery cover with savings for routine visits, deductibles and excluded care.
                            </p>

                            <aside id="liability" className="guide-note my-8 scroll-mt-24">
                                <strong>Did your dog hurt someone or damage their property?</strong> Dog liability insurance is separate from pet health insurance. Check the rules for your state in our{' '}
                                <Link to="/blog/dog-liability-insurance-germany" className="text-accent-ink font-bold hover:underline">
                                    Dog liability insurance guide
                                </Link>. Cats are usually covered by{' '}
                                <a href="https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/haftpflichtversicherung-fuer-haustiere-33442" target="_blank" rel="noopener noreferrer">
                                    private liability insurance
                                </a>. Check your own contract.
                            </aside>

                            <h2 id="commercial-links" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Commercial links
                            </h2>
                            <section
                                role="region"
                                aria-label="Commercial insurance links"
                                className="guide-entry my-8 not-prose"
                            >
                                <p className="text-sm leading-relaxed text-primary/75 mb-6">
                                    The links below are advertising or affiliate destinations, not provider rankings. We have not independently audited their policy wording, claim outcomes, pricing, exclusions, or language support. Check current documents and compare alternatives before buying. We may earn a commission at no extra cost to you.
                                </p>
                                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                    <a
                                        href={AFFILIATE_LINKS.helden.insuranceCommercialLinks}
                                        onClick={() => trackAffiliateClick('Helden', 'PetInsurance_CommercialLinks')}
                                        target="_blank"
                                        rel="noopener noreferrer sponsored"
                                        aria-label="Helden commercial dog liability link"
                                        className="guide-action min-h-11 inline-flex items-center justify-center text-center font-bold px-4 py-3"
                                    >
                                        Helden liability link
                                    </a>
                                    <a
                                        href="https://feather-insurance.com/pet-health-insurance?utm_source=EnglishSpeakingVets"
                                        onClick={() => trackAffiliateClick('Feather', 'PetInsurance_CommercialLinks')}
                                        target="_blank"
                                        rel="noopener noreferrer sponsored"
                                        aria-label="Feather commercial pet health link"
                                        className="guide-action min-h-11 inline-flex items-center justify-center text-center font-bold px-4 py-3"
                                    >
                                        Feather health link
                                    </a>
                                    <a
                                        href={AFFILIATE_LINKS.figo.insuranceCommercialLinks}
                                        onClick={() => trackAffiliateClick('Figo', 'PetInsurance_CommercialLinks')}
                                        target="_blank"
                                        rel="noopener noreferrer sponsored"
                                        aria-label="Figo commercial pet health link"
                                        className="guide-action min-h-11 inline-flex items-center justify-center text-center font-bold px-4 py-3"
                                    >
                                        Figo health link
                                    </a>
                                    <a
                                        href={AFFILIATE_LINKS.agila.insuranceCommercialLinks}
                                        onClick={() => trackAffiliateClick('AGILA', 'PetInsurance_CommercialLinks')}
                                        target="_blank"
                                        rel="noopener noreferrer sponsored"
                                        aria-label="AGILA commercial pet insurance link"
                                        className="guide-action min-h-11 inline-flex items-center justify-center text-center font-bold px-4 py-3"
                                    >
                                        AGILA insurance link
                                    </a>
                                </div>
                            </section>

                            <section className="grid gap-4 md:grid-cols-3 my-10 not-prose" aria-labelledby="insurance-next-steps-heading">
                                <h2 id="insurance-next-steps-heading" className="sr-only">Insurance next steps</h2>
                                <Link to="/blog/vet-costs-germany" aria-label="Read the vet-cost guide" className="guide-secondary-action p-5 transition-colors">
                                    <span className="font-bold text-primary">Read the vet-cost guide</span>
                                    <span className="block text-sm text-primary/70 mt-2">Understand GOT rates and what a German invoice can include.</span>
                                </Link>
                                <Link to="/blog/dog-liability-insurance-germany" aria-label="Review dog liability rules" className="guide-secondary-action p-5 transition-colors">
                                    <span className="font-bold text-primary">Review dog liability rules</span>
                                    <span className="block text-sm text-primary/70 mt-2">Check state requirements separately from health cover.</span>
                                </Link>
                                <Link to="/" aria-label="Browse the Germany vet directory" className="guide-secondary-action p-5 transition-colors">
                                    <span className="font-bold text-primary">Browse the Germany vet directory</span>
                                    <span className="block text-sm text-primary/70 mt-2">Find English-language signals and confirm availability before booking.</span>
                                </Link>
                            </section>

                            <h2 id="sources" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24">
                                Sources and next steps
                            </h2>
                            <ul>
                                <li>
                                    <a
                                        href="https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/krankenversicherungen-fuer-haustiere-sinnvoll-oder-ueberfluessig-10781"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Verbraucherzentrale pet health insurance guide
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://www.gesetze-im-internet.de/got_2022/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Official German veterinary fee regulation
                                    </a>
                                </li>
                            </ul>

                            <div className="guide-note my-12 text-center not-prose">
                                <h3 className="text-2xl font-bold text-primary mb-3">Need a clinic before choosing cover?</h3>
                                <p className="mb-6 text-primary/75">
                                    Ask a clinic what payment methods it accepts, whether it settles directly with insurers, and which documents it can provide for claims.
                                </p>
                                <Link
                                    to="/"
                                    className="guide-action min-h-11 inline-flex items-center justify-center font-bold py-3 px-7 transition-colors"
                                >
                                    English-speaking vets in Germany
                                </Link>
                            </div>
                        </div>

                        <GuideFaq items={FAQ_ITEMS} />
            </div>
        </ArticleLayout>
    );
}
