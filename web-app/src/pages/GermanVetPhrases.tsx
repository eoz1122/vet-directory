/* @guide
{
    "url": "/blog/german-vet-survival-kit-phrases",
    "title": "German phrases for calling the vet",
    "emoji": "🩺",
    "category": "Safety",
    "desc": "A call you can read aloud, with German and English phrases for describing symptoms, asking for help and checking instructions.",
    "topics": ["vet-care", "emergency", "language", "dog", "cat"],
    "order": 33
}
*/
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'Calling the vet in German';
const description = 'Read a short call aloud in German, describe what changed for your dog or cat and check the vet’s instructions. Each phrase has an English translation.';
const url = 'https://englishspeakinggermany.online/blog/german-vet-survival-kit-phrases';

function PhraseList({ pairs }: { pairs: [string, string][] }) {
    return (
        <dl className="space-y-4">
            {pairs.map(([german, english]) => (
                <div key={german}>
                    <dt lang="de" className="font-bold">{german}</dt>
                    <dd className="m-0">{english}</dd>
                </div>
            ))}
        </dl>
    );
}

export default function GermanVetPhrases() {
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
                <ArticleHeader eyebrow="German vet phrases" title={title}
                    lead={<>
                        <strong id="survival-kit" lang="de" className="block">Guten Tag. Meine Katze frisst seit gestern nicht mehr. Wann können wir vorbeikommen?</strong>
                        <span className="mt-2 block">Hello. My cat hasn’t eaten since yesterday. When can we come in?</span>
                    </>}
                    review="German and English phrases checked 8 December 2026" />
                <p className="guide-note">If it’s urgent, open with <strong lang="de">„Ich glaube, es ist ein Notfall.“</strong> (I think it’s an emergency.) Describe what’s happening. <Link to="/guides/pet-emergency-germany">Find emergency veterinary care</Link>.</p>
                <ArticleCover
                    image="german-vet-phrases-schnauzer-speech"
                    alt="A salt-and-pepper schnauzer beside a speech bubble with a coral paw print."
                />

                <TableOfContents items={[
                    { id: 'making-appointments', label: 'Ask for English or an appointment' },
                    { id: 'symptoms', label: 'Describe what changed' },
                    { id: 'anatomy', label: 'Show where it hurts' },
                    { id: 'questions', label: 'Check the vet’s instructions' },
                ]} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="making-appointments">What if I need to speak English?</h2>
                    <p>You can ask whoever answers the phone. For a routine appointment, say what you’d like to book.</p>
                    <PhraseList pairs={[
                        ['Können wir auf Englisch sprechen?', 'Can we speak in English?'],
                        ['Ist jemand da, der Englisch spricht?', 'Is there someone there who speaks English?'],
                        ['Ich möchte einen Termin für meinen Hund vereinbaren.', 'I’d like to make an appointment for my dog.'],
                        ['An welche Adresse sollen wir kommen?', 'Which address should we come to?'],
                    ]} />

                    <h2 id="symptoms">What changed, and when did it start?</h2>
                    <p>Choose the line that fits what you’ve seen. You can use your pet’s name in place of <span lang="de">mein Hund</span> (my dog) or <span lang="de">meine Katze</span> (my cat).</p>
                    <PhraseList pairs={[
                        ['Mein Hund humpelt seit heute Morgen.', 'My dog has been limping since this morning.'],
                        ['Meine Katze hat heute zweimal erbrochen.', 'My cat has vomited twice today.'],
                        ['Mein Hund hat seit gestern Durchfall.', 'My dog has had diarrhoea since yesterday.'],
                        ['Meine Katze kratzt sich öfter als sonst.', 'My cat is scratching more often than usual.'],
                        ['Mein Hund wirkt heute sehr schlapp.', 'My dog seems very low on energy today.'],
                    ]} />
                    <p id="emergency-note">If the practice asks <strong lang="de">„Seit wann?“</strong> (Since when?), a short answer is enough. <span lang="de">„Seit gestern Abend.“</span> means “Since yesterday evening.” If you’re unsure, say <span lang="de">„Ich weiß es nicht genau.“</span> (I’m not sure).</p>

                    <h2 id="anatomy">How do I show where it hurts?</h2>
                    <p>At the practice, you can point and use one of these short answers.</p>
                    <PhraseList pairs={[
                        ['Hier, an der linken Pfote.', 'Here, on the left paw.'],
                        ['Hier, am rechten Ohr.', 'Here, on the right ear.'],
                        ['Hier, am Bauch.', 'Here, on the belly.'],
                        ['Hier, am Rücken.', 'Here, on the back.'],
                        ['Hier, am linken Auge.', 'Here, by the left eye.'],
                    ]} />

                    <h2 id="questions">How do I check I’ve understood?</h2>
                    <p>If you missed a word on the phone, ask the person to repeat it. Before you leave the practice, ask for any instructions you’ll need at home in writing.</p>
                    <PhraseList pairs={[
                        ['Könnten Sie das bitte etwas langsamer wiederholen?', 'Could you repeat that a little more slowly, please?'],
                        ['Darf meine Katze vor dem Termin fressen oder trinken?', 'May my cat eat or drink before the appointment?'],
                        ['Welche Karten akzeptieren Sie?', 'Which cards do you accept?'],
                        ['Wie viel soll ich geben und wie oft?', 'How much should I give and how often?'],
                        ['Können Sie mir das bitte aufschreiben?', 'Could you write that down for me, please?'],
                        ['Wann soll ich wieder anrufen?', 'When should I call again?'],
                    ]} />
                    <p>For paperwork, payment and what to bring, see <Link to="/blog/first-vet-visit-germany">your first vet visit in Germany</Link>.</p>
                </div>
            </ArticleLayout>
        </div>
    );
}
