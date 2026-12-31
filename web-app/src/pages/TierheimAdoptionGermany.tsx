/* @guide
{
    "url": "/blog/adopting-pet-tierheim-germany",
    "title": "Adopting a dog or cat from a German Tierheim",
    "emoji": "🏠",
    "category": "New Pet",
    "desc": "How to arrange a shelter visit, check the adoption fee and prepare for handover, with examples from Munich and Hannover.",
    "topics": ["new-pet", "adoption", "costs", "dog", "cat"],
    "relatedTopics": ["new-pet", "adoption", "housing", "registration", "costs"],
    "order": 35
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Adopting a dog or cat from a German Tierheim';
const description = 'How to arrange a shelter visit, check the adoption fee and prepare for handover, with examples from Munich and Hannover.';
const url = 'https://englishspeakinggermany.online/blog/adopting-pet-tierheim-germany';
const munich = 'https://tierschutzverein-muenchen.de/tiervermittlung/gnadenhof/informationen/haeufige-fragen';
const munichFees = 'https://tierschutzverein-muenchen.de/tiervermittlung/gnadenhof/informationen/gebuehren';
const hannover = 'https://tierheim-hannover.de/grundlagen-zur-tiervermittlung/';
const faqs = [
    { question: 'Can I use a passport if I have no German ID card?', answer: 'Both shelters list a Personalausweis (identity card). Tell the team which ID you have and ask whether they accept your passport and need proof of address. Get their answer before you make the trip.' },
    { question: 'Can someone help me with the German contract?', answer: 'Ask whether a member of staff can explain the contract in English or whether you can bring someone to interpret. You can also ask to read a copy before the handover so you have time to go through any care or follow-up conditions.' },
    { question: 'What if the animal I asked about is a poor match?', answer: 'Ask which part of the animal’s routine would be difficult in your home. A dog that can manage your stairs or a cat that already lives comfortably with other cats may suit you better. The staff can help you narrow the search.' },
];

export default function TierheimAdoptionGermany() {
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
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(title, description, url, '2026-07-11', '2026-12-05'))}</script>
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org', '@type': 'FAQPage',
                    mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
                })}</script>
            </Helmet>
            <ArticleHeader eyebrow="Shelter adoption" title={title} review="Sources checked 5 December 2026"
                lead="Found a dog or cat you’d like to meet? Start with the animal’s profile. In Munich, call to book an adoption appointment. In Hannover, send the questionnaire first. Ask what to bring and what the fee is for that animal before you travel." />
            <ArticleCover
                image="tierheim-adoption-cat-door"
                alt="A tortoiseshell cat sits beside a half-open sage-green door."
            />

            <TableOfContents items={[
                { id: 'why-tierheim', label: 'Arrange a visit' },
                { id: 'schutzgebuehr', label: 'Check the adoption fee' },
                { id: 'process', label: 'Meeting the animal' },
                { id: 'documents', label: 'ID and paperwork' },
                { id: 'after', label: 'Taking your pet home' },
                { id: 'faq', label: 'Questions before you sign' },
            ]} />
            <div className="prose">
                <h2 id="why-tierheim">How do I arrange a visit?</h2>
                <p><strong>Tierheim München.</strong> Call the number on the dog’s or cat’s profile. The animal-care teams take calls from 1 to 4 pm except on public holidays. The shelter also has public visiting hours, but adoption meetings are booked by phone. <a href={munich}>Munich adoption appointments</a></p>
                <p><strong>Tierheim Hannover.</strong> Use the <em>Selbstauskunft</em> (questionnaire about your household) linked under the animal’s description. The team arranges a meeting if the match looks promising. On public visitor days you can ask staff questions. Adoptions require a separate appointment. <a href={hannover}>Hannover adoption appointments</a></p>

                <h2 id="schutzgebuehr">What will I pay?</h2>
                <p>The <em>Schutzgebühr</em> is the adoption fee. Munich explains that it helps pay for care the shelter has already provided. Ask for the fee for the individual animal and which vaccinations or treatments are still due.</p>
                <div className="guide-table overflow-x-auto"><table>
                    <caption>Examples of adoption fees at two German shelters</caption>
                    <thead><tr><th scope="col">Shelter</th><th scope="col">Dogs</th><th scope="col">Cats</th></tr></thead>
                    <tbody>
                        <tr><th scope="row"><a href={munichFees}>Munich fee list</a></th><td>€450 for a puppy up to four months old. A two-year-old dog is in the €350 band.</td><td>€200 for a kitten up to six months. A two-year-old cat is in the €150 band.</td></tr>
                        <tr><th scope="row"><a href={hannover}>Hannover fee list</a></th><td>€250 is the standard fee for a dog over one year old. The shelter lists €350 for a female dog in this age group spayed there.</td><td>€120 for an unneutered kitten under six months. €180 for a neutered cat under one year.</td></tr>
                    </tbody>
                </table></div>
                <p>For an older animal or one with special care needs, ask the shelter for its individual quote. Ask for the vaccination dates, chip number and details of any surgery. Those records will help your vet estimate what comes next. <Link to="/blog/vet-costs-germany">Vet visit costs</Link> · <Link to="/blog/neutering-cost-germany">Neutering estimates</Link></p>

                <h2 id="process">What happens when we meet?</h2>
                <p>Describe an ordinary weekday in your household. How long would a dog be alone? Would a cat share space with another pet? Ask what the staff have observed that would help you decide. Hannover says dogs sometimes need several visits to get acquainted. <a href={hannover}>Hannover’s steps for meeting a dog</a></p>
                <p>If staff mention a <em>Vorkontrolle</em>, they mean a visit to your home before adoption. A <em>Nachkontrolle</em> is a follow-up afterward. Munich says its pre-adoption visits are arranged in advance and its follow-up visits are unannounced within the first three months. Ask what the contract for your animal says. <a href={munich}>Munich’s home visit policy</a></p>

                <h2 id="documents">What paperwork should I bring?</h2>
                <ul>
                    <li><strong>In Munich,</strong> bring your identity card. If you rent, the shelter asks for written permission from your landlord to keep a dog or cat. For a cat in a flat with a balcony, it also asks for permission to fit a safety net. The team asks for a written household questionnaire before signing the contract. <a href={munich}>Munich’s document checklist</a></li>
                    <li><strong>In Hannover,</strong> bring a valid identity card to sign the <em>Übereignungsvertrag</em> (transfer of ownership agreement) and pay the fee. If you’re collecting a cat, bring a sturdy, escape-proof carrier measuring at least 33 × 33 × 57 cm. <a href={hannover}>Hannover’s handover requirements</a></li>
                </ul>
                <p>If you rent elsewhere, ask the shelter what it needs in writing and check your lease. <Link to="/blog/pet-friendly-apartments-germany">Keeping a pet in a rented home</Link></p>

                <h2 id="after">What should I take home?</h2>
                <p>Before you leave, go through the contract and vaccination record with the team. Write down any medication, the next dose and whom to call with a question. Ask who updates the chip registration. Hannover says it registers adopted dogs and cats with TASSO in the new keeper’s name. <a href={hannover}>Hannover’s chip registration procedure</a> · <Link to="/blog/cat-registration-germany">Cat registration guide</Link></p>
                <p>Once you’re home, use the <Link to="/blog/new-pet-checklist-germany">first 30 days checklist</Link> to check local paperwork and plan the first vet visit. For a dog, look up your town’s registration deadline as soon as you take the dog in. <Link to="/blog/hundesteuer-dog-tax-germany">Dog tax paperwork</Link> · <Link to="/blog/pet-insurance-germany">Insurance options</Link> · <Link to="/blog/first-vet-visit-germany">What to bring to the vet</Link></p>

                <h2 id="faq">Questions before you sign</h2>
                {faqs.map(({ question, answer }) => <details className="guide-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
                <p><Link to="/">Find an English-speaking vet near you</Link>.</p>
            </div>
        </ArticleLayout>
    );
}
