/* @guide
{
    "url": "/blog/pet-sitting-germany",
    "title": "Choosing a pet sitter in Germany",
    "emoji": "🏡",
    "category": "Living",
    "desc": "Questions for your first meeting, what to check before you book and a handover checklist for your dog or cat.",
    "topics": ["living", "travel", "dog", "cat"],
    "order": 18
}
*/
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { trackAffiliateClick } from '../utils/analytics';
import ArticleCover from '../components/ArticleCover';
import ArticleHeader from '../components/ArticleHeader';
import ArticleLayout from '../components/ArticleLayout';
import TableOfContents from '../components/TableOfContents';
import { generateArticleSchema } from '../utils/schema';

const title = 'What should I ask a pet sitter before booking?';
const pageTitle = 'Pet sitting in Germany: meeting the sitter and handing over care';
const description = 'Choose a sitter for your dog or cat in Germany. Ask about the daily routine, compare booking terms and leave clear instructions for meals, medicine and urgent care.';
const url = 'https://englishspeakinggermany.online/blog/pet-sitting-germany';

export default function PetSittingGermany() {
    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>{`${pageTitle} | EnglishSpeakingVets`}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="article" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
                <meta property="og:url" content={url} />
                <link rel="canonical" href={url} />
                <script type="application/ld+json">{JSON.stringify(generateArticleSchema(title, description, url, '2025-01-01', '2026-12-07'))}</script>
            </Helmet>
            <ArticleLayout>
                <ArticleHeader eyebrow="Pet sitting in Germany" title={title}
                    lead="Meet the sitter where your pet will spend the day. If they’ll come to you, show them the door your cat tries to slip through or how your dog’s harness fastens. If your pet will stay with them, ask to see where they’ll eat and sleep and who else will be there."
                    review="German liability rules and Pawshake booking terms checked 7 December 2026" />
                <ArticleCover
                    image="pet-sitting-calico-house-key"
                    alt="A calico cat beside a brass house key with a coral paw-shaped fob."
                />

                <TableOfContents items={[
                    { id: 'meeting', label: 'Questions for the first meeting' },
                    { id: 'checklist', label: 'Copy the handover checklist' },
                    { id: 'options', label: 'Compare care arrangements' },
                    { id: 'costs', label: 'Ask for the full price' },
                    { id: 'legal', label: 'Check liability and booking terms' },
                ]} />
                <div className="prose prose-lg text-primary/80 max-w-none">
                    <h2 id="meeting">“Can you walk me through a normal day?”</h2>
                    <p>Start with your pet’s usual morning, then let the sitter describe theirs. If your dog needs a lunchtime walk, what happens on a day the sitter works away from home? If your cat hides from visitors, how will the sitter check that they’ve seen her and that she’s eaten?</p>
                    <ul>
                        <li><strong>Who else will be there?</strong> Ask about resident pets, visiting dogs and anyone who shares the care. At a boarding facility, ask who is on site overnight and how they separate animals that need space.</li>
                        <li><strong>How long will my pet be alone?</strong> Get the visit times and length, the longest gap between them and the name of the person who could take over if the sitter falls ill.</li>
                        <li><strong>What would you do if my pet stopped eating or got out?</strong> Listen for who they’d call and how they’d reach a vet. Show them the carrier or lead. If your pet goes missing, leave a recent photo and the <Link to="/blog/lost-dog-cat-germany">lost-pet checklist</Link>.</li>
                    </ul>
                    <p>If you’re unsure how the arrangement will work, book a short visit or join the sitter on a walk before committing to the whole trip.</p>

                    <h2 id="checklist">What should I leave with the sitter?</h2>
                    <p>Copy these six lines into a note, fill them in and give the sitter a copy before you leave. Ask them to try the key and show you how they’ll get the carrier or harness on.</p>
                    <ul aria-label="Sitter handover checklist">
                        <li><strong>Food and water.</strong> Pet’s name, meal times, portions, where to find the food, allergies and treats to avoid.</li>
                        <li><strong>Medication.</strong> Name, dose and timing from the prescription label, how you usually give it, the last dose given and the number to call if a dose is missed.</li>
                        <li><strong>Daily routine.</strong> Walks or litter tray, time alone, favourite hiding places, doors to keep shut and where the lead or carrier is kept.</li>
                        <li><strong>People to reach.</strong> Your number, when you’re reachable, a local backup contact with a key and when to expect the sitter’s update.</li>
                        <li><strong>Vet and transport.</strong> Regular practice and out-of-hours service, phone numbers, addresses and how to get there. Check the <Link to="/guides/pet-emergency-germany">emergency vet guide</Link> together and ask the practice about arrival instructions.</li>
                        <li><strong>Urgent care and payment.</strong> Who can authorise treatment if you’re unreachable, what you’ve agreed about costs, and how the clinic will be paid. Confirm the arrangement with the practice before you travel. Tell the sitter to call a vet promptly in an emergency, even if they can’t reach you.</li>
                    </ul>

                    <h2 id="options">Home visits, overnight care or boarding?</h2>
                    <p><strong>Visits at your home</strong> can suit a cat who settles best in familiar rooms. Agree whether you want one or more visits a day and what each must cover. You can compare cat sitters by postcode on <a href="https://catinaflat.de/" onClick={() => trackAffiliateClick('CatInAFlat', 'PetSitting_Page')} target="_blank" rel="noopener noreferrer">Cat in a Flat Germany</a>.</p>
                    <p><strong>Overnight sitting</strong> can mean a sitter sleeps at your home or your pet stays at theirs. Confirm the address and daytime routine. The same questions apply whether you find someone through Pawshake, Rover or a neighbour.</p>
                    <p><strong>A boarding kennel or cattery</strong> is a <em lang="de">Hundepension</em> or <em lang="de">Katzenpension</em>. Ask to visit before booking. Find out which health records they require, who gives medication and how you’ll hear from them during the stay.</p>

                    <h2 id="costs">What will I pay for the whole stay?</h2>
                    <p>Ask for the total using your dates and your actual pick-up time. A walk (<em lang="de">Gassigehen</em>), a home visit and a night of boarding buy different amounts of care. For example, an offer of €18 per visit for two visits a day over three days comes to €108 before any extras. Ask whether the quote includes travel, a second pet, holiday rates and booking fees.</p>
                    <p>On Pawshake the sitter sets the rate, and the platform describes a service fee at booking. Check the final price and cancellation terms before paying. <a href="https://support.pawshake.com/hc/de/articles/115002038363-Was-kostet-die-Nutzung-von-Pawshake">Pawshake’s pricing explanation</a></p>

                    <h2 id="legal">If something goes wrong, who pays?</h2>
                    <p>There are two different bills to think about. One is for your pet’s treatment. The other is for harm your pet causes someone else, for example if your dog pulls free and injures a cyclist. German law can hold the animal’s keeper liable. Someone who has agreed by contract to supervise the animal can also be liable, depending on the care they took and whether they could have prevented the harm. <a href="https://www.gesetze-im-internet.de/bgb/__833.html">Keeper liability under § 833 BGB</a> · <a href="https://www.gesetze-im-internet.de/bgb/__834.html">Sitter liability under § 834 BGB</a></p>
                    <p>For a dog, you can email your insurer the question <span lang="de">„Gilt meine Hundehaftpflicht auch bei entgeltlicher Fremdbetreuung?“</span> (Does my dog liability policy cover paid care by someone else?) Say whether the sitter is paid or doing you a favour, and ask whose liability is covered. <Link to="/blog/dog-liability-insurance-germany">Dog liability insurance guide</Link></p>
                    <p>If you book through Pawshake, its German guarantee sets conditions for reimbursement of eligible veterinary costs after an injury. For a first booking with a sitter, arrange the meet-and-greet in advance. The booking must be confirmed and paid through Pawshake before the day of the incident, and you must notify Pawshake within 48 hours of the incident. Read the exclusions before deciding what additional cover you need. <a href="https://www.pawshake.de/peace-of-mind-guarantee">Pawshake guarantee terms</a></p>
                    <p>If your sitter will need help finding a local practice, choose one together and save its number in the handover note. <Link to="/">Find a vet in the directory</Link></p>
                </div>
            </ArticleLayout>
        </div>
    );
}
