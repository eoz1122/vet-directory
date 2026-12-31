import practiceVisits from '../content/practiceVisits.json';
import type { Vet } from '../types/vet';
import { hasEmergencyCare } from './emergency';
import { countDirectoryEvidence, describeDirectoryEvidence } from './directoryEvidence';

export interface PracticeVisit {
    city: string;
    heading: string;
    advice: string;
    source: string;
    sourceLabel?: string;
    title?: string;
    updated?: string;
    alternative?: string;
    homeVisitsOnly?: boolean;
    de: string;
    en: string;
}

const visits: Readonly<Record<string, PracticeVisit>> = practiceVisits;

/**
 * Data-driven intro content for city pages.
 * Uses each city's current directory data so every summary stays specific
 * without relying on promotional or manually maintained location claims.
 * Same philosophy as districtContent: only say what the data supports.
 */
export interface CitySummary {
    visit?: PracticeVisit;
    content: string;
}

const prose = (names: string[]) =>
    names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

export function generateCitySummary(city: string, cityVets: Vet[]): CitySummary {
    const count = cityVets.length;
    if (count === 1) {
        const vet = cityVets[0];
        const place = vet.district && vet.district !== 'Unknown' && vet.district !== city
            ? vet.district + ', ' + city : city;
        const name = vet.practice_name.endsWith(place) ? vet.practice_name : `${vet.practice_name} in ${place}`;
        // Keep instructions tied to one practice, its city and the way it sees patients.
        const visit = visits[vet.id];
        if (visit?.city === city && vet.city === city && Boolean(visit.homeVisitsOnly) === Boolean(vet.home_visits_only)) {
            const location = vet.practice_name.endsWith(city) ? vet.practice_name : name;
            return { visit, content: location + '. ' + visit.advice };
        }
        if (vet.home_visits_only) {
            return { content: `Home visits with ${name}. Ask whether the service covers your address.` };
        }
        if (hasEmergencyCare(vet.verification.emergency_services)) {
            return { content: `${name}. Check emergency access, phone numbers and arrival instructions.` };
        }
        const contact = vet.contact.phone ? `Call ${name} on ${vet.contact.phone}` : `Contact ${name}`;
        const focus = vet.practice_focus ? `${vet.practice_focus}. ` : '';
        return { content: `${focus}${contact} to ask for an appointment in English.` };
    }
    const names = cityVets.map((v) => v.practice_name);
    const evidenceSummary = describeDirectoryEvidence(countDirectoryEvidence(cityVets));
    const withSite = cityVets.filter((v) => v.contact?.website).length;
    const emergency = cityVets.filter((v) => hasEmergencyCare(v.verification.emergency_services));
    const districts = [...new Set(cityVets.map((v) => v.district).filter((d) => d && d !== 'Unknown' && d !== city))];
    const mobile = cityVets.filter(vet => vet.home_visits_only || /mobile|home visit/i.test(vet.address || ''));
    const paragraphs = [
        `Before you book in ${city}, ask whether the practice can see your pet and who can speak English at your appointment.`,
    ];
    if (count) {
        const coverage = `We list ${count} practices in ${city}, including ${prose(names.slice(0, 3))}.`;
        paragraphs.push(`${coverage} ${evidenceSummary}`);
    }

    const details = [];
    if (districts.length >= 2) {
        details.push(`Compare listings in ${prose(districts.slice(0, 3))} using the district filter above.`);
    }
    if (withSite && !mobile.length) {
        const siteAdvice = withSite === count
            ? 'Use the practice websites to check hours and booking details.'
            : `${withSite} of the ${count} listings have a website where you can look for hours and booking details.`;
        details.push(siteAdvice);
    }
    if (mobile.length) {
        details.push(
            `${prose(mobile.map(vet => vet.practice_name).slice(0, 2))} ${mobile.length === 1 ? 'lists' : 'list'} a mobile or home-visit service. Ask whether the service covers your address.`,
        );
    }
    if (details.length) paragraphs.push(details.join(' '));

    if (emergency.length) {
        paragraphs.push(
            `${prose(emergency.map(vet => vet.practice_name).slice(0, 2))} ${emergency.length === 1 ? 'lists' : 'list'} emergency care. Follow the listing’s arrival instructions and check when that service is available.`,
        );
    } else {
        paragraphs.push('For help outside practice hours, use the emergency guide above to find the local duty service (Notdienst).');
    }

    return { content: paragraphs.join('\n\n') };
}
