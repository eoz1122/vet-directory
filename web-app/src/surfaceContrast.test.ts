import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/index.css', 'utf8');
const color = (token: string) => css.match(new RegExp(`${token}: (#[A-Fa-f0-9]{6})`))?.[1] ?? '';
function luminance(hex: string) {
    const rgb = hex.slice(1).match(/../g)?.map(value => parseInt(value, 16) / 255) ?? [];
    const linear = rgb.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
}
function ratio(front: string, back: string) {
    const values = [luminance(front), luminance(back)].sort((a, b) => b - a);
    return (values[0] + .05) / (values[1] + .05);
}
describe('surface-aware text contrast', () => {
    it('keeps normal text above AA on light and dark surfaces', () => {
        const primary = color('--color-primary');
        const cream = color('--color-secondary');
        for (const [front, back] of [
            [color('--color-readable-muted'), cream],
            [color('--color-accent-ink'), cream],
            [color('--color-on-dark-muted'), primary],
            [color('--color-on-dark-accent'), primary],
            ['#FFFFFF', color('--color-status-emergency')],
            [primary, color('--color-status-mobile')],
        ]) expect(ratio(front, back)).toBeGreaterThanOrEqual(4.5);
    });
    it('resolves legacy helper and accent utilities through the nearest surface', () => {
        expect(css).toContain('--surface-muted: var(--color-on-dark-muted)');
        expect(css).toContain('--surface-accent: var(--color-on-dark-accent)');
        expect(css).toContain('color: var(--surface-muted)');
        expect(css).toContain('color: var(--surface-accent)');
        expect(css).toContain('.surface-light');
    });
    it('does not fade footer text or use unreadable link hover colours on green', () => {
        const footer = readFileSync('src/components/Footer.tsx', 'utf8');
        expect(footer).not.toContain('opacity-60');
        expect(footer).not.toContain('hover:text-accent');
        expect(footer).toContain('text-secondary/80');
    });
    it('uses explicit dark-surface accents for consent, newsletter and verification explanations', () => {
        for (const path of ['src/components/CookieConsent.tsx', 'src/components/NewsletterSignup.tsx', 'src/components/vet/VerificationBadge.tsx']) {
            expect(readFileSync(path, 'utf8')).toContain('text-on-dark-accent');
        }
        expect(readFileSync('src/components/NewsletterSignup.tsx', 'utf8')).toContain("isDark ? 'text-red-200' : 'text-red-700'");
    });
});
