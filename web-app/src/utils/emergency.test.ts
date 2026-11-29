import { describe, expect, it } from 'vitest';
import { hasEmergencyCare, is24HourEmergency } from './emergency';

describe('emergency availability', () => {
    it.each([false, 0, null, {}])('fails closed for malformed availability: %s', (value) => {
        expect(is24HourEmergency(value as unknown as string)).toBe(false);
        expect(hasEmergencyCare(value as unknown as string)).toBe(false);
    });
    it.each(['24/7', '24/7 Emergency', '24/7 Emergency Care', '24/7 Emergency Service (call first)'])('includes clinic availability: %s', (value) => {
        expect(is24HourEmergency(value)).toBe(true);
        expect(hasEmergencyCare(value)).toBe(true);
    });

    it.each(['', 'No', 'None', 'false', 'N/A', undefined, 'Appointments by arrangement',
        'The official site lists referral clinics for emergencies',
        'Call the practice during opening hours for emergency routing',
        '24/7 telephone availability and emergency house calls; practice visits by appointment'])('does not promise a 24-hour clinic for %s', (value) => {
        expect(is24HourEmergency(value)).toBe(false);
    });

    it.each(['No', 'None', '', undefined, 'The official site directs out-of-hours cases to nearby emergency clinics'])('does not imply emergency care from %s', (value) => {
        expect(hasEmergencyCare(value)).toBe(false);
    });

    it('keeps limited emergency care separate from 24-hour care', () => {
        expect(hasEmergencyCare('Emergencies during opening hours')).toBe(true);
        expect(is24HourEmergency('Emergencies during opening hours')).toBe(false);
    });

    it.each([
        ['24-hour emergency clinic', true, true],
        ['On-site 24-hour emergency clinic', true, true],
        ['24/7 emergency clinic (on-site)', true, true],
        ['24/7 emergency clinic; telephone advice also available', true, true],
        ['Emergency department open 24 hours a day', true, true],
        ['On-site emergency care 24/7 (call first)', true, true],
        ['24/7 emergency service (please phone ahead)', true, true],
        ['24‑hour emergency clinic', true, true],
        ['24/7 emergency referral service', false, false],
        ['Referrals to a 24-hour emergency clinic', false, false],
        ['24-hour emergency hotline', false, false],
        ['24/7 telephone advice only', false, false],
        ['The practice is reachable by phone for emergencies outside opening hours', false, false],
        ['Closed on weekends', false, false],
        ['Open weekends and public holidays', false, false],
        ['Emergency clinic temporarily closed', false, false],
        ['No on-site emergency care', false, false],
        ['24-hour emergency clinic; currently closed', false, false],
        ['24/7 emergency clinic by appointment only', false, false],
        ['On-call telephone advice for emergencies', false, false],
        ['Weekends/Holidays', false, false],
        ['No 24-hour emergency clinic on site', false, false],
        ['24/7 emergency care; referrals after hours', false, false],
        ['On-call emergency treatment', false, true],
        ['On-call emergency treatment by phone only', false, false],
        ['24/7 phone advice; on-site emergency care during opening hours', false, true],
        ['Emergency treatment during opening hours only', false, true],
        ['Emergency treatment during opening hours; referrals after hours', false, true],
        ['Saturday emergency consultation hours 10:00-18:00', false, true],
        ['Sunday and public-holiday emergency standby 10:00-12:00; call first', false, true],
        ['The clinic provides emergency care; call before visiting', false, true],
        ['24/7 telephone availability and emergency house calls; practice visits by appointment', false, true],
        ['Daytime emergency phone and limited Sunday/holiday service; call before visiting', false, true],
    ] as const)('classifies "%s" for 24-hour and general emergency care', (value, allHours, anyCare) => {
        expect(is24HourEmergency(value)).toBe(allHours);
        expect(hasEmergencyCare(value)).toBe(anyCare);
    });

});
