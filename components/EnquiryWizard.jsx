'use client';

import { useState, useEffect, useRef } from 'react';
import './enquiry-wizard.css';
import { track } from '@/lib/track';

// Step-by-step enquiry — four quick steps. Each answer is saved as a DRAFT as it is given.
// The CRM lead is created only when the enquiry is COMPLETE (step 4): type, brand or need,
// mobile AND email, name AND company (owner rule, 11 Dec 2026 — the ERP enforces it too).

const TYPES = [
  // Panel builder: an electrical panel — cabinet, two DIN rails of breakers, door handle, feet
  { key: 'Panel Builder', label: 'Panel builder', icon: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="11" y="5" width="26" height="36" rx="2.5"/><rect x="15.5" y="10" width="17" height="7" rx="1"/><path d="M19.75 10v7M24 10v7M28.25 10v7"/><rect x="15.5" y="21" width="17" height="7" rx="1"/><path d="M21.2 21v7M26.8 21v7"/><path d="M33 32v4"/><path d="M14 41v3M34 41v3"/></svg>
  )},
  // Machine builder: an industrial robot arm — base, joints, gripper
  { key: 'OEM', label: 'Machine builder', icon: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 43h22"/><rect x="12" y="37" width="14" height="6" rx="1.5"/><circle cx="19" cy="33" r="3"/><path d="M17.8 30.2l-4.3-9"/><circle cx="12.5" cy="18.5" r="3"/><path d="M15.4 17.6l11.4-5.4"/><circle cx="29.5" cy="11" r="3"/><path d="M32.3 9.8l6.2-3.6M32.3 12.2l6.2 3.6"/></svg>
  )},
  // End user: a factory — saw-tooth roof, chimney, windows, ground
  { key: 'End User', label: 'End user', icon: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 42h40"/><path d="M7 42V24l9 5.5V24l9 5.5V24l9 5.5V11h7v31"/><path d="M12 36h4M21 36h4M30 36h4"/><path d="M36 7c0-2 2.5-2 2.5-4"/></svg>
  )},
  // Trader: stacked cartons — stock and distribution
  { key: 'Trader', label: 'Trader', icon: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 41h40"/><rect x="6" y="26" width="15" height="15" rx="1.5"/><rect x="27" y="26" width="15" height="15" rx="1.5"/><rect x="16.5" y="9" width="15" height="15" rx="1.5"/><path d="M13.5 26v5M34.5 26v5M24 9v5"/></svg>
  )},
];

// The six brands the owner chose for the enquiry form (11 Dec 2026), then "Other".
const BRANDS = [
  { key: 'Mitsubishi', logo: '/logos/mitsubishi.svg' },
  { key: 'ABB', logo: '/logos/abb-card.svg' },
  { key: 'nVent Hoffman', logo: '/logos/nvent.svg' },
  { key: 'HiCool', logo: '/logos/hicool.png' },
  { key: 'Connectwell', logo: '/logos/connectwell-brand.svg' },
  { key: 'Schmersal', logo: '/logos/schmersal.svg' },
  { key: 'Other', logo: null },
];

// Mobile AND email — both required, both checked.
const MOBILE_RE = /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;
const EMAIL_RE = /^[^\s@,;<>"]+@[^\s@,;<>".]+(?:\.[^\s@,;<>".]+)+$/;
const FREE_MAIL = ['gmail', 'yahoo', 'outlook', 'hotmail', 'rediffmail', 'rediff', 'icloud', 'live', 'aol', 'protonmail', 'zoho', 'ymail', 'msn'];
const mobileOk = (v) => MOBILE_RE.test(v.trim());
const emailOk = (v) => EMAIL_RE.test(v.trim());
// A business email suggests the company: rajesh@patelindustries.com → "Patelindustries".
const companyFromEmail = (e) => {
  const host = (e.split('@')[1] || '').toLowerCase();
  const root = host.split('.')[0] || '';
  if (!root || FREE_MAIL.includes(root)) return '';
  return root.charAt(0).toUpperCase() + root.slice(1);
};

const PhoneIcon = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>);
const MailIcon = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>);

const STEPS = 4;   // type · need · contact · who — then done

// LIVE saving (11 Dec 2026): each step POSTs to this site's /api/enquiry (which talks to the
// ERP server-to-server). A random draft key ties the steps together; it lives only in this
// page's memory. Steps 1–2 save in the background; steps 3 and 4 wait for "ok".
const newToken = () => {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
};
async function saveStep(token, step, data, extra = {}) {
  try {
    const res = await fetch('/api/enquiry/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, step, data, ...extra }),
    });
    const out = await res.json().catch(() => ({}));
    return { ok: res.ok && out.ok === true, error: out.error || '' };
  } catch {
    return { ok: false, error: '' };
  }
}

// A product name handed in by a product page link (?product=ABB MCCB) only PRE-FILLS the
// visible "what are you working on" box — the visitor sees and can change it, and it is saved
// through the same checked field (route + ERP cap and clean it). Link text is untrusted: keep
// letters, digits and simple punctuation, one line, 80 characters.
const cleanPreset = (v) => (typeof v === 'string' ? v : '')
  .replace(/[^\p{L}\p{N} .,\-/+&()#]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);

export default function EnquiryWizard({ presetBrand = '', presetNeed = '', onSave = null, captchaPreview = false, turnstileSiteKey = '' }) {
  const [step, setStep] = useState(0);              // 0 type · 1 need · 2 contact · 3 who · 4 done
  const [type, setType] = useState('');
  // from a brand / product page the brand is already known: no picking needed (owner, 11 Dec)
  const knownBrand = BRANDS.some((b) => b.key === presetBrand && b.logo) ? presetBrand : '';
  const [brand, setBrand] = useState(knownBrand);
  const [pickBrands, setPickBrands] = useState(!knownBrand);
  const [need, setNeed] = useState(() => cleanPreset(presetNeed));
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [contactErr, setContactErr] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [whoErr, setWhoErr] = useState('');

  const [token] = useState(newToken);               // this visit's draft key
  const [busy, setBusy] = useState(false);
  const tsRef = useRef(null);
  const hpRef = useRef(null);
  const live = !onSave;                               // the preview passes onSave (logs only)
  const save = (stepName, data, extra) => {
    if (!live) { onSave({ step: stepName, ...data }); return Promise.resolve({ ok: true }); }
    return saveStep(token, stepName, data, { company_website: hpRef.current?.value || '', ...extra });
  };

  // Cloudflare Turnstile on the last step — the one that creates the lead (only when a site key is configured)
  useEffect(() => {
    if (!live || !turnstileSiteKey || step !== 3) return;
    const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    if (!document.querySelector(`script[src="${SRC}"]`)) {
      const s = document.createElement('script');
      s.src = SRC; s.async = true; s.defer = true;
      document.head.appendChild(s);
    }
    const render = () => {
      if (window.turnstile && tsRef.current && !tsRef.current.dataset.rendered) {
        window.turnstile.render(tsRef.current, { sitekey: turnstileSiteKey, appearance: 'interaction-only' });
        tsRef.current.dataset.rendered = '1';
      }
    };
    const t = setInterval(render, 300);
    render();
    return () => clearInterval(t);
  }, [live, turnstileSiteKey, step]);

  const mOk = mobileOk(mobile), eOk = emailOk(email);
  const pickType = (t) => { setType(t); save('type', { customer_type: t }); setStep(1); if (live) track('enquiry_start', { customer_type: t }); };
  const pickBrand = (b) => setBrand(b === brand ? '' : b);
  const needDone = () => { save('need', { brand, need }); setStep(2); };
  const sendContact = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!mOk || !eOk) {
      setContactErr(!mobile.trim() && !email.trim() ? 'Enter your mobile number and email'
        : !mOk ? 'Enter a 10-digit mobile number' : 'That email doesn’t look complete — check it?');
      return;
    }
    setContactErr('');
    setBusy(true);
    const r = await save('contact', { mobile: mobile.trim(), email: email.trim() });
    setBusy(false);
    if (!r.ok) { setContactErr(r.error || 'Something went wrong — please try again, or email sales@ssccontrol.com.'); return; }
    if (!company) setCompany(companyFromEmail(email.trim()));
    if (live) track('enquiry_contact_step', { customer_type: type, brand });
    setStep(3);
  };
  const sendWho = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!name.trim() || !company.trim()) { setWhoErr('Add your name and company so our engineer knows who to ask for'); return; }
    setWhoErr('');
    const captchaToken = live && turnstileSiteKey && window.turnstile && tsRef.current
      ? window.turnstile.getResponse(tsRef.current) : undefined;
    setBusy(true);
    // the LEAD is created here (complete enquiries only) — wait for the ERP to confirm
    // every answer again — the lead never depends on an earlier draft having been stored
    const r = await save('who', {
      customer_type: type, brand, need: need.trim(), mobile: mobile.trim(), email: email.trim(),
      name: name.trim(), company: company.trim(),
    }, { captchaToken });
    setBusy(false);
    if (!r.ok) {
      setWhoErr(r.error || 'Something went wrong — please try again, or email sales@ssccontrol.com.');
      if (window.turnstile && tsRef.current) window.turnstile.reset(tsRef.current);
      return;
    }
    if (live) track('generate_lead', { customer_type: type, brand });
    setStep(4);
  };

  const brandWord = brand && brand !== 'Other' ? brand : '';

  return (
    <div className="ew">
      {/* green progress bar — a quarter per answer, full when done */}
      <div className="ew-top">
        {step > 0 && step < STEPS
          ? <button type="button" className="ew-back" onClick={() => setStep(step - 1)} aria-label="Back">‹</button>
          : <span className="ew-back-space" />}
        <div className="ew-bar" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={STEPS} aria-valuenow={step}>
          <span className="ew-bar-fill" style={{ width: `${Math.max(6, (step / STEPS) * 100)}%` }} />
        </div>
        <span className="ew-back-space" />
      </div>

      {step === 0 && (
        <div className="ew-step" key="s0">
          <h3 className="ew-q">You are a…</h3>
          <div className="ew-types">
            {TYPES.map((t) => (
              <button key={t.key} type="button" className={'ew-type' + (type === t.key ? ' on' : '')} onClick={() => pickType(t.key)}>
                <span className="ew-type-ic">{t.icon}</span>
                <span className="ew-type-l">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="ew-step" key="s1">
          <h3 className="ew-q">What are you working on?</h3>
          {pickBrands ? (
            <>
              <p className="ew-hint">Pick a brand, or just describe your application.</p>
              <div className="ew-brands">
                {BRANDS.map((b) => (
                  <button key={b.key} type="button" className={'ew-brand' + (b.logo ? '' : ' ew-brand-wide') + (brand === b.key ? ' on' : '')} onClick={() => pickBrand(b.key)} aria-pressed={brand === b.key}>
                    {b.logo ? <img src={b.logo} alt={b.key} /> : <span className="ew-brand-other">Other</span>}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="ew-hint">Tell us a little about your application.</p>
              <div className="ew-picked">
                <span className="ew-brand on"><img src={BRANDS.find((b) => b.key === brand)?.logo} alt={brand} /></span>
                <button type="button" className="ew-change" onClick={() => setPickBrands(true)}>Change</button>
              </div>
            </>
          )}
          <input className="ew-input" value={need} onChange={(e) => setNeed(e.target.value)} maxLength={200}
            placeholder="e.g. Conveyor drive, 7.5 kW motor" aria-label="Your application or requirement" />
          <button type="button" className="ew-cta" disabled={!brand && !need.trim()} onClick={needDone}>Continue</button>
        </div>
      )}

      {step === 2 && (
        <form className="ew-step" key="s2" onSubmit={sendContact} noValidate>
          <h3 className="ew-q">Where can our automation engineer reach you?</h3>
          <p className="ew-hint">We’ll help you select the right {brandWord ? brandWord + ' ' : ''}product for your application.</p>
          {/* mobile AND email — both required; a tick shows each is valid */}
          <div className={'ew-phone' + (contactErr && !mOk ? ' err' : '') + (mOk ? ' ok' : '')}>
            <span className="ew-kind"><PhoneIcon /></span>
            <input type="tel" inputMode="tel" autoComplete="tel" value={mobile}
              onChange={(e) => { setMobile(e.target.value); if (contactErr) setContactErr(''); }}
              maxLength={20} placeholder="Mobile number" aria-label="Mobile number" autoFocus />
            {mOk && <span className="ew-ok" aria-hidden="true">✓</span>}
          </div>
          <div className={'ew-phone' + (contactErr && !eOk ? ' err' : '') + (eOk ? ' ok' : '')}>
            <span className="ew-kind mail"><MailIcon /></span>
            <input type="email" inputMode="email" autoComplete="email" value={email}
              onChange={(e) => { setEmail(e.target.value); if (contactErr) setContactErr(''); }}
              maxLength={254} placeholder="Email" aria-label="Email" />
            {eOk && <span className="ew-ok" aria-hidden="true">✓</span>}
          </div>
          {contactErr
            ? <p className="ew-err">{contactErr}</p>
            : <p className="ew-hint ew-hint-sm">We’ll WhatsApp, call or email you.</p>}
          <button type="submit" className="ew-cta" disabled={busy}>{busy ? 'Saving…' : 'Continue'}</button>
        </form>
      )}

      {step === 3 && (
        <form className="ew-step" key="s3" onSubmit={sendWho} noValidate>
          <h3 className="ew-q">Who should our engineer ask for?</h3>
          <p className="ew-hint">So we can prepare before we reach you.</p>
          <input className="ew-input" value={name} onChange={(e) => { setName(e.target.value); if (whoErr) setWhoErr(''); }} maxLength={120}
            placeholder="Your name" aria-label="Your name" autoComplete="name" autoFocus />
          <input className="ew-input" value={company} onChange={(e) => { setCompany(e.target.value); if (whoErr) setWhoErr(''); }} maxLength={160}
            placeholder="Company" aria-label="Company" autoComplete="organization" />
          {whoErr && <p className="ew-err">{whoErr}</p>}
          {/* Cloudflare Turnstile sits here, on the step that creates the lead — usually invisible;
              it shows a small box only when Cloudflare is unsure. */}
          {live && turnstileSiteKey && <div ref={tsRef} className="ew-ts" />}
          {captchaPreview && (
            <div className="ew-cf-wrap">
              <div className="ew-cf" aria-label="Preview of the Cloudflare check">
                <span className="ew-cf-box" />
                <span className="ew-cf-t">Verify you are human</span>
                <span className="ew-cf-brand">CLOUDFLARE<small>Privacy · Terms</small></span>
              </div>
              <p className="ew-cf-note">Preview: the Cloudflare check appears here only when it’s unsure — most visitors never see it.</p>
            </div>
          )}
          <button type="submit" className="ew-cta" disabled={busy}>{busy ? 'Sending…' : 'Talk to an engineer'}</button>
        </form>
      )}

      {step === 4 && (
        <div className="ew-step ew-done" key="s4">
          <div className="ew-tick" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M14 25l7 7 13-15"/></svg></div>
          <h3 className="ew-q">Thanks{name.trim() ? ', ' + name.trim().split(' ')[0] : ''}! Our automation engineer will reach you shortly.</h3>
          <p className="ew-hint">We’ll understand your application and suggest the right {brandWord ? brandWord + ' ' : ''}solution.</p>
        </div>
      )}

      {/* hidden honeypot — real people never see or fill it */}
      <input ref={hpRef} type="text" name="company_website" tabIndex={-1} autoComplete="off" className="ew-hp" aria-hidden="true" />
    </div>
  );
}
