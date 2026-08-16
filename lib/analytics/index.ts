export type AnalyticsEvent = 
  | 'page_view'
  | 'cta_click'
  | 'service_view'
  | 'portfolio_view'
  | 'case_study_open'
  | 'portfolio_filter'
  | 'video_play'
  | 'contact_form_start'
  | 'contact_form_submit';

export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

export function trackEvent(eventName: AnalyticsEvent, payload?: AnalyticsPayload): void {
  if (typeof window === 'undefined') return;

  const eventDetail = {
    event: eventName,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    pathname: window.location.pathname,
    ...payload
  };

  // Provider-independent dispatch via custom DOM event & console in dev
  const customEvent = new CustomEvent('vanguard_analytics', { detail: eventDetail });
  window.dispatchEvent(customEvent);

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log(`[Analytics Event: ${eventName}]`, eventDetail);
  }

  // Hook for Plausible, Google Analytics 4, Mixpanel, or PostHog if initialized
  if (typeof window !== 'undefined' && (window as unknown as { dataLayer?: unknown[] }).dataLayer) {
    (window as unknown as { dataLayer: unknown[] }).dataLayer.push(eventDetail);
  }
}

export function trackPageView(pageTitle?: string): void {
  trackEvent('page_view', {
    title: pageTitle || (typeof document !== 'undefined' ? document.title : '')
  });
}
