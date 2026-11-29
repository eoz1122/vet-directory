import { render, within } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import Contact from '../pages/Contact';
import NewsletterSignup from './NewsletterSignup';

afterEach(() => vi.unstubAllGlobals());

const cases = [
    { name: 'contact', component: <Contact />, scope: 'main', fallback: /contact form/i },
    { name: 'newsletter', component: <NewsletterSignup />, scope: 'section', fallback: /newsletter signup/i },
];

it.each(cases)('omits all $name form controls and provides recovery in the saved HTML', ({ component, scope, fallback }) => {
    vi.stubGlobal('__ESV_PRERENDER__', true);
    const { container } = render(<HelmetProvider><MemoryRouter>{component}</MemoryRouter></HelmetProvider>);
    const region = container.querySelector(scope)!;
    expect(region.querySelector('form, input, select, textarea, button[type="submit"]')).toBeNull();
    const notice = within(region as HTMLElement).getByText(fallback, { selector: 'p' });
    expect(notice.textContent).toMatch(/JavaScript.*reload/i);
    if (scope === 'main') expect(within(notice).getByRole('link').getAttribute('href')).toBe('/impressum');
});

it.each(cases)('retains an interactive $name form with native network submission disabled', ({ component, scope }) => {
    const { container } = render(<HelmetProvider><MemoryRouter>{component}</MemoryRouter></HelmetProvider>);
    const form = container.querySelector(scope)!.querySelector('form')!;
    expect(form.method).toBe('dialog');
    expect(form.querySelector('input[type="email"]')).toBeTruthy();
    expect(form.querySelector('button[type="submit"]')).toBeTruthy();
});
