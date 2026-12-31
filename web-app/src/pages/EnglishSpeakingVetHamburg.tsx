/* @guide
{
    "url": "/blog/english-speaking-vet-hamburg",
    "title": "How to book an English-speaking vet by phone in Hamburg",
    "emoji": "🩺",
    "category": "Vet Care",
    "desc": "Call a Hamburg practice in St. Pauli, ask for a vet who speaks English and find out whether they can take your dog as a new patient.",
    "topics": ["vet-care", "emergency", "hamburg", "dog", "cat", "booking"],
    "relatedTopics": ["vet-care", "booking", "language", "hamburg"],
    "order": 20
}
*/
import { Link } from 'react-router-dom';
import CityBookingGuide from '../components/CityBookingGuide';
import { directoryReviewLabel } from '../utils/verifiedLabel';

const sections = [
    {
        id: 'directory',
        label: 'Who to ask for in St. Pauli',
        content: <>
            <p>
                The <a href="https://www.tierarztpraxis-am-millerntor.de/en/team/">Millerntor team page</a> lists
                German and English for <strong>Karen Voelkel</strong>, a small animal vet. The practice asks you to call ahead.
            </p>
            <p>
                For a routine appointment, call <a href="tel:+4940434001">040 434 001</a>.
                You’ll find Tierarztpraxis am Millerntor at <strong>Budapester Straße 31, 20359 Hamburg</strong>.
                Use the <Link to="/vets/hamburg?s=Tierarztpraxis%20am%20Millerntor#city-practices">Millerntor listing</Link> for directions.
            </p>
        </>,
    },
    {
        id: 'booking-checks',
        label: 'Your first phone call',
        content: <>
            <p>If your dog is new to the practice, ask about new patients before settling on a date.</p>
            <div className="guide-note my-5">
                <p lang="de">„Guten Tag. Nehmen Sie noch neue Patienten auf? Ich hätte gern einen Termin für meinen Hund bei Frau Voelkel. Können wir Englisch sprechen?“</p>
                <p>“Hello. Are you taking new patients? I’d like an appointment for my dog with Ms Voelkel. Can we speak English?”</p>
            </div>
            <p>
                For a cat, swap <span lang="de">„für meinen Hund“</span> for <span lang="de">„für meine Katze“</span>.
                Have your phone number and the reason for the visit ready.
            </p>
            <p>Need help describing the problem? Keep these <Link to="/blog/german-vet-survival-kit-phrases">German vet phrases</Link> open during the call.</p>
        </>,
    },
    {
        id: 'evidence',
        label: 'If Frau Voelkel is fully booked',
        content: <>
            <p lang="de">„Gibt es noch jemanden in Ihrer Praxis, der die Untersuchung auf Englisch machen kann?“</p>
            <p>“Is there anyone else at the practice who can do the consultation in English?”</p>
            <p>
                If nobody can take a new patient, ask whether the practice keeps a waiting list.
                If you need an earlier routine visit, try another Hamburg practice and start with the new-patient question.
            </p>
            <p>
                A team page can give you a name to ask for. On cards marked <strong>Directory research</strong>,{' '}
                <strong>{directoryReviewLabel}</strong> may reflect a pet owner’s report. Ask who is available for your visit.
            </p>
        </>,
    },
    {
        id: 'emergency',
        label: 'The Hamburg duty number is different',
        content: <>
            <p>
                For the on-duty practice, call <a href="tel:+4940434379">040 434 379</a> or open
                the <a href="https://tieraerztekammer-hamburg.de/aktueller-notdienstplan">Hamburg current duty rota</a>.
                This number is separate from Millerntor’s appointment line.
            </p>
            <p>
                See the <a href="https://tieraerztekammer-hamburg.de/was-ist-ein-notfall">Hamburg veterinary emergency service</a> for
                guidance or use our <Link to="/blog/emergency-vet-hamburg-english">Hamburg emergency vet guide in English</Link>.
            </p>
        </>,
    },
];

export default function EnglishSpeakingVetHamburg() {
    return (
        <CityBookingGuide
            city="Hamburg"
            image="hamburg-vet-poodle-stethoscope"
            alt="A silver poodle beside a teal stethoscope."
            updated="2026-12-31"
            intro="Calling about a first visit? Ask whether the practice is taking new patients, then ask for a vet by name. Here’s a call you can make to a practice in St. Pauli."
            sections={sections}
        />
    );
}
