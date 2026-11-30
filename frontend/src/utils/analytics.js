/**
 * GA4 via Google Tag Manager (SEO guide C4.1).
 * Set VITE_GTM_ID (e.g. GTM-XXXXXXX) in Vercel env vars. Without it nothing loads.
 * Events pushed to dataLayer: generate_lead, click_to_call, click_email.
 * In GTM, create a GA4 Event tag per event name and mark generate_lead and
 * click_to_call as key events in GA4.
 */
const GTM_ID = import.meta.env.VITE_GTM_ID;

export const trackEvent = (event, params = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
};

export const initAnalytics = () => {
  if (typeof window === 'undefined' || window.__tmmAnalytics) return;
  window.__tmmAnalytics = true;
  window.dataLayer = window.dataLayer || [];

  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(s);
  }

  // One listener catches every tel: and mailto: link on the site.
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href^="tel:"], a[href^="mailto:"]');
    if (!link) return;
    const href = link.getAttribute('href');
    trackEvent(href.startsWith('tel:') ? 'click_to_call' : 'click_email', {
      link_url: href,
      page_path: window.location.pathname,
    });
  });
};

/** SPA page views: call on every route change. */
export const trackPageView = (path) => trackEvent('page_view_spa', { page_path: path });
