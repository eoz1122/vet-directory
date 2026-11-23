export default function MapUnavailable() {
    return (
        <div role="status" aria-live="polite" className="h-full min-h-80 w-full flex flex-col items-center justify-center gap-5 bg-secondary/30 p-8 text-center">
            <svg aria-hidden="true" className="w-10 h-10 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-6-3V4l6 3m0 13 6-3m-6 3V7m6 10 6 3V7l-6-3m0 13V4m0 0L9 7" />
            </svg>
            <div className="max-w-sm">
                <h2 className="font-black text-primary text-lg">Map unavailable</h2>
                <p className="mt-2 text-sm text-primary/80 leading-relaxed">
                    The practice list and directory search still work. You can also open Google Maps in a new tab.
                </p>
            </div>
            <a href="https://www.google.com/maps/search/english+speaking+vet+germany" target="_blank" rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center rounded-xl bg-accent-ink px-5 py-3 text-sm font-bold text-white hover:bg-accent-ink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                Open Google Maps <span className="sr-only">(opens in a new tab)</span>
            </a>
        </div>
    );
}
