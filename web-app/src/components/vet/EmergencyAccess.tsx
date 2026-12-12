import type { Vet } from '../../types/vet';

export function EmergencyAccess({ registration, arrival, referral }: {
    registration: Vet['after_hours_registration'];
    arrival?: Vet['emergency_arrival'];
    referral?: Vet['after_hours_referral'];
}) {
    const source = registration?.source_url ?? arrival?.source_url;
    if (!source && !referral) return null;
    return (
        <div className="mb-3 text-sm text-primary">
            {registration && <>
                <p>{registration.intake_hours} Outside those hours, call to register before travelling.</p>
                <a href={'tel:' + registration.phone.replace(/\s/g, '')} onClick={event => event.stopPropagation()}
                    className="inline-flex min-h-11 items-center font-bold underline">
                    Call after hours {registration.phone}
                </a>
            </>}
            {arrival && <p>{arrival.instructions}</p>}
            {arrival?.capacity_url && <a href={arrival.capacity_url} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}
                className="flex min-h-11 items-center font-bold underline">Check current clinic capacity</a>}
            {arrival?.other_clinic && <>
                <p>{arrival.other_clinic.instructions}</p>
                <a href={'tel:' + arrival.other_clinic.phone.replace(/\s/g, '')} onClick={event => event.stopPropagation()}
                    className="flex min-h-11 items-center font-bold underline">
                    {arrival.other_clinic.phone_label} {arrival.other_clinic.phone}
                </a>
                <a href={arrival.other_clinic.campus_plan} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}
                    className="flex min-h-11 items-center underline">Campus plan (PDF)</a>
            </>}
            {arrival?.day_clinic_address && <a href={'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(arrival.day_clinic_address)}
                target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}
                className="flex min-h-11 items-center font-bold underline">
                Day clinic directions
            </a>}
            {source && <a href={source} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}
                className="flex min-h-11 items-center text-xs underline">
                Clinic emergency instructions
            </a>}
            {referral && <>
                <p>{referral.instructions}</p>
                <a href={'tel:' + referral.phone.replace(/\s/g, '')} onClick={event => event.stopPropagation()}
                    className="flex min-h-11 items-center font-bold underline">
                    {referral.service} {referral.phone}
                </a>
                <a href={referral.roster_url} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}
                    className="flex min-h-11 items-center text-xs underline">
                    Current duty roster
                </a>
            </>}
        </div>
    );
}
