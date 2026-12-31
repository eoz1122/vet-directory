import { cityBookingGuide } from '../content/guideTopics';
import { directoryEmergencyGuide, nationalEmergencyGuide } from '../content/directoryEmergencyGuide';

interface LinkablePost {
    url: string;
    category?: string;
    topics?: string[];
    relatedTopics?: string[];
}

function stablePathHash(value: string): number {
    let hash = 5381;
    for (let i = 0; i < value.length; i++) {
        hash = ((hash << 5) + hash + value.charCodeAt(i)) >>> 0;
    }
    return hash;
}

/**
 * Topic-first, deterministic related-post picker. Shared topics create useful
 * content clusters, while the stable path hash spreads equally relevant
 * fallback links without making prerendered HTML vary between builds.
 */
export function pickRelated<T extends LinkablePost>(
    posts: T[],
    currentPath: string,
    count: number,
): T[] {
    const current = posts.find(post => post.url === currentPath);
    const emergency = current?.category === 'Emergency';
    const localHelp = new Set(current?.topics?.map(directoryEmergencyGuide));
    const localBooking = emergency ? current.topics?.map(topic => cityBookingGuide(topic)?.url) : [];
    const pool = posts.filter(post => {
        if (post.url === currentPath) return false;
        if (post.category === 'Emergency') return post.url === nationalEmergencyGuide || localHelp.has(post.url);
        if (emergency && post.topics?.includes('booking')) return localBooking?.includes(post.url);
        return true;
    });
    if (pool.length <= count) return pool;

    const currentTopics = new Set(current?.relatedTopics ?? current?.topics ?? []);
    if (emergency && !current.relatedTopics) {
        // Calling and paying are more useful here than another article about the same species.
        currentTopics.delete('dog');
        currentTopics.delete('cat');
        currentTopics.add('language');
        currentTopics.add('billing');
    }

    if (currentTopics.size === 0) {
        const start = stablePathHash(currentPath) % pool.length;
        return Array.from(
            { length: count },
            (_, index) => pool[(start + index) % pool.length],
        );
    }

    return pool
        .map((post) => ({
            post,
            score: (post.topics ?? []).reduce(
                (total, topic) => total + (currentTopics.has(topic) ? 1 : 0),
                0,
            ),
            emergencyMatch: Number(emergency && post.topics?.includes('emergency')),
            tieBreaker: stablePathHash(`${currentPath}:${post.url}`),
        }))
        .sort((left, right) => (
            right.score - left.score
            || right.emergencyMatch - left.emergencyMatch
            || left.tieBreaker - right.tieBreaker
        ))
        .slice(0, count)
        .map(({ post }) => post);
}
