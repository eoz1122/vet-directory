import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { sendGAEvent } from '../utils/analytics';
import { normalizeContactFormTopic } from '../utils/analyticsDimensions';
import { resolveReportIssue } from '../utils/reportIssue';
import vetsData from '../data/vets.json';
import type { Vet } from '../types/vet';
import { filterDisplayableVets } from '../utils/activeVets';
import { resolveDirectoryCity } from '../utils/directoryFilters';
import { postJson, PublicRequestError } from '../utils/postJson';
import { useEditableDraft } from '../hooks/useEditableDraft';
import { FORM_LIMITS, fieldErrorMessage, normalizeContactDraft, validateContactDraft, type ContactDraft, type FieldErrors, type FormField } from '../utils/formValidation';

const EMPTY_CONTACT: ContactDraft = {
    name: '', email: '', topic: 'general', message: '',
    vetName: '', vetCity: '', otherCity: '', vetAddress: '', vetWebsite: '',
};

const contactCities = Array.from(new Set(
    filterDisplayableVets(vetsData as Vet[])
        .map(vet => vet.city?.trim())
        .filter((city): city is string => Boolean(city) && city !== 'Unknown'),
)).sort((left, right) => left.localeCompare(right, 'en'));

export default function Contact() {
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const report = useMemo(() => resolveReportIssue(searchParams, location.state, vetsData as Vet[]), [searchParams, location.state]);
    const initialTopic = normalizeContactFormTopic(
        report.status !== 'none' ? 'report_issue' : searchParams.get('topic'),
    );

    const { draft: formData, setDraft: setFormData, snapshot, isCurrent, clearIfCurrent } = useEditableDraft<ContactDraft>({ ...EMPTY_CONTACT, topic: initialTopic });


    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [editsKept, setEditsKept] = useState(false);
    const resultRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const pendingRef = useRef(false);
    const focusFieldRef = useRef<FormField | null>(null);
    const focusResultRef = useRef(false);

    useEffect(() => {
        if (focusFieldRef.current) formRef.current?.querySelector<HTMLElement>(`[name="${focusFieldRef.current}"]`)?.focus();
        else if (focusResultRef.current && (submitted || submitError)) resultRef.current?.focus();
        focusFieldRef.current = null;
        focusResultRef.current = false;
    }, [submitted, submitError, fieldErrors]);

    // Pre-fill form if coming from a report link
    useEffect(() => {
        const topic = searchParams.get('topic');
        const vetId = searchParams.get('vetId');
        const vetName = searchParams.get('vetName');

        if (report.status !== 'none') {
            setFormData(prev => ({
                ...prev,
                topic: 'report_issue',
                message: report.message,
            }));
        }
        if (topic === 'vet_owner' && vetName) {
            setFormData(prev => ({
                ...prev,
                topic: 'vet_owner',
                vetName,
                message: `[PRACTICE CONFIRMATION]\nPractice: ${vetName}\nID: ${vetId}\n\nI am a practice representative. Please confirm that this practice provides English-language support, including the official practice email or website and any limits on availability.\n`
            }));
        }
    }, [report.status, report.message, searchParams, setFormData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (pendingRef.current) return;
        const sent = snapshot();
        const errors = validateContactDraft(sent.value);
        setFieldErrors(errors);
        setEditsKept(false);
        if (Object.keys(errors).length) {
            focusFieldRef.current = Object.keys(errors)[0] as FormField;
            setSubmitError('Please check the highlighted fields.');
            return;
        }
        pendingRef.current = true;
        setIsSubmitting(true);
        setSubmitError(null);

        const normalized = normalizeContactDraft(sent.value);
        if (normalized.vetCity === 'Other') {
            const city = resolveDirectoryCity(normalized.otherCity, contactCities);
            if (city) {
                normalized.vetCity = city;
            }
        }
        if (normalized.vetCity !== 'Other') normalized.otherCity = '';
        const normalizedTopic = normalizeContactFormTopic(normalized.topic);
        const finalData = {
            ...normalized,
            company: new FormData(e.currentTarget as HTMLFormElement).get('company')?.toString() ?? '',
            topic: normalizedTopic,
            _subject: `[The Pack] ${normalizedTopic.toUpperCase()} - ${normalized.name}`,
            submittedAt: new Date().toISOString()
        };

        try {
            // The development proxy and production Nginx route this same-origin path.
            await postJson('/api/contact', finalData);

            // Track successful submission in GA
            sendGAEvent('contact_form_success', {
                form_name: 'contact_form',
                form_topic: normalizedTopic,
                event_category: 'engagement',
                event_label: `Contact Form - ${normalizedTopic}`
            });

            if (clearIfCurrent(sent, { ...EMPTY_CONTACT })) {
                focusResultRef.current = true;
                setSubmitted(true);
                setFieldErrors({});
            } else setEditsKept(true);
        } catch (err) {
            sendGAEvent('contact_form_error', {
                form_name: 'contact_form',
                form_topic: normalizedTopic,
                event_category: 'engagement',
            });
            const current = isCurrent(sent);
            const errors = current && err instanceof PublicRequestError ? { ...err.fieldErrors } : {};
            if (current) setFieldErrors(errors);
            focusFieldRef.current = Object.keys(errors)[0] as FormField | undefined ?? null;
            focusResultRef.current = current;
            const message = err instanceof Error ? err.message : 'Please try again later.';
            setSubmitError(current ? message : `Earlier submission: ${message} Your newer edits have not been sent.`);
        } finally {
            pendingRef.current = false;
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (!(name in FORM_LIMITS)) return;
        const next = { ...snapshot().value, [name]: value };
        setFormData(next);
        setEditsKept(false);
        const errors = validateContactDraft(next);
        setFieldErrors(previous => Object.fromEntries(Object.keys(previous).flatMap(field => errors[field as FormField] ? [[field, errors[field as FormField]]] : [])));
        setSubmitError(null);
    };
    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const field = e.target.name as FormField;
        const error = validateContactDraft(snapshot().value)[field];
        setFieldErrors(previous => { const next = { ...previous }; if (error) next[field] = error; else delete next[field]; return next; });
    };
    const fieldAttributes = (field: FormField) => ({
        'aria-invalid': Boolean(fieldErrors[field]),
        'aria-describedby': fieldErrors[field] ? `${field}-error` : undefined,
        onBlur: handleBlur,
    });
    const inlineError = (field: FormField) => fieldErrors[field] ? (
        <p id={`${field}-error`} className="mt-2 text-sm font-medium text-red-700">{fieldErrorMessage(field, fieldErrors[field])}</p>
    ) : null;

    return (
        <div className="min-h-screen bg-secondary font-sans text-primary">
            <Helmet>
                <title>Contact Us | The Pack</title>
                <meta name="description" content="Get in touch with The Pack. Submit a vet recommendation, report an issue, or ask a question." />
                <link rel="canonical" href="https://englishspeakinggermany.online/contact" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ContactPage",
                        "url": "https://englishspeakinggermany.online/contact",
                        "mainEntity": {
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "name": "EnglishSpeakingVets",
                        "url": "https://englishspeakinggermany.online",
                        "logo": "https://englishspeakinggermany.online/logo.png",
                        "description": "Community-verified directory of English-speaking veterinarians in Germany for expats and international residents."
                    }
                    })}
                </script>
                <meta property="og:title" content="Contact Us | The Pack" />
                <meta property="og:description" content="Get in touch with The Pack. Submit a vet recommendation, report an issue, or ask a question." />
                <meta property="og:url" content="https://englishspeakinggermany.online/contact" />
                <meta property="og:image" content="https://englishspeakinggermany.online/logo.png" />
            </Helmet>
            {/* Header / Nav */}
            <Header />

            <main className="max-w-2xl mx-auto p-6 md:p-12 space-y-8">

                <section className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-primary/70 font-serif italic">
                        "Whether you have a correction, a new vet to suggest, or just want to say hello."
                    </p>
                </section>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-primary/5">
                    {report.notice && <div role="status" className="mb-6 rounded-xl border border-primary/15 bg-secondary/60 p-4 text-sm text-primary">
                        <p>{report.notice}</p>
                        {report.status === 'invalid' && <Link to="/" className="mt-2 inline-flex min-h-11 items-center font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">Find the practice in the directory</Link>}
                    </div>}
                    {editsKept && <p role="status" className="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-800">Your earlier message was sent. Your newer edits are kept and have not been sent.</p>}
                    {submitError && (
                        <div
                            ref={resultRef}
                            role="alert"
                            tabIndex={-1}
                            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium"
                        >
                            {submitError}
                        </div>
                    )}
                    {submitted ? (
                        <div
                            ref={resultRef}
                            role="status"
                            aria-live="polite"
                            tabIndex={-1}
                            className="text-center py-12 space-y-4"
                        >
                            <span className="text-6xl">💌</span>
                            <h3 className="text-2xl font-bold text-primary">Message Sent!</h3>
                            <p className="text-primary/70">
                                Thank you for reaching out. We'll get back to you as soon as possible.
                            </p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="mt-4 px-6 py-2 bg-secondary text-primary font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={isSubmitting} className="relative space-y-6">
                            <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                                Company
                                <input name="company" tabIndex={-1} autoComplete="off" />
                            </label>

                            <div>
                                <label htmlFor="topic" className="block text-sm font-bold text-primary mb-2">I want to...</label>
                                <select
                                    id="topic"
                                    {...fieldAttributes('topic')}
                                    name="topic"
                                    value={formData.topic}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-primary/5 border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 text-primary"
                                >
                                    <option value="general">Ask a General Question</option>
                                    <option value="submit_vet">Submit a New Vet Recommendation</option>
                                    <option value="report_issue">Report an Issue / Correction</option>
                                    <option value="vet_owner">Confirm English Support (Practice)</option>
                                </select>
                                {inlineError('topic')}
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-primary mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        {...fieldAttributes('name')}
                                        maxLength={FORM_LIMITS.name}
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-primary/5 border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                        placeholder="Jane Doe"
                                    />
                                    {inlineError('name')}
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-primary mb-2">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        {...fieldAttributes('email')}
                                        maxLength={FORM_LIMITS.email}
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-primary/5 border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                        placeholder="jane@example.com"
                                    />
                                    {inlineError('email')}
                                </div>
                            </div>

                            {/* Dynamic Fields for Vet Submission or Practice Confirmation */}
                            {(formData.topic === 'submit_vet' || formData.topic === 'vet_owner') && (
                                <div className="p-6 bg-primary/5 rounded-xl space-y-4 border border-primary/5 animate-fade-in">
                                    <h4 className="font-bold text-accent text-sm uppercase tracking-wider mb-2">
                                        {formData.topic === 'vet_owner' ? 'Practice confirmation' : 'Practice details'}
                                    </h4>
                                    {formData.topic === 'vet_owner' && (
                                        <p className="text-sm leading-relaxed text-primary/70">
                                            Practice representatives can confirm English support directly. Please use an official practice email or include a link to the relevant practice page. We review this evidence before changing the public label.
                                        </p>
                                    )}

                                    <div>
                                        <label htmlFor="vetName" className="block text-sm font-bold text-primary mb-2">Practice Name</label>
                                        <input
                                            type="text"
                                            id="vetName"
                                            {...fieldAttributes('vetName')}
                                            maxLength={FORM_LIMITS.vetName}
                                            name="vetName"
                                            required={formData.topic === 'submit_vet' || formData.topic === 'vet_owner'}
                                            value={formData.vetName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-white border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                            placeholder="e.g. Tierarztpraxis Berlin Mitte"
                                        />
                                        {inlineError('vetName')}
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="vetCity" className="block text-sm font-bold text-primary mb-2">City</label>
                                            <select
                                                id="vetCity"
                                                {...fieldAttributes('vetCity')}
                                                name="vetCity"
                                                required={formData.topic === 'submit_vet'}
                                                value={formData.vetCity}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-white border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                            >
                                                <option value="">Select City...</option>
                                                {contactCities.map(city => <option key={city} value={city}>{city}</option>)}
                                                <option value="Other">Other (Type Below)</option>
                                            </select>
                                            {inlineError('vetCity')}
                                        </div>
                                        {formData.vetCity === 'Other' ? (
                                            <div>
                                                <label htmlFor="otherCity" className="block text-sm font-bold text-primary mb-2">Specify City Name</label>
                                                <input
                                                    type="text"
                                                    id="otherCity"
                                                    {...fieldAttributes('otherCity')}
                                                    maxLength={FORM_LIMITS.otherCity}
                                                    name="otherCity"
                                                    required={formData.vetCity === 'Other'}
                                                    value={formData.otherCity}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-white border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                                    placeholder="e.g. Düsseldorf"
                                                />
                                                {inlineError('otherCity')}
                                            </div>
                                        ) : (
                                            <div>
                                                <label htmlFor="vetAddress" className="block text-sm font-bold text-primary mb-2">Address (Street/District)</label>
                                                <input
                                                    type="text"
                                                    id="vetAddress"
                                                    {...fieldAttributes('vetAddress')}
                                                    maxLength={FORM_LIMITS.vetAddress}
                                                    name="vetAddress"
                                                    value={formData.vetAddress}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-white border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                                    placeholder="e.g. Prenzlauer Allee 123"
                                                />
                                                {inlineError('vetAddress')}
                                            </div>
                                        )}
                                    </div>

                                    {formData.vetCity === 'Other' && (
                                        <div>
                                            <label htmlFor="vetAddress" className="block text-sm font-bold text-primary mb-2">Address (Street/District)</label>
                                            <input
                                                type="text"
                                                id="vetAddress"
                                                {...fieldAttributes('vetAddress')}
                                                maxLength={FORM_LIMITS.vetAddress}
                                                name="vetAddress"
                                                value={formData.vetAddress}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-white border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                                placeholder="e.g. Königsallee 1"
                                            />
                                            {inlineError('vetAddress')}
                                        </div>
                                    )}

                                    <div>
                                        <label htmlFor="vetWebsite" className="block text-sm font-bold text-primary mb-2">Official website (Optional)</label>
                                        <input
                                            type="url"
                                            id="vetWebsite"
                                            {...fieldAttributes('vetWebsite')}
                                            maxLength={FORM_LIMITS.vetWebsite}
                                            name="vetWebsite"
                                            value={formData.vetWebsite}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-white border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                            placeholder="https://..."
                                        />
                                        {inlineError('vetWebsite')}
                                    </div>
                                </div>
                            )}

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-primary mb-2">
                                    {formData.topic === 'submit_vet' ? "Why do you recommend them?" : formData.topic === 'vet_owner' ? "Confirmation details" : "Message"}
                                </label>
                                <textarea
                                    id="message"
                                    {...fieldAttributes('message')}
                                    maxLength={FORM_LIMITS.message}
                                    name="message"
                                    aria-label={formData.topic === 'vet_owner' ? 'Message' : undefined}
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-primary/5 border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                                    placeholder={
                                        formData.topic === 'submit_vet' ? "Tell us about your experience! Did they speak clear English? Were they kind to your pet?" :
                                            formData.topic === 'report_issue' ? "Let us know which clinic needs updating and what the correct info is." :
                                                formData.topic === 'vet_owner' ? "Tell us which official practice contact can confirm English support and any booking limitations." :
                                                "How can we help?"
                                    }
                                ></textarea>
                                {inlineError('message')}
                            </div>

                            <button
                                type="submit"
                                aria-disabled={isSubmitting}
                                className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.01] ${isSubmitting ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-primary text-secondary hover:shadow-lg'}`}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    )}
                </div>

            </main>

            <Footer />
        </div>
    );
}
