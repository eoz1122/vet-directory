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
                When you call a vet, you want to know whether you can explain what’s happening with your pet in English.
                We help you find a practice in Germany and see why it’s listed. Search by city, district or postal code, then book directly with the practice.
            </>} actions={<Link className="info-primary" to="/">Find a vet</Link>}>
            <InformationSection id="sources" title="How we check English-language support">
                <p className="leading-relaxed text-primary/80">
                    Our team looks for evidence of English-speaking care and records where it came from. A pet owner’s report tells us about a particular visit.
                    A practice can also confirm its service directly or publish the languages its staff speak.
                </p>
                <p className="leading-relaxed text-primary/80">
                    Take <Link to="/vets/leipzig?s=Tierarztpraxis%20Leutzsch#city-practices" className="font-semibold text-accent-ink underline underline-offset-4">Tierarztpraxis Leutzsch</Link> in Leipzig.
                    We checked its <a href="https://tierarztpraxis-leutzsch.de/pages/team.php" className="font-semibold text-accent-ink underline underline-offset-4">team page</a>,
                    where vet Daniela Haupt lists English among the languages she speaks. That’s why the Leipzig listing says <strong>Practice website</strong>.
                    You can open “View source” on the listing to read the same page.
                </p>
                <p className="leading-relaxed text-primary/80">
                    The practice can tell you who’s available on the day you need. When you call, try asking, “Could I book a visit with an English-speaking vet?”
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

            <InformationSection id="behind-the-directory" title="Behind the directory">
                <p className="leading-relaxed text-primary/80">
                    EnglishSpeakingVets was built by Ali Emre Ozen to make finding English-speaking veterinary care in Germany easier.
                    If you're interested in how the directory was built, you can{' '}
                    <a href="https://aliemreozen.cc/english-speaking-germany.html" className="font-semibold text-accent-ink underline underline-offset-4">explore an interactive example</a>{' '}
                    showing how practice listings are organised and verified.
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
