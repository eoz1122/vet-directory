import { useEffect, type ReactNode } from 'react';
import { APIProvider, APILoadingStatus, useApiLoadingStatus } from '@vis.gl/react-google-maps';

interface GoogleMapsProviderProps {
    apiKey: string;
    onError: () => void;
    children: ReactNode;
}

function FailureStatus({ onError }: { onError: () => void }) {
    const status = useApiLoadingStatus();
    useEffect(() => {
        if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) onError();
    }, [status, onError]);
    return null;
}

export default function GoogleMapsProvider({ apiKey, onError, children }: GoogleMapsProviderProps) {
    return (
        <APIProvider apiKey={apiKey} language="en" onError={onError}>
            <FailureStatus onError={onError} />
            {children}
        </APIProvider>
    );
}
