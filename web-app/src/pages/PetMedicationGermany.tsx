/* @guide
{
    "url": "/blog/pet-medication-germany-guide",
    "title": "💊 Pet Medication Guide",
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
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { appendUTM } from '../utils/url';
import { generateArticleSchema } from '../utils/schema';

export default function PetMedicationGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>How to Get Pet Medication in Germany: The Complete Guide | EnglishSpeakingVets</title>
                <meta name="description" content="A complete guide to getting pet medication in Germany. Learn about prescriptions (Rezept), pharmacies (Apotheke), online pet pharmacies like Medpets, and how the German vet medication system works." />
                <meta name="keywords" content="pet medication Germany, dog medication Germany, cat medication Germany, veterinaray prescription Germany, Medpets Germany, Tierapotheke, apothekenpflichtig, rezeptpflichtig" />
                <meta property="og:title" content="How to Get Pet Medication in Germany: The Complete Guide" />
                <meta property="og:description" content="A complete guide to getting pet medication in Germany. Learn about prescriptions (Rezept), pharmacies (Apotheke), online pet pharmacies like Medpets, and how the German vet medication system works." />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content="https://englishspeakinggermany.online/blog/pet-medication-germany-guide" />
                <link rel="canonical" href="https://englishspeakinggermany.online/blog/pet-medication-germany-guide" />
                <script type="application/ld+json">
                    {JSON.stringify(generateArticleSchema(
                        "How to Get Pet Medication in Germany: The Complete Guide",
                        "A complete guide to getting pet medication in Germany. Learn about prescriptions (Rezept), pharmacies (Apotheke), online pet pharmacies like Medpets, and how the German vet medication system works.",
                        "https://englishspeakinggermany.online/blog/pet-medication-germany-guide",
                        "2025-01-01",
                        "2026-11-29"
                    ))}
                </script>
            </Helmet>

            <ArticleLayout>
                        <span className="text-accent-ink font-bold tracking-wider text-sm uppercase">Health & Medication Guide</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mt-2 mb-8 leading-tight">
                            💊 How to Get Pet Medication in Germany: <br />Your Complete Guide
                        </h1>

                        <TableOfContents items={[
                            { id: 'introduction', label: 'The Rules of the Game' },
                            { id: 'system', label: 'How the System Works' },
                            { id: 'vet-dispensed', label: 'Buying from Your Vet' },
                            { id: 'prescriptions', label: 'Getting a Prescription' },
                            { id: 'online-ordering', label: 'Ordering Online' },
                            { id: 'categories', label: 'Shipping rules by supplier' },
                            { id: 'apotheke', label: 'After-hours pharmacies' },
                            { id: 'chronic', label: 'Saving on Chronic Meds' },
                            { id: 'emergency', label: 'Emergency Medication' }
                        ]} />

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <h2 id="introduction" className="text-3xl font-bold text-primary mt-12 mb-6 scroll-mt-24 text-center italic border-b border-primary/5 pb-6">
                                Buying pet medicine from your vet or a pharmacy
                            </h2>

                            <p className="mb-6">
                                Your cat needs flea treatment. Your dog is on chronic medication for arthritis. Or your vet just prescribed antibiotics after surgery. Now you're standing outside the clinic wondering: where do I actually <em>get</em> this medication?
                            </p>

                            <p className="mb-8">
                                In Germany, the pet medication system works differently than in many other countries. Some meds you get directly from your vet, some you can order online, and some require prescriptions that you'll need to navigate carefully. It's not complicated once you understand the rules—but those rules aren't always obvious to expats.
                            </p>

                            <h2 id="system" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center">The German System: How Pet Medication Works</h2>
                            <p>
                                In Germany, veterinarians have something called <strong>Dispensierrecht</strong> (dispensing right). This means your vet is legally allowed to stock, prescribe, and sell medications directly to you.
                            </p>

                            <div className="grid md:grid-cols-3 gap-6 my-12 not-prose">
                                <div className="guide-entry">
                                    <h4 className="font-bold text-red-600 mb-2 uppercase text-xs tracking-widest">Prescription-Only</h4>
                                    <p className="text-[10px] uppercase font-black text-primary/40 mb-3 tracking-tighter">Verschreibungspflichtig</p>
                                    <p className="text-sm text-primary/70">You need a veterinary prescription. Ask about collection or check the <a href="#categories" className="underline">shipping rules for your medicine</a>.</p>
                                </div>
                                <div className="guide-entry">
                                    <h4 className="font-bold text-accent mb-2 uppercase text-xs tracking-widest">Pharmacy-Only (Non-Prescription)</h4>
                                    <p className="text-[10px] uppercase font-black text-primary/40 mb-3 tracking-tighter">Apothekenpflichtig</p>
                                    <p className="text-sm text-primary/70">Some medicines require a pharmacy even without a prescription. Your treating vet can also dispense them.</p>
                                </div>
                                <div className="guide-entry">
                                    <h4 className="font-bold text-primary mb-2 uppercase text-xs tracking-widest">Over-the-Counter</h4>
                                    <p className="text-[10px] uppercase font-black text-primary/40 mb-3 tracking-tighter">Freiverkäuflich</p>
                                    <p className="text-sm text-primary/70">Shampoos, basic supplements, grooming. <strong>Available everywhere</strong> (pet stores, DM, Amazon).</p>
                                </div>
                            </div>

                            <h2 id="vet-dispensed" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center text-primary">Getting Medication Directly from Your Vet</h2>
                            <p>
                                This is the most common way to get pet medication in Germany. Your vet examines your pet, prescribes treatment, and sells you the medication on the spot.
                            </p>

                            <div className="guide-entry my-8 not-prose">
                                <div className="grid md:grid-cols-2 gap-8 font-medium">
                                    <div>
                                        <h4 className="text-green-600 font-bold mb-4 uppercase text-xs tracking-widest">✅ The Pros</h4>
                                        <ul className="space-y-2 text-sm text-primary/70">
                                            <li>Immediate medication in hand</li>
                                            <li>Guaranteed authenticity</li>
                                            <li>Professional dosage guidance</li>
                                            <li>No paperwork needed</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-500 font-bold mb-4 uppercase text-xs tracking-widest">❌ The Cons</h4>
                                        <ul className="space-y-2 text-sm text-primary/70">
                                            <li>Ask for the practice price before you decide where to buy.</li>
                                            <li>Limited to what's in stock</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <h2 id="prescriptions" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center">Getting a Prescription (Rezept)</h2>
                            <p>
                                Ask your vet how to get the prescribed medicine. If you plan to use a pharmacy, ask whether it has the product and whether collection or delivery is available.
                            </p>

                            <div className="guide-emphasis text-secondary my-10 not-prose">
                                <h3 className="text-xl font-bold text-accent mb-6 flex items-center gap-2">
                                    How to ask (The "Rezept" Phrase)
                                </h3>
                                <div className="space-y-6 italic">
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-primary/70 font-bold mb-1">In German:</p>
                                        <p className="text-lg font-bold">"Kann ich für mein Tier ein Rezept bekommen? Kann das Medikament verschickt werden, oder soll ich es abholen?"</p>
                                        <p className="text-xs text-primary/70">Can I get a prescription for my pet? Can the medicine be shipped, or should I collect it?</p>
                                    </div>
                                </div>
                            </div>

                            <p className="guide-note mb-8 font-bold text-primary">
                                Ask your vet whether there is a fee for issuing a written prescription. Add any prescription fee to the pharmacy total when comparing it with the price of buying directly from the practice.
                            </p>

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
                                <a href={appendUTM("https://www.shop-apotheke.com")} onClick={() => trackAffiliateClick('ShopApotheke', 'PetMedication_Page')} target="_blank" rel="noopener" className="guide-resource block transition-all group">
                                    <h4 className="font-bold text-primary text-xl group-hover:text-accent transition-colors">Shop-Apotheke</h4>
                                    <p className="text-xs text-primary/70 mb-4">Fastest Delivery (App available)</p>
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

                            <h2 id="chronic" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center">Chronic Medications: How to Save</h2>
                            <p>
                                If your pet is on long-term medication (arthritis, thyroid, heart disease), the costs add up fast.
                            </p>
                            <div className="guide-entry overflow-hidden my-8 not-prose">
                                <div className="p-8 space-y-6">
                                    <div className="flex gap-4">
                                        <div className="guide-badge w-10 h-10 flex items-center justify-center text-accent text-xl shrink-0 font-black">1</div>
                                        <div>
                                            <p className="font-bold text-primary italic leading-tight text-lg underline mb-1">Ask for Generic</p>
                                            <p className="text-sm text-primary/70">Ask your vet whether a generic is suitable for your pet and what it would cost for the prescribed quantity.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 border-t border-primary/5 pt-6">
                                        <div className="guide-badge w-10 h-10 flex items-center justify-center text-accent text-xl shrink-0 font-black">2</div>
                                        <div>
                                            <p className="font-bold text-primary text-lg italic mb-1">Planning a refill</p>
                                            <p className="text-sm text-primary/70">Ask your vet which pack size fits the treatment plan. If the practice sends the medicine, it may supply only enough for short-term continuation.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 border-t border-primary/5 pt-6">
                                        <div className="guide-badge w-10 h-10 flex items-center justify-center text-accent text-xl shrink-0 font-black">3</div>
                                        <div>
                                            <p className="font-bold text-primary text-lg italic mb-1">Check Your Insurance</p>
                                            <p className="text-sm text-primary/70">Check your policy for medication cover, limits and any amount you pay yourself. Keep the invoice if you plan to make a claim.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <h2 id="emergency" className="text-3xl font-bold text-primary mt-16 mb-6 scroll-mt-24 text-center">Emergency Medication: After-Hours</h2>
                            <p>
                                If your pet needs medication outside of normal vet hours, you have two real options:
                            </p>
                            <div className="grid md:grid-cols-2 gap-6 my-10 not-prose">
                                <div className="guide-emphasis text-secondary">
                                    <h4 className="font-bold text-accent mb-2 flex items-center gap-2">🏪 Emergency Clinics</h4>
                                    <p className="text-xs text-primary/70 leading-relaxed italic">During qualifying emergency visits, veterinary services are charged at two to four times the standard rate. The emergency fee is €50 before VAT (€59.50 including VAT). Medicines are billed separately.</p>
                                </div>
                                <div className="guide-note">
                                    <h4 id="apotheke" className="font-bold text-primary mb-2 flex items-center gap-2">💊 Human Notdienst</h4>
                                    <p className="text-xs text-primary/70 leading-relaxed italic">Call the duty pharmacy to ask whether it can fill your veterinary prescription and has the medicine in stock for collection.</p>
                                </div>
                            </div>

                            <div className="guide-note my-16 text-center not-prose">
                                <h3 className="text-2xl font-bold text-primary mb-4">Need a new prescription?</h3>
                                <p className="mb-8 text-primary/80 italic font-medium">
                                    For a new prescription or a refill, ask your vet which collection or delivery options apply to your pet.
                                </p>
                                <Link
                                    to="/"
                                    className="guide-action inline-block font-black py-4 px-10 transition-all"
                                >
                                    Find a Vet for Prescriptions →
                                </Link>
                            </div>
                        </div>
            </ArticleLayout>
        </div>
    );
}
