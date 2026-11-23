import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Vet } from '../../types/vet';
import { trackConfirmEnglishClick } from '../../utils/analytics';
import { postJson } from '../../utils/postJson';

// Nginx routes /api/* to the Flask app in production; localhost in dev.
const API_URL = import.meta.env.DEV
    ? 'http://localhost:5000/api/confirm-vet'
    : '/api/confirm-vet';

type State = 'idle' | 'sending' | 'done' | 'error';

/**
 * One-click community confirmation that a practice speaks English.
 * Posts pending evidence to the backend for human review.
 */
export function ConfirmEnglish({ vet }: { vet: Vet }) {
    const [state, setState] = useState<State>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const successRef = useRef<HTMLDivElement>(null);
    const honeypotRef = useRef<HTMLInputElement>(null);
    const practiceConfirmationHref = `/contact?topic=vet_owner&vetId=${encodeURIComponent(vet.id)}&vetName=${encodeURIComponent(vet.practice_name)}`;

    useEffect(() => {
        if (state === 'done') successRef.current?.focus();
    }, [state]);

    const confirm = async (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (state === 'sending' || state === 'done') return;
        setState('sending');
        setErrorMessage('');
        trackConfirmEnglishClick(vet.id, vet.city);
        try {
            await postJson(API_URL, {
                    vetId: vet.id,
                    vetName: vet.practice_name,
                    vetCity: vet.city,
                    company: honeypotRef.current?.value ?? '',
            });
            setState('done');
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : 'Please try again later.');
            setState('error');
        }
    };

    if (state === 'done') {
        return (
            <div className="mt-2 xl:mt-1 space-y-2">
                <div
                    ref={successRef}
                    role="status"
                    aria-live="polite"
                    tabIndex={-1}
                    className="min-h-11 text-[11px] font-bold text-green-700 flex items-center justify-center gap-1.5 bg-green-50 border border-green-200 rounded-lg px-3 py-2"
                >
                    <span>✓</span> Thanks! We'll review your confirmation.
                </div>
                <a
                    href={practiceConfirmationHref}
                    onClick={(event) => event.stopPropagation()}
                    className="block text-center text-[11px] font-semibold text-primary/70 hover:text-accent hover:underline"
                >
                    Practice representative? Confirm directly
                </a>
            </div>
        );
    }

    return (
        <div className="mt-2 xl:mt-1 space-y-2">
            <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                Company
                <input ref={honeypotRef} name="company" tabIndex={-1} autoComplete="off" />
            </label>
            <button
                type="button"
                onClick={confirm}
                aria-label={state === 'error'
                    ? `Patient confirmation failed for ${vet.practice_name}. Try again`
                    : state === 'sending'
                        ? `Submitting a patient confirmation for ${vet.practice_name}`
                        : `I visited ${vet.practice_name} and English was available`}
                aria-disabled={state === 'sending'}
                aria-busy={state === 'sending'}
                className="min-h-11 w-full text-[11px] font-bold text-primary/80 border border-primary/10 rounded-lg px-3 py-2 flex items-center justify-center gap-1.5 transition-colors hover:text-green-700 hover:border-green-300 hover:bg-green-50 aria-disabled:opacity-50"
            >
                {state === 'sending'
                    ? 'Sending...'
                    : state === 'error'
                        ? 'Patient confirmation failed. Try again.'
                        : '🐾 I visited and English was available'}
            </button>
            {state === 'error' && (
                <p role="alert" className="text-xs leading-relaxed text-red-700 px-1">
                    {errorMessage}
                </p>
            )}
            <a
                href={practiceConfirmationHref}
                onClick={(event) => event.stopPropagation()}
                className="block text-center text-[11px] font-semibold text-primary/60 hover:text-accent hover:underline"
            >
                Practice representative? Confirm directly
            </a>
        </div>
    );
}
