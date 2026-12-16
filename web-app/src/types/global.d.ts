export { };

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
        dataLayer?: IArguments[];
        [key: `ga-disable-${string}`]: boolean | undefined;
    }
}
