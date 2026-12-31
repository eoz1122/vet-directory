import { NORDRHEIN_INFO_URL } from '../content/emergencySources';
import PhraseList from './PhraseList';

type Phrase = readonly [string, string];

interface EmergencyCallProps {
    heading: string;
    context: string;
    phrases: readonly Phrase[];
}

export function EmergencyCall({ heading, context, phrases }: EmergencyCallProps) {
    return (
        <section aria-labelledby="call">
            <h2 id="call" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">{heading}</h2>
            <p className="mb-4">{context}</p>
            <PhraseList pairs={[
                ['Mein Tier hat einen Notfall.', 'My pet has an emergency.'],
                ...phrases,
                ['Mein Tier kann nicht richtig atmen.', 'My pet cannot breathe properly.'],
                ['Ist jemand da, der Englisch spricht?', 'Is someone there who speaks English?'],
            ]} />
            <p className="mt-4">
                Say what happened, when and whether it’s getting worse. Mention species, breed, age, weight,
                medical conditions, medication and possible poisoning. Give your location, travel time and callback number.
            </p>
        </section>
    );
}

export function EmergencyFees({ northRhine = false }: { northRhine?: boolean }) {
    return (
        <section aria-labelledby="fees">
            <h2 id="fees" className="mt-16 scroll-mt-24 text-3xl font-bold text-primary">Official emergency fees</h2>
            <p>
                For emergency care, expect a €59.50 gross emergency-service fee (€50 net) plus two to four times the GOT rate per service.
                This applies nightly (18:00 to 08:00), Friday 18:00 to Monday 08:00 and on public holidays.
                Regular consultations during these hours are exempt from the emergency charges.
            </p>
            <p>
                Tests, medicines, materials, hospital stays and VAT affect the total. Ask how you can pay.
            </p>
            <a className="inline-flex min-h-11 items-center font-bold underline" href="https://www.gesetze-im-internet.de/got_2022/__4.html" target="_blank" rel="noopener noreferrer">
                Federal GOT section 4
            </a>
            {northRhine && (
                <div>
                    <a className="inline-flex min-h-11 items-center font-bold underline" href={NORDRHEIN_INFO_URL} target="_blank" rel="noopener noreferrer">
                        Official Nordrhein emergency and fee information
                    </a>
                </div>
            )}
        </section>
    );
}
