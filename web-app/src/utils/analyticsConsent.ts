import { trackForegroundEngagement } from './analyticsEngagement';

const measurement = 'G-J6ZEGYZGVV';
const disabled = `ga-disable-${measurement}` as const;
const host = 'englishspeakinggermany.online';
const key = 'cookie-consent';
let foreground: ReturnType<typeof trackForegroundEngagement> | undefined;

type Choice = 'accepted' | 'declined';

export function readConsent(): Choice | null {
    if (document.documentElement.hasAttribute('data-consent-unavailable')) return 'declined';
    try {
        const choice = localStorage.getItem(key);
        return choice === 'accepted' || choice === 'declined' ? choice : null;
    } catch { return null; }
}

export function saveConsent(choice: Choice) {
    try {
        localStorage.setItem(key, choice);
        document.documentElement.removeAttribute('data-consent-unavailable');
    } catch {
        document.documentElement.setAttribute('data-consent-unavailable', '');
        // A full store may still allow us to delete an obsolete grant.
        try { localStorage.removeItem(key); } catch { /* Keep this document opted out. */ }
    }
}

function clearAnalyticsCookies() {
    try {
        for (const pair of document.cookie.split(';')) {
            const name = pair.split('=')[0].trim();
            if (!/^(_ga(_[a-zA-Z0-9]+)?|_gid)$/.test(name)) continue;
            const expiry = `${name}=; Max-Age=0; Path=/`;
            document.cookie = expiry;
            document.cookie = expiry + '; Domain=' + host;
        }
    } catch { /* Third-party cookie settings may also block document.cookie. */ }
}

export function syncAnalytics() {
    const frame = document.querySelector<HTMLIFrameElement>('iframe[data-analytics]');
    const granted = readConsent() === 'accepted';
    if (!granted) {
        foreground?.stop();
        foreground = undefined;
        if (frame) {
            const tagWindow = frame.contentWindow;
            if (tagWindow && frame.contentDocument?.head) {
                tagWindow[disabled] = true;
                // Discard pending sends, including any pagehide flush during teardown.
                const policy = tagWindow.document.createElement('meta');
                policy.httpEquiv = 'Content-Security-Policy';
                policy.content = "default-src 'none'";
                tagWindow.document.head.appendChild(policy);
                tagWindow.gtag?.('consent', 'update', { analytics_storage: 'denied' });
            }
            delete window.gtag;
            frame.remove();
        }
        clearAnalyticsCookies();
        return;
    }
    if (window.__ESV_PRERENDER__ || window !== window.top || ![host, 'www.' + host].includes(location.hostname)) return;
    if (frame) return;
    foreground?.stop();
    // Keep the tag's handlers and send queue off the form document. Removing this
    // frame ends its lifetime without losing the visitor's work or reloading.
    const container = document.createElement('iframe');
    // A zero-size viewport makes automatic measurement report a full scroll.
    container.inert = true;
    container.tabIndex = -1;
    container.setAttribute('aria-hidden', 'true');
    container.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;border:0';
    container.title = 'Optional analytics';
    container.dataset.analytics = '';
    container.referrerPolicy = 'no-referrer';
    container.src = '/analytics-frame.html';
    const queue: IArguments[] = [];
    // The inert iframe never receives focus. Measure the visible page and forward
    // its engagement through the same consent-scoped queue as other events.
    const engagement = trackForegroundEngagement(
        () => container.isConnected && readConsent() === 'accepted',
        (event) => forward('event', 'user_engagement', event),
    );
    const forward: NonNullable<Window['gtag']> = function (command, action) {
        if (command === 'event' && action === 'page_view') engagement.pageViewed();
        // The Google tag consumes the original arguments object.
        // eslint-disable-next-line prefer-rest-params
        queue.push(arguments);
    };
    foreground = engagement;
    window.gtag = forward;
    window.gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', measurement, {
        anonymize_ip: true,
        page_title: document.title,
        page_location: location.origin + location.pathname,
        page_referrer: document.referrer.split(/[?#]/)[0],
        send_page_view: false,
    });
    container.addEventListener('load', () => {
        const doc = container.contentDocument;
        const tagWindow = container.contentWindow;
        if (!container.isConnected || readConsent() !== 'accepted' || !tagWindow ||
            !doc?.head || doc.URL !== container.src) return;
        tagWindow.dataLayer = queue;
        tagWindow.gtag = window.gtag;
        const tag = doc.createElement('script');
        tag.async = true;
        tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurement;
        doc.head.appendChild(tag);
    }, { once: true });
    document.body.appendChild(container);
}
