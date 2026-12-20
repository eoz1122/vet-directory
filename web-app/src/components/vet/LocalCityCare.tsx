import { Link } from 'react-router-dom';
import { LOCAL_CITY_CARE } from '../../content/localCityCare';

export function LocalCityCare({ city }: { city: string }) {
    const content = LOCAL_CITY_CARE[city];
    if (!content) return null;

    return (
        <section id="local-booking-notes" aria-labelledby="local-booking-heading" className="mt-10 scroll-mt-40 rounded-2xl border border-primary/10 bg-white p-5 sm:p-6">
            <h2 id="local-booking-heading" className="text-2xl font-bold text-primary">Local booking notes for {city}</h2>
            <p className="mt-2 text-sm leading-relaxed text-primary/75">{content.locationNote}</p>
            <h3 className="mt-5 font-bold text-primary">What local practices publish about English</h3>
            <p className="mt-1 text-sm text-primary/70">Open the practice’s own page for English and booking information.</p>
            <ul className={`mt-4 grid gap-4 ${content.sources.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                {content.sources.map(source => (
                    <li key={source.href} className="rounded-xl border border-primary/10 p-4">
                        <h4 className="font-bold text-primary">{source.name}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-primary/75">{source.note}</p>
                        <a href={source.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-accent-ink underline underline-offset-4">
                            {source.name}: official source
                        </a>
                    </li>
                ))}
            </ul>
            {content.urgentCare && (
                <div className="mt-5 border-t border-primary/10 pt-4">
                    <h3 className="font-bold text-primary">Urgent care in {city}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary/75">{content.urgentCare.note}</p>
                    <a href={content.urgentCare.href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm font-bold text-accent-ink underline underline-offset-4">
                        {content.urgentCare.label}
                    </a>
                </div>
            )}
            <p className="mt-4 text-sm text-primary/75">{!content.urgentCare && 'Check the emergency guide for current duty and arrival instructions. '}If you call, ask who can speak English on the current shift.</p>
            <Link to={content.emergencyGuide} className="inline-flex min-h-11 items-center text-sm font-bold text-accent-ink underline underline-offset-4">Emergency vet help in {city}</Link>
            <p className="mt-3 text-xs text-primary/60">English-language sources checked 9 November 2026. Confirm language availability when booking.</p>
        </section>
    );
}
