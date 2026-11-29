'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { GA_MEASUREMENT_ID } from '@/lib/analyticsConfig';
import { CONSENT_EVENT, CONSENT_KEY } from '@/components/CookieConsent';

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
