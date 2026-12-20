import type { Vet } from '../types/vet';
import { calculateDistance } from './distance';
import { hasPracticeLocation } from './mapCamera';
import { hasEmergencyCare } from './emergency';
import { countDirectoryEvidence, describeDirectoryEvidence } from './directoryEvidence';

/**
 * Data-driven intro content for city pages.
 * Uses each city's current directory data so every summary stays specific
 * without relying on promotional or manually maintained location claims.
 * Same philosophy as districtContent: only say what the data supports.
 */
export interface CitySummary {
    content: string;
    nearestHub: { city: string; count: number; distanceKm: number } | null;
}

const prose = (names: string[]) =>
    names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

function centroid(records: Vet[]) {
    const vets = records.filter(hasPracticeLocation);
    if (!vets.length) return null;
    const lat = vets.reduce((s, v) => s + v.coordinates.lat, 0) / vets.length;
    const lng = vets.reduce((s, v) => s + v.coordinates.lng, 0) / vets.length;
    return { lat, lng };
}

export function generateCitySummary(city: string, cityVets: Vet[], allVets: Vet[]): CitySummary {
    const count = cityVets.length;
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
        const coverage = count === 1
            ? `Our ${city} listing is ${names[0]}.`
            : `We list ${count} practices in ${city}, including ${prose(names.slice(0, 3))}.`;
        paragraphs.push(`${coverage} ${evidenceSummary}`);
    }

    const details = [];
    if (districts.length >= 2) {
        details.push(`Compare listings in ${prose(districts.slice(0, 3))} using the district filter above.`);
    }
    if (withSite && !mobile.length) {
        const siteAdvice = count === 1
            ? 'Use the practice website to check hours and booking details.'
            : withSite === count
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

    // 4. Nearest bigger hub for small cities (real distance from coordinates)
    let nearestHub: CitySummary['nearestHub'] = null;
    const here = count < 5 ? centroid(cityVets) : null;
    if (here) {
        const byCity = new Map<string, Vet[]>();
        for (const v of allVets) {
            if (v.city === city) continue;
            (byCity.get(v.city) ?? byCity.set(v.city, []).get(v.city)!).push(v);
        }
        let best: { city: string; count: number; distanceKm: number } | null = null;
        for (const [other, vets] of byCity) {
            if (vets.length < 5) continue;
            const c = centroid(vets);
            if (!c) continue;
            const d = calculateDistance(here.lat, here.lng, c.lat, c.lng);
            if (d < 80 && (!best || d < best.distanceKm)) {
                best = { city: other, count: vets.length, distanceKm: Math.round(d) };
            }
        }
        nearestHub = best;
        if (best) {
            paragraphs.push(
                `For a planned visit, you can also check ${best.city}. Our directory lists ${best.count} practices there, about ${best.distanceKm} km away in a straight line.`,
            );
        }
    }

    return { content: paragraphs.join('\n\n'), nearestHub };
}
