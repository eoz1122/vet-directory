import { Link } from 'react-router-dom';
import NewsletterSignup from './NewsletterSignup';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const navigationLinkClass = 'min-h-11 inline-flex items-center justify-center hover:text-white transition-colors';

    return (
        <footer className="bg-primary text-secondary py-12 text-center text-sm mt-auto border-t border-primary/10">
            <div className="max-w-4xl mx-auto px-4 space-y-6">
                <nav className="flex justify-center gap-6 md:gap-10 font-bold flex-wrap uppercase tracking-wide text-sm md:text-base">
                    <Link to="/" className={`${navigationLinkClass} gap-2`}>
                        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2C10.89,2 10,2.89 10,4C10,5.11 10.89,6 12,6C13.11,6 14,5.11 14,4C14,2.89 13.11,2 12,2M7,7C5.89,7 5,7.89 5,9C5,10.11 5.89,11 7,11C8.11,11 9,10.11 9,9C9,7.89 8.11,7 7,7M17,7C15.89,7 15,7.89 15,9C15,10.11 15.89,11 17,11C18.11,11 19,10.11 19,9C19,7.89 18.11,7 17,7M12,9C10.34,9 9,10.34 9,12C9,13.66 10.34,15 12,15C13.66,15 15,13.66 15,12C15,10.34 13.66,9 12,9M12,17C9.24,17 7,19.24 7,22H17C17,19.24 14.76,17 12,17Z" />
                        </svg>
                        Directory
                    </Link>
                    <Link to="/blog" className={navigationLinkClass}>Guides</Link>
                    <Link to="/english-speaking-vet-access-germany" className={navigationLinkClass}>Coverage Map</Link>
                    <Link to="/about" className={navigationLinkClass}>About</Link>
                    <Link to="/quality-promise" className={navigationLinkClass}>Quality</Link>
                    <Link to="/contact" className={navigationLinkClass}>Contact</Link>
                    <div className="w-full md:w-auto md:hidden"></div> {/* Break on mobile if needed */}
                    <Link to="/impressum" className={`${navigationLinkClass} text-secondary/80 font-normal`}>Impressum</Link>
                    <Link to="/privacy" className={`${navigationLinkClass} text-secondary/80 font-normal`}>Privacy</Link>
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
                        className={`${navigationLinkClass} text-secondary/80 font-normal`}
                    >
                        Cookie settings
                    </button>
                </nav>
                <NewsletterSignup compact tone="dark" />
                <p className="text-secondary/80 text-[10px] md:text-xs leading-relaxed max-w-2xl mx-auto italic">
                    <strong>Affiliate Disclosure:</strong> Some of the links on this website are affiliate links, meaning, at no additional cost to you, we may earn a commission if you click through and make a purchase. This helps us keep the directory free for everyone.
                </p>
                <p className="text-secondary/80 text-xs md:text-sm">
                    © {currentYear} EnglishSpeakingVets Germany • Made with ❤️ for pets.
                </p>
                <div className="mt-2 text-[14px] flex items-center justify-center gap-2 text-secondary/80">
                    Software designed by{' '}
                    <a href="https://aequabil.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                        aequabil.com
                        <span
                            className="inline-block w-[8px] h-[8px] bg-white rounded-[1px]"
                            style={{ boxShadow: '0 0 6px 2px rgba(255,255,255,0.8), 0 0 12px 4px rgba(255,255,255,0.4), 0 0 20px 8px rgba(255,255,255,0.2)' }}
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
}
