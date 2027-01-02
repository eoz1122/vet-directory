import React from 'react';
import { Link } from 'react-router-dom';

import type { PracticeVisit } from '../../utils/citySummary';
import type { Vet, VetWithDistance } from '../../types/vet';
import { trackVetPhoneClick, trackVetWebsiteClick } from '../../utils/analytics';
import { appendUTM, slugify } from '../../utils/url';
import { englishEvidenceFragments, DIRECTORY_LAST_CHECKED_YEAR, isVetVerified, reviewedCommunityReport } from '../../utils/verifiedLabel';
import { isMobileAddress, isOnlineOnly } from '../../utils/directoryFilters';
import { directoryEvidence, evidenceLabels } from '../../utils/directoryEvidence';
import { ConfirmEnglish } from './ConfirmEnglish';
import { EmergencyAccess } from './EmergencyAccess';
import { PracticeFocus } from './PracticeFocus';
import ReportIssueLink from './ReportIssueLink';
import { VerificationBadge } from './VerificationBadge';
import { is24HourEmergency } from '../../utils/emergency';

const bookingLabels = {
    clinic: 'Book online',
    request: 'Request an appointment',
    email: 'Email for an appointment',
    registration: 'Register as a new patient',
    home: 'Book a home visit',
};

interface VetCardProps {
    vet: VetWithDistance;
    isSelected?: boolean;
    onSelect?: (vet: Vet) => void;
    onReportIssue?: (vet: Vet, trigger: HTMLButtonElement) => void;
    analyticsLocation?: string;
    headingLevel?: 2 | 3;
    linkDistrict?: boolean;
    directoryLayout?: boolean;
    localDirectory?: boolean;
    visit?: PracticeVisit;
}

// Only shorten standard notes. Keep details about specific clinicians and availability.
function localLanguageSource(signal: string): string | undefined {
    if (signal === 'The official practice page lists English among the languages spoken by the team') {
        return 'Team languages include English';
    }
    return signal.match(
        /^(?:Birds and reptiles\. )?([^.!?]+ lists English)(?: for this practice)?\. (?:Ask for an English-speaking vet|Request English) when booking\.$/,
    )?.[1];
}

function formatEvidenceSignal(rawSignals: string[]): string | null {
    const parts = englishEvidenceFragments(rawSignals);
    const signal = parts.filter(part => !/^verified english support$/i.test(part))
        .sort((first, second) => second.length - first.length)[0] ?? parts[0];

    if (!signal) return null;

    const normalized = signal
        .replace(/\s+,/g, ',')
        .replace(/-\s*"$/, '."')
        .trim();
    const quoteCount = (normalized.match(/"/g) ?? []).length;

    return quoteCount % 2 === 0 ? normalized : `${normalized}"`;
}

export const VetCard: React.FC<VetCardProps> = ({
    vet,
    isSelected = false,
    onSelect: selectLocation,
    onReportIssue,
    analyticsLocation = 'Home_VetCard',
    headingLevel = 2,
    linkDistrict = false,
    directoryLayout = false,
    localDirectory = false,
    visit,
}) => {
    const directoryRow = directoryLayout || localDirectory;
    const booking = directoryRow ? vet.booking : undefined;
    const action = booking?.action;
    const preparation = booking?.preparation;
    const onlineOnly = localDirectory && isOnlineOnly(vet);
    const Contributions = directoryRow ? 'details' : 'div';
    const evidenceType = directoryEvidence(vet);
    const report = reviewedCommunityReport(vet);
    const research = evidenceType === 'directory_research' ? vet.verification.directory_review : undefined;
    const candidateSource = research ? research.source_url
        : report?.source_url ?? (isVetVerified(vet) ? vet.verification.source_urls?.find(url => /^https?:\/\//i.test(url)) : undefined);
    const evidenceSource = candidateSource && /^https?:\/\//i.test(candidateSource) ? candidateSource : undefined;
    const Heading = headingLevel === 3 ? 'h3' : 'h2';
    const mobileAddress = isMobileAddress(vet.address);
    const onSelect = vet.home_visits_only ? undefined : selectLocation;
    const hasWebsite = Boolean(vet.contact?.website);
    const hasPhone = Boolean(vet.contact?.phone);
    const hasDirectContact = hasWebsite || hasPhone;
    const hasDayClinic = Boolean(vet.emergency_arrival?.day_clinic_address);
    const speciesPhone = vet.contact?.phone_label ? vet.contact.phone_label + " " + vet.contact.phone : undefined;
    const routinePhone = Boolean(vet.contact?.routine_phone_only || vet.after_hours_registration || vet.after_hours_referral);
    const isEmergency24h = is24HourEmergency(vet.verification?.emergency_services);
    const mapUrl = vet.contact?.google_maps ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${vet.practice_name} ${mobileAddress ? vet.city : vet.address || vet.city}`,
        )}`;
    const evidenceSignal = research?.source_note ?? report?.summary ?? (isVetVerified(vet) && vet.verification.english_signals?.length
        ? formatEvidenceSignal(vet.verification.english_signals)
        : null);
    const shortSource = visit && evidenceSource && evidenceSignal && localLanguageSource(evidenceSignal);
    const firstVisit = booking && (
        <div className="directory-booking">
            <p><strong>First visit</strong>{booking.first_visit}</p>
            {(action || preparation) && (
                <div className="flex min-w-0 flex-col items-start">
                    {[action, preparation].map(link => {
                        if (!link) return null;
                        const kind = 'kind' in link ? link.kind : undefined;
                        const label = link.label ?? (kind && bookingLabels[kind]);
                        return (
                            <a key={link.url} href={link.url} target={kind === 'email' ? undefined : '_blank'}
                                rel="noopener noreferrer" aria-label={label + ' at ' + vet.practice_name}
                                onClick={event => event.stopPropagation()}>
                                {label}<span aria-hidden="true">↗</span>
                            </a>
                        );
                    })}
                </div>
            )}
        </div>
    );
    const districtPath = `/vets/${slugify(vet.city)}/${slugify(vet.district)}`;

    return (
        <article
            data-directory-row={directoryRow || undefined}
            onClick={onSelect ? () => onSelect(vet) : undefined}
            className={`@container/card group/card relative bg-white p-3 xl:p-2.5 rounded-3xl border transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 ${
                onSelect ? 'cursor-pointer' : ''
            } ${
                isSelected
                    ? 'border-accent ring-1 ring-accent shadow-lg shadow-accent/5'
                    : 'border-primary/5 hover:border-accent/20'
            }`}
        >
            <header className="mb-2 min-w-0">
                <Heading className="text-base font-black text-primary group-hover/card:text-accent-ink transition-colors leading-tight break-words">
                    {vet.practice_name}
                </Heading>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 bg-primary/5 text-primary text-[10px] font-semibold rounded-full">
                        {vet.city}
                    </span>
                    {vet.district && vet.district !== 'Unknown' && slugify(vet.district) !== slugify(vet.city) && (
                        linkDistrict ? (
                            <Link
                                to={districtPath}
                                onClick={(event) => event.stopPropagation()}
                                className="min-h-11 min-w-11 px-2 py-0.5 text-accent-ink text-[10px] font-semibold rounded-full hover:bg-accent/10 transition-colors inline-flex items-center"
                                title={`All English-speaking vets in ${vet.district}`}
                            >
                                {vet.district}
                            </Link>
                        ) : (
                            <span className="text-accent-ink text-[10px] font-semibold break-words">
                                {vet.district}
                            </span>
                        )
                    )}
                    {!vet.home_visits_only && vet.distance !== undefined && vet.distance !== 9999 && (
                        <span className="ml-auto text-[11px] font-semibold text-primary/80 whitespace-nowrap">
                            📍 {vet.distance.toFixed(1)} km
                        </span>
                    )}
                </div>
            </header>

            {vet.home_visits_only ? (
                <p className="local-service-format text-sm font-semibold">Home visits only</p>
            ) : onlineOnly ? <p className="local-service-format">Online consultations</p> : mobileAddress ? (
                <div className="text-[12px] text-primary/80 mb-2 font-semibold leading-relaxed bg-accent/5 p-2 rounded-xl border border-accent/15 flex items-center gap-2">
                    <span aria-hidden="true">🚐</span> Mobile Service - {vet.city}
                </div>
            ) : (
                <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="block text-[12px] text-primary/80 mb-2 xl:mb-2 font-medium leading-relaxed p-2 rounded-xl border border-transparent transition-colors hover:text-accent-ink hover:bg-secondary/30"
                >
                    {hasDayClinic && 'Night clinic: '}{vet.address}
                </a>
            )}

            {vet.home_visit_source && !vet.home_visits_only && (
                <p className="local-service-format text-sm font-semibold">Home visits available</p>
            )}
            <PracticeFocus practiceFocus={vet.practice_focus} />

            {isEmergency24h && (
                <p className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1 text-[11px] text-red-700 font-bold leading-snug">
                    <span aria-hidden="true">🚑</span> 24h Emergency Service
                </p>
            )}
            <EmergencyAccess registration={vet.after_hours_registration} arrival={vet.emergency_arrival} referral={vet.after_hours_referral} />
            {directoryRow ? <div className="directory-evidence" role="group" aria-label="English-language evidence">
                <p><strong>{evidenceLabels[evidenceType]}</strong>
                    {localDirectory && research && !evidenceSource && <Link to="/quality-promise">How we check English support</Link>}
                    {evidenceSource && <a href={evidenceSource} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}>{shortSource || 'View source'}</a>}
                </p>
                {(localDirectory || research) && (evidenceType === 'unspecified'
                    ? <p className="local-evidence-signal">English availability: confirm when booking</p>
                    : !shortSource && evidenceSignal && !/^verified english support$/i.test(evidenceSignal) && <p className="local-evidence-signal">{evidenceSignal}</p>)}
                <p>{vet.verification.last_scanned ? <>Record scan · <time dateTime={vet.verification.last_scanned}>{vet.verification.last_scanned}</time></> : 'Date unknown'}</p>
            </div> : (
            <div role="group" aria-label="English-language evidence" className="mb-2 flow-root">
                <div className="float-left mr-2">
                    <VerificationBadge vet={vet} />
                </div>
                <p className="min-w-0 text-[12px] text-primary/80 leading-snug break-words">
                    {evidenceSignal ?? 'Ask which English-speaking clinician is available when booking.'}
                    {report && <> {' '}<a href={report.source_url} target="_blank" rel="noopener noreferrer"
                        className="underline" onClick={event => event.stopPropagation()}>Read the visitor report</a></>}
                </p>
            </div>
            )}

            {visit && (
                <section className="local-visit" aria-label={visit.heading}>
                    <h3>{visit.heading}</h3>
                    <p>{visit.advice}</p>
                    <a href={visit.source} target="_blank" rel="noopener noreferrer"
                        onClick={event => event.stopPropagation()}>
                        {visit.sourceLabel ?? 'Practice information'}
                    </a>
                </section>
            )}

            {!isEmergency24h && firstVisit}

            {!hasDirectContact && (
                <p className="mb-2 text-[11px] font-semibold text-primary/80">
                    No direct website or phone listed
                </p>
            )}

            <div className="flex flex-wrap gap-2">
                {hasPhone && (
                    <a
                        href={`tel:${vet.contact.phone}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            trackVetPhoneClick(vet.id, vet.city, analyticsLocation);
                        }}
                        aria-label={speciesPhone ?? (routinePhone ? `Call ${vet.practice_name} for routine appointments on ${vet.contact.phone}` : localDirectory ? `Call ${vet.practice_name} on ${vet.contact.phone}` : `Call ${vet.practice_name}`)}
                        className={`min-h-11 max-w-full py-2 text-center text-[11px] font-black uppercase tracking-widest rounded-xl transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 ${
                            isEmergency24h && !routinePhone && !vet.emergency_arrival?.capacity_url
                                ? 'w-full bg-red-600 text-white hover:bg-red-700 shadow-red-600/15'
                                : 'flex-1 bg-primary text-secondary hover:bg-primary/95 shadow-primary/10'
                        }`}
                    >
                        {speciesPhone ?? (routinePhone ? 'Routine appointments ' + vet.contact.phone : localDirectory ? 'Call ' + vet.contact.phone : <><span aria-hidden="true">📞</span> Call Practice</>)}
                    </a>
                )}

                {hasWebsite && (
                    <a
                        href={appendUTM(vet.contact.website!)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${vet.practice_name} website`}
                        onClick={(event) => {
                            event.stopPropagation();
                            trackVetWebsiteClick(vet.id, vet.city, analyticsLocation);
                        }}
                        className={`min-h-11 flex-1 py-2 text-center text-[11px] font-black uppercase tracking-widest rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 ${
                            hasPhone
                                ? 'bg-white border border-primary/15 text-primary hover:border-primary/40 hover:bg-gray-50'
                                : 'bg-primary text-secondary hover:bg-primary/95 shadow-xl shadow-primary/10'
                        }`}
                    >
                        {localDirectory ? 'Visit website' : <><span aria-hidden="true">🌐</span> Visit Website</>}
                    </a>
                )}

                {!onlineOnly && !vet.home_visits_only && <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={hasDayClinic ? "Night clinic directions" :
                        hasDirectContact
                            ? `View ${vet.practice_name} on Google Maps`
                            : `Search for ${vet.practice_name} on Google Maps`
                    }
                    onClick={(event) => event.stopPropagation()}
                    className={`min-h-11 px-3 py-2 text-center text-[11px] font-black uppercase tracking-widest bg-white border border-primary/15 text-primary rounded-xl hover:bg-gray-50 transition-all hover:border-primary/40 flex items-center justify-center gap-2 ${
                        hasDirectContact ? 'min-w-11' : 'flex-1'
                    }`}
                >
                    {hasDayClinic ? 'Night clinic directions' : localDirectory ? <span>Map</span> : <span aria-hidden="true">📍</span>}
                    {!localDirectory && !hasDirectContact && <span>Search on Google Maps</span>}
                </a>}

                {onSelect && (
                    <button
                        type="button"
                        aria-label={`Show ${vet.practice_name} on the directory map`}
                        aria-pressed={isSelected}
                        onClick={(event) => {
                            event.stopPropagation();
                            onSelect(vet);
                        }}
                        className="hidden lg:inline-flex min-h-11 min-w-11 px-3 py-2 items-center justify-center rounded-xl border border-primary/15 bg-white text-primary hover:border-accent/40 hover:text-accent-ink transition-colors"
                    >
                        ◎
                    </button>
                )}
            </div>

            {isEmergency24h && firstVisit}

            <Contributions className={directoryRow ? 'directory-contribute' : undefined} onClick={directoryRow ? event => event.stopPropagation() : undefined}>
            {directoryRow && <summary>Report or contribute</summary>}
            <ConfirmEnglish vet={vet} />

            <div className="mt-2 flex justify-between items-center gap-3 pt-1 border-t border-primary/10">
                {!directoryRow && <span className="text-[11px] text-gray-600">
                    {research ? <>Research recorded on <time dateTime={research.attested_on}>{research.attested_on}</time></>
                        : isVetVerified(vet) ? `Last checked: ${DIRECTORY_LAST_CHECKED_YEAR}`
                        : 'English availability: confirm when booking'}
                </span>}
                {onReportIssue ? (
                    <button
                        type="button"
                        aria-label={`Report issue for ${vet.practice_name}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            onReportIssue(vet, event.currentTarget);
                        }}
                        className="min-h-11 px-2 text-gray-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors flex items-center justify-center gap-1"
                    >
                        <span className="text-[10px] font-semibold">Report issue</span>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </button>
                ) : (
                    <ReportIssueLink
                        vetId={vet.id}
                        vetName={vet.practice_name}
                        reason="Data Incorrect"
                        onClick={(event) => event.stopPropagation()}
                        aria-label={`Report issue for ${vet.practice_name}`}
                        className="px-2 text-gray-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors gap-1"
                    >
                        <span className="text-[10px] font-semibold">Report issue</span>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </ReportIssueLink>
                )}
            </div>
            </Contributions>
        </article>
    );
};
