import { describe, expect, it } from 'vitest';
import vetsData from './vets.json';
import heldPractices from '../../../data/held_practices.json';
import { filterDisplayableVets } from '../utils/activeVets';
import { englishEvidenceFragments, isVetVerified } from '../utils/verifiedLabel';
import { directoryEvidence } from '../utils/directoryEvidence';

const reviewedRecords = [...vetsData, ...heldPractices];

const expectedLeipzigPractices = [
    {
        id: 'Leipzig-2',
        website: 'https://www.tierarzt-auensee.de/',
        sourceUrl: 'https://www.tierarzt-auensee.de/en/vet-leipzig-team',
    },
    {
        id: 'leipzig-tierarztpraxis-leutzsch',
        website: 'https://tierarztpraxis-leutzsch.de/',
        sourceUrl: 'https://tierarztpraxis-leutzsch.de/pages/team.php',
    },
    {
        id: 'leipzig-tierarztpraxis-am-kirschberg',
        website: 'https://tierarztpraxis-am-kirschberg.de/',
        sourceUrl: 'https://tierarztpraxis-am-kirschberg.de/sprechzeiten/',
    },
    {
        id: 'leipzig-tierarztpraxis-goepner-schroth',
        website: 'https://hund-katze-maus.net/',
        sourceUrl: 'https://hund-katze-maus.net/',
    },
] as const;

const expectedNationwidePractices = [
    {
        id: 'muenster-medivet',
        city: 'Münster',
        address: 'Robert-Bosch-Straße 2-4, 48153 Münster',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/muenster/',
    },
    {
        id: 'mannheim-kleintierpraxis-wendel',
        city: 'Mannheim',
        address: 'Seckenheimer Straße 22, 68165 Mannheim',
        sourceUrl: 'https://kleintierpraxis-wendel.de/kontakt/',
    },
    {
        id: 'aachen-koch-kollegen',
        city: 'Aachen',
        address: 'Gewerbepark Brand 59, 52078 Aachen',
        sourceUrl: 'https://vet-ac.de/?page_id=856',
    },
    {
        id: 'kiel-anicura',
        city: 'Kiel',
        address: 'Kirchhofallee 70, 24114 Kiel',
        sourceUrl: 'https://www.anicura.de/en/our-clinics/tierarztpraxis-kiel/',
    },
    {
        id: 'hannover-medivet',
        city: 'Hannover',
        address: 'Schulenburger Landstraße 120, 30165 Hannover',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/hannover/',
    },
    {
        id: 'nuremberg-tierstadt',
        city: 'Nuremberg',
        address: 'Valentin-Dretzel-Straße 13, 90469 Nürnberg',
        sourceUrl: 'https://tierstadt.de/',
    },
    {
        id: 'gelsenkirchen-medivet',
        city: 'Gelsenkirchen',
        address: 'Lockhofstraße 9, 45881 Gelsenkirchen',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/gelsenkirchen/',
    },
    {
        id: 'bonn-tierarztpraxis-antonia-klaus',
        city: 'Bonn',
        address: 'Rheinallee 15c, 53173 Bonn',
        sourceUrl: 'https://tierarztbonn.de/english-clients/',
    },
    {
        id: 'karlsruhe-kleintierzentrum-arndt',
        city: 'Karlsruhe',
        address: 'Bergwaldstraße 30, 76227 Karlsruhe',
        sourceUrl: 'https://tierarzt-karlsruhe-durlach.de/tierarzt-karlsruhe-kleintierzentrum-arndt-jetzt-mit-sieben/',
    },
    {
        id: 'sindelfingen-kleintierpraxis',
        city: 'Sindelfingen',
        address: 'Wolboldstraße 5, 71063 Sindelfingen',
        sourceUrl: 'https://www.kleintierpraxissindelfingen.de/?lang=en',
    },
    {
        id: 'bremen-exotenpraxis-doernath',
        city: 'Bremen',
        address: 'Bennigsenstraße 1b, 28205 Bremen',
        sourceUrl: 'https://exotenpraxis-bremen.de/',
        practiceFocus: 'Exotic pets, zoo animals and wildlife',
    },
    {
        id: 'erfurt-kleintierpraxis-dichterviertel',
        city: 'Erfurt',
        address: 'Schillerstraße 43, 99096 Erfurt',
        sourceUrl: 'https://tierarzt-erfurt.net/',
    },
    {
        id: 'meerbusch-tierarztpraxis-gemmer',
        city: 'Meerbusch',
        address: 'Moerser Straße 125, 40667 Meerbusch',
        sourceUrl: 'https://www.tierarztpraxis-gemmer.de/',
    },
    {
        id: 'gauting-tierarztpraxis-pfaffernoschke',
        city: 'Gauting',
        address: 'Bergstraße 11, 82131 Gauting',
        sourceUrl: 'https://www.gesundestier.de/kontakt/',
    },
    {
        id: 'seeheim-kleintierpraxis-winkler-messemer',
        city: 'Seeheim-Jugenheim',
        address: 'Darmstädter Straße 11, 64342 Seeheim-Jugenheim',
        sourceUrl: 'https://www.tierarzt-seeheim.de/',
    },
    {
        id: 'neu-isenburg-tierarztpraxis-wenz',
        city: 'Neu-Isenburg',
        address: 'Brunnenstraße 75, 63263 Neu-Isenburg',
        sourceUrl: 'https://drwenz.de/Leistungen/',
    },
    {
        id: 'schmitten-tierarztpraxis-knof',
        city: 'Schmitten im Taunus',
        address: 'Struthweg 19, 61389 Schmitten im Taunus',
        sourceUrl: 'https://www.tierarzt-schmitten.de/',
    },
    {
        id: 'gangelt-kleintierpraxis',
        city: 'Gangelt',
        address: 'Pastor-Fischenich-Straße 4, 52538 Gangelt',
        sourceUrl: 'https://www.kleintierpraxis-gangelt.de/welcome.html',
    },
    {
        id: 'gevelsberg-tierarztpraxis-kerkman',
        city: 'Gevelsberg',
        address: 'Schulstraße 6, 58285 Gevelsberg',
        sourceUrl: 'https://www.tierarzt-kerkman.de/kontakt.htm',
    },
    {
        id: 'leverkusen-tierarztpraxis-vogelsfeldchen',
        city: 'Leverkusen',
        address: 'Am Vogelsfeldchen 11, 51373 Leverkusen',
        sourceUrl: 'https://tierarztpraxisamvogelsfeldchen.de/',
    },
    {
        id: 'frankenthal-kleintierklinik',
        city: 'Frankenthal',
        address: 'Beindersheimer Straße 77, 67227 Frankenthal',
        sourceUrl: 'https://www.tierarzt-frankenthal.de/',
    },
    {
        id: 'bad-toelz-kleintierpraxis-hollwich',
        city: 'Bad Tölz',
        address: 'Prof.-Max-Lange-Platz 12, 83646 Bad Tölz',
        sourceUrl: 'https://www.tierarztpraxis-toelz.de/leistungen',
    },
    {
        id: 'weingarten-anicura-kleintierzentrum',
        city: 'Weingarten',
        address: 'Am Eisweiher 11, 76356 Weingarten',
        sourceUrl: 'https://www.anicura.de/standorte/weingarten/kontakt/',
    },
    {
        id: 'meerbusch-kleintierspezialisten',
        city: 'Meerbusch',
        address: 'Robert-Bosch-Straße 2, 40668 Meerbusch',
        sourceUrl: 'https://www.tierarzt-meerbusch.de/',
    },
    {
        id: 'hoppegarten-medivet',
        city: 'Hoppegarten',
        address: 'Bollensdorfer Weg 2-4, 15366 Hoppegarten',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/hoppegarten/',
    },
    {
        id: 'elmshorn-medivet',
        city: 'Elmshorn',
        address: 'Westerstraße 30, 25336 Elmshorn',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/elmshorn/',
    },
    {
        id: 'unterhaching-medivet',
        city: 'Unterhaching',
        address: 'Parkacker Straße 2, 82008 Unterhaching',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/unterhaching/',
    },
    {
        id: 'hamburg-medivet-bergedorf',
        city: 'Hamburg',
        address: 'Stuhlrohrstraße 10, 21029 Hamburg-Bergedorf',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/bergedorf/',
    },
    {
        id: 'munich-medivet-westkreuz',
        city: 'Munich',
        address: 'Stockacher Straße 5, 81243 München-Westkreuz',
        sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/muenchen-westkreuz/',
    },
    {
        id: 'hofheim-tierarztpraxis-vegner',
        city: 'Hofheim',
        address: 'Marbodstraße 25, 65719 Hofheim am Taunus',
        sourceUrl: 'https://www.tierarztpraxis-hofheim.de/',
    },
    {
        id: 'loerrach-anicura-kleintierzentrum',
        city: 'Lörrach',
        address: 'Bahnhofstraße 11, 79539 Lörrach',
        sourceUrl: 'https://www.anicura.de/standorte/loerrach/unser-team/',
    },
    {
        id: 'karlsruhe-anicura',
        city: 'Karlsruhe',
        address: 'Hoffstraße 6, 76133 Karlsruhe',
        sourceUrl: 'https://www.anicura.de/standorte/karlsruhe/unser-team/tierarztetierarztinnen/marie-gilles/',
    },
    {
        id: 'braunschweig-anicura',
        city: 'Braunschweig',
        address: 'Bockshornweg 71, 38114 Braunschweig',
        sourceUrl: 'https://www.anicura.de/en/our-clinics/tierarzt-braunschweig/kontakt/',
    },
    {
        id: 'magdeburg-tierarztpraxis-schneidersgarten',
        city: 'Magdeburg',
        address: 'Halberstädter Straße 47, 39112 Magdeburg',
        sourceUrl: 'https://www.tierarztpraxis-schneidersgarten.de/en',
    },
    {
        id: 'moenchengladbach-anicura-boekelberg',
        city: 'Mönchengladbach',
        address: 'Krefelder Straße 461, 41066 Mönchengladbach',
        sourceUrl: 'https://www.anicura.de/en/our-clinics/tierarztliche-klinik-vom-bokelberg/',
        emergencyServices: '24/7',
    },
    {
        id: 'dortmund-tierarztpraxis-am-dorney',
        city: 'Dortmund',
        address: 'Dorneystraße 65, 44149 Dortmund',
        sourceUrl: 'https://www.praxis-am-dorney.de/files/tierarztpraxis-am-dorney/dokumente/tierarztpraxis_am_dorney_registration_form.pdf',
    },
    {
        id: 'essen-tierklinik-apelt',
        city: 'Essen',
        address: 'Stankeitstraße 11, 45326 Essen',
        sourceUrl: 'https://www.tieraerztliche-klinik.de/wp-content/uploads/2025/01/NBV-Behandlungsvertrag01.01.25-Englisch.pdf',
        emergencyServices: '24/7',
    },
    {
        id: 'wiesbaden-tiergesundheitszentrum-bierstadt',
        city: 'Wiesbaden',
        address: 'Kloppenheimer Straße 3, 65191 Wiesbaden',
        sourceUrl: 'https://www.tiergesundheitszentrum-wiesbaden.de/en-gb/kontakt',
    },
] as const;

const expectedCommunityLeads = [
    {
        id: 'dortmund-lawrence-mayfeld',
        city: 'Dortmund',
        address: 'Preinstraße 53, 44265 Dortmund',
        website: 'https://www.mayfeld.com/',
        communitySourceUrl: 'https://www.reddit.com/r/Dortmund/comments/xmk5mr/english_speaking_veterinarian/',
    },
    {
        id: 'Frankfurt-82',
        city: 'Wiesbaden',
        address: 'Saarbrücker Allee 7, 65201 Wiesbaden',
        website: 'https://www.anicura.de/standorte/wiesbaden-schierstein/',
        communitySourceUrl: 'https://www.google.com/maps/place/Tierarztpraxis+Dr.+Kindler+AniCura+Wiesbaden+Schierstein+GmbH/data=!4m7!3m6!1s0x47bd95edb7da87f3:0x3c68002a0ade2fb6!8m2!3d50.0459109!4d8.2048268!16s%2Fg%2F1tdj3b78!19sChIJ84fat-2VvUcRti_eCioAaDw?authuser=0&hl=en&rclk=1',
    },
] as const;

const expectedGovernmentListedPractices = [
    {
        id: 'wiesbaden-tierdermatologie-wildermuth',
        city: 'Wiesbaden',
        address: 'Borsigstraße 7a, 65205 Wiesbaden',
        website: 'https://www.tierdermatologie-wildermuth.de/',
        governmentSourceUrl: 'https://mrc-europe.army.mil/Portals/106/VMCE%20Welcome%20Packet%202023__Fillable_1.pdf',
    },
] as const;

const expectedBerlinOfficialPractices = [
    {
        id: 'Berlin-11',
        address: 'Bizetstraße 48, 13088 Berlin',
        sourceUrl: 'https://www.tierarztpraxis-peters-weissensee.de/en/',
    },
    {
        id: 'Berlin-110',
        address: 'Olivaer Platz 15, 10707 Berlin',
        sourceUrl: 'https://www.filu.vet/en/standorte/berlin',
    },
    {
        id: 'Berlin-33',
        address: 'Sonnenallee 204, 12059 Berlin',
        sourceUrl: 'https://www.tierarztpraxis-sonnenallee.de/',
    },
    {
        id: 'Berlin-43',
        address: 'Gutzkowstraße 4, 10827 Berlin (Mobile Service)',
        sourceUrl: 'https://tierarzt-mobil-berlin.de/consultations-in-english/',
    },
    {
        id: 'Berlin-96',
        address: 'Bartningallee 5, 10557 Berlin',
        sourceUrl: 'https://www.team-hansavet.de/',
    },
    {
        id: 'berlin-tierarztpraxis-kiezfidel',
        address: 'Brunowstraße 39, 13507 Berlin',
        sourceUrl: 'https://www.tierarztpraxis-kiezfidel.de/',
    },
] as const;

const expectedFrankfurtOfficialUpgrades = [
    {
        id: 'Frankfurt-47',
        address: 'Wittelsbacherallee 26, 60316 Frankfurt am Main',
        phone: '+49 69 96757004',
        website: 'https://www.rex.app/clinics/frankfurt-ostend',
        sourceUrls: [
            'https://www.rex.app/clinics/frankfurt-ostend',
            'https://www.rex.app/en-team/ksenia-zamora',
        ],
    },
    {
        id: 'Frankfurt-87',
        address: 'Wilhelmstraße 22, 61118 Bad Vilbel',
        phone: '06101 47619',
        website: 'https://www.tierarztpraxis-badvilbel.de/',
        sourceUrls: ['https://www.tierarztpraxis-badvilbel.de/'],
    },
] as const;

const expectedFrankfurtCommunityUpgrades = [
    {
        id: 'Frankfurt-56',
        address: 'Juliusstraße 12, 60487 Frankfurt am Main',
        phone: '+49 69 97074955',
        website: 'https://www.tierklinik-bockenheim.de/',
        sourceUrls: [
            'https://www.tierklinik-bockenheim.de/',
            'https://www.reddit.com/r/frankfurt/comments/yk1vzs/',
        ],
    },
    {
        id: 'Frankfurt-61',
        address: 'Darmstädter Landstraße 48, 60594 Frankfurt (Sachsenhausen)',
        phone: '+49 69 618451',
        website: 'https://tierarztpraxis-berger.com/',
        sourceUrls: [
            'https://tierarztpraxis-berger.com/',
            'https://www.reddit.com/r/frankfurt/comments/ussr53/vets_who_can_provide_the_eu_pet_passport/',
        ],
    },
    {
        id: 'Frankfurt-65',
        address: 'Sodener Straße 6, 61462 Königstein im Taunus',
        phone: '+49 6174 931283',
        website: null,
        sourceUrls: [
            'https://www.reddit.com/r/frankfurt/comments/yk1vzs/',
        ],
    },
] as const;

const expectedReverifiedMajorCityPractices = [
    {
        id: 'Frankfurt-48',
        city: 'Frankfurt',
        address: 'Westerbachstraße 226, 65936 Frankfurt am Main (Sossenheim)',
        phone: '069 341951',
        website: 'https://www.tierarzt-kraemer.de/en/',
        sourceUrl: 'https://www.tierarzt-kraemer.de/en/',
    },
    {
        id: 'Frankfurt-49',
        city: 'Frankfurt',
        address: 'Eckenheimer Landstraße 340, 60435 Frankfurt am Main',
        phone: '+49 69 90548010',
        website: 'https://www.dr-hoech.de/en/about-us',
        sourceUrl: 'https://www.dr-hoech.de/en/about-us',
    },
    {
        id: 'Stuttgart-New-2',
        city: 'Stuttgart',
        address: 'Smaragdweg 1, 70174 Stuttgart',
        phone: '+49 711 2536757',
        website: 'https://kleintierpraxis-stuttgart.de/en',
        sourceUrl: 'https://kleintierpraxis-stuttgart.de/en',
    },
    {
        id: 'Stuttgart-137',
        city: 'Stuttgart',
        address: 'Birkenwaldstraße 214, 70191 Stuttgart',
        phone: '+49 711 2566409',
        website: 'https://www.kleintierpraxis-ernst.de/en/home/',
        sourceUrl: 'https://www.kleintierpraxis-ernst.de/en/home/',
    },
    {
        id: 'dresden-vetpraxis-loebtau',
        city: 'Dresden',
        address: 'Tharandter Str. 45 B, 01159 Dresden',
        phone: '+49 351 42420505',
        website: 'https://www.vetpraxis-dresden.de/',
        sourceUrl: 'https://www.vetpraxis-dresden.de/',
    },
] as const;

const expectedReverifiedFiluPractices = [
    {
        id: 'Frankfurt-46',
        city: 'Frankfurt',
        district: 'Nordend',
        address: 'Weberstraße 59, 60318 Frankfurt am Main',
        phone: '+49 69 34879730',
        website: 'https://www.filu.vet/en/standorte/frankfurt',
        sourceUrl: 'https://www.filu.vet/en/standorte/frankfurt',
        emergencyServices: '',
    },
    {
        id: 'Hamburg-69',
        city: 'Hamburg',
        district: 'Winterhude',
        address: 'Winterhuder Weg 116, 22085 Hamburg',
        phone: '+49 40 80805999',
        website: 'https://www.filu.vet/en/standorte/hamburg',
        sourceUrl: 'https://www.filu.vet/en/standorte/hamburg',
        emergencyServices: 'Saturday emergency consultation hours 10:00-18:00',
    },
    {
        id: 'Munich-141',
        city: 'Munich',
        district: 'Schwabing',
        address: 'Schleißheimer Straße 141, 80797 München',
        phone: '+49 89 38038398',
        website: 'https://www.filu.vet/en/standorte/schwabing',
        sourceUrl: 'https://www.filu.vet/en/standorte/schwabing',
        emergencyServices: 'Saturday emergency consultation hours 12:00-18:00',
    },
    {
        id: 'Munich-Filu-Theresienwiese',
        city: 'Munich',
        district: 'Ludwigsvorstadt',
        address: 'Paul-Heyse-Straße 28, 80336 München',
        phone: '+49 89 12086780',
        website: 'https://www.filu.vet/en/standorte/theresienwiese',
        sourceUrl: 'https://www.filu.vet/en/standorte/theresienwiese',
        emergencyServices: 'Saturday emergency consultation hours 12:00-18:00',
    },
    {
        id: 'Duesseldorf-Filu',
        city: 'Düsseldorf',
        district: 'Pempelfort',
        address: 'Duisburger Straße 32, 40477 Düsseldorf',
        phone: '+49 211 41873373',
        website: 'https://www.filu.vet/en/standorte/dusseldorf',
        sourceUrl: 'https://www.filu.vet/en/standorte/dusseldorf',
        emergencyServices: 'Saturday emergency consultation hours 10:00-18:00',
    },
    {
        id: 'Cologne-Filu',
        city: 'Cologne',
        district: 'Neustadt-Süd',
        address: 'Pilgrimstraße 6, 50674 Köln',
        phone: '+49 221 58609808',
        website: 'https://www.filu.vet/en/standorte/koeln',
        sourceUrl: 'https://www.filu.vet/en/standorte/koeln',
        emergencyServices: 'Saturday emergency consultation hours 10:00-18:00',
    },
] as const;

const expectedNewFiluPractices = [
    {
        id: 'hamburg-filu-hoheluft',
        practiceName: 'filu Veterinary Hamburg Hoheluft',
        city: 'Hamburg',
        district: 'Hoheluft',
        address: 'Hoheluftchaussee 76, 20253 Hamburg',
        coordinates: { lat: 53.5828362, lng: 9.9713694 },
        phone: '+49 40 57308931',
        website: 'https://www.filu.vet/en/standorte/hamburg-hoheluft',
        sourceUrl: 'https://www.filu.vet/en/standorte/hamburg-hoheluft',
        emergencyServices: 'Saturday emergency consultation hours 10:00-18:00',
    },
    {
        id: 'hannover-filu-list',
        practiceName: 'filu Veterinary Hannover List',
        city: 'Hannover',
        district: 'List',
        address: 'Podbielskistraße 96, 30177 Hannover',
        coordinates: { lat: 52.3950874, lng: 9.7634131 },
        phone: '+49 511 95733896',
        website: 'https://www.filu.vet/en/standorte/hannover-list',
        sourceUrl: 'https://www.filu.vet/en/standorte/hannover-list',
        emergencyServices: 'Saturday emergency consultation hours 10:00-18:00',
    },
    {
        id: 'munich-filu-wiener-platz',
        practiceName: 'filu Veterinary Munich Wiener Platz',
        city: 'Munich',
        district: 'Haidhausen',
        address: 'Steinstraße 11, 81667 München',
        coordinates: { lat: 48.1334884, lng: 11.5963405 },
        phone: '+49 89 21556707',
        website: 'https://www.filu.vet/en/standorte/wiener-platz',
        sourceUrl: 'https://www.filu.vet/en/standorte/wiener-platz',
        emergencyServices: 'Emergencies during opening hours',
    },
] as const;

const expectedCurrentOfficialRefreshes = [
    {
        id: 'Internal-6',
        scanDate: '2026-09-16',
        website: 'https://www.tiho-hannover.de/kliniken-institute/kliniken/klinik-fuer-kleintiere',
        sourceUrl: 'https://www.tiho-hannover.de/kliniken-institute/kliniken/klinik-fuer-kleintiere',
    },
    {
        id: 'Internal-1',
        scanDate: '2026-09-16',
        website: 'https://www.vetmed.lmu.de/kleintierklinik/',
        sourceUrl: 'https://www.vetmed.lmu.de/kleintierklinik/',
    },
    {
        id: 'Internal-Nuremberg-1',
        scanDate: '2026-09-16',
        website: 'https://www.tierklinik-nbg.de/',
        sourceUrl: 'https://www.tierklinik-nbg.de/',
    },
    {
        id: 'Internal-4',
        scanDate: '2026-12-31',
        evidenceType: 'official_website',
        website: 'https://www.tierklinik-ismaning.de/',
        sourceUrl: 'https://www.tierklinik-ismaning.de/',
    },
] as const;

const expectedNextOfficialRefreshes = [
    {
        id: 'Internal-Hamburg-1',
        website: 'https://www.tierklinik-lademannbogen.de/',
        sourceUrl: 'https://www.tierklinik-lademannbogen.de/',
        address: 'Wilhelm-Stein-Weg 2, 22339 Hamburg',
    },
    {
        id: 'Internal-Cologne-1',
        website: 'https://koelner-tierklinik.de/',
        sourceUrl: 'https://koelner-tierklinik.de/kontakt/',
        address: 'Brühler Straße 183-185, 50968 Köln',
    },
    {
        id: 'Internal-Bremen-1',
        website: 'https://kleintierklinik-bremen.de/',
        sourceUrl: 'https://kleintierklinik-bremen.de/',
        address: 'Kaspar-Faber-Straße 4, 28355 Bremen',
    },
    {
        id: 'Internal-Augsburg-1',
        website: 'https://www.anicura.de/standorte/kleintierspezialisten-augsburg/',
        sourceUrl: 'https://www.anicura.de/standorte/kleintierspezialisten-augsburg/',
        address: 'Max-Josef-Metzger-Straße 9, 86157 Augsburg',
    },
    {
        id: 'Internal-Giessen-1',
        website: 'https://www.uni-giessen.de/de/fbz/fb10/institute_klinikum/klinikum/kleintierklinik',
        sourceUrl: 'https://www.uni-giessen.de/de/fbz/fb10/institute_klinikum/klinikum/kleintierklinik/kontakt',
        address: 'Frankfurter Straße 114, 35392 Gießen',
        phone: '0641 9938536',
        scanDate: '2026-09-18',
    },
    {
        id: 'Internal-Luneburg-1',
        website: 'https://www.tierklinik-lueneburg.de/',
        sourceUrl: 'https://www.tierklinik-lueneburg.de/fuer-tierhalter.html',
        address: 'Stadtkoppel 5c-9, 21337 Lüneburg',
        phone: '04131 55125',
        scanDate: '2026-09-18',
    },
    {
        id: 'Internal-Heidelberg-1',
        website: 'https://www.tierzentrum-heidelberg.de/',
        sourceUrl: 'https://www.tierzentrum-heidelberg.de/kontakt/',
        address: 'Baumschulenweg 10, 69124 Heidelberg',
        phone: '06221 166800',
        scanDate: '2026-09-18',
    },
] as const;

it('withholds the disputed Taucha record from the public catalog', () => {
    expect(vetsData.some(vet => vet.id === 'leipzig-anicura-tierklinik')).toBe(false);
    expect(vetsData.some(vet => vet.contact.phone?.replace(/\D/g, '') === '49342983930')).toBe(false);
});

describe('verified Leipzig English-speaking practices', () => {
    it.each(expectedLeipzigPractices)(
        'keeps $id backed by first-party language evidence',
        ({ id, website, sourceUrl }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe('Leipzig');
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.contact.website).toBe(website);
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.last_scanned).toBe('2026-07-25');
        },
    );
});

describe('community leads awaiting a traceable visitor account', () => {
    it.each(expectedCommunityLeads)(
        'keeps $id distinct from first-party website verification',
        ({ id, city, address, website, communitySourceUrl }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe(city);
            expect(practice?.address).toBe(address);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe('Community Sourced');
            expect(practice?.verification.status).toBe('Community Sourced');
            expect(practice?.verification.evidence_type).toBe('community');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(communitySourceUrl);
        },
    );
});

describe('upgrade-only Frankfurt evidence audit', () => {
    it.each([
        ['Frankfurt-62', 'Obertshausen', 'Birkenwaldstr. 42, 63179 Obertshausen', 50.0760104, 8.875295],
        ['Frankfurt-77', 'Kaiserslautern', 'Jahnstraße 80, 67659 Kaiserslautern', 49.475439, 7.7142676],
        ['Frankfurt-86', 'Polch', 'August-Horch-Straße 19, 56751 Polch', 50.3055921, 7.3255195],
        ['Frankfurt-87', 'Bad Vilbel', 'Wilhelmstraße 22, 61118 Bad Vilbel', 50.186915, 8.7401455],
        ['Frankfurt-98', 'Flörsheim am Main', 'Riedstraße 60, 65439 Flörsheim am Main', 50.0188307, 8.4366653],
    ])('lists %s in its actual city, %s', (id, city, address, lat, lng) => {
        const practice = vetsData.find(vet => vet.id === id);

        expect(practice).toMatchObject({ city, address });
        expect(practice?.coordinates?.lat).toBeCloseTo(lat, 6);
        expect(practice?.coordinates?.lng).toBeCloseTo(lng, 6);
    });

    it('keeps the Zauberberg entrance and both Kelkheim map targets together', () => {
        const practice = vetsData.find(vet => vet.id === 'Frankfurt-67');
        expect(practice).toMatchObject({
            city: 'Kelkheim',
            district: 'Ruppertshain',
            address: 'Robert-Koch-Straße 116 I, 65779 Kelkheim-Ruppertshain',
            coordinates: { lat: 50.1773429, lng: 8.404821 },
        });
        expect(practice?.verification.source_urls).toContain('https://tiermedizinzentrum-taunus.de/kontakt/');
        const map = new URL(practice!.contact.google_maps!);
        expect(map.searchParams.get('query_place_id')).toBe('ChIJuQPFrTylvUcRvH04IgjbI4E');
        expect(map.searchParams.get('query')).toContain(practice!.address);
    });

    it('matches the Firlé map marker to the practice Maps link', () => {
        const practice = vetsData.find(vet => vet.id === 'Frankfurt-54');

        expect(practice?.address).toBe('Hamburger Allee 14, 60486 Frankfurt am Main');
        expect(practice?.contact.google_maps).toContain('!3d50.1149422!4d8.649158!');
        expect(practice?.coordinates).toEqual({ lat: 50.1149422, lng: 8.649158 });
    });

    it('keeps the existing Felmo home-visit service visible without an office pin', () => {
        expect(vetsData.find(vet => vet.id === 'Frankfurt-68')).toMatchObject({
            city: 'Frankfurt',
            home_visits_only: true,
            coordinates: null,
            contact: { google_maps: null },
        });
    });

    it.each(expectedFrankfurtOfficialUpgrades)(
        'uses current first-party English evidence for $id',
        ({ id, address, phone, website, sourceUrls }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.address).toBe(address);
            expect(practice?.contact.phone).toBe(phone);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toEqual(
                expect.arrayContaining(sourceUrls),
            );
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );

    it.each(expectedFrankfurtCommunityUpgrades)(
        'keeps community evidence distinct from first-party proof for $id',
        ({ id, address, phone, website, sourceUrls }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.address).toBe(address);
            expect(practice?.contact.phone).toBe(phone);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe(id === 'Frankfurt-65' ? 'Community Sourced' : 'Verified');
            expect(practice?.verification.status).toBe(id === 'Frankfurt-65' ? 'Community Sourced' : 'Verified');
            expect(practice?.verification.evidence_type).toBe('community');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toEqual(
                expect.arrayContaining(sourceUrls),
            );
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );

    it('does not cite the unresolved Moormann website as evidence', () => {
        const practice = vetsData.find((vet) => vet.id === 'Frankfurt-65');

        expect(practice?.verification.source_urls).not.toContain(
            'https://www.tierarzt-moormann.de/',
        );
    });
});

describe('first-party-verified nationwide English-speaking practices', () => {
    it.each(expectedNationwidePractices)(
        'keeps $id backed by current first-party language evidence',
        ({ id, city, address, sourceUrl, ...expected }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe(city);
            expect(practice?.address).toBe(address);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(sourceUrl);

            if ('practiceFocus' in expected) {
                expect(practice?.practice_focus).toBe(expected.practiceFocus);
            }

            if ('emergencyServices' in expected) {
                expect(practice?.verification.emergency_services).toBe(
                    expected.emergencyServices,
                );
            }
        },
    );

    it('keeps every practice ID unique', () => {
        const ids = vetsData.map((vet) => vet.id);

        expect(new Set(ids).size).toBe(ids.length);
    });
});

describe('government-listed English-speaking practices', () => {
    it.each(expectedGovernmentListedPractices)(
        'keeps $id distinct from first-party and community verification',
        ({ id, city, address, website, governmentSourceUrl }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe(city);
            expect(practice?.address).toBe(address);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('government_source');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(governmentSourceUrl);
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );
});

describe('first-party-verified Berlin English-speaking practices', () => {
    it.each(expectedBerlinOfficialPractices)(
        'keeps $id backed by an explicit current language statement',
        ({ id, address, sourceUrl }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe('Berlin');
            expect(practice?.address).toBe(address);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );

    it('does not present Kiezfidel phone availability as an always-open clinic', () => {
        const practice = vetsData.find(
            (vet) => vet.id === 'berlin-tierarztpraxis-kiezfidel',
        );

        expect(practice?.verification.emergency_services).toBe(
            '24/7 telephone availability and emergency house calls; practice visits by appointment',
        );
    });
});

describe('reverified existing practice records', () => {
    it.each(expectedReverifiedMajorCityPractices)(
        'uses current clinic-owned English evidence and contact details for $id',
        ({ id, city, address, phone, website, sourceUrl }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe(city);
            expect(practice?.address).toBe(address);
            expect(practice?.contact.phone).toBe(phone);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );

    it.each(expectedReverifiedFiluPractices)(
        'uses current filu language evidence and location details for $id',
        ({
            id,
            city,
            district,
            address,
            phone,
            website,
            sourceUrl,
            emergencyServices,
        }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.city).toBe(city);
            expect(practice?.district).toBe(district);
            expect(practice?.address).toBe(address);
            expect(practice?.contact.phone).toBe(phone);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.emergency_services).toBe(emergencyServices);
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );

    it.each([
        {
            id: 'Hamburg-72',
            sourceUrl: 'https://www.tierarztpraxis-am-millerntor.de/en/team/',
        },
        {
            id: 'Duesseldorf-Niessen',
            sourceUrl: 'https://www.tierdoc.org/de',
        },
        {
            id: 'Bremen-Medivet',
            sourceUrl: 'https://www.medivetgroup.com/de-de/tierarzt/bremen/',
        },
        {
            id: 'Munich-131',
            sourceUrl: 'https://tierarzt-muenchen.de/english/',
        },
    ])('uses official evidence for $id', ({ id, sourceUrl }) => {
        const practice = vetsData.find((vet) => vet.id === id);

        expect(practice?.verification.evidence_type).toBe('official_website');
        expect(practice?.verification.source_urls).toContain(sourceUrl);
        expect(practice?.verification.last_scanned).toBe('2026-07-25');
    });

    it('uses the practice-published Munich postcode', () => {
        const practice = vetsData.find((vet) => vet.id === 'Munich-131');

        expect(practice?.address).toBe('Innere Wiener Straße 8, 81667 München');
    });

    it('uses Tierklinik Hofheim current address and explicit English page', () => {
        const practice = vetsData.find((vet) => vet.id === 'Frankfurt-50');

        expect(practice?.practice_name).toBe('Tierklinik Hofheim');
        expect(practice?.address).toBe(
            'Katharina-Kemmler-Straße 7, 65719 Hofheim am Taunus',
        );
        expect(practice?.district).toBe('Hofheim');
        expect(practice?.contact.phone).toBe('+49 6192 290290');
        expect(practice?.verification.evidence_type).toBe('official_website');
        expect(practice?.verification.source_urls).toContain(
            'https://www.tierklinik-hofheim.de/dialog/englisch.html',
        );
        expect(practice?.verification.last_scanned).toBe('2026-12-12');
    });
});

describe('new filu locations with first-party English evidence', () => {
    it.each(expectedNewFiluPractices)(
        'includes $id with current location-owned evidence and contact details',
        ({
            id,
            practiceName,
            city,
            district,
            address,
            coordinates,
            phone,
            website,
            sourceUrl,
            emergencyServices,
        }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.practice_name).toBe(practiceName);
            expect(practice?.city).toBe(city);
            expect(practice?.district).toBe(district);
            expect(practice?.address).toBe(address);
            expect(practice?.coordinates).toEqual(coordinates);
            expect(practice?.contact.phone).toBe(phone);
            expect(practice?.contact.website).toBe(website);
            expect(practice?.community_status).toBe('Verified');
            expect(practice?.verification.status).toBe('Verified');
            expect(practice?.verification.evidence_type).toBe('official_website');
            expect(practice?.verification.english_signals.length).toBeGreaterThan(0);
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.emergency_services).toBe(emergencyServices);
            expect(practice?.verification.last_scanned).toBe('2026-07-26');
        },
    );
});

describe('current official refresh queue', () => {
    it.each(expectedCurrentOfficialRefreshes)(
        'keeps $id backed by a current clinic-owned source without overstating English availability',
        ({ id, website, sourceUrl, scanDate, ...expected }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.contact.website).toBe(website);
            expect(practice?.verification.evidence_type).toBe(
                'evidenceType' in expected ? expected.evidenceType : 'community',
            );
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.last_scanned).toBe(scanDate);
            expect(practice?.verification.english_signals).toContain(
                'Confirm English availability before booking',
            );
        },
    );
});

describe('next official refresh queue', () => {
    it.each(expectedNextOfficialRefreshes)(
        'keeps $id aligned with a current clinic-owned source without overstating English availability',
        ({ id, website, sourceUrl, address, ...expected }) => {
            const practice = vetsData.find((vet) => vet.id === id);

            expect(practice).toBeDefined();
            expect(practice?.contact.website).toBe(website);
            expect(practice?.address).toBe(address);
            if ('phone' in expected) {
                expect(practice?.contact.phone).toBe(expected.phone);
            }
            expect(practice?.verification.evidence_type).toBe('community');
            expect(practice?.verification.source_urls).toContain(sourceUrl);
            expect(practice?.verification.last_scanned).toBe(expected.scanDate ?? '2026-09-16');
            expect(practice?.verification.english_signals).toContain(
                'Confirm English availability before booking',
            );
        },
    );
});

describe('Frankfurt directory data quality', () => {
    it.each([
        ['Frankfurt-55', 'Sachsenhausen-Nord'],
        ['Frankfurt-58', 'Sachsenhausen-Nord'],
        ['Frankfurt-60', 'Kalbach-Riedberg'],
    ])('uses a geographic district for %s', (id, district) => {
        expect(reviewedRecords.find((vet) => vet.id === id)?.district).toBe(district);
    });

    it('uses Tierklinik Kalbach current clinic-owned contact details', () => {
        const practice = vetsData.find((vet) => vet.id === 'Frankfurt-60');

        expect(practice?.address).toBe('Max-Holder-Straße 37, 60437 Frankfurt am Main');
        expect(practice?.contact.phone).toBe('+49 69 300651550');
        expect(practice?.verification.source_urls).toContain(
            'https://www.tierklinik-kalbach.de/kontakt',
        );
        expect(practice?.verification.last_scanned).toBe('2026-12-13');
    });

    it('preserves the Bockenheim community evidence under one canonical public clinic', () => {
        const canonical = vetsData.find((vet) => vet.id === 'Frankfurt-51');
        const alias = vetsData.find((vet) => vet.id === 'Frankfurt-56');

        expect(canonical?.practice_name).toBe(
            'AniCura Frankfurt (formerly Tierklinik Frankfurt Bockenheim)',
        );
        expect(canonical?.contact.website).toBe(
            'https://www.anicura.de/standorte/tierklinik-frankfurt/',
        );
        expect(canonical?.contact.phone).toBe('+49 69 97074955');
        expect(canonical?.verification.source_urls).toEqual(expect.arrayContaining([
            'https://www.anicura.de/en/our-clinics/tierklinik-frankfurt/kontakt/',
            'https://www.tierklinik-bockenheim.de/',
            'https://www.reddit.com/r/frankfurt/comments/yk1vzs/',
        ]));
        expect(alias?.verification.status).toBe('Verified');
        expect(alias).toHaveProperty('canonical_listing_id', 'Frankfurt-51');
    });
});

describe('public directory entry quality', () => {
    it('preserves the Apelt site-button report as pending without refreshing authoritative evidence', () => {
        const practice = vetsData.find(vet => vet.id === 'essen-tierklinik-apelt');
        expect(practice?.pending_community_confirmations).toEqual([
            { date: '2026-09-17', source: 'site_button' },
        ]);
        expect(practice?.community_status).toBe('Verified');
        expect(practice?.verification.status).toBe('Verified');
        expect(practice?.verification.evidence_type).toBe('official_website');
        expect(practice?.verification.last_scanned).toBe('2026-07-25');
    });

    it('retires the stale Rex duplicate and preserves its site confirmation on the active Friedrichshain listing', () => {
        const staleDuplicate = vetsData.find((vet) => vet.id === 'Berlin-3');
        const activeListing = vetsData.find((vet) => vet.id === 'Berlin-122');

        expect(staleDuplicate).toBeUndefined();
        expect(activeListing).toBeDefined();
        expect(activeListing?.practice_name).toBe(
            'Rex Tierarztpraxis Berlin-Friedrichshain',
        );
        expect(activeListing?.address).toBe('Revaler Str. 17, 10245 Berlin');
        expect(activeListing?.contact.phone).toBe('030 91734338');
        expect(activeListing?.contact.website).toBe(
            'https://www.rex.app/clinics/rex-berlin-friedrichshain',
        );
        expect(activeListing?.verification.evidence_type).toBe('official_website');
        expect(activeListing?.verification.source_urls).toEqual(
            expect.arrayContaining([
                'https://www.rex.app/clinics/rex-berlin-friedrichshain',
                'https://www.rex.app/en-team/anne-rees',
                'https://www.rex.app/en-team/dr-julia-hupfeld',
            ]),
        );
        expect(activeListing?.pending_community_confirmations).toContainEqual({
            date: '2026-07-29',
            source: 'site_button',
        });
    });

    it.each([
        ['Internal-Rostock-1', '2026-08-11', '2025-01-01'],
        ['karlsruhe-anicura', '2026-08-31', '2026-07-25'],
        ['Duesseldorf-Beyer', '2026-09-09', '2026-06-24'],
    ])(
        'preserves the pending site confirmation for %s without promoting authoritative evidence',
        (vetId, confirmationDate, lastScanned) => {
            const practice = vetsData.find((vet) => vet.id === vetId);

            expect(practice).toBeDefined();
            expect(practice?.pending_community_confirmations).toContainEqual({
                date: confirmationDate,
                source: 'site_button',
            });
            expect(practice?.community_status).toBe(vetId === 'karlsruhe-anicura' ? 'Verified' : 'Community Sourced');
            expect(practice?.verification.status).toBe(vetId === 'karlsruhe-anicura' ? 'Verified' : 'Community Sourced');
            expect(practice?.verification.last_scanned).toBe(lastScanned);
        },
    );

    it('records the reported Essen practice as permanently closed and hides it from public listings', () => {
        const practice = vetsData.find((vet) => vet.id === 'Internal-Essen-1');

        expect(practice).toBeDefined();
        expect(practice?.verification.status).toBe('Permanently Closed');
        expect(filterDisplayableVets(vetsData).some((vet) => vet.id === 'Internal-Essen-1')).toBe(false);
    });

    it.each([
        ['Berlin-2', 'Berlin-105'],
        ['hofheim-tierklinik-24h', 'Frankfurt-50'],
        ['Internal-Dusseldorf-1', 'Duesseldorf-TKD'],
        ['nuremberg-probst', 'nuremberg-langwasser-probst'],
        ['Internal-Frankfurt-1', 'Frankfurt-60'],
    ])('keeps duplicate %s as an audit alias of %s', (aliasId, canonicalId) => {
        const alias = vetsData.find((vet) => vet.id === aliasId);

        expect(alias).toBeDefined();
        expect(alias).toHaveProperty('canonical_listing_id', canonicalId);
        expect(alias?.verification.english_signals.length).toBeGreaterThan(0);
    });

    it('uses a geographic district for Tierklinik Rostock', () => {
        expect(
            vetsData.find((vet) => vet.id === 'Internal-Rostock-1')?.district,
        ).toBe('Hansaviertel');
    });

    it('uses correctly encoded German characters in the Nussdorf address', () => {
        expect(
            reviewedRecords.find((vet) => vet.id === 'Stuttgart-143')?.address,
        ).toBe('Dieselstraße 7, 88662 Überlingen');
    });

    it.each([
        ['Berlin-1', 'https://www.tierarztpraxis-allee-arcaden.de/kontakt/'],
        ['Berlin-15', 'https://www.praxis4pfoten.de/kontakt-und-anfahrt/'],
        ['Berlin-19', 'https://www.tierarztamwestend.de/'],
        ['Berlin-25', 'https://www.dr-dralle-berlin.de/kontakt.html'],
        ['Berlin-28', 'https://www.tierverhaltenstherapie-berlin.de/'],
        ['Berlin-32', 'https://www.anicura.de/standorte/berlin-biesdorf/kontakt/'],
        ['Berlin-45', 'https://www.medivetgroup.com/de-de/tierarzt/berlin-pankow/'],
        ['Duesseldorf-TierklinikZentrum', 'https://www.diekleintieraerzte.de/kontakt'],
        ['Duesseldorf-Beyer', 'https://katzenpraxis-duesseldorf.de/kontakt/'],
        ['Duesseldorf-Morys', 'https://www.tierarzt-morys.de/praxis/'],
        ['Frankfurt-54', 'https://www.tierarzt-firle.de/kontakt'],
        ['Hamburg-75', 'https://www.medivetgroup.com/de-de/tierarzt/stellingen/'],
        ['Hamburg-76', 'https://tierdoc.de/kontakt/'],
        ['Hamburg-77', 'https://tierarzthh.de/'],
        ['Hamburg-80', 'https://www.anicura.de/standorte/tierarztliche-spezialisten-hamburg/kontakt/'],
        ['Hamburg-84', 'http://www.tierarzt-blankenese.de/'],
        ['Hannover-New-1', 'https://www.anicura.de/standorte/anicura-hannover/kontakt/'],
        ['Internal-Ahlen-1', 'https://www.anicura.de/standorte/ahlen/kontakt/'],
        ['Internal-Regensburg-1', 'https://www.anicura.de/standorte/regensburg/kontakt/'],
        ['Internal-Rostock-1', 'https://www.tierklinikrostock.de/kontakt/'],
        ['Leipzig-Plenge', 'https://www.tierarztpraxis-plenge.de/kontakt/'],
        ['Stuttgart-144', 'https://www.anicura.de/standorte/kleintierzentrum-reutlingen/kontakt/'],
        ['Stuttgart-New-3', 'https://www.tierarzt-bendel.de/termine-anmelden/'],
        ['meerbusch-tierarztpraxis-gemmer', 'http://www.tierarztpraxis-gemmer.de/'],
        ['nuremberg-nordring-klinik', 'https://www.tierkliniknuernberg.com/kontakt'],
        ['stuttgart-spaeth-moehringen', 'https://www.kleintierpraxis-moehringen.de/'],
    ])('uses the reviewed replacement website for %s', (id, website) => {
        expect(vetsData.find(vet => vet.id === id)?.contact.website).toBe(website);
    });

    it.each([
        'Berlin-18',
        'Berlin-20',
        'Berlin-22',
        'Berlin-7',
        'Frankfurt-57',
        'Frankfurt-58',
        'Frankfurt-59',
        'Frankfurt-65',
        'Hamburg-104',
        'Hamburg-106',
        'Internal-Cologne-2',
        'Internal-Hamburg-2',
        'Munich-136',
        'Stuttgart-143',
        'dresden-hoehne-loebtau',
        'leipzig-tierarztpraxis-gohlis',
        'leipzig-tierarztpraxis-plagwitz',
        'leipzig-tierarztzentrum-sued',
        'munich-tierarztpraxis-haidhausen',
        'stuttgart-tierarztpraxis-mitte',
        'stuttgart-tierarztzentrum-west',
    ])('preserves the reviewed removal of the broken website for %s', (id) => {
        const practice = reviewedRecords.find((vet) => vet.id === id);

        expect(practice).toBeDefined();
        expect(practice?.contact.website).toBeNull();
    });
});

describe('New city contacts and English evidence', () => {
    const active = filterDisplayableVets(vetsData);

    it.each([
        ['hilden-schroeder', 'Hilden', '+49 2103 254804', 'jameda'],
        ['wittlich-tietz', 'Wittlich', '+49 6571 96146', 'spatz'],
        ['soegel-hofer', 'Sögel', '+49 5952 9681134', 'jameda'],
        ['bocholt-tolhuysen', 'Bocholt', '+49 2871 7206', 'petla'],
        ['rheinbach-blaues-tor', 'Rheinbach', '+49 2225 7097618', 'petla'],
        ['rheinstetten-aydin', 'Rheinstetten', '+49 721 558117', 'practice'],
        ['sinzheim-weinberg', 'Sinzheim', '+49 7221 9952825', 'spatz'],
        ['kronshagen-kleintierpraxis', 'Kronshagen', '+49 431 582899', 'spatz'],
        ['renningen-rankbach', 'Renningen', '+49 7159 8054910', 'petla'],
        ['freudenstadt-koenig', 'Freudenstadt', '+49 7441 9508181', 'practice'],
        ['rietberg-ruch', 'Rietberg', '+49 5244 928200', 'practice'],
        ['daaden-schmitz', 'Daaden', '+49 2743 7529265', 'petla'],
        ['wachtberg-pfahl-kreis', 'Wachtberg', '+49 228 326731', 'petla'],
        ['cremlingen-kleintierpraxis', 'Cremlingen', '+49 5306 5722841', 'petla'],
        ['parchim-merker', 'Parchim', '+49 3871 6869440', 'petla'],
        ['rheinfelden-siyanovich', 'Rheinfelden (Baden)', '+49 7623 7418118', 'petla'],
        ['ochsenfurt-schiller', 'Ochsenfurt', '+49 9331 7271', 'petla'],
        ['bad-salzuflen-gieselmann', 'Bad Salzuflen', '+49 5222 94840', 'petla'],
        ['esslingen-zell', 'Esslingen am Neckar', '+49 711 366670', 'practice'],
        ['reuth-bungartz', 'Reuth', '+49 6552 980210', 'petla'],
        ['bad-camberg-hornung-ilieff', 'Bad Camberg', '+49 6434 1337', 'petla'],
        ['gaeufelden-strauch', 'Gäufelden', '+49 7032 202675', 'petla'],
        ['quickborn-klickvet', 'Quickborn', '+49 4106 2266', 'petla'],
        ['luebeck-dreilingsberg', 'Lübeck', '+49 4502 2311', 'practice'],
        ['ronnenberg-roegener', 'Ronnenberg', '+49 511 47559140', 'petla'],
        ['werl-kaiser-lindenstruth', 'Werl', '+49 2922 3240', 'petla'],
        ['grevenbroich-kapellen', 'Grevenbroich', '+49 2182 886080', 'oertliche'],
        ['sinsheim-tierzentrum', 'Sinsheim', '+49 7261 659870', 'oertliche'],
        ['thalfang-backhaus', 'Thalfang', '+49 6504 7433863', 'practice'],
        ['vaihingen-khelladi', 'Vaihingen an der Enz', '+49 7042 950248', 'practice'],
        ['zusmarshausen-zusamtal', 'Zusmarshausen', '+49 8291 9503', 'practice'],
        ['sindelfingen-medivet', 'Sindelfingen', '+49 7031 7246010', 'practice'],
        ['wiesbaden-medivet', 'Wiesbaden', '+49 611 2400641', 'practice'],
        ['amberg-lukas', 'Amberg', '+49 9621 24848', 'oertliche'],
        ['boeblingen-ramirez', 'Böblingen', '+49 7031 289000', 'spatz'],
        ['dueren-roelsdorf', 'Düren', '+49 2421 61888', 'tierarztListe'],
        ['fellbach-pflanz', 'Fellbach', '+49 711 5108888', 'tierarztListe'],
        ['freiburg-landwasser', 'Freiburg im Breisgau', '+49 761 16808', 'tierarztListe'],
        ['goettingen-runge', 'Göttingen', '+49 551 30679960', 'spatz'],
        ['grossheirath-beck', 'Großheirath', '+49 9565 94060', 'oertliche'],
        ['hatten-tiergesundheitszentrum', 'Hatten', '+49 4482 9899010', 'ortsdienst'],
        ['kehl-hanauerland', 'Kehl', '+49 7851 76278', 'oertliche'],
        ['oldenburg-sander', 'Oldenburg', '+49 441 94919000', 'ortsdienst'],
        ['peissenberg-oberland', 'Peißenberg', '+49 8803 615240', 'oertliche'],
        ['rosenheim-frey', 'Rosenheim', '+49 8031 3520400', 'oertliche'],
        ['stephanskirchen-vetzentrum', 'Stephanskirchen', '+49 8036 3033473', 'oertliche'],
        ['wasbek-kleintierklinik', 'Wasbek', '+49 4321 66006', 'spatz'],
        ['wasbek-bullenbek', 'Wasbek', '+49 151 72301129', 'spatz'],
        ['wildeshausen-uebermuth', 'Wildeshausen', '+49 4431 929444', 'ortsdienst'],
        ['augsburg-anicura-klinkerberg', 'Augsburg', '+49 821 31959090', 'tierarztListe'],
        ['bielefeld-wilk', 'Bielefeld', '+49 521 98857939', 'tierarztListe'],
        ['lueneburg-luenevet', 'Lüneburg', '+49 4131 47616', 'oertliche'],
        ['muenster-tims', 'Münster', '+49 251 76249559', 'spatz'],
        ['stuttgart-cenzoo', 'Stuttgart', '+49 711 23438370', 'spatz'],
    ] as const)('maps %s once and distinguishes practice evidence from directory research', (id, city, phone, source) => {
        const vet = active.find(row => row.id === id);
        expect(vet).toMatchObject({ city, contact: { phone } });
        expect(active.filter(row => row.contact.phone === phone)).toHaveLength(1);
        const point = vet!.coordinates!;
        expect(new URL(vet!.contact.google_maps!).searchParams.get('query')).toBe(`${point.lat},${point.lng}`);
        const { source_urls, directory_review, english_signals } = vet!.verification;
        expect(source_urls).toContain(vet!.contact.website);
        expect(isVetVerified(vet!)).toBe(source === 'practice');
        if (source === 'practice') {
            expect(directoryEvidence(vet!)).toBe('official_website');
            expect(englishEvidenceFragments(english_signals).join(' ')).toContain('English');
        } else {
            expect(directoryEvidence(vet!)).toBe('directory_research');
            expect(new URL(directory_review!.source_url!).hostname).toBe(
                {
                    jameda: 'www.jameda.de', petla: 'petla.app', spatz: 'www.spatz.vet',
                    oertliche: 'www.dasoertliche.de', tierarztListe: 'tierarzt-liste.de', ortsdienst: 'www.ortsdienst.de',
                }[source],
            );
            expect(directory_review?.source_url).toBe(source_urls?.[0]);
            expect(directory_review?.source_note).toMatch(/English.*when booking/);
        }
    });

    it.each(['Grevenbroich', 'Sinsheim'])('keeps the home visit in %s separate from the clinic pin', city => {
        const local = active.filter(vet => vet.city === city);
        expect(local.some(vet => vet.home_visits_only && !vet.coordinates)).toBe(true);
        expect(local.some(vet => !vet.home_visits_only && vet.coordinates)).toBe(true);
    });

    it('keeps the existing Rutesheim ID and phone without a duplicate Stuttgart card', () => {
        const matches = active.filter(row => row.contact.phone === '+49 7152 3069693');
        expect(matches).toHaveLength(1);
        expect(matches[0]).toMatchObject({
            id: 'Stuttgart-141', city: 'Rutesheim', address: 'Drescherstraße 53, 71277 Rutesheim',
        });
    });

    it('uses the practice address and veterinary point after the Cremlingen move', () => {
        expect(active.find(row => row.id === 'cremlingen-kleintierpraxis')).toMatchObject({
            address: 'Im Moorbusche 100, 38162 Cremlingen',
            coordinates: { lat: 52.2539201, lng: 10.6554948 },
        });
    });
});

describe('English evidence for new directory locations', () => {
    const active = filterDisplayableVets(vetsData);

    it('keeps Stein callable without sending visitors to a login page through a tagged website link', () => {
        const vet = active.find(record => record.id === 'stein-lindgens');
        expect(vet?.contact).toMatchObject({ phone: '+49 911 6880088', website: null });
        expect(vet?.verification.source_urls).toContain('https://www.tierarzt-stein.de/kontakt/');
    });

    it.each([
        ['herzogenaurach-wingess', 'Herzogenaurach', 'directory_research', '+49 9132 40000'],
        ['hohendubrau-hiller', 'Hohendubrau', 'directory_research', '+49 35876 823676'],
        ['kevelaer-klahold', 'Kevelaer', 'directory_research', '+49 2832 978855'],
        ['passau-krause', 'Passau', 'directory_research', '+49 851 21246615'],
        ['saarwellingen-waschbuesch', 'Saarwellingen', 'directory_research', '+49 6838 81242'],
        ['schladen-werla-schweer', 'Schladen-Werla', 'directory_research', '+49 5335 905917'],
        ['schwabmuenchen-fink', 'Schwabmünchen', 'directory_research', '+49 151 22971447'],
        ['stein-lindgens', 'Stein', 'directory_research', '+49 911 6880088'],
        ['trossingen-huber', 'Trossingen', 'directory_research', '+49 7425 21081'],
        ['viernheim-straub-holz', 'Viernheim', 'directory_research', '+49 6204 4820'],
        ['wenzenbach-knue', 'Wenzenbach', 'directory_research', '+49 9407 9589280'],
        ['wermelskirchen-sieg', 'Wermelskirchen', 'directory_research', '+49 2196 8847535'],
        ['worms-hengst', 'Worms', 'directory_research', '+49 6241 76177'],
        ['wuppertal-kim', 'Wuppertal', 'directory_research', '+49 202 555514'],
        ['kolbermoor-koehler', 'Kolbermoor', 'directory_research', '+49 8031 299770'],
        ['laichingen-schmid', 'Laichingen', 'directory_research', '+49 7333 954808'],
        ['ludwigshafen-patschke', 'Ludwigshafen am Rhein', 'directory_research', '+49 621 6296741'],
        ['weinheim-mueller', 'Weinheim', 'directory_research', '+49 6201 700700'],
        ['bad-windsheim-backert-isert', 'Bad Windsheim', 'government_source', '+49 9841 6895090'],
        ['reichenberg-thevis', 'Reichenberg', 'government_source', '+49 931 69017'],
        ['schwarzenbach-nomayo', 'Schwarzenbach', 'official_website', '+49 9644 6895340'],
        ['birkenfeld-zentrum', 'Birkenfeld', 'official_website', '+49 6782 109090'],
    ] as const)('matches the booking line, English evidence and map destination for %s', (id, city, evidence, phone) => {
        const vet = active.find(record => record.id === id);
        expect(vet).toMatchObject({ city, contact: { phone } });
        expect(directoryEvidence(vet!)).toBe(evidence);
        expect(isVetVerified(vet!)).toBe(evidence !== 'directory_research');
        const point = vet!.coordinates!;
        expect(new URL(vet!.contact.google_maps!).searchParams.get('query')).toBe(`${point.lat},${point.lng}`);
        const { source_urls, directory_review, english_signals } = vet!.verification;
        if (evidence === 'directory_research') {
            expect(directory_review?.source_url).toMatch(/^https:\/\/www\.jameda\.de\//);
            expect(directory_review?.source_url).toBe(source_urls?.[0]);
            expect(directory_review?.source_note).toMatch(/Jameda lists English for .+\. Ask for/);
        } else {
            expect(source_urls?.[0]).toMatch(evidence === 'government_source'
                ? /^https:\/\/home\.army\.mil\/ansbach\/.+\.pdf#page=2$/
                : /^https:\/\/(www\.)?(tierarztpraxis-nomayo|tieraerztlicheszentrum-birkenfeld)\.de\//);
            expect(englishEvidenceFragments(english_signals).join(' ')).toContain('English');
        }
    });

    it('uses the municipal district for Eichendorffstraße in Erlangen', () => {
        expect(active.find(vet => vet.id === 'erlangen-leitenstorfer')).toMatchObject({
            address: 'Eichendorffstraße 5, 91054 Erlangen',
            district: 'Buckenhofer Siedlung',
        });
    });

    it('routes to the practice coordinates in Dettelbach despite the matching street in Würzburg', () => {
        const vet = active.find(record => record.id === 'dettelbach-rentmeister');
        expect(vet?.coordinates).toEqual({ lat: 49.8033155, lng: 10.1805731 });
        expect(new URL(vet!.contact.google_maps!).searchParams.get('query')).toBe('49.8033155,10.1805731');
    });

    it.each([
        ['darmstadt-kniese-weber', 'Darmstadt', 'community'],
        ['kaiserslautern-vetcare', 'Kaiserslautern', 'official_website'],
        ['altenglan-schwinn', 'Altenglan', 'government_source'],
        ['freisen-oberkirchen-dausend', 'Freisen', 'government_source'],
        ['trier-anicura-feyen', 'Trier', 'government_source'],
        ['monzelfeld-neuberger', 'Monzelfeld', 'government_source'],
        ['weiden-krinninger', 'Weiden in der Oberpfalz', 'government_source'],
        ['ansbach-groetzner', 'Ansbach', 'government_source'],
        ['ansbach-wittmann', 'Ansbach', 'government_source'],
        ['heilsbronn-goetz', 'Heilsbronn', 'government_source'],
        ['spiesen-elversberg-tierklinik', 'Spiesen-Elversberg', 'government_source'],
        ['wallhalben-grunder', 'Wallhalben', 'government_source'],
        ['kaiserslautern-weisgerber', 'Kaiserslautern', 'government_source'],
        ['landstuhl-schilling-knapp', 'Landstuhl', 'government_source'],
        ['kaiserslautern-scotland', 'Kaiserslautern', 'government_source'],
        ['landstuhl-ivs', 'Landstuhl', 'government_source'],
        ['ramstein-michelberger', 'Ramstein-Miesenbach', 'government_source'],
        ['homburg-schroeder-schunck', 'Homburg', 'government_source'],
        ['sulzbach-rosenberg-loderhof', 'Sulzbach-Rosenberg', 'government_source'],
        ['speicher-kleintiere', 'Speicher', 'government_source'],
        ['dettelbach-rentmeister', 'Dettelbach', 'government_source'],
        ['grafenwoehr-weigl', 'Grafenwöhr', 'government_source'],
        ['kaiserslautern-creutz', 'Kaiserslautern', 'government_source'],
        ['erlangen-leitenstorfer', 'Erlangen', 'directory_research'],
        ['ulm-kallweit', 'Ulm', 'directory_research'],
        ['swisttal-von-kannen', 'Swisttal', 'directory_research'],
        ['muelheim-froehlich', 'Mülheim an der Ruhr', 'directory_research'],
        ['griesheim-von-kriegsheim', 'Griesheim', 'directory_research'],
        ['weissach-hodeau', 'Weissach', 'directory_research'],
        ['ilsfeld-franke', 'Ilsfeld', 'directory_research'],
        ['schoemberg-feser', 'Schömberg', 'directory_research'],
    ] as const)('keeps the correct location and evidence for %s', (id, city, evidence) => {
        const vet = active.find(record => record.id === id);
        expect(vet).toBeDefined();
        expect(vet?.city).toBe(city);
        expect(vet?.coordinates).toMatchObject({ lat: expect.any(Number), lng: expect.any(Number) });
        expect(vet?.contact.phone).toMatch(/^\+49 /);
        expect(directoryEvidence(vet!)).toBe(evidence);
        expect(isVetVerified(vet!)).toBe(evidence !== 'directory_research');
        if (evidence === 'directory_research') {
            const review = vet?.verification.directory_review;
            expect(review?.source_url).toMatch(/^https:\/\/www\.jameda\.de\//);
            expect(review?.source_note).toMatch(/Jameda lists English for .+\. Ask for her/);
        } else {
            expect(englishEvidenceFragments(vet!.verification.english_signals).join(' ')).toMatch(/English/);
            expect(vet?.verification.source_urls?.[0]).toMatch(/^https:\/\//);
        }
    });
});

describe('English support advertised by the listed practice', () => {
    it.each([
        ['nuremberg-medivet-steinbuehl', 'https://www.medivetgroup.com/de-de/tierarzt/nuernberg/'],
        ['mainz-rheinallee-neustadt', 'https://www.tierarztpraxis-rheinallee.de/englisch'],
        ['dresden-lunavet', 'https://www.luna-vet.de/kontakt'],
        ['Herford-DeineHaustierpraxis', 'https://deine-haustierpraxis.de/en/'],
        ['schwerin-zogall', 'https://www.tierarztpraxis-schwerin.de/leistungen'],
        ['lorch-fritsch', 'https://tierarzt-lorch.de/'],
        ['ruethen-hendricks', 'https://www.tierarztpraxis-ruethen.de/team/'],
        ['laatzen-zuckerhaus', 'https://www.tierarztpraxis-zuckerhaus.de/team-praxis'],
        ['rheda-wiedenbrueck-emssee', 'https://www.tierarztpraxis-emssee.de/team-praxis'],
        ['pliezhausen-schoenbuch', 'https://www.tierarzt-schoenbuch.de/team-praxis'],
        ['krummesse-bauer', 'https://www.tierarzt-bauer.de/praxis.htm'],
        ['berlin-wildrosengehoelz', 'https://www.tierarztpraxis-mahlsdorf.de/team-praxis'],
        ['berlin-kaulsdorf', 'https://tierarzt-kaulsdorf.de/team-praxis'],
        ['bremen-seide', 'https://www.tierarzt-blockdiek.de/home/team/'],
        ['cologne-hirschgraben', 'https://www.kleintierpraxis-hirschgraben.de/unser-team'],
        ['hannover-docpox', 'https://docpox.de/team-praxis'],
    ])('preserves the official source for %s', (id, url) => {
        const vet = filterDisplayableVets(vetsData).find(record => record.id === id);
        expect(vet?.verification.evidence_type).toBe('official_website');
        expect(vet?.verification.source_urls?.[0]).toBe(url);
        expect(englishEvidenceFragments(vet?.verification.english_signals ?? []).join(' ')).toMatch(/English/i);
        expect(vet?.verification.community_report).toBeUndefined();
    });
});
