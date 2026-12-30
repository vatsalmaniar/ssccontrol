import { isIP } from 'node:net';
import { createHash } from 'node:crypto';
import { Resend } from 'resend';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// ───────────────────────────────────────────────────────────────────────────
// Step-by-step product enquiry (11 Dec 2026). Each answer is saved as a draft:
//   type → need → contact (mobile AND email) → who (name + company).
// The CRM LEAD is created only at the last step, and only for a COMPLETE enquiry
// (owner rule; the ERP enforces it). Same protections as /api/contact: same-site JSON
// only, field whitelist + length limits, invisible characters stripped, honeypot,
// per-IP limit — plus Cloudflare Turnstile on the WHO step (the one that creates a lead).
// This route then calls the ERP (Supabase function `web-enquiry`) SERVER-TO-SERVER
// with a shared secret. The browser never sees the ERP's address or the secret.
//
// Vercel environment variables (server only, never NEXT_PUBLIC_):
//   ERP_ENQUIRY_URL     https://kvjihrlbntxcdadogmhn.supabase.co/functions/v1/web-enquiry
//   ERP_ENQUIRY_SECRET  the shared secret (same value as WEB_ENQUIRY_SECRET in Supabase)
//   TURNSTILE_SECRET_KEY + NEXT_PUBLIC_TURNSTILE_SITE_KEY   (Cloudflare)
//   RESEND_API_KEY      backup email to sales@ (as /api/contact)
// Without Turnstile keys the WHO step is refused (no CRM lead without the check),
// except on a preview deployment with ENQUIRY_ALLOW_NO_CAPTCHA=1 for testing.
// ───────────────────────────────────────────────────────────────────────────

const TO = process.env.CONTACT_TO || 'sales@ssccontrol.com';
const FROM = process.env.CONTACT_FROM || 'SSC Control Website <onboarding@resend.dev>';
const STEPS = {
  type: { customer_type: 30 },
  need: { brand: 40, need: 200 },
  contact: { mobile: 20, email: 254 },
  // the lead step carries every answer (so a capped draft never loses a real lead)
  who: { customer_type: 30, brand: 40, need: 200, mobile: 20, email: 254, name: 120, company: 160 },
};
// Invisible or direction-changing characters (C0/C1 controls, zero-width, line/paragraph
// separators, bidi embeddings and isolates). Written only with \u escapes: a literal invisible
// character here once turned part of the class into a range that deleted every hyphen.
const INVISIBLE_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g;
const TOKEN_RE = /^[A-Za-z0-9_-]{32,128}$/;
const SITE_HOSTS = ['www.ssccontrol.com', 'ssccontrol.com'];

// Per-IP limit (second line of defence; serverless instances don't share memory —
// the ERP also caps per visitor and site-wide).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;            // steps, not enquiries: a full enquiry is 4 calls
const MAX_TRACKED_IPS = 10000;
const hits = new Map();
function overLimit(ip) {
  const now = Date.now();
  let e = hits.get(ip);
  if (!e || now - e.start >= WINDOW_MS) e = { start: now, count: 0 };
  e.count += 1;
  hits.delete(ip); hits.set(ip, e);
  while (hits.size > MAX_TRACKED_IPS) hits.delete(hits.keys().next().value);
  return e.count > MAX_PER_WINDOW;
}
function clientIp(req) {
  for (const c of [req.headers.get('x-real-ip'), req.headers.get('x-forwarded-for')?.split(',')[0]]) {
    const v = c?.trim();
    if (v && v.length <= 45 && isIP(v)) return v;
  }
  return null;
}

async function verifyTurnstile(token, ip, host) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // No CRM lead without the check — except an explicitly allowed preview deployment.
    return process.env.VERCEL_ENV !== 'production' && process.env.ENQUIRY_ALLOW_NO_CAPTCHA === '1';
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
    const issued = String(data.hostname || '').toLowerCase();
    // production: only a check issued on ssccontrol.com counts; a preview may use its own host
    if (process.env.VERCEL_ENV === 'production') return SITE_HOSTS.includes(issued);
    return issued === host || SITE_HOSTS.includes(issued);
  } catch {
    return false;
  }
}

const escapeHtml = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const reply = (body, status = 200) => Response.json(body, { status });

export async function POST(req) {
  // same-site JSON only
  if (!(req.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) return reply({ ok: false }, 415);
  const origin = req.headers.get('origin');
  if (origin) {
    let same = false;
    try { same = new URL(origin).host === new URL(req.url).host; } catch {}
    if (!same) return reply({ ok: false }, 403);
  }
  let d;
  try { d = await req.json(); } catch { return reply({ ok: false }, 400); }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return reply({ ok: false }, 400);

  // honeypot: pretend success, drop it
  if (d.company_website) return reply({ ok: true });

  const step = typeof d.step === 'string' ? d.step : '';
  const fields = STEPS[step];
  if (!fields || typeof d.token !== 'string' || !TOKEN_RE.test(d.token)) return reply({ ok: false }, 400);
  const src = d.data && typeof d.data === 'object' && !Array.isArray(d.data) ? d.data : {};
  const data = {};
  for (const [k, max] of Object.entries(fields)) {
    const v = src[k];
    if (v === undefined || v === null || v === '') continue;
    if (typeof v !== 'string' || v.length > max) return reply({ ok: false }, 422);
    const clean = v.replace(INVISIBLE_RE, '').trim();
    if (clean) data[k] = clean;
  }

  const ip = clientIp(req);
  if (ip && overLimit(ip)) return reply({ ok: false, error: 'Too many attempts. Please try again later or email us directly.' }, 429);

  // both contact details, every time (the ERP checks again)
  if (step === 'contact' && (!data.mobile || !data.email)) {
    return reply({ ok: false, error: 'Please enter both your mobile number and email.' }, 422);
  }
  if (step === 'who' && (!data.name || !data.company)) {
    return reply({ ok: false, error: 'Please add your name and company.' }, 422);
  }
  if (step === 'who' && (!data.mobile || !data.email || !data.customer_type || !(data.brand || data.need))) {
    return reply({ ok: false, error: 'Something is missing — please go back and check your answers.' }, 422);
  }
  // the step that creates a CRM lead must pass Turnstile
  if (step === 'who' && !(await verifyTurnstile(d.captchaToken, ip, new URL(req.url).host.toLowerCase()))) {
    return reply({ ok: false, error: 'Verification failed. Please try again.' }, 403);
  }

  const url = process.env.ERP_ENQUIRY_URL, secret = process.env.ERP_ENQUIRY_SECRET;
  if (!url || !secret) return reply({ ok: false, error: 'Please email us directly.' }, 503);
  // the visitor's IP never leaves this server — only a salted hash, for limits
  const ipHash = ip ? createHash('sha256').update(`${secret}:${ip}`).digest('hex') : undefined;

  let ok = false, busy = false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-web-secret': secret },
      body: JSON.stringify({ token: d.token, step, data, ip_hash: ipHash }),
      signal: AbortSignal.timeout(8000),
    });
    const out = await res.json().catch(() => ({}));
    ok = res.ok && out.ok === true; busy = Boolean(out.busy);
  } catch {
    ok = false;
  }

  // Backup email to sales@ when the enquiry is complete (owner: keep for now). Best effort —
  // the lead is already in the CRM; a mail failure must not fail the step.
  if (step === 'who' && ok && process.env.RESEND_API_KEY) {
    // only the answers this route checked AND the ERP accepted
    const replyTo = data.email || '';
    const rows = [
      ['Name', data.name || ''],
      ['Company', data.company || ''],
      ['Mobile', data.mobile || ''],
      ['Email', replyTo],
      ['Type', data.customer_type === 'OEM' ? 'Machine builder' : data.customer_type || ''],
      ['Brand', data.brand || ''],
      ['Need', data.need || ''],
    ].filter(([, v]) => v);
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nAlso created as a lead in the SSC ERP CRM.';
    const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#1a2a4a"><h2 style="color:#00489c;margin:0 0 12px">Website enquiry</h2><table style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#6b7a99">${escapeHtml(k)}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`)
      .join('')}</table><p style="color:#6b7a99;font-size:12px;margin-top:18px">Also created as a lead in the SSC ERP CRM. Details were typed by the visitor and are not verified.</p></div>`;
    try {
      await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: FROM, to: [TO], subject: 'Website enquiry', text, html,
        ...(/^[^\s@,;<>"]+@[^\s@,;<>".]+(?:\.[^\s@,;<>".]+)+$/.test(replyTo) ? { replyTo } : {}),
      });
    } catch {}
  }

  if (ok) return reply({ ok: true });
  if (busy) return reply({ ok: false, error: 'We’re receiving a lot of enquiries — please try again in a few minutes or email us directly.' }, 429);
  return reply({ ok: false, error: step === 'contact' ? 'Please check the mobile number and email and try again.'
    : step === 'who' ? 'Something went wrong — please try again, or email sales@ssccontrol.com.' : '' }, 422);
}
