import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import InformationPage, { InformationSection } from '../components/InformationPage';

export default function About() {
    const description = 'What EnglishSpeakingVets does, where its listings come from, how the site is funded, and how to send a correction.';
    return <>
            <Helmet>
            <title>About EnglishSpeakingVets | English-speaking vets in Germany</title>
            <meta name="description" content={description} />
            <link rel="canonical" href="https://englishspeakinggermany.online/about" />
            <meta property="og:title" content="About EnglishSpeakingVets" />
            <meta property="og:description" content={description} />
            <meta property="og:url" content="https://englishspeakinggermany.online/about" />
            <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            <script type="application/ld+json">{JSON.stringify({
                '@context': 'https://schema.org', '@type': 'AboutPage',
                url: 'https://englishspeakinggermany.online/about',
                mainEntity: { '@type': 'Organization', name: 'EnglishSpeakingVets', url: 'https://englishspeakinggermany.online', logo: 'https://englishspeakinggermany.online/logo.png' },
            })}</script>
        </Helmet>
        <InformationPage title="About EnglishSpeakingVets" lead={<>
                EnglishSpeakingVets helps English-speaking pet owners find veterinary practices in Germany.
                    You can search by city, district or postal code, check the evidence behind a listing, and contact the practice directly.
            </>} actions={<Link className="info-primary" to="/">Find a vet</Link>}>
            <InformationSection id="sources" title={'Where the listings come from'}>
                <p className="leading-relaxed text-primary/80">
                    Listings draw on practice websites, published resources, reviews and reports from pet owners or practice representatives.
                    The evidence label on each listing explains what kind of support we have for its English-language service.
                </p>
                <p className="leading-relaxed text-primary/80">
                    A practice confirmation is different from a visitor reporting that English was available at an appointment.
                    We keep those labels separate. Staff and services can change, so please check with the practice when you book.
                </p>
                <Link to="/quality-promise" className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4">How we check listings</Link>
            </InformationSection>

            <InformationSection id="scope" title={'What this site can and cannot do'}>
                <p className="leading-relaxed text-primary/80">
                    This is a directory, not a veterinary practice. We do not book appointments or provide veterinary advice.
                    The practice is the right place to ask about treatment, fees and who will be available to speak English.
                </p>
                <p className="leading-relaxed text-primary/80">
                    The guides cover practical questions about pet care and life in Germany, including vet costs, transport and moving with a pet.
                    They are there to help you prepare, not replace advice about your own animal.
                </p>
                <Link to="/blog" className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4">Browse the guides</Link>
            </InformationSection>

            <InformationSection id="funding" title={'How the site is funded'}>
                <p className="leading-relaxed text-primary/80">
                    The directory is free to browse. Some guides contain advertising or affiliate links.
                    If you buy through an affiliate link, we may receive a commission at no extra cost to you.
                    You do not need to use those links to use the directory.
                </p>
                <p className="leading-relaxed text-primary/80">
                    Commercial links are labelled separately from the English-support evidence on practice listings.
                </p>
            </InformationSection>

            <InformationSection id="corrections" title={'Spotted something wrong?'}>
                <p className="leading-relaxed text-primary/80">
                    An old phone number or an incorrect address makes a directory less useful.
                    Use the report button on a listing or send a correction. Include the practice name and what needs changing so we can check it.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <Link to="/contact?topic=report_issue" className="inline-flex min-h-11 items-center font-semibold text-accent-ink underline underline-offset-4">Send a correction</Link>
                    <Link to="/impressum" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Operator and contact details</Link>
                </div>
            </InformationSection>
        </InformationPage>
        </>;
}
