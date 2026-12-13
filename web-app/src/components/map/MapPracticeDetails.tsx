import { EmergencyAccess } from '../vet/EmergencyAccess';
import { hasPracticeLocation } from '../../utils/mapCamera';
import type { Vet } from '../../types/vet';
import { directoryEvidence, evidenceLabels } from '../../utils/directoryEvidence';
import { is24HourEmergency } from '../../utils/emergency';
import { appendUTM } from '../../utils/url';

export function MapPracticeDetails({ vet }: { vet: Vet }) {
    if (!hasPracticeLocation(vet)) return null;
    const hasDayClinic = Boolean(vet.emergency_arrival?.day_clinic_address);
    const speciesPhone = vet.contact?.phone_label ? vet.contact.phone_label + " " + vet.contact.phone : undefined;
    const routinePhone = Boolean(vet.contact?.routine_phone_only || vet.after_hours_registration || vet.after_hours_referral);
    const evidence = directoryEvidence(vet);
    return <div className="surface-light p-2 min-w-[200px] max-w-[280px] font-sans text-primary">
        <h3 className="font-bold text-sm mb-2 leading-tight border-b border-primary/10 pb-2">{vet.practice_name}</h3>
        <div className="flex flex-wrap gap-1.5 my-2 text-xs font-bold">
            <span className="px-2 py-1 bg-secondary rounded">{vet.city}</span>
            <span className={`px-2 py-1 rounded border ${evidence !== 'unspecified' ? 'bg-green-50 text-green-800 border-green-200' : 'bg-secondary text-primary border-primary/15'}`}>
                {evidenceLabels[evidence]}
            </span>
        </div>
        {evidence === 'directory_research' && vet.verification.directory_review?.source_note && (
            <p className="text-xs text-readable-muted leading-relaxed mb-2">{vet.verification.directory_review.source_note}</p>
        )}
        <p className="text-xs text-readable-muted leading-relaxed mb-2">Confirm English-speaking staff availability when booking.</p>
        {is24HourEmergency(vet.verification?.emergency_services) && <p className="text-xs font-bold text-red-700 mb-2">24h Emergency Service</p>}
        <EmergencyAccess registration={vet.after_hours_registration} arrival={vet.emergency_arrival} referral={vet.after_hours_referral} />
        <p className="text-xs text-readable-muted mb-3 leading-relaxed">{hasDayClinic && 'Night clinic: '}{vet.address}</p>
        {vet.contact.phone && <a href={`tel:${vet.contact.phone}`} aria-label={speciesPhone ?? (routinePhone ? `Call ${vet.practice_name} for routine appointments` : `Call ${vet.practice_name}`)}
            className="min-h-11 w-full inline-flex items-center justify-center rounded-lg bg-primary text-secondary px-3 py-2 text-xs font-bold mb-2">
            {speciesPhone ?? (routinePhone ? 'Routine appointments' : 'Call practice')}
        </a>}
        <div className="flex gap-2">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${vet.coordinates.lat},${vet.coordinates.lng}`}
                target="_blank" rel="noopener noreferrer" aria-label={hasDayClinic ? "Night clinic directions" : `Get directions to ${vet.practice_name} (opens in a new tab)`}
                className="min-h-11 flex-1 inline-flex items-center justify-center rounded-lg bg-accent-ink text-white px-3 py-2 text-center text-xs font-bold">
                {hasDayClinic ? "Night clinic directions" : "Directions"}
            </a>
            {vet.contact.website && <a href={appendUTM(vet.contact.website)} target="_blank" rel="noopener noreferrer"
                aria-label={`Visit ${vet.practice_name} website (opens in a new tab)`}
                className="min-h-11 flex-1 inline-flex items-center justify-center rounded-lg border border-primary/20 bg-white text-primary px-3 py-2 text-center text-xs font-bold">
                Website
            </a>}
        </div>
    </div>;
}
