// Match complete statements in the catalog's emergency-services field. A clinic
// mentioned in a referral or a phone number labelled 24/7 is not evidence of intake.
const hours = '(?:24/7|24[ -]?(?:hours?|hrs?|h)(?: a day)?(?:,? 7 days a week)?|(?:round|around)[ -]the[ -]clock)';
const service = '(?:onsite )?(?:veterinary )?emergency(?: (?:clinic|hospital|department|practice|vet|care|service|treatment|intake))?(?: onsite)?';
const continuousIntake = new RegExp(
    `^(?:(?:onsite )?${hours} ${service}|${service}(?: open| available)?,? ${hours}|open ${hours} for emergencies)$`,
);

const care = '(?:emergency (?:care|service|intake|treatment|clinic)|emergencies|urgent[ -]care)';
const duringHours = 'during (?:long |regular |published )?(?:opening|consultation|practice) hours(?: only)?';
const limitedIntake = new RegExp(
    `^(?:the (?:clinic|practice) (?:provides|offers) )?(?:(?:onsite|on[ -]call) )?${care}`
    + `(?: is available| for life[ -]threatening cases| ${duringHours}| open (?:weekends|weekdays))?$`,
);
const day = '(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)';
const scheduledDuty = new RegExp(
    `^${day}(?: and public[ -]holidays?)? emergency (?:consultation hours|standby) `
    + String.raw`\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}$`,
);

// Direct mobile treatment counts as emergency care, but never as a 24-hour clinic.
const mobileTreatment = /^(?:(?:24\/7 )?(?:telephone|phone) (?:availability|advice) and )?emergency (?:house calls?|home visits?)(?: during published consultation availability)?(?:; practice visits by appointment)?$/;
const otherTreatmentNotes = new Set([
    'call before visiting in an emergency',
    'extended emergency hours',
    'daytime emergency phone and limited sunday/holiday service',
]);

function serviceDescription(value?: string): string {
    if (typeof value !== 'string') return '';
    return value.toLowerCase()
        .replace(/[\u2010-\u2015]/g, '-')
        .replace(/\s*\/\s*/g, '/')
        .replace(/\bon[ -]?site\b/g, 'onsite')
        .replace(/\s+/g, ' ').trim()
        .replace(/[.!]$/, '')
        .replace(/\s*\(onsite\)$/, ' onsite')
        .replace(/; (?:telephone|phone) advice also available$/, '')
        .replace(/(?:\s*[,;(]\s*|\s+)(?:please )?(?:call|phone) (?:first|ahead|immediately|before (?:arrival|visiting|travelling))\)?$/, '')
        .trim();
}

function continuousCare(note: string): boolean {
    // "24/7" alone is a legacy catalog value for continuous clinic intake.
    return note === '24/7' || continuousIntake.test(note);
}

export function is24HourEmergency(value?: string): boolean {
    return continuousCare(serviceDescription(value));
}

export function hasEmergencyCare(value?: string): boolean {
    const note = serviceDescription(value);
    if (continuousCare(note)) return true;

    // Phone hours and referral hours must not carry over to the treatment clause.
    const treatment = note
        .replace(/^(?:24\/7 |daytime )?(?:telephone|phone) advice(?: only)?; /, '')
        .replace(/; referrals? (?:after hours|out of hours)$/, '');
    return limitedIntake.test(treatment) || scheduledDuty.test(treatment)
        || mobileTreatment.test(treatment) || /^mobile\/emergency:\s*\+?\d[\d ()-]*$/.test(treatment)
        || otherTreatmentNotes.has(treatment);
}
