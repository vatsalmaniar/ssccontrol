import { isIP } from 'node:net';
import { Resend } from 'resend';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TO = process.env.CONTACT_TO || 'sales@ssccontrol.com';
// Until ssccontrol.com is verified in Resend, the shared sender works for your own inbox.
const FROM = process.env.CONTACT_FROM || 'SSC Control Website <onboarding@resend.dev>';

// Max length per field. Anything longer is rejected, not truncated.
const LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  product: 200,
  quantity: 60,
  city: 120,
  message: 5000,
};
const REQUIRED = ['name', 'email', 'message'];
// One plain address: no spaces, commas, angle brackets or line breaks.
const EMAIL_RE = /^[^\s@,;<>"]+@[^\s@,;<>".]+(?:\.[^\s@,;<>".]+)+$/;
// Invisible or direction-changing characters (C0/C1 controls, bidi overrides,
// zero-width, line/paragraph separators) that could disguise text in the inbox.
const INVISIBLE_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g;

// Per-IP limit on messages that passed verification. Only accepted sends are
// counted, so rejected or failed-captcha requests can never lock a real visitor
// out, and the map holds a fixed-size record per IP with a hard size cap.
// Serverless instances do not share memory, so this is a second line of
// defence: the primary limits are Cloudflare Turnstile and a Vercel Firewall
// rate-limit rule on /api/contact.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 10000;
const sends = new Map(); // ip -> { start, count }, oldest first

function overLimit(ip) {
  const e = sends.get(ip);
  return Boolean(e) && Date.now() - e.start < WINDOW_MS && e.count >= MAX_PER_WINDOW;
}

function recordSend(ip) {
  const now = Date.now();
  let e = sends.get(ip);
  if (!e || now - e.start >= WINDOW_MS) e = { start: now, count: 0 };
  e.count += 1;
  sends.delete(ip); // re-insert so Map order stays least-recently-used first
  sends.set(ip, e);
  while (sends.size > MAX_TRACKED_IPS) sends.delete(sends.keys().next().value);
}

// Give back a slot reserved by recordSend when the message is not sent after all.
function releaseSend(ip) {
  const e = sends.get(ip);
  if (e && e.count > 0) e.count -= 1;
}

// The visitor's IP as set by Vercel's edge (x-real-ip, then x-forwarded-for,
// both overwritten by Vercel). Anything that is not a plain IP is ignored.
function clientIp(req) {
  const candidates = [
    req.headers.get('x-real-ip'),
    req.headers.get('x-forwarded-for')?.split(',')[0],
  ];
  for (const c of candidates) {
    const v = c?.trim();
    if (v && v.length <= 45 && isIP(v)) return v;
  }
  return null;
}

// Escape text before it goes into the HTML email, so visitor input can never
// become links, images, forms or styling in the sales inbox.
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Header-safe single line (subject): no CR/LF or other control characters.
const oneLine = (value) =>
  String(value).replace(INVISIBLE_RE, ' ').replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim();

// Hostnames Turnstile tokens may be issued for (besides this request's own host).
const SITE_HOSTS = ['www.ssccontrol.com', 'ssccontrol.com'];

async function verifyTurnstile(token, ip, host) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!secret) {
    // A site key without its secret is a misconfiguration: fail closed.
    if (siteKey) return false;
    // Turnstile not set up at all. Production keeps the form working (honeypot
    // and per-IP limit still apply) until the keys are added; preview and
    // development deployments refuse to send unless explicitly allowed, so a
    // preview URL can never be used to spam the real inbox.
    if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
      return process.env.CONTACT_ALLOW_UNVERIFIED === '1';
    }
    return true;
  }
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(5000),
    });
    const data = await res.json();
    if (!data.success) return false;
    // The token must have been issued on this site, not on another domain the
    // widget happens to allow.
    const issued = String(data.hostname || '').toLowerCase();
    return issued === host || SITE_HOSTS.includes(issued);
  } catch {
    return false;
  }
}

const fail = (error, status) => Response.json({ success: false, error }, { status });

export async function POST(req) {
  // Only accept JSON posted from this site's own pages.
  const contentType = req.headers.get('content-type') || '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return fail('Invalid request.', 415);
  }
  const origin = req.headers.get('origin');
  if (origin) {
    let sameHost = false;
    try {
      sameHost = new URL(origin).host === new URL(req.url).host;
    } catch {}
    if (!sameHost) return fail('Invalid request.', 403);
  }

  let d;
  try {
    d = await req.json();
  } catch {
    return fail('Invalid request.', 400);
  }
  if (!d || typeof d !== 'object' || Array.isArray(d)) {
    return fail('Invalid request.', 400);
  }

  // Honeypot: bots fill this hidden field. Pretend success and drop it.
  if (d.company_website) return Response.json({ success: true });

  // Every field must be a string (or absent) within its length limit.
  const f = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = d[key];
    if (v === undefined || v === null) {
      f[key] = '';
    } else if (typeof v !== 'string') {
      return fail('Invalid request.', 400);
    } else if (v.length > max) {
      return fail(`The ${key} field is too long.`, 422);
    } else {
      f[key] = v.replace(INVISIBLE_RE, '').trim();
    }
  }
  if (REQUIRED.some((k) => !f[k])) {
    return fail('Please fill in all required fields.', 422);
  }
  if (!EMAIL_RE.test(f.email)) {
    return fail('Please enter a valid email address.', 422);
  }

  const ip = clientIp(req);
  if (ip && overLimit(ip)) {
    return fail('Too many messages. Please try again later or email us directly.', 429);
  }
  // Reserve this IP's slot now, in the same synchronous step as the check, so
  // parallel requests waiting on Turnstile below cannot all pass the limit.
  // The slot is given back if the message is not sent, so failed captchas
  // never use up a real visitor's allowance.
  if (ip) recordSend(ip);

  if (!(await verifyTurnstile(d.captchaToken, ip, new URL(req.url).host.toLowerCase()))) {
    if (ip) releaseSend(ip);
    return fail('Verification failed. Please try again.', 403);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (ip) releaseSend(ip);
    return fail('Email service not configured yet.', 503);
  }

  const isProduct = d.type === 'product';
  const subject = oneLine(
    isProduct
      ? `Product Inquiry${f.product ? `: ${f.product}` : ''}, ${f.name}`
      : `General Inquiry, ${f.name}`
  ).slice(0, 250);

  const rows = [
    ['Inquiry Type', isProduct ? 'Product Inquiry' : 'General Inquiry'],
    ['Name', f.name],
    ['Email', f.email],
    ['Phone', f.phone || ', '],
    ...(isProduct
      ? [
          ['Company', f.company || ', '],
          ['Product / Brand', f.product || ', '],
          ['Quantity', f.quantity || ', '],
          ['City / Location', f.city || ', '],
        ]
      : []),
    ['Message', f.message],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#1a2a4a">
      <h2 style="color:#00489c;margin:0 0 12px">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 14px 6px 0;color:#6b7a99;vertical-align:top">${escapeHtml(
                k
              )}</td><td style="padding:6px 0">${escapeHtml(v).replace(/\r?\n/g, '<br>')}</td></tr>`
          )
          .join('')}
      </table>
      <p style="color:#6b7a99;font-size:12px;margin-top:18px">Sent from the SSC Control website contact form. Details above were typed by the visitor and are not verified.</p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: f.email,
      subject,
      text,
      html,
    });
    if (error) {
      if (ip) releaseSend(ip);
      return fail('Could not send. Please email us directly.', 502);
    }
    return Response.json({ success: true });
  } catch {
    if (ip) releaseSend(ip);
    return fail('Could not send. Please email us directly.', 502);
  }
}
