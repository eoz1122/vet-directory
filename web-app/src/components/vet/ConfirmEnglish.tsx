import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Vet } from '../../types/vet';
import { trackConfirmEnglishClick } from '../../utils/analytics';
import { postJson } from '../../utils/postJson';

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
            await postJson('/api/confirm-vet', {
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

    return (
        <div role="group" aria-label="Contribute to this listing" className="relative mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2">
            {state === 'done' ? (
                <div
                    ref={successRef}
                    role="status"
                    aria-live="polite"
                    tabIndex={-1}
                    className="min-h-11 text-[11px] font-semibold text-green-700 flex items-center gap-1.5 rounded-lg px-1 py-2"
                >
                    <span>✓</span> Thanks! We'll review your confirmation.
                </div>
            ) : (
                <>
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
                        className="min-h-11 min-w-0 w-full text-[11px] font-medium text-primary/80 border border-transparent rounded-lg px-1 py-2 flex items-center justify-start gap-1.5 transition-colors hover:text-primary hover:bg-primary/5 aria-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        {state === 'sending'
                            ? 'Sending...'
                            : state === 'error'
                                ? 'Patient confirmation failed. Try again.'
                                : 'I visited and English was available'}
                    </button>
                </>
            )}
            <a
                href={practiceConfirmationHref}
                onClick={(event) => event.stopPropagation()}
                className="min-h-11 max-w-[8rem] @sm/card:max-w-none px-1 inline-flex items-center justify-center text-center text-[11px] leading-snug font-medium text-primary/80 hover:text-primary hover:underline rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                Practice representative? Confirm directly
            </a>
            {state === 'error' && (
                <p role="alert" className="col-span-2 text-xs leading-relaxed text-red-700 px-1">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
