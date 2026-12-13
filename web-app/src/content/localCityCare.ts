interface LocalCityCare {
    locationNote: string;
    emergencyGuide: string;
    sources: { name: string; note: string; href: string }[];
    urgentCare?: { note: string; href: string; label: string };
}

export const LOCAL_CITY_CARE: Record<string, LocalCityCare> = {
    Cologne: {
        locationNote: 'Cologne is called Köln on German practice websites and transport signs. Compare the full street address as well as the district when planning your trip; the listings cover several parts of the city, not just the centre.',
        emergencyGuide: '/guides/emergency-vets-cologne',
        sources: [
            {
                name: 'filu Cologne Rudolfplatz',
                note: 'The practice at Pilgrimstraße 6 states that its team speaks German and English. Book online or by phone and request English for your appointment. Its FAQ lists card-only payment and the nearby Rudolfplatz stop. Check current opening hours directly; urgent care here is offered during opening hours, not around the clock.',
                href: 'https://www.filu.vet/en/standorte/koeln',
            },
        ],
        urgentCare: {
            note: 'The Kölner Tierärztenotdienst publishes a rotating duty calendar. This is not a 24-hour service: check the current rota and call the duty practice before travelling, including to confirm payment options. For overnight help, use the emergency guide below to check clinic contacts.',
            href: 'https://koelner-tieraerztenotdienst.de/notdienste/',
            label: 'Check the official Cologne emergency rota',
        },
    },
    Stuttgart: {
        locationNote: 'The Stuttgart directory also includes surrounding-area listings such as Asperg, Rutesheim, Ludwigsburg, Esslingen and Reutlingen. Check the full address before comparing travel time; a listing grouped under Stuttgart is not necessarily inside the city.',
        emergencyGuide: '/guides/emergency-vets-stuttgart',
        sources: [
            {
                name: 'Kleintierpraxis Dr. Ernst',
                note: 'The Killesberg practice publishes an English page with telephone booking instructions and directions. Ask which clinician can handle your appointment in English.',
                href: 'https://www.kleintierpraxis-ernst.de/en/home/',
            },
            {
                name: 'Kleintierpraxis Klaus Senger',
                note: 'The practice at Smaragdweg 1 publishes English service and contact information. Use the practice contact details to confirm the care needed and English availability.',
                href: 'https://kleintierpraxis-stuttgart.de/en',
            },
        ],
    },
    Leipzig: {
        locationNote: 'Check the full address before travelling. For a mobile service, ask whether it visits your address and where you can bring your pet if an examination at a clinic is needed.',
        emergencyGuide: '/guides/emergency-vets-leipzig',
        urgentCare: {
            note: 'For a life-threatening emergency, go directly to the university small-animal clinic at An den Tierkliniken 23. For a less urgent problem outside opening hours, call the Saxon duty service before travelling to the practice on duty.',
            href: 'https://kleintierklinik.uni-leipzig.de/',
            label: 'Leipzig University emergency instructions',
        },
        sources: [
            {
                name: 'Tierarztpraxis Leutzsch',
                note: 'The official team page identifies English-speaking team members, including veterinarians Bernhard Regensburger and Daniela Haupt. Ask who is available on your appointment date.',
                href: 'https://tierarztpraxis-leutzsch.de/pages/team.php',
            },
            {
                name: 'Tierarztpraxis am Kirschberg',
                note: 'The appointment page explicitly asks clients to request an English appointment when booking. Mention the language requirement in your first message or call.',
                href: 'https://tierarztpraxis-am-kirschberg.de/sprechzeiten/',
            },
        ],
    },
};
