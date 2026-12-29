'use client';

import { useState, useEffect } from 'react';
import Link from '@/components/SiteLink';

export const CONSENT_KEY = 'ssc-cookie-consent';
// Fired on window when the visitor chooses, so Analytics can load right away.
export const CONSENT_EVENT = 'ssc-cookie-consent';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setShow(true);
    } catch {
      /* localStorage unavailable */
    }
  }, []);

  const choose = (value) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="cookie-bar" role="dialog" aria-label="Cookie notice">
      <p>
        We use analytics cookies to understand how the site is used, and embedded services such as
        maps. See our{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <div className="cookie-actions">
        <button className="cookie-decline" onClick={() => choose('declined')}>
          Decline
        </button>
        <button className="cookie-accept" onClick={() => choose('accepted')}>
          Accept
        </button>
      </div>
    </div>
  );
}
