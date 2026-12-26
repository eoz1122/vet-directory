/* @guide
{
    "url": "/blog/cat-microchipping-germany",
    "title": "Cat microchipping in Germany: the vet visit",
    "emoji": "🐱",
    "category": "Bureaucracy",
    "desc": "Ask the vet to scan an existing chip, get the number in writing and check who will register it.",
    "topics": ["cat", "registration", "safety", "moving", "legal"],
    "order": 53
}
*/
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ArticleCover from '../components/ArticleCover';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const ARTICLE_TITLE = 'Cat Microchipping in Germany: What to Ask the Vet';
const ARTICLE_DESCRIPTION = 'What to ask a German vet about scanning or fitting a microchip, how to check the registry record and which documents to bring for EU travel.';
const ARTICLE_URL = 'https://englishspeakinggermany.online/blog/cat-microchipping-germany';
const DATE_PUBLISHED = '2026-05-19';
const DATE_MODIFIED = '2026-12-06';
const articleSchema = generateArticleSchema(
    ARTICLE_TITLE,
    ARTICLE_DESCRIPTION,
    ARTICLE_URL,
    DATE_PUBLISHED,
    DATE_MODIFIED
);

const CatMicrochippingGermany: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans bg-secondary/20">
            <Helmet>
                <title>{ARTICLE_TITLE}</title>
                <meta name="description" content={ARTICLE_DESCRIPTION} />
                <link rel="canonical" href={ARTICLE_URL} />
                <meta property="og:title" content={ARTICLE_TITLE} />
                <meta property="og:description" content={ARTICLE_DESCRIPTION} />
                <meta property="og:url" content={ARTICLE_URL} />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
            </Helmet>

            <ArticleLayout>
                <h1>Cat Microchipping in Germany: What to Ask the Vet</h1>
                <p className="text-sm text-primary/70">Reviewed 6 December 2026</p>
                <p className="guide-note" id="why-now">If you don’t know whether your cat already has a chip, ask the vet to scan your cat first. Bring any adoption papers, vaccination booklet or passport so you can compare the number on the scanner with the number on paper.</p>
                <ArticleCover
                    image="cat-microchipping-ginger-tabby-reader"
                    alt="A ginger tabby sitting beside a teal microchip reader."
                />

                <TableOfContents items={[
                    { id: 'what-it-involves', label: 'At the vet' },
                    { id: 'registration-databases', label: 'Connect the chip to your phone number' },
                    { id: 'eu-passport', label: 'If you’re travelling' },
                ]} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="what-it-involves">What should I ask at the appointment?</h2>
                    <p><span lang="de">„Können Sie bitte den Chip auslesen?“</span> means “Could you read the chip, please?” The scanner displays an identification number. A chip cannot show where your cat is.</p>
                    <ul id="checklist">
                        <li><strong>If the vet finds a chip,</strong> ask them to read out the number while you check your paperwork. Get any mismatch sorted out before using the number on a form.</li>
                        <li><strong>If your cat needs a chip,</strong> ask what the appointment will cost, including the chip, implantation and any examination. The vet inserts the transponder under the skin. Ask them to scan it afterwards and give you the number in writing.</li>
                        <li><strong>Before you leave,</strong> ask who will register the number and where the confirmation will go. A sticker in a booklet records the number. You still need to check that the registry has your phone number.</li>
                    </ul>
                    <h2 id="registration-databases">Connect the chip to your phone number</h2>
                    <p>If you adopted your cat, ask the shelter which registry holds the record and how to transfer it to you. TASSO has a <a href="https://www.tasso.net/Tierregister/Transponderabfrage">chip-number lookup</a> for its own register. FINDEFIX is the <a href="https://www.findefix.com/haustier-online-registrieren/">German Animal Welfare Federation’s pet register</a>. A search in one register tells you only what that register holds.</p>
                    <p id="current-law">If your cat roams outside, your town decides which identification it accepts and where you must register. Düsseldorf, for example, has its own city register. <Link to="/blog/cat-registration-germany#city-rules">Check the registration rule where you live</Link>.</p>
                    <p>The <a href="https://www.gesetze-im-internet.de/tierschg/__13b.html">Federal cat-protection law</a> allows local rules. For Berlin and Hamburg, check the city’s instructions before giving a cat unsupervised outdoor access. <a href="https://www.berlin.de/sen/verbraucherschutz/aufgaben/tierschutz/katzenschutzverordnung/artikel.1206331.php">Official Berlin cat rules</a> · <a href="https://www.hamburg.de/go/katzenschutzverordnung">Official Hamburg cat rules</a></p>
                    <p>You may also have seen reports of EU-wide microchipping. For private owners who keep cats without placing them on the market, the new EU identification and registration requirement applies from 31 August 2041. Local outdoor-cat rules already apply in designated areas. <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202601818#page=33">EU Regulation 2026/1818, Article 20(7)</a></p>
                    <h2 id="eu-passport">If you’re travelling with your cat</h2>
                    <p>Tell the vet your route and travel date when you book. For an ordinary trip between EU countries, an authorised vet can issue the EU pet passport. Ask them to check the identification and rabies entries together. For a microchipped cat, the vet must implant or read the chip before giving the rabies vaccination used for travel. The usual wait is at least 21 days after completion of the primary vaccination.</p>
                    <p>If you’re entering the EU from elsewhere, check the documents for that journey before arranging the appointment. <a href="https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_en.htm">EU pet travel rules by route</a> · <Link to="/blog/eu-pet-passport-germany">Pet passports in Germany</Link></p>
                    <p>Find a practice: <Link to="/vets/berlin">English-speaking vets in Berlin</Link> · <Link to="/vets/hamburg">English-speaking vets in Hamburg</Link>.</p>
                </div>
            </ArticleLayout>
        </div>
    );
};

export default CatMicrochippingGermany;
