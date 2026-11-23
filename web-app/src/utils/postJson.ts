import { readSafeFieldErrors, type FieldErrors } from './formValidation';

type ErrorCode = 'rate_limited' | 'unavailable' | 'invalid_request' | 'too_large' | 'unconfirmed' | 'network' | 'timeout';

/** Safe public metadata only. Never retain a response body, URL or form payload. */
export class PublicRequestError extends Error {
    readonly code: ErrorCode;
    readonly status: number | null;
    readonly retryAfterSeconds: number | null;
    readonly fieldErrors: Readonly<FieldErrors>;

    constructor(message: string, code: ErrorCode, status: number | null, retryAfterSeconds: number | null = null, fieldErrors: FieldErrors = {}) {
        super(message);
        this.name = 'PublicRequestError';
        this.code = code;
        this.status = status;
        this.retryAfterSeconds = retryAfterSeconds;
        this.fieldErrors = Object.freeze({ ...fieldErrors });
    }
}

// Only these fixed API validation messages may cross the untrusted response boundary.
const VALIDATION_MESSAGES = new Set([
    'Please try again.', 'No data provided.', 'Spam detected.', 'Email and topic must be text.',
    'Name is required.', 'Email is required.', 'Message is required.', 'Invalid email format.',
    'Invalid topic.', 'Consent is required.', 'Invalid source.', 'Invalid confirmation.',
    'vetName is required.', 'vetId is required.', 'vetId has an invalid format.',
    'vetId does not identify an active practice.', 'Confirmation does not match the selected practice.',
    'Name must be under 100 characters.', 'Email must be under 254 characters.',
    'Message must be under 5000 characters.', 'Source must be under 100 characters.',
    'vetId must be 100 characters or fewer.',
    ...['vetName', 'vetCity', 'otherCity', 'vetAddress', 'vetWebsite'].map((field) => `${field} must be under 200 characters.`),
]);
const UNCONFIRMED = 'We could not confirm your submission. Please wait a moment before trying again.';

function retrySeconds(value: unknown): number | null {
    let seconds = NaN;
    if (typeof value === 'number' || (typeof value === 'string' && /^\d+$/.test(value.trim()))) {
        seconds = Number(value);
    } else if (typeof value === 'string' && value.endsWith(' GMT')) {
        seconds = (Date.parse(value) - Date.now()) / 1000;
    }
    return Number.isFinite(seconds) && seconds >= 0 && seconds <= 604800 ? Math.ceil(seconds) : null;
}

function httpError(response: Response, data: Record<string, unknown> | null): PublicRequestError {
    const status = response.status ?? null;
    if (status === 429) {
        const retry = retrySeconds(response.headers?.get('Retry-After')) ?? retrySeconds(data?.retry_after);
        const count = retry !== null && retry >= 60 ? Math.ceil(retry / 60) : Math.max(1, retry ?? 0);
        const unit = retry !== null && retry >= 60 ? 'minute' : 'second';
        const guidance = retry === null ? 'Please wait a few minutes before trying again.'
            : `Try again in about ${count} ${unit}${count === 1 ? '' : 's'}.`;
        return new PublicRequestError(`Too many attempts. ${guidance}`, 'rate_limited', status, retry);
    }
    if (status !== null && status >= 500) return new PublicRequestError(UNCONFIRMED, 'unavailable', status);
    if (status === 413) return new PublicRequestError('Your submission is too long. Please shorten it and try again.', 'too_large', status);
    if (status === 403) return new PublicRequestError('Please refresh this page before submitting again.', 'invalid_request', status);
    const message = (status === null || status === 400 || status === 422)
        && typeof data?.error === 'string' && VALIDATION_MESSAGES.has(data.error)
        ? data.error : 'Please check your details and try again.';
    const fields = status === 400 || status === 422 ? readSafeFieldErrors(data?.field_errors) : {};
    return new PublicRequestError(message, 'invalid_request', status, null, fields);
}

/** One bounded attempt, including body reads. No automatic retries or payload logging. */
export async function postJson(url: string, payload: unknown): Promise<Record<string, unknown>> {
    const controller = new AbortController();
    let status: number | null = null;
    const timeoutError = () => new PublicRequestError('The request timed out. We could not confirm your submission. Please wait a moment before trying again.', 'timeout', status);
    let timeout: ReturnType<typeof window.setTimeout> | undefined;
    const deadline = new Promise<never>((_resolve, reject) => {
        timeout = window.setTimeout(() => { controller.abort(); reject(timeoutError()); }, 15000);
    });
    try {
        const request = async () => {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: controller.signal,
            });
            status = response.status ?? null;
            const body: unknown = await response.json().catch(() => null);
            const data = body !== null && typeof body === 'object' && !Array.isArray(body)
                ? body as Record<string, unknown> : null;
            if (!response.ok) throw httpError(response, data);
            if (!data || 'error' in data || data.success !== true) {
                throw new PublicRequestError(UNCONFIRMED, 'unconfirmed', status);
            }
            return data;
        };
        return await Promise.race([request(), deadline]);
    } catch (error) {
        if (error instanceof PublicRequestError) throw error;
        if (controller.signal.aborted) throw timeoutError();
        throw new PublicRequestError('Connection interrupted. We could not confirm your submission. Check your connection before trying again.', 'network', status);
    } finally {
        window.clearTimeout(timeout);
    }
}
