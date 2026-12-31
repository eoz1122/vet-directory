/* @guide
{
    "url": "/blog/english-speaking-vet-berlin",
    "title": "How to book a vet appointment in English in Berlin",
    "emoji": "🩺",
    "category": "Vet Care",
    "desc": "Booking online in Berlin? See how to use Petleo in Weißensee, confirm your vet speaks English and change the time if you need to.",
    "topics": ["vet-care", "emergency", "berlin", "dog", "cat", "booking"],
    "relatedTopics": ["vet-care", "booking", "language", "berlin"],
    "order": 19
}
*/
import { Link } from 'react-router-dom';
import CityBookingGuide from '../components/CityBookingGuide';
import { directoryReviewLabel } from '../utils/verifiedLabel';

const sections = [
    {
        id: 'directory',
        label: 'Book online in Weißensee',
        content: <>
            <p>
                <a href="https://www.tierarztpraxis-peters-weissensee.de/en/">Tierarztpraxis Dr. Anja Peters</a> lists
                English among the languages its team speaks. On the practice’s English website, choose
                “Book an appointment” to open Petleo.
            </p>
            <p>
                Check the address against the <Link to="/vets/berlin?s=Tierarztpraxis%20Dr.%20Anja%20Peters#city-practices">Weißensee listing</Link> before
                you travel. You want <strong>Bizetstraße 48, 13088 Berlin</strong>.
            </p>
            <p>
                If you need English to discuss the examination, call <a href="tel:+49309273441">030 927 34 41</a> with
                the date and time you have in mind. You can do this before you reserve a slot.
            </p>
        </>,
    },
    {
        id: 'booking-checks',
        label: 'Confirm the language of your appointment',
        content: <>
            <p>Already booked online? Give the name you booked under, your pet’s name and the time. Here’s an example for a cat.</p>
            <div className="guide-note my-5">
                <p lang="de">„Ich habe für meine Katze online einen Termin gebucht. Ist die Untersuchung auf Englisch möglich?“</p>
                <p>“I booked an appointment for my cat online. Can we have the consultation in English?”</p>
            </div>
            <p>
                If the vet on duty that day can’t offer English, ask to move the existing appointment.
                That way you won’t end up with two bookings.
            </p>
            <p lang="de">„Wann wäre ein Termin auf Englisch möglich? Können wir meinen Termin dann verschieben?“</p>
            <p>“When could we have an appointment in English? Could we move my appointment to that time?”</p>
        </>,
    },
    {
        id: 'evidence',
        label: 'If there are no suitable slots',
        content: <>
            <p>
                If the calendar is full, ask about cancellations. If there’s a long wait,
                try a nearby practice and check the language source on its card.
            </p>
            <p>
                <strong>Directory research</strong> means our team checked evidence such as pet owners’ accounts.
                The label <strong>{directoryReviewLabel}</strong> describes that review. Ask reception which vet
                can see you on the day you want.
            </p>
            <p>
                Once you have a time, use the <Link to="/blog/first-vet-visit-germany">first visit checklist</Link> to
                get your records ready. For questions about professional qualifications, see
                the <a href="https://service.berlin.de/dienstleistung/325553/en/">Berlin veterinary licensing information</a>.
            </p>
        </>,
    },
    {
        id: 'emergency',
        label: 'If your pet needs urgent care in Berlin',
        content: <p>
            Skip the routine calendar. Use the <Link to="/guides/emergency-vets-berlin">Berlin emergency clinic contacts</Link> or
            check the <a href="https://tieraerztekammer-berlin.de/notdienst/">Berlin veterinary emergency service</a> for
            the current duty provider.
        </p>,
    },
];

export default function EnglishSpeakingVetBerlin() {
    return (
        <CityBookingGuide
            city="Berlin"
            image="vet-finding-berlin-map"
            alt="A spaniel peeks over a folded street map with a coral paw pin."
            updated="2026-12-31"
            intro="An online booking reserves a time. To make sure you can talk to the vet in English, call with that time handy. Here’s how it works at a practice in Weißensee."
            sections={sections}
        />
    );
}
