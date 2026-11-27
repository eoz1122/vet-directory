import { useCallback, useEffect, useRef } from 'react';

/** Named deadlines let superseding actions and unmounts cancel owned work. */
export function useRequestTimers() {
    const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
    const stop = useCallback((key: string) => {
        clearTimeout(timers.current.get(key));
        timers.current.delete(key);
    }, []);
    const start = useCallback((key: string, callback: () => void, delay = 10_000) => {
        stop(key);
        timers.current.set(key, setTimeout(() => {
            timers.current.delete(key);
            callback();
        }, delay));
    }, [stop]);
    const stopAll = useCallback(() => {
        for (const timer of timers.current.values()) clearTimeout(timer);
        timers.current.clear();
    }, []);
    useEffect(() => stopAll, [stopAll]);
    return { start, stop, stopAll };
}
