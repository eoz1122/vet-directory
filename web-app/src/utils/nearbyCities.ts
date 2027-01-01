import type { Vet } from '../types/vet';
import { isMobileAddress, isOnlineOnly } from './directoryFilters';
import { directoryEvidence } from './directoryEvidence';
import { calculateDistance } from './distance';
import { hasPracticeLocation } from './mapCamera';

export interface NearbyCity {
    city: string;
    practiceCount: number;
    distanceKm: number;
    nearestPractice: string;
    focus?: string;
    includesRemoteServices: boolean;
}

// Use the same public city groups as the destination pages. A home visit
// contributes to the city total, but it can never be a distance endpoint.
const MAX_DISTANCE_KM = 50;

// Some older mobile listings have an office address and coordinates.
function remoteService(vet: Vet) {
    return vet.home_visits_only || isMobileAddress(vet.address) || isOnlineOnly(vet) || /\bmobil(?:e|er)?\b/i.test(vet.practice_name);
}

export function buildNearbyCityMap(groups: ReadonlyMap<string, Vet[]>, limit = 4) {
    const locations = Array.from(groups.values(), group => ({
        city: group[0].city,
        practiceCount: group.length,
        includesRemoteServices: group.some(remoteService),
        pins: group.filter(hasPracticeLocation).filter(vet => !remoteService(vet) && directoryEvidence(vet) !== 'unspecified'),
    })).filter(group => group.pins.length);
    const nearby = new Map<string, NearbyCity[]>();

    for (const origin of locations) {
        const choices: NearbyCity[] = [];
        for (const candidate of locations) {
            if (candidate === origin) continue;
            let closest: NearbyCity | undefined;
            for (const from of origin.pins) {
                for (const to of candidate.pins) {
                    const distanceKm = calculateDistance(
                        from.coordinates.lat, from.coordinates.lng, to.coordinates.lat, to.coordinates.lng,
                    );
                    if (distanceKm > MAX_DISTANCE_KM || (closest && distanceKm >= closest.distanceKm)) continue;
                    closest = {
                        city: candidate.city,
                        practiceCount: candidate.practiceCount,
                        includesRemoteServices: candidate.includesRemoteServices,
                        distanceKm,
                        nearestPractice: to.practice_name,
                        ...(to.practice_focus && { focus: to.practice_focus }),
                    };
                }
            }
            if (closest) choices.push(closest);
        }
        choices.sort((a, b) => a.distanceKm - b.distanceKm || a.city.localeCompare(b.city, 'en'));
        // Round only the final display values, after selecting and ranking the closest pairs.
        nearby.set(origin.city, choices.slice(0, Math.max(0, limit)).map(choice => ({
            ...choice, distanceKm: Number(choice.distanceKm.toFixed(1)),
        })));
    }
    return nearby;
}
