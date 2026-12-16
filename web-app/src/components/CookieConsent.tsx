import { useState, useEffect, useId } from 'react';
import { Link } from 'react-router-dom';
import { readConsent, saveConsent, syncAnalytics } from '../utils/analyticsConsent';

export default function CookieConsent() {
    const titleId = useId();
    const [isVisible, setIsVisible] = useState(
        () => readConsent() === null
    );

    useEffect(() => {
        syncAnalytics();
        const onStorage = (event: StorageEvent) => {
            if (event.key !== 'cookie-consent' && event.key !== null) return;
            syncAnalytics();
            setIsVisible(readConsent() === null);
        };
        const openSettings = () => setIsVisible(true);
        window.addEventListener('open-cookie-settings', openSettings);
        window.addEventListener('storage', onStorage);
        window.addEventListener('pageshow', syncAnalytics);
        return () => {
            window.removeEventListener('open-cookie-settings', openSettings);
            window.removeEventListener('storage', onStorage);
            window.removeEventListener('pageshow', syncAnalytics);
        };
    }, []);

    const choose = (choice: 'accepted' | 'declined') => {
        const wasAlreadyAccepted = readConsent() === 'accepted';
        saveConsent(choice);
        syncAnalytics();
        if (!wasAlreadyAccepted && readConsent() === 'accepted') {
            window.dispatchEvent(new Event('analytics-consent-granted'));
        }
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div
            data-prerender-consent={window.__ESV_PRERENDER__ ? '' : undefined}
            role="region"
            aria-labelledby={titleId}
            className="fixed bottom-0 left-0 right-0 z-[100] max-h-[45vh] overflow-y-auto p-4 sm:p-6 animate-in fade-in slide-in-from-bottom-10 duration-500"
        >
            <div className="max-w-4xl mx-auto bg-primary/95 backdrop-blur-md text-secondary p-4 sm:p-6 lg:p-8 rounded-2xl shadow-2xl border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6">
                <div className="flex-1">
                    <h3 id={titleId} className="text-xl font-bold text-on-dark-accent mb-2 flex items-center gap-2">
                        <span aria-hidden="true">🍪</span> Cookie Settings
                    </h3>
                    <p className="text-sm opacity-90 leading-relaxed">
                        Analytics cookies help us understand how visitors use the directory. They are optional, and advertising storage remains disabled.
                        View our <Link to="/privacy" className="underline hover:text-white transition-colors">Privacy Policy</Link> for more details.
                    </p>
                </div>

                <div className="flex gap-3 w-full lg:w-auto">
                    <button
                        data-consent-choice="declined"
                        onClick={() => choose('declined')}
                        className="flex-1 lg:flex-none min-h-11 px-4 sm:px-6 py-3 text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/10 transition-all active:scale-95"
                    >
                        Decline analytics
                    </button>
                    <button
                        data-consent-choice="accepted"
                        onClick={() => choose('accepted')}
                        className="flex-1 lg:flex-none min-h-11 px-5 sm:px-8 py-3 text-sm font-bold rounded-xl bg-accent-ink text-white hover:bg-white hover:text-primary transition-all shadow-lg hover:shadow-accent/20 active:scale-95"
                    >
                        Accept analytics
                    </button>
                </div>
            </div>
        </div>
    );
}
