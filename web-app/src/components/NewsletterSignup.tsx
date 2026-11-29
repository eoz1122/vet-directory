import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { sendGAEvent } from '../utils/analytics';
import PrivateSubmissionForm from './PrivateSubmissionForm';
import { postJson, PublicRequestError } from '../utils/postJson';
import { useEditableDraft } from '../hooks/useEditableDraft';
import { FORM_LIMITS, fieldErrorMessage, validateEmail, type FieldCode } from '../utils/formValidation';

type NewsletterSource = 'site_footer' | 'dog_food_guide';

interface NewsletterSignupProps {
    source?: NewsletterSource;
    compact?: boolean;
    tone?: 'light' | 'dark';
}

export default function NewsletterSignup({
    source = 'site_footer',
    compact = false,
    tone = 'light',
}: NewsletterSignupProps) {
    const inputId = useId();
    const resultRef = useRef<HTMLDivElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const pendingRef = useRef(false);
    const focusFieldRef = useRef(false);
    const focusResultRef = useRef(false);
    const { draft: email, setDraft: setEmail, snapshot, isCurrent, clearIfCurrent } = useEditableDraft('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [fieldError, setFieldError] = useState<FieldCode>();
    const [editsKept, setEditsKept] = useState(false);

    useEffect(() => {
        if (focusFieldRef.current) emailRef.current?.focus();
        else if (focusResultRef.current && status !== 'idle') resultRef.current?.focus();
        focusFieldRef.current = false;
        focusResultRef.current = false;
    }, [status, fieldError]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (pendingRef.current) return;
        const sent = snapshot();
        const emailError = validateEmail(sent.value);
        setFieldError(emailError);
        setEditsKept(false);
        if (emailError) {
            emailRef.current?.focus();
            setStatus('idle');
            return;
        }
        const company = new FormData(event.currentTarget).get('company')?.toString() ?? '';

        pendingRef.current = true;
        setIsSubmitting(true);
        setStatus('idle');
        setErrorMessage('');

        try {
            await postJson('/api/newsletter', {
                    email: sent.value.trim().toLowerCase(),
                    source,
                    consent: true,
                    company,
            });

            if (clearIfCurrent(sent, '')) {
                focusResultRef.current = true;
                setStatus('success');
            } else setEditsKept(true);
            sendGAEvent('newsletter_signup_success', {
                form_name: 'newsletter_signup',
                source,
                event_category: 'engagement',
            });
        } catch (error) {
            const current = isCurrent(sent);
            const code = current && error instanceof PublicRequestError ? error.fieldErrors.email : undefined;
            if (current) setFieldError(code);
            focusFieldRef.current = Boolean(code);
            focusResultRef.current = current;
            setStatus('error');
            const message = error instanceof Error ? error.message : 'Please try again.';
            setErrorMessage(current ? message : `Earlier opt-in: ${message} Your newer email has not been submitted.`);
            sendGAEvent('newsletter_signup_error', {
                form_name: 'newsletter_signup',
                source,
                event_category: 'engagement',
            });
        } finally {
            pendingRef.current = false;
            setIsSubmitting(false);
        }
    };

    const isDark = tone === 'dark';
    const sectionClass = isDark ? 'rounded-2xl border border-secondary/20 bg-secondary/5' : 'guide-note';
    const headingClass = isDark ? 'text-secondary' : 'text-primary';
    const bodyClass = isDark ? 'text-secondary/80' : 'text-primary/75';
    const finePrintClass = isDark ? 'text-secondary/70' : 'text-primary/60';
    const buttonClass = isDark ? 'bg-accent-ink text-white hover:bg-black' : 'bg-primary text-secondary hover:bg-black';
    const accentClass = isDark ? 'text-on-dark-accent' : 'text-accent-ink';
    const errorClass = isDark ? 'text-red-200' : 'text-red-700';

    return (
        <section
            aria-labelledby={`${inputId}-title`}
            className={`not-prose ${sectionClass} ${compact ? 'p-5' : 'p-6 md:p-8'}`}
        >
            <p className={`text-xs font-black uppercase tracking-[0.16em] ${accentClass}`}>Periodic updates</p>
            <h2 id={`${inputId}-title`} className={`mt-2 text-xl font-bold ${headingClass}`}>
                Practical pet updates for Germany
            </h2>
            <p className={`mt-2 text-sm leading-relaxed ${bodyClass}`}>
                Get occasional English-language updates on vet access, pet care and rule changes. No spam. Reply to unsubscribe.
            </p>

            {status === 'success' ? (
                <div ref={resultRef} role="status" tabIndex={-1} className="mt-5 rounded-xl bg-white p-4 text-sm font-bold text-green-800">
                    You are subscribed. We will send occasional pet-care updates. Contact us if you want to unsubscribe.
                </div>
            ) : (
                <PrivateSubmissionForm
                    className="relative mt-5"
                    aria-busy={isSubmitting}
                    onSubmit={handleSubmit}
                    fallback="Newsletter signup needs JavaScript. Enable it and reload this page to subscribe."
                >
                    {editsKept && <p role="status" className={`mb-3 text-sm ${bodyClass}`}>Your earlier email was subscribed. Your newer email has not been submitted.</p>}
                    <label htmlFor={inputId} className="sr-only">Email address</label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <input
                            ref={emailRef}
                            id={inputId}
                            name="email"
                            type="email"
                            maxLength={FORM_LIMITS.email}
                            aria-invalid={Boolean(fieldError)}
                            aria-describedby={fieldError ? `${inputId}-error` : `${inputId}-privacy`}
                            value={email}
                            onChange={(event) => {
                                const value = event.target.value;
                                setEmail(value);
                                setEditsKept(false);
                                setStatus('idle');
                                if (fieldError) setFieldError(validateEmail(value));
                            }}
                            onBlur={() => setFieldError(validateEmail(snapshot().value))}
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="min-h-12 min-w-0 flex-1 rounded-xl border border-primary/15 bg-white px-4 py-3 text-primary outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`min-h-12 rounded-xl px-5 py-3 font-bold transition-colors disabled:cursor-wait disabled:opacity-60 ${buttonClass}`}
                        >
                            {isSubmitting ? 'Joining...' : 'Get periodic updates'}
                        </button>
                    </div>
                    <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                        Company
                        <input name="company" tabIndex={-1} autoComplete="off" />
                    </label>
                    {fieldError && <p id={`${inputId}-error`} role={status === 'error' ? undefined : 'alert'} className={`mt-3 text-sm font-medium ${errorClass}`}>{fieldErrorMessage('email', fieldError)}</p>}
                    <p id={`${inputId}-privacy`} className={`mt-3 text-xs leading-relaxed ${finePrintClass}`}>
                        By subscribing, you agree to receive these updates. See our <Link to="/privacy" className="font-bold underline">Privacy Policy</Link>.
                    </p>
                    {status === 'error' && (
                        <div ref={resultRef} role="alert" tabIndex={-1} className={`mt-3 text-sm font-medium ${errorClass}`}>
                            {errorMessage}
                        </div>
                    )}
                </PrivateSubmissionForm>
            )}
        </section>
    );
}
