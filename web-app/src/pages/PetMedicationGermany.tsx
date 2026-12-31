/* @guide
{
    "url": "/blog/pet-medication-germany-guide",
    "title": "Getting pet medication in Germany",
    "emoji": "💊",
    "category": "Health",
    "desc": "How to get a veterinary prescription and when a pharmacy or your treating vet can ship medicine for your pet in Germany.",
    "topics": ["health", "vet-care", "costs", "dog", "cat"],
    "order": 45
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { trackAffiliateClick } from '../utils/analytics';
import { AFFILIATE_LINKS } from '../utils/affiliateLinks';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import ArticleCover from '../components/ArticleCover';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Getting pet medication in Germany';
const description = 'Ask whether you can collect your pet’s medicine at the practice, what the pharmacy needs and how to arrange a refill or check delivery options.';
const url = 'https://englishspeakinggermany.online/blog/pet-medication-germany-guide';

export default function PetMedicationGermany() {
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
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(title, description, url, '2025-01-01', '2026-12-08'))}</script>
            </Helmet>
            <ArticleLayout>
                <ArticleHeader eyebrow="At the vet" title={title}
                    lead={<>
                        <strong id="introduction" lang="de" className="block">Kann ich das Medikament heute mitnehmen, oder brauche ich ein Rezept für die Apotheke?</strong>
                        <span className="mt-2 block">Can I take the medicine home today, or do I need a prescription for the pharmacy?</span>
                    </>}
                    review="Dispensing and shipping rules checked 8 December 2026" />
                <ArticleCover
                    image="pet-medication-beagle-carton"
                    alt="A tricolour beagle beside a teal medicine carton with a coral paw seal."
                />

                <TableOfContents items={[
                    { id: 'vet-dispensed', label: 'Before you leave the vet' },
                    { id: 'prescriptions', label: 'Call the pharmacy' },
                    { id: 'system', label: 'Read the medicine label' },
                    { id: 'categories', label: 'Check the shipping rules' },
                    { id: 'chronic', label: 'Arrange a refill' },
                    { id: 'emergency', label: 'Get help after hours' },
                ]} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="vet-dispensed">What should I ask before I leave the vet?</h2>
                    <p>Your treating vet can dispense medicine for your pet from the practice dispensary. Ask whether they have the prescribed quantity in stock and what it costs. If you take it home today, go over the written instructions together so you know how much to give, when and for how long. <a href="https://www.gesetze-im-internet.de/tamg/__44.html">German rules on dispensing at the practice (§ 44 TAMG)</a></p>

                    <h2 id="prescriptions">What should I tell the pharmacy?</h2>
                    <p>If you leave with a prescription (<span lang="de">Rezept</span>), call the pharmacy before you travel. Read them the medicine name, strength, form and pack size on the prescription. Ask whether they have it, when you can collect it and what to bring.</p>
                    <p className="guide-entry"><strong lang="de" className="block">Ich habe ein Rezept vom Tierarzt. Haben Sie das Medikament vorrätig, oder können Sie es bestellen?</strong><span className="mt-2 block">I have a prescription from the vet. Do you have the medicine in stock, or can you order it?</span></p>
                    <p>If you’re comparing prices, ask the practice about any prescription fee. Add it to the pharmacy’s price for the same quantity and include any delivery charge.</p>

                    <h2 id="system">What do the German terms on the label mean?</h2>
                    <div>
                        <h3>Prescription-Only</h3>
                        <p><strong lang="de">Verschreibungspflichtig</strong> means you need a veterinary prescription. Ask about collection or check the <a href="#categories">shipping rules for your medicine</a>.</p>
                    </div>
                    <h3>Pharmacy-only, without a prescription</h3>
                    <p><strong lang="de">Apothekenpflichtig</strong> means the product is restricted to pharmacy sale. Some medicines in this category can be bought without a prescription. Your treating vet can also dispense them.</p>
                    <h3>Available outside pharmacies</h3>
                    <p><strong lang="de">Freiverkäuflich</strong> means the product can also be sold outside pharmacies.</p>

                            <h2 id="online-ordering" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center">Ordering Pet Medication Online</h2>
                            <p>
                                For <strong>pharmacy-only medicines sold without a prescription</strong>, compare the same product, strength and pack size. Include delivery charges in the online total.
                            </p>

                            <div className="guide-entry mb-12">
                                <h3 className="text-xl font-bold text-primary mb-3">Can a prescription pet medicine be shipped?</h3>
                                <p>German law allows prescription veterinary medicines to be shipped within Germany in two situations. A pharmacy must check the product’s authorisation. A vet may send a limited follow-up supply for an animal they have treated. Both routes cover animals kept outside the food chain, such as pet dogs and cats.</p>
                                <p className="mt-3">For a practice shipment, the vet must choose a suitable carrier with tracking and protect the medicine during delivery, including its required temperature. If delivery is unsuitable or you need the medicine today, ask where you can collect it.</p>
                                <p className="mt-3"><a href="https://www.gesetze-im-internet.de/tamg/TAMG.pdf#page=30" className="underline">German Veterinary Medicines Act, section 44a (in German)</a></p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 my-12 not-prose">
                                <a href={AFFILIATE_LINKS.medpets.medicationGuide} onClick={() => trackAffiliateClick('Medpets', 'PetMedication_Page')} target="_blank" rel="noopener noreferrer sponsored" className="guide-resource block transition-all group">
                                    <h4 className="font-bold text-primary text-xl group-hover:text-accent transition-colors">Medpets.de</h4>
                                    <p className="text-xs font-bold text-accent-ink mb-4">Affiliate link</p>
                                    <p className="text-sm text-primary/80 mb-4 leading-relaxed">Browse pet-care products. Check suitability, availability and delivery terms before ordering.</p>
                                    <span className="text-accent text-[10px] font-black uppercase tracking-widest">Visit Site →</span>
                                </a>
                                <a href="https://www.shop-apotheke.com/" target="_blank" rel="noopener noreferrer" className="guide-resource block transition-all group">
                                    <h4 className="font-bold text-primary text-xl group-hover:text-accent transition-colors">Shop-Apotheke</h4>
                                    <p className="text-sm text-primary/70 mb-4 leading-relaxed">Check the price for the quantity your pet needs and any delivery charge.</p>
                                    <span className="text-accent text-[10px] font-black uppercase tracking-widest">Visit Site →</span>
                                </a>
                            </div>

                            <h2 id="categories" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center">Who can ship medicine for my pet?</h2>
                            <table className="w-full my-8 text-left text-sm leading-relaxed">
                                <caption className="pb-3 text-left font-semibold">Shipping veterinary medicines within Germany</caption>
                                <thead className="border-b border-primary/20">
                                    <tr>
                                        <th scope="col" className="py-3 pr-3">Medicine and supplier</th>
                                        <th scope="col" className="py-3">When delivery is possible</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-primary/10">
                                        <th scope="row" className="py-3 pr-3 align-top">Non-prescription medicine</th>
                                        <td className="py-3 align-top">Order from a seller authorised to supply the product online. For a pharmacy-only product, use an authorised mail-order pharmacy.</td>
                                    </tr>
                                    <tr className="border-b border-primary/10">
                                        <th scope="row" className="py-3 pr-3 align-top">Prescription medicine from a pharmacy</th>
                                        <td className="py-3 align-top">The pharmacy needs a shipping permit and a valid veterinary prescription. The product must be authorised exclusively for non-food-producing animals. Ask the pharmacist to check the exact product.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="py-3 pr-3 align-top">Prescription medicine from your treating vet</th>
                                        <td className="py-3 align-top">In an individual case, your vet may send medicine from their practice dispensary for a non-food-producing animal they have already treated. They must have personally prescribed it and may send only enough for short-term continuation of that treatment.</td>
                                    </tr>
                                </tbody>
                            </table>


                    <h2 id="chronic">How do I arrange a refill?</h2>
                    <p>Call the practice while you still have some medicine left. Give your pet’s name, read out the name and strength on the pack, and say how many doses you have left. Ask whether the vet needs to see your pet again and when the next supply will be ready.</p>
                    <p>If cost is a concern, ask the vet whether a generic is suitable and what it costs for the prescribed quantity. If the practice sends the medicine, it may supply only enough for short-term continuation. Keep the invoice if you plan to claim on your pet insurance.</p>

                    <h2 id="emergency">What if I need the medicine after hours?</h2>
                    <h3 id="apotheke">If you already have a prescription</h3>
                    <p>Call the pharmacy on duty (<span lang="de">Notdienstapotheke</span>) to check whether it can fill your veterinary prescription and has the medicine in stock for collection.</p>
                    <h3>Emergency clinics</h3>
                    <p>During qualifying emergency visits, veterinary services are charged at two to four times the standard rate. The emergency fee is €50 before VAT (€59.50 including VAT). Medicines are billed separately. <a href="https://www.gesetze-im-internet.de/got_2022/__4.html">German emergency fee rules (§ 4 GOT)</a></p>
                    <p>If your pet needs urgent veterinary care or you’re worried about waiting for a dose, call a vet for advice. <Link to="/guides/pet-emergency-germany">Find emergency veterinary care</Link>.</p>
                    <p>For a routine prescription or refill, contact your treating practice. If you need a local practice, <Link to="/">find a vet in the directory</Link>.</p>
                </div>
            </ArticleLayout>
        </div>
    );
}
