import rules from '../config/formRules.json';

export const FORM_LIMITS = rules.limits;
export type FormField = keyof typeof FORM_LIMITS;
export type ContactDraft = Record<FormField, string>;
export type FieldCode = 'required' | 'too_long' | 'invalid_email' | 'invalid_url' | 'invalid_choice' | 'invalid_type';
export type FieldErrors = Partial<Record<FormField, FieldCode>>;
const FIELDS = Object.keys(FORM_LIMITS) as FormField[];
const EMAIL = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
const TOPICS = ['general', 'submit_vet', 'report_issue', 'vet_owner'];

export function normalizeContactDraft(draft: ContactDraft): ContactDraft {
    const data = Object.fromEntries(FIELDS.map(field => [field, draft[field].trim()])) as ContactDraft;
    if (data.topic !== 'submit_vet' && data.topic !== 'vet_owner') {
        for (const field of ['vetName', 'vetCity', 'otherCity', 'vetAddress', 'vetWebsite'] as const) data[field] = '';
    }
    return data;
}

export function validateEmail(value: string): FieldCode | undefined {
    const email = value.trim();
    if (!email) return 'required';
    if (email.length > FORM_LIMITS.email) return 'too_long';
    if (!EMAIL.test(email)) return 'invalid_email';
}

function validWebsite(value: string) {
    try {
        const url = new URL(value);
        return /^https?:\/\//i.test(value) && Boolean(url.hostname) && !url.username && !url.password
            && (!url.port || Number(url.port) > 0)
            && !Array.from(value).some(char => char.charCodeAt(0) <= 32);
    } catch { return false; }
}

export function validateContactDraft(draft: ContactDraft): FieldErrors {
    const data = normalizeContactDraft(draft);
    const errors: FieldErrors = {};
    for (const field of FIELDS) if (data[field].length > FORM_LIMITS[field]) errors[field] = 'too_long';
    for (const field of ['name', 'message'] as const) if (!data[field] || !data[field].replace(/<[^>]+>/g, '').trim()) errors[field] = 'required';
    const emailError = validateEmail(data.email);
    if (emailError) errors.email = emailError;
    if (!TOPICS.includes(data.topic)) errors.topic = 'invalid_choice';
    if (data.topic === 'submit_vet' || data.topic === 'vet_owner') {
        if (!data.vetName.replace(/<[^>]+>/g, '').trim()) errors.vetName = 'required';
        if (data.topic === 'submit_vet' && !data.vetCity) errors.vetCity = 'required';
        if (data.vetCity === 'Other' && !data.otherCity.replace(/<[^>]+>/g, '').trim()) errors.otherCity = 'required';
    }
    if (data.vetWebsite && !validWebsite(data.vetWebsite)) errors.vetWebsite = 'invalid_url';
    return errors;
}

export function fieldErrorMessage(field: FormField, code: FieldCode): string {
    if (code === 'too_long') return `Use ${FORM_LIMITS[field]} characters or fewer.`;
    if (code === 'invalid_email') return 'Enter a valid email address.';
    if (code === 'invalid_url') return 'Use an http:// or https:// website without login details.';
    if (code === 'invalid_choice') return 'Choose one of the listed options.';
    if (code === 'invalid_type') return 'Enter text for this field.';
    const required: Record<FormField, string> = {
        name: 'Enter your name.', email: 'Enter your email address.', message: 'Enter a message.', topic: 'Choose a topic.',
        vetName: 'Enter the practice name.', vetCity: 'Choose a city.', otherCity: 'Enter the city name.',
        vetAddress: 'Enter the practice address.', vetWebsite: 'Enter the practice website.',
    };
    return required[field];
}

/** Parse only bounded known fields/codes. Never render server-supplied text. */
export function readSafeFieldErrors(value: unknown): FieldErrors {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const errors: FieldErrors = {};
    const source = value as Record<string, unknown>;
    for (const field of FIELDS) {
        const code = source[field];
        if (code === 'required' || code === 'too_long' || code === 'invalid_type'
            || (field === 'email' && code === 'invalid_email')
            || (field === 'vetWebsite' && code === 'invalid_url')
            || (field === 'topic' && code === 'invalid_choice')) errors[field] = code;
    }
    return errors;
}
