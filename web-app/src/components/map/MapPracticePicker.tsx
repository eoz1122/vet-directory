import { useEffect, useId, useRef } from 'react';
import type { Vet } from '../../types/vet';
import { directoryEvidence, evidenceLabels } from '../../utils/directoryEvidence';
import { is24HourEmergency } from '../../utils/emergency';

export function MapPracticePicker({ vets, area, onSelect, onClose, onZoom }: {
    vets: Vet[]; area: boolean; onSelect: (vet: Vet) => void; onClose: () => void; onZoom?: () => void;
}) {
    const titleId = useId();
    const heading = useRef<HTMLHeadingElement>(null);
    useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
    return <section role="dialog" aria-modal="false" aria-labelledby={titleId}
        onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } }}
        className="surface-light absolute inset-x-3 top-3 z-10 flex max-h-[calc(100%-1.5rem)] min-h-0 flex-col rounded-2xl border border-primary/15 bg-white p-3 text-primary shadow-xl sm:left-auto sm:w-80">
        <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1"><h2 id={titleId} ref={heading} tabIndex={-1} className="text-base font-bold leading-snug">{area ? 'Practices in this area' : 'Practices at this location'}</h2>
                <p className="mt-1 text-xs text-readable-muted">{vets.length} practices. Choose one to see its listing.</p></div>
            <button type="button" aria-label="Close practice picker" onClick={onClose} className="min-h-11 min-w-11 rounded-lg border border-primary/15 text-xl">×</button>
        </div>
        {onZoom && <button type="button" onClick={onZoom} className="mt-2 min-h-11 rounded-lg border border-primary/20 text-sm font-bold">Zoom to area</button>}
        <ul className="mt-2 min-h-0 space-y-1 overflow-y-auto overscroll-contain">
            {vets.map(vet => <li key={vet.id}><button type="button" onClick={() => onSelect(vet)} aria-label={`Select ${vet.practice_name}${vet.after_hours_registration ? ', call first after hours' : ''}`}
                className="w-full min-h-11 break-words rounded-xl border border-primary/10 px-3 py-2 text-left hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <span className="block text-sm font-bold">{vet.practice_name}</span>
                <span className="mt-1 block text-xs text-readable-muted">{vet.district || vet.city} · {vet.address}</span>
                <span className="mt-1 block text-xs font-semibold">{evidenceLabels[directoryEvidence(vet)]}</span>
                {is24HourEmergency(vet.verification?.emergency_services) && <span className="mt-1 block text-xs font-bold text-red-700">24h Emergency Service{vet.after_hours_registration && ' · Call first after hours'}</span>}
            </button></li>)}
        </ul>
    </section>;
}
