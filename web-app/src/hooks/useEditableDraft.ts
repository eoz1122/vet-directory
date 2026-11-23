import { useCallback, useRef, useState, type SetStateAction } from 'react';

interface Snapshot<T> { value: T; revision: number }

/** Memory-only draft revisions prevent stale responses from clearing newer edits. */
export function useEditableDraft<T>(initial: T) {
    const [draft, setValue] = useState(initial);
    const current = useRef({ value: initial, revision: 0 });
    const setDraft = useCallback((action: SetStateAction<T>) => {
        const value = typeof action === 'function' ? (action as (previous: T) => T)(current.current.value) : action;
        current.current = { value, revision: current.current.revision + 1 };
        setValue(value);
    }, []);
    const snapshot = useCallback((): Snapshot<T> => ({ ...current.current }), []);
    const isCurrent = useCallback((sent: Snapshot<T>) => sent.revision === current.current.revision, []);
    const clearIfCurrent = useCallback((sent: Snapshot<T>, empty: T) => {
        if (sent.revision !== current.current.revision) return false;
        current.current = { value: empty, revision: current.current.revision + 1 };
        setValue(empty);
        return true;
    }, []);
    return { draft, setDraft, snapshot, isCurrent, clearIfCurrent };
}
