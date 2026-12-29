'use client';

import { CONSENT_OPEN_EVENT } from '@/lib/consent';

// Shows the cookie bar again, so a visitor can change an earlier choice.
export default function CookieChoice() {
  return (
    <button type="button" className="cookie-change" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      Change your cookie choice
    </button>
  );
}
