import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { sendGAEvent } from '../utils/analytics';

export default function GoogleAnalyticsTracker() {
    const { pathname } = useLocation();

    useEffect(() => {
        const sendPageView = () => {
            sendGAEvent('page_view', {
                page_path: pathname,
                page_location: window.location.origin + pathname,
                page_title: document.title,
            });
        };

        // Defer route navigation until metadata has updated and cancel the first StrictMode pass.
        const timer = window.setTimeout(sendPageView, 0);
        const onGrant = () => {
            window.clearTimeout(timer);
            sendPageView();
        };
        window.addEventListener('analytics-consent-granted', onGrant);

        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('analytics-consent-granted', onGrant);
        };
    }, [pathname]);

    return null;
}
