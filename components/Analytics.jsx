'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { GA_MEASUREMENT_ID } from '@/lib/analyticsConfig';
import { CONSENT_EVENT, CONSENT_KEY } from '@/components/CookieConsent';
import { track, leadEventForLink } from '@/lib/track';

// Loads Google Analytics only after the visitor accepts cookies in the banner.
export default function Analytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(CONSENT_KEY) === 'accepted') setAllowed(true);
    } catch {
      /* localStorage unavailable: stay off */
    }
    const onConsent = (e) => setAllowed(e.detail === 'accepted');
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  // One listener for every enquiry, WhatsApp, phone and email link on the site.
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !allowed) return undefined;
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      const ev = a && leadEventForLink(a);
      if (ev) track(ev[0], ev[1]);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [allowed]);

  if (!GA_MEASUREMENT_ID || !allowed) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="lazyOnload"
      />
      <Script id="ga-init" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
