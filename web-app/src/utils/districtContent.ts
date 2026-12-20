import type { Vet } from '../types/vet';
import { hasEmergencyCare } from './emergency';
import { englishEvidenceFragments, isVetVerified } from './verifiedLabel';
import { countDirectoryEvidence, describeDirectoryEvidence } from './directoryEvidence';

export interface DistrictFaq {
    q: string;
    a: string;
}

export interface GeneratedDistrictContent {
    /** Multi-paragraph markdown body, unique per district (driven by real listing data). */
    intro: string;
    /** Data-driven FAQ block (also emitted as FAQPage JSON-LD for People Also Ask). */
    faqs: DistrictFaq[];
}

/** Joins a list into readable prose: "A", "A and B", "A, B, and C". */
const prose = (items: string[]): string => {
    const xs = items.filter(Boolean);
    if (xs.length <= 1) return xs[0] ?? '';
    if (xs.length === 2) return `${xs[0]} and ${xs[1]}`;
    return `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`;
};

/**
 * Builds genuinely unique, factual page copy for a district from its own listings.
 * No invented facts: every sentence is grounded in practice names, English-language
 * signals, verification status, and emergency availability already present in the data.
 */
export function generateDistrictContent(
    district: string,
    city: string,
    vets: Vet[],
    cityVets: Vet[] = vets,
): GeneratedDistrictContent {
    const count = vets.length;
    const names = vets.map(v => v.practice_name).filter(Boolean);
    const counts = countDirectoryEvidence(vets);
    const evidenceSummary = describeDirectoryEvidence(counts);
    const emergencyNames = vets
        .filter(v => hasEmergencyCare(v.verification?.emergency_services))
        .map(v => v.practice_name);
    // The wider city list gives alternatives without implying distance or availability.
    const nearbyEmergencyNames = cityVets
        .filter(v => hasEmergencyCare(v.verification?.emergency_services))
        .map(v => v.practice_name)
        .filter(n => !emergencyNames.includes(n));

    const rawSignals = vets.filter(v => isVetVerified(v) && v.verification.evidence_type !== 'community')
        .flatMap(v => v.verification.english_signals);
    const signals = [...new Set(englishEvidenceFragments(rawSignals).map(part => part.toLowerCase()))];

    const paragraphs: string[] = [];

    if (count) {
        const examples = prose(names.slice(0, 4));
        paragraphs.push(
            `The directory lists ${count} veterinary ${count === 1 ? 'practice' : 'practices'} in ${district}, ${city}.` +
            (examples ? ` ${count === 1 ? 'The listing is for' : 'You’ll find'} ${examples}.` : ''),
        );
    } else {
        paragraphs.push(`Browse ${city} for nearby practices and check their English sources before booking.`);
    }

    if (evidenceSummary) paragraphs.push(evidenceSummary);
    if (signals.length) {
        paragraphs.push(
            `The English evidence on the ${count === 1 ? 'listing includes' : 'listings includes'} ${prose(signals.slice(0, 3))}.`,
        );
    }

    const englishFaq: DistrictFaq = {
        q: `How can I book an appointment in English in ${district}?`,
        a: count
            ? `${evidenceSummary} When you book in ${district}, ask who can see your pet in English at that appointment.`
            : `Start with the ${city} directory and ask the practice who can see your pet in English.`,
    };

    const emergencyFaq: DistrictFaq | null = emergencyNames.length
        ? {
            q: `Is there an emergency vet near ${district}?`,
            a: `${prose(emergencyNames)} ${emergencyNames.length === 1 ? 'lists' : 'list'} emergency care in ${district}. Follow the published arrival instructions and check when the service is available.`,
        }
        : nearbyEmergencyNames.length
            ? {
                q: `Is there an emergency vet near ${district}?`,
                a: `Other ${city} listings with emergency information include ${prose(nearbyEmergencyNames.slice(0, 2))}. Follow the practice’s published arrival instructions and check when the service is available.`,
            }
            : null; // nothing accurate to say -> omit the question entirely

    const verifyFaq: DistrictFaq = {
        q: `Where does the English information for ${district} come from?`,
        a: count
            ? 'Practice cards show the type of evidence and link to a source when available. Ask the practice to confirm English for the time you want to book.'
            : `Check the evidence on individual practice cards in the ${city} directory.`,
    };

    const contactFaq: DistrictFaq | null = names.length > 0
        ? {
            q: `Who can I contact in ${district}?`,
            a: `Use the contact details above for ${prose(names.slice(0, 3))}. Tell the practice what your pet needs when you call.`,
        }
        : null;

    const faqs: DistrictFaq[] = [englishFaq, ...(contactFaq ? [contactFaq] : []), ...(emergencyFaq ? [emergencyFaq] : []), verifyFaq];

    return { intro: paragraphs.join('\n\n'), faqs };
}
