'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { GA_MEASUREMENT_ID } from '@/lib/analyticsConfig';
import { CONSENT_EVENT, analyticsAllowed } from '@/lib/consent';
import { track, leadEventForLink } from '@/lib/track';

// Turns Google Analytics off on this page and removes its cookies.
function stopAnalytics() {
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n)).forEach((n) => {
    ['', `; domain=.${host}`].forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/${d}`; });
  });
}

// Loads Google Analytics unless the visitor declined. Europe and the UK must accept first (lib/consent.js).
export default function Analytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return undefined;
    setAllowed(analyticsAllowed());
    const onConsent = (e) => {
      const ok = e.detail === 'accepted';
      if (ok) window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
      else stopAnalytics();
      setAllowed(ok);
    };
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
