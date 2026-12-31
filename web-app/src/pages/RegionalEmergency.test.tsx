import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import EmergencyVetBremenGuide from './EmergencyVetBremenGuide';
import EmergencyVetDresdenGuide from './EmergencyVetDresdenGuide';
import EmergencyVetKarlsruheGuide from './EmergencyVetKarlsruheGuide';
import EmergencyVetCologneGuide from './EmergencyVetCologneGuide';
import EmergencyVetDuesseldorfGuide from './EmergencyVetDuesseldorfGuide';
import EmergencyVetRuhrGuide from './EmergencyVetRuhrGuide';
import EmergencyVetNurembergGuide from './EmergencyVetNurembergGuide';

vi.mock('../components/Header', () => ({ default: () => <header /> }));
vi.mock('../components/Footer', () => ({ default: () => <footer /> }));

function renderGuide(Guide: () => React.ReactElement) {
    return render(<HelmetProvider><MemoryRouter><Guide /></MemoryRouter></HelmetProvider>).container;
}

describe('Regional emergency decisions', () => {
    it.each([
        [EmergencyVetBremenGuide, 'Ich möchte mein Tier für den Bremer Notdienst anmelden.', 'I’d like to register my pet for the Bremen emergency service.'],
        [EmergencyVetDresdenGuide, 'Welche Praxis ist für meine Postleitzahl in Dresden zuständig?', 'Which practice covers my postcode in Dresden?'],
        [EmergencyVetKarlsruheGuide, 'Ich habe Ihre Nummer auf dem Anrufbeantworter gehört. Wohin soll ich kommen?', 'I heard your number on the recorded message. Where should I go?'],
        [EmergencyVetCologneGuide, 'Nehmen Sie gerade Notfälle auf?', 'Are you accepting emergencies right now?'],
        [EmergencyVetDuesseldorfGuide, 'Behandeln Sie diese Tierart im Notdienst?', 'Do you treat this species in the emergency service?'],
        [EmergencyVetRuhrGuide, 'Haben Sie heute in Dortmund Notdienst?', 'Are you on emergency duty in Dortmund today?'],
    ] as const)('pairs a local question with its translation in %s', (Guide, question, translation) => {
        const article = renderGuide(Guide);
        const call = article.querySelector('#call');
        const phrase = [...article.querySelectorAll('dt[lang="de"]')].find(dt => dt.textContent === question);
        expect(phrase?.nextElementSibling?.textContent).toBe(translation);
        expect(call).toBeTruthy();
        expect(phrase?.closest('section')?.getAttribute('aria-labelledby')).toBe('call');
        expect(article.querySelector('nav a[href="#call"]')?.textContent).toBe(call?.textContent);
        expect(article.querySelectorAll('#fees')).toHaveLength(1);
        const fees = article.querySelector('section[aria-labelledby="fees"]');
        expect(fees?.textContent).toMatch(/18:00.*08:00.*Friday.*Monday.*public holidays/);
        expect(fees?.textContent).toContain('Regular consultations during these hours are exempt from the emergency charges.');
        for (const link of fees!.querySelectorAll('a')) {
            expect(link.classList.contains('underline')).toBe(true);
        }
        expect(article.querySelector('a[href="https://www.gesetze-im-internet.de/got_2022/__4.html"]')).toBeTruthy();
        expect(article.querySelector('#warning-signs')).toBeTruthy();
    });

    it.each([EmergencyVetBremenGuide, EmergencyVetDresdenGuide, EmergencyVetKarlsruheGuide, EmergencyVetNurembergGuide])(
        'links to the public federal warning leaflet on %s', Guide => {
            const article = renderGuide(Guide);
            expect(article.querySelector('a[href*="d.php?id=8659"]')).toBeNull();
            expect(article.querySelector('a[href="https://www.bundestieraerztekammer.de/tierhalter/downloads/Notdienst_NEU.pdf?m=1751375232"]')).toBeTruthy();
        },
    );
});
