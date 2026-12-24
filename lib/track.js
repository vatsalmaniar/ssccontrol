// Lead tracking: sends a Google Analytics event when GA is loaded, which happens only after
// the visitor accepts cookies (components/Analytics.jsx). Without consent nothing is sent.
// Never pass personal details (names, phone numbers, emails, typed messages) as params.
export function track(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', name, { page_path: window.location.pathname, ...params });
  } catch {
    /* analytics must never break the page */
  }
}

const clip = (s) => (s || '').replace(/\s+/g, ' ').trim().slice(0, 100);

// Works out which lead action a clicked link is, or null for any other link.
export function leadEventForLink(a) {
  const href = a.getAttribute('href') || '';
  const text = clip(a.textContent);
  if (href.startsWith('tel:')) return ['phone_click', { link_text: text }];
  if (href.startsWith('mailto:')) return ['email_click', { link_text: text }];
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return ['whatsapp_click', { link_text: text }];
  let url;
  try { url = new URL(href, window.location.origin); } catch { return null; }
  if (url.origin === window.location.origin && /^\/enquiry\/?$/.test(url.pathname)) {
    return ['enquiry_click', {
      link_text: text,
      brand: clip(url.searchParams.get('brand')),
      product: clip(url.searchParams.get('product')),
    }];
  }
  return null;
}
