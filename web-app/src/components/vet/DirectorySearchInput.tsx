import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from 'react';

type Props = Omit<ComponentPropsWithoutRef<'input'>, 'value' | 'defaultValue' | 'maxLength'> & {
    value: string;
};

// The router commits a new URL asynchronously. Let the input retain each
// keystroke immediately, and sync external changes such as Back and Reset.
export function DirectorySearchInput({ value, onChange, ...props }: Props) {
    const field = useRef<HTMLInputElement>(null);
    const pending = useRef(new Set<string>());
    useLayoutEffect(() => {
        const input = field.current;
        if (!input) return;
        // An intermediate render can arrive after the next keypress.
        if (input.value !== value && pending.current.has(value)) return;
        pending.current.clear();
        if (input.value !== value) input.value = value;
    }, [value]);

    return <input {...props} ref={field} data-directory-field="s" maxLength={200} defaultValue={value}
        onChange={event => {
            pending.current.add(event.currentTarget.value);
            onChange?.(event);
        }} />;
}
