/**
 * Lightweight GA4 custom event helper.
 * Safely no-ops if gtag is not loaded or in SSR.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
