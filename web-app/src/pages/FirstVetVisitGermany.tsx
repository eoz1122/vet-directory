/* @guide
{
    "url": "/blog/first-vet-visit-germany",
    "title": "🩺 First Vet Visit in Germany",
    "emoji": "🩺",
    "category": "Vet Care",
    "desc": "What to bring, what to ask, how GOT billing and invoices work, and when pet-passport rules matter.",
    "topics": ["vet-care", "new-pet", "costs", "language", "dog", "cat"],
    "relatedTopics": ["vet-care", "language", "billing", "travel"],
    "order": 49
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import PhraseList from '../components/PhraseList';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const TITLE = 'First Vet Visit in Germany: What to Bring (2026)';
const DESCRIPTION = 'Prepare for your first vet visit in Germany. Bring records and medicines, confirm language and payment, understand GOT fees, and request an itemised invoice.';
const CANONICAL_URL = 'https://englishspeakinggermany.online/blog/first-vet-visit-germany';

const ARTICLE_SCHEMA = generateArticleSchema(
    TITLE,
    DESCRIPTION,
    CANONICAL_URL,
    '2026-04-14',
    '2026-12-31',
);

const TABLE_OF_CONTENTS = [
    { id: 'choose', label: 'Book a visit in English' },
    { id: 'bring', label: 'Pack for the appointment' },
    { id: 'costs', label: 'Ask about costs and payment' },
    { id: 'phrases', label: 'German phrases for the visit' },
];

const CITY_LINKS = [
    ['Berlin', '/vets/berlin'],
    ['Hamburg', '/vets/hamburg'],
    ['Munich', '/vets/munich'],
    ['Frankfurt', '/vets/frankfurt'],
    ['Cologne', '/vets/cologne'],
    ['Stuttgart', '/vets/stuttgart'],
];

const APPOINTMENT_CHECKLIST = [
    'Vaccination and medical records you already have, including any test results or discharge letters.',
    'Your pet’s medicines or clear photos of their labels. Note the dose and when you last gave it.',
    'A short symptom timeline on your phone. When did it start? What changed? A photo or video can help if the symptom comes and goes.',
    'A secure carrier for your cat or a lead for your dog. If your pet finds handling difficult, tell reception when you book.',
];

const GERMAN_PHRASES = [
    ['Sprechen Sie Englisch?', 'Do you speak English?'],
    ['Ist das dringend?', 'Is this urgent?'],
    ['Welche Möglichkeiten gibt es?', 'What options are available?'],
    ['Was sind die Vorteile, Risiken und Alternativen?', 'What are the benefits, risks and alternatives?'],
    ['Können Sie mir die voraussichtlichen Kosten erklären?', 'Can you explain the expected costs?'],
    ['Bitte geben Sie mir eine detaillierte Rechnung.', 'Please give me an itemised invoice.'],
] as const;

const externalLinkClass = 'font-bold text-accent underline decoration-accent/30 underline-offset-4 hover:text-primary';

export default function FirstVetVisitGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{TITLE}</title>
                <meta name="description" content={DESCRIPTION} />
                <meta property="og:title" content={TITLE} />
                <meta property="og:description" content={DESCRIPTION} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={CANONICAL_URL} />
                <link rel="canonical" href={CANONICAL_URL} />
                <script type="application/ld+json">{JSON.stringify(ARTICLE_SCHEMA)}</script>
            </Helmet>

            <ArticleLayout>
                        <span className="text-accent-ink font-bold tracking-wider text-sm uppercase">
                            Vet Care Guide
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-6 leading-tight">
                            First Vet Visit in Germany: What to Bring and Ask
                        </h1>
                        <p className="text-sm text-primary/60 mb-8">
                            Reviewed against official German and EU guidance on 6 December 2026.
                        </p>

                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <p className="guide-note text-xl">
                                <strong lang="de">Guten Tag, ich möchte einen Termin für meinen Hund vereinbaren. Ist ein Termin auf Englisch möglich?</strong>
                            </p>
                            <p>
                                “Hello, I’d like to book an appointment for my dog. Could we have the appointment in English?”
                                For a cat, say <span lang="de">meine Katze</span> in place of <span lang="de">meinen Hund</span>.
                            </p>
                            <p>
                                If you think your pet needs urgent care, call the emergency service now.
                                The <Link to="/guides/pet-emergency-germany" className={externalLinkClass}>Pet emergency guide</Link> helps you find whom to call.
                            </p>
                        </div>
                        <ArticleCover
                            image="vet-booking-calendar"
                            alt="A tabby cat rests a paw on a calendar marked with a speech bubble."
                        />
                        <TableOfContents items={TABLE_OF_CONTENTS} />
                        <div className="prose prose-lg text-primary/80 max-w-none">
                            <h2 id="choose" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Book a visit in English
                            </h2>
                            <p>
                                Tell reception why you’re calling. “My cat needs a check-up” and “My cat stopped eating yesterday”
                                give them different information when they decide how soon to see you. Ask who can see your pet in English
                                on the day. A practice may have one English-speaking vet who works particular shifts.
                            </p>
                            <p>
                                If reception answers in German, use these{' '}
                                <Link to="/blog/german-vet-survival-kit-phrases#making-appointments" className={externalLinkClass}>
                                    German phrases for calling the vet
                                </Link>{' '}
                                to ask for English, book a time and confirm the address.
                            </p>
                            <p>
                                The listing status tells you where our language information came from. Our{' '}
                                <Link to="/quality-promise" className={externalLinkClass}>Directory quality promise</Link> explains each label.
                            </p>

                            <div className="guide-entry my-6 not-prose">
                                <p className="font-bold text-primary mb-4">Find a practice near you</p>
                                <div className="flex flex-wrap gap-3">
                                    {CITY_LINKS.map(([city, path]) => (
                                        <Link
                                            key={path}
                                            to={path}
                                            className="guide-secondary-action min-h-11 inline-flex items-center px-4 py-2 font-bold text-sm transition-colors"
                                        >
                                            {city}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <h2 id="bring" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Pack for the appointment
                            </h2>
                            <p>
                                Start with what you already have at home. If your records are still with a previous practice, ask which ones to send ahead.
                            </p>
                            <ul className="space-y-3">
                                {APPOINTMENT_CHECKLIST.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <p>
                                Ask before bringing a sample. Reception can tell you whether the vet needs one, how fresh it should be
                                and what container to use. If your pet needs urgent care, call straight away.
                            </p>

                            <h3 id="appointment" className="scroll-mt-24">In the consulting room</h3>
                            <p>
                                Start with the main concern and the symptom timeline. Mention known conditions,
                                allergies, recent travel and all medicines. If you do not understand a term, ask the vet
                                to rephrase it or write it down.
                            </p>
                            <p>
                                If the vet suggests a test, ask what the result would change and what the benefits, risks and alternatives
                                are. Ask about expected costs before you agree. An estimate is not a fixed quote. The vet may find something
                                during the examination that changes the plan. The German veterinary chamber explains how fees work in its{' '}
                                <a href="https://www.bundestieraerztekammer.de/tieraerzte/beruf/got/" className={externalLinkClass}>
                                    Official GOT guide for pet owners
                                </a>.
                            </p>

                            <h3 id="vaccination" className="scroll-mt-24">Vaccination records and travel paperwork</h3>
                            <p>
                                If you have a vaccination booklet or pet passport, bring it. Ask the vet to mark what is due next
                                for your pet and when. Your pet’s age, health, past vaccinations and travel plans all matter. See the{' '}
                                <a
                                    href="https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00063989/Impfleitlinie_Kleintiere_2025-01-06.pdf"
                                    className={externalLinkClass}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    StIKo Vet vaccination guidance
                                </a>{' '}
                                for the German recommendations for small animals.
                            </p>
                            <p>
                                Unsure which doses your dog or cat has had? Here’s{' '}
                                <Link to="/blog/pet-vaccination-costs-germany#who-decides" className={externalLinkClass}>
                                    how to read the vaccination record
                                </Link>{' '}
                                before your visit.
                            </p>
                            <p>
                                An EU pet passport is a travel document for dogs, cats and ferrets. An authorised veterinarian can issue one for an EU resident. If you have a trip planned, tell the vet
                                the destination and dates. For a pet being microchipped, the microchip must be in place before the rabies vaccination
                                used for travel. The destination and vaccination history affect when you can leave.
                            </p>
                            <p>
                                Read the{' '}
                                <a
                                    href="https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/faqs_en"
                                    className={externalLinkClass}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    European Commission pet passport FAQ
                                </a>{' '}
                                and our{' '}
                                <Link to="/blog/eu-pet-passport-germany#how-to" className={externalLinkClass}>
                                    EU pet passport guide
                                </Link>{' '}
                                before relying on a document for travel.
                            </p>

                            <h2 id="costs" className="text-2xl font-bold text-primary mt-12 mb-4 scroll-mt-24">
                                Ask about costs and payment
                            </h2>
                            <p>
                                Ask what the examination is likely to cost and whether a blood test or medicine would add to the bill.
                                Germany’s veterinary fee schedule is called the <span lang="de">Gebührenordnung für Tierärztinnen und Tierärzte</span> (GOT).
                                For ordinary services, the practice generally charges one to three times the GOT base rate for each service.
                                Medicines, materials and VAT can also affect the total.
                            </p>
                            <p>
                                See the{' '}
                                <Link to="/blog/vet-costs-germany" className={externalLinkClass}>
                                    German vet costs and GOT guide
                                </Link>{' '}
                                for the ordinary and emergency fee rules.
                            </p>
                            <p>
                                Before a planned dental procedure, our{' '}
                                <Link to="/blog/pet-dental-care-germany" className={externalLinkClass}>
                                    Dental care costs and appointment guide
                                </Link>{' '}
                                explains which GOT items can appear and which questions to ask about anaesthesia,
                                imaging, extractions and follow-up.
                            </p>
                            <div className="guide-entry my-6 not-prose">
                                <h3 className="font-bold text-primary mb-3">What a GOT invoice must show</h3>
                                <p className="text-primary/75 leading-relaxed">
                                    The invoice must include the date, species, diagnosis or reason for consultation,
                                    service number, amount and VAT. Additional medicines, materials and other permitted
                                    charges must be shown separately where required. Keep the itemised invoice. You can get a further breakdown on request.
                                </p>
                                <p>
                                    If you see <em lang="de">Anzahl</em> or <em lang="de">Faktor</em> on the bill, our guide to{' '}
                                    <Link to="/blog/vet-costs-germany#invoice" className={externalLinkClass}>
                                        reading a German vet invoice
                                    </Link>{' '}
                                    explains how to check the quantity and rate for each service.
                                </p>
                                <a
                                    href="https://www.gesetze-im-internet.de/got_2022/__7.html"
                                    className="mt-4 min-h-11 inline-flex items-center font-bold text-accent underline decoration-accent/30 underline-offset-4 hover:text-primary"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Official GOT invoice rules
                                </a>
                            </div>

                            <h3 id="payment" className="scroll-mt-24">How to pay</h3>
                            <p>
                                Payment arrangements vary by practice. Ask about payment methods before the appointment. For example, if you plan to use a card, ask whether the practice takes yours.
                            </p>
                            <p>
                                If you have insurance, check the policy's claim process, reimbursement limits, waiting
                                periods, exclusions and any pre-authorisation requirement. Keep the invoice and medical
                                documents. The practice can explain its bill, but only the insurer can confirm how your
                                policy will handle a claim.
                            </p>

                            <h3 id="after" className="scroll-mt-24">Before you leave</h3>
                            <ul>
                                <li>Repeat medication dose, timing, duration and storage instructions back to the team.</li>
                                <li>Ask which changes mean you should call sooner or seek urgent care.</li>
                                <li>Confirm when and how results will arrive and whether a follow-up is needed.</li>
                                <li>Request relevant records and an itemised invoice for your files.</li>
                                <li>Check that any travel-document entry is complete before leaving.</li>
                            </ul>

                            <h3 id="phrases" className="scroll-mt-24">German phrases for the visit</h3>
                            <PhraseList pairs={GERMAN_PHRASES} />

                            <div className="guide-emphasis text-secondary my-12 not-prose">
                                <h2 className="text-2xl font-bold text-accent mb-4 mt-0">
                                    Save the practice number
                                </h2>
                                <p className="opacity-90 leading-relaxed">
                                    Add the practice to your contacts and ask which service to call when it is closed. Save that number too.
                                </p>
                                <Link
                                    to="/"
                                    className="guide-action mt-6 min-h-12 inline-flex items-center gap-2 px-6 py-3 font-bold transition-colors"
                                >
                                    Find an English-speaking vet
                                </Link>
                            </div>
                        </div>
            </ArticleLayout>
        </div>
    );
}
