import { Helmet } from 'react-helmet-async';
import InformationPage, { InformationSection } from '../components/InformationPage';

export default function Impressum() {
    return (
        <>
            <Helmet>
                <title>Impressum (Legal Notice) | EnglishSpeakingVets</title>
                <meta name="description" content="Impressum and legal notice for EnglishSpeakingVets, the community directory of English-speaking veterinary practices in Germany." />
                <link rel="canonical" href="https://englishspeakinggermany.online/impressum" />
                <meta property="og:title" content="Impressum (Legal Notice) | EnglishSpeakingVets" />
                <meta property="og:description" content="Impressum and legal notice for EnglishSpeakingVets, the community directory of English-speaking veterinary practices in Germany." />
                <meta property="og:url" content="https://englishspeakinggermany.online/impressum" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            </Helmet>
            <InformationPage title="Impressum" bodyLanguage="de">
                    <InformationSection id="operator" title={'Angaben gemäß § 5 TMG'} shortTitle="Anbieter">
                        <p className="mb-2">
                            <strong>Ali Emre Ozen</strong><br />
                            Fritz-Reuter-Str. 27A<br />
                            13156 Berlin<br />
                            Germany
                        </p>
                    </InformationSection>

                    <InformationSection id="contact" title={'Kontakt'} shortTitle="Kontakt">
                        <p className="mb-2">
                            <strong>E-Mail:</strong> <a href="mailto:contact@englishspeakinggermany.online" className="text-accent hover:underline">contact@englishspeakinggermany.online</a><br />
                            <strong>Telefon:</strong> +49 163 0291901
                        </p>
                    </InformationSection>

                    <InformationSection id="responsibility" title={'Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV'} shortTitle="Inhaltlich verantwortlich">
                        <p className="mb-2">
                            Ali Emre Ozen<br />
                            Fritz-Reuter-Str. 27A<br />
                            13156 Berlin
                        </p>
                    </InformationSection>

                    <InformationSection id="eu-disputes" title={'EU-Streitschlichtung'} shortTitle="EU-Streitschlichtung">
                        <p className="text-sm">
                            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
                            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline ml-1">
                                https://ec.europa.eu/consumers/odr/
                            </a>.<br />
                            Unsere E-Mail-Adresse finden Sie oben im Impressum.
                        </p>
                    </InformationSection>

                    <InformationSection id="consumer-disputes" title={'Verbraucher\xadstreit\xadbeilegung/Universal\xadschlichtungs\xadstelle'} shortTitle="Verbraucherstreitbeilegung">
                        <p className="text-sm">
                            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                        </p>
                    </InformationSection>

                    <InformationSection id="content" title={'Haftung für Inhalte'} shortTitle="Haftung für Inhalte">
                        <p className="text-sm">
                            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
                            Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen
                            oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                        </p>
                        <p className="text-sm mt-4">
                            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
                            Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich.
                            Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                        </p>
                    </InformationSection>

                    <InformationSection id="links" title={'Haftung für Links'} shortTitle="Haftung für Links">
                        <p className="text-sm">
                            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben.
                            Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                        </p>
                        <p className="text-sm mt-4">
                            Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
                        </p>
                    </InformationSection>

                    <InformationSection id="copyright" title={'Urheberrecht'} shortTitle="Urheberrecht">
                        <p className="text-sm">
                            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.
                            Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                        </p>
                    </InformationSection>
            </InformationPage>
        </>
    );
}
