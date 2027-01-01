import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const TARGET_WAIT_MS = 2_000;

function getTargetId(hash: string) {
    const encodedId = hash.slice(1);

    try {
        return decodeURIComponent(encodedId);
    } catch {
        return encodedId;
    }
}

function scrollToTarget(targetId: string) {
    const target = document.getElementById(targetId);

    if (!target) {
        return false;
    }

    const sectionMargin = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    const header = document.querySelector<HTMLElement>('[data-sticky-site-header]');
    const gap = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    const clearance = Math.ceil(header?.getBoundingClientRect().height ?? 0) + gap;
    const top = target.getBoundingClientRect().top + window.scrollY - Math.max(clearance, sectionMargin);
    window.scrollTo({
        top: Math.max(0, top),
        behavior: 'auto',
    });
    return true;
}

function deferGuideReload(targetId: string) {
    if (document.readyState === 'complete' || !document.getElementById(targetId)?.closest('article.guide-article')) return;
    const navigation = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type !== 'reload') return;

    // Native restoration can overwrite a fragment jump just after pageshow.
    // Wait one frame and yield to readers who have already started navigating.
    const pending = new AbortController();
    const cancel = () => pending.abort();
    for (const type of ['pointerdown', 'touchstart', 'wheel', 'keydown']) {
        window.addEventListener(type, cancel, { signal: pending.signal, passive: true });
    }
    window.addEventListener('pageshow', () => {
        window.requestAnimationFrame(() => {
            if (!pending.signal.aborted) scrollToTarget(targetId);
            cancel();
        });
    }, { signal: pending.signal, once: true });
    return cancel;
}

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();
    const navigationType = useNavigationType();
    const previous = useRef<{ pathname: string; hash: string } | null>(null);

    useEffect(() => {
        const nativeHistory = previous.current?.pathname === pathname
            && previous.current.hash !== hash && navigationType === 'POP';
        previous.current = { pathname, hash };
        // Native fragments and same-document history restore their own scroll position.
        // Repeated initial effects still run so StrictMode cannot cancel a bookmark jump.
        if (nativeHistory) return;
        if (!hash) {
            window.scrollTo(0, 0);
            return;
        }

        const targetId = getTargetId(hash);
        const cancelReload = deferGuideReload(targetId);
        if (cancelReload) return cancelReload;

        let observer: MutationObserver | undefined;
        let timeoutId: number | undefined;

        const stopWaiting = () => {
            observer?.disconnect();
            if (timeoutId !== undefined) {
                window.clearTimeout(timeoutId);
            }
        };

        const frameId = window.requestAnimationFrame(() => {
            if (scrollToTarget(targetId)) {
                return;
            }

            observer = new MutationObserver(() => {
                if (scrollToTarget(targetId)) {
                    stopWaiting();
                }
            });
            observer.observe(document.body, {
                childList: true,
                subtree: true,
            });

            timeoutId = window.setTimeout(() => {
                observer?.disconnect();
                window.scrollTo(0, 0);
            }, TARGET_WAIT_MS);
        });

        return () => {
            window.cancelAnimationFrame(frameId);
            stopWaiting();
        };
    }, [pathname, hash, navigationType]);

    return null;
}
