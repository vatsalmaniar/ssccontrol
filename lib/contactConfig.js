// ───────────────────────────────────────────────────────────────────────────
// Contact form config.
//
// Submissions POST to /api/contact (a Vercel serverless route) which emails them
// to sales@ssccontrol.com via Resend. The email-sending secret (RESEND_API_KEY)
// lives in Vercel Environment Variables, never in the client bundle.
//
// Bot protection (Cloudflare Turnstile): set BOTH in Vercel Environment Variables
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY  (public site key, shown to the browser)
//   TURNSTILE_SECRET_KEY            (secret, verified server-side)
// then redeploy. If only the site key is set, the API route refuses submissions
// rather than skipping the check. Without either key, production still sends
// (honeypot + per-IP limit only) but preview deployments refuse to send unless
// CONTACT_ALLOW_UNVERIFIED=1 is set for them. Also add a Vercel Firewall
// rate-limit rule on /api/contact.
// ───────────────────────────────────────────────────────────────────────────

export const CONTACT = {
  TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
  TO_EMAIL: 'sales@ssccontrol.com',
};

export const turnstileEnabled = () => Boolean(CONTACT.TURNSTILE_SITE_KEY);
