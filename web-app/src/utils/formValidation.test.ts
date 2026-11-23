import { describe, expect, it } from 'vitest';
import { normalizeContactDraft, readSafeFieldErrors, validateContactDraft, validateEmail, type ContactDraft } from './formValidation';

const base: ContactDraft = { name: 'Example Tester', email: 'preview@example.test', topic: 'general', message: 'Question', vetName: '', vetCity: '', otherCity: '', vetAddress: '', vetWebsite: '' };

describe('public form validation contracts', () => {
    it.each(['https:example.test', 'http://example.test:0', 'https://example.test/a b'])('rejects a URL the API rejects: %s', vetWebsite => {
        expect(validateContactDraft({ ...base, topic: 'vet_owner', vetName: 'Practice', vetWebsite }).vetWebsite).toBe('invalid_url');
    });
    it.each(['https://example.test/appointments?q=a&lang=en', 'http://example.test:8080/'])('accepts a bounded HTTP(S) URL: %s', vetWebsite => {
        expect(validateContactDraft({ ...base, topic: 'vet_owner', vetName: 'Practice', vetWebsite })).toEqual({});
    });
    it('uses trimmed UTF-16 limits consistently without counting HTML escape expansion', () => {
        expect(validateContactDraft({ ...base, name: '&'.repeat(100) })).toEqual({});
        expect(validateContactDraft({ ...base, name: '🐾'.repeat(50) })).toEqual({});
        expect(validateContactDraft({ ...base, name: '🐾'.repeat(51) }).name).toBe('too_long');
        expect(validateEmail('  preview@example.test  ')).toBeUndefined();
    });
    it('does not send hidden practice details for a general question', () => {
        const normalized = normalizeContactDraft({ ...base, vetName: 'Hidden previous practice' });
        expect(normalized.vetName).toBe('');
    });
    it('accepts only fixed field/code combinations from an untrusted response', () => {
        expect(readSafeFieldErrors(JSON.parse('{"email":"invalid_email","name":"PRIVATE_VALUE","topic":"invalid_email","__proto__":{"email":"required"}}')))
            .toEqual({ email: 'invalid_email' });
        expect(readSafeFieldErrors(['email', 'required'])).toEqual({});
    });
});
