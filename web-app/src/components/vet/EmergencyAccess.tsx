import type { Vet } from '../../types/vet';

export function EmergencyAccess({ registration, arrival }: {
    registration: Vet['after_hours_registration'];
    arrival?: Vet['emergency_arrival'];
}) {
    const source = registration?.source_url ?? arrival?.source_url;
    if (!source) return null;
    return (
        <div className="mb-3 text-sm text-primary">
            {arrival && <p>{arrival.instructions}</p>}
            {registration && <>
                <p>{registration.intake_hours} Outside those hours, you must call before you arrive.</p>
                <a href={'tel:' + registration.phone.replace(/\s/g, '')} onClick={event => event.stopPropagation()}
                    className="inline-flex min-h-11 items-center font-bold underline">
                    Call after hours {registration.phone}
                </a>
            </>}
            <a href={source} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}
                className="flex min-h-11 items-center text-xs underline">
                Clinic emergency instructions
            </a>
        </div>
    );
}
