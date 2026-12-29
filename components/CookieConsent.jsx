'use client';

import { useState, useEffect } from 'react';
import Link from '@/components/SiteLink';
import { CONSENT_EVENT, CONSENT_KEY, CONSENT_OPEN_EVENT, mustAskFirst } from '@/lib/consent';

export default function CookieConsent() {
  const [show, setShow] = useState(false);
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    setAsk(mustAskFirst());
    const open = () => setShow(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setShow(true);
    } catch {
      /* localStorage unavailable */
    }
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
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
        {ask
          ? 'We would like to use Google Analytics cookies to see how the site is used. They stay off unless you accept.'
          : 'We use Google Analytics cookies to see how the site is used. They are on unless you decline.'}{' '}
        See our{' '}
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
