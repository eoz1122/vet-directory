import { BrowserRouter, useRoutes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Suspense, useLayoutEffect } from 'react';
import ScrollToTop from './components/ScrollToTop';
import CookieConsent from './components/CookieConsent';
import GoogleAnalyticsTracker from './components/GoogleAnalyticsTracker';
import RouteErrorBoundary from './components/RouteErrorBoundary';
import { appRoutes } from './routes';

function RouteContent() {
  const content = useRoutes(appRoutes);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute('data-directory-pending')) {
      root.removeAttribute('data-directory-pending');
      root.removeAttribute('data-directory-unavailable');
    }
    window.dispatchEvent(new Event('directory-ready'));
  }, []);
  return <div data-route-ready>{content}</div>;
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <GoogleAnalyticsTracker />
        <RouteErrorBoundary>
          <Suspense fallback={<main className="min-h-dvh bg-secondary p-6" role="status">Opening this page...</main>}>
            <RouteContent />
          </Suspense>
        </RouteErrorBoundary>
        <CookieConsent />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
