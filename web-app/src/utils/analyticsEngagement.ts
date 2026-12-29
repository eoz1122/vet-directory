interface EngagementEvent {
    engagement_time_msec: number;
    page_location: string;
    page_path: string;
    page_title: string;
}

export function trackForegroundEngagement(
    hasConsent: () => boolean,
    report: (event: EngagementEvent) => void,
) {
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    let page: Omit<EngagementEvent, 'engagement_time_msec'> | undefined;
    let startedAt: number | undefined;
    let checkpoint: number | undefined;
    let suspended = false;

    const finishInterval = () => {
        window.clearTimeout(checkpoint);
        checkpoint = undefined;
        const start = startedAt;
        startedAt = undefined;
        if (start === undefined || !page || !hasConsent()) return;

        const elapsed = Math.round(performance.now() - start);
        if (elapsed > 0) report({ ...page, engagement_time_msec: elapsed });
    };

    const canMeasure = () => page && !suspended && hasConsent() &&
        document.visibilityState === 'visible' && document.hasFocus();

    const startInterval = (delay: number) => {
        startedAt = performance.now();
        // Browsers can cancel the final send when a visitor leaves the document.
        checkpoint = window.setTimeout(() => {
            finishInterval();
            if (canMeasure()) startInterval(15000);
        }, delay);
    };

    const updateFocus = () => {
        if (canMeasure()) {
            if (startedAt === undefined) startInterval(5000);
        } else {
            finishInterval();
        }
    };

    window.addEventListener('focus', updateFocus, options);
    window.addEventListener('blur', finishInterval, options);
    document.addEventListener('visibilitychange', updateFocus, options);
    window.addEventListener('pagehide', () => {
        suspended = true;
        finishInterval();
    }, options);
    window.addEventListener('pageshow', () => {
        suspended = false;
        updateFocus();
    }, options);

    return {
        pageViewed() {
            finishInterval();
            page = {
                page_location: location.origin + location.pathname,
                page_path: location.pathname,
                page_title: document.title,
            };
            updateFocus();
        },
        stop() {
            listeners.abort();
            page = undefined;
            finishInterval();
        },
    };
}
