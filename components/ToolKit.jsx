'use client';
// Shared layout for the free selection tools (/tools/*): compact header, a two-column
// workspace (inputs left, sticky result right), and help below (how it works, FAQ,
// guide and product links). Styles: app/tools/tools.css. Content: data/tool-info.js.

import Link from '@/components/SiteLink';
import { useEffect, useRef, useState } from 'react';
import CadBackdrop from '@/components/CadBackdrop';
import { enquiryPath } from '@/lib/routes';
import { track } from '@/lib/track';

export function ToolHero({ variant, tag, title, sub, chips = [] }) {
  return (
    <header className="tl-hero">
      <CadBackdrop variant={variant} align="right" />
      <div className="tl-hero-inner">
        <nav className="tl-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/tools/">Tools</Link><span>/</span><span aria-current="page">{title}</span>
        </nav>
        <div className="tl-tag">{tag}</div>
        <h1>{title}</h1>
        <p>{sub}</p>
        {chips.length > 0 && (
          <ul className="tl-chips">
            {chips.map((c) => <li key={c}>{c}</li>)}
          </ul>
        )}
      </div>
    </header>
  );
}

export function Step({ n, title, hint, children }) {
  return (
    <section className="tl-step">
      <div className="tl-step-head">
        <span className="tl-step-n">{n}</span>
        <div>
          <h2 className="tl-step-title">{title}</h2>
          {hint && <p className="tl-step-hint">{hint}</p>}
        </div>
      </div>
      <div className="tl-step-body">{children}</div>
    </section>
  );
}

// Labelled number box with its unit. `error` marks it invalid; `errorId` is the message's id.
export function NumField({ id, label, unit, error, errorId, ...input }) {
  return (
    <div className="tl-field">
      <label htmlFor={id}>{label}</label>
      <div className="tl-num">
        <input id={id} type="number" inputMode="decimal" step="any" min="0" aria-invalid={!!error} aria-describedby={error ? errorId : undefined} {...input} />
        <span>{unit}</span>
      </div>
    </div>
  );
}

// Result panel. `rows` = [[label, value, note?]], `enquiry` = { brand, product }.
export function ResultPanel({ eyebrow, headline, headlineSub, rows = [], note, enquiry, onDownload, empty, children }) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);
  const [cardSeen, setCardSeen] = useState(true);
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setCardSeen(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Which tool this is, from the address (/tools/cable-size/ -> cable-size). Never any typed values.
  const tool = () => (typeof window === 'undefined' ? '' : (window.location.pathname.match(/^\/tools\/([a-z0-9-]+)/) || [])[1] || '');
  // One tool_use per visit, the first time a result is shown.
  const used = useRef(false);
  useEffect(() => {
    if (empty || used.current) return;
    used.current = true;
    track('tool_use', { tool: tool() });
  }, [empty]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
    track('tool_share', { tool: tool() });
  };
  const [making, setMaking] = useState('');
  const downloadReport = async () => {
    if (making === 'busy') return;
    track('tool_download', { tool: tool() });
    setMaking('busy');
    try { await onDownload(); setMaking(''); } catch { setMaking('failed'); }
  };
  return (
    <aside className="tl-result" id="tl-result" aria-live="polite">
      {!empty && !cardSeen && (
        <a className="tl-peek" href="#tl-result">
          <span><small>{eyebrow}</small>{headline}</span>
          <b>View</b>
        </a>
      )}
      <div className="tl-result-card" ref={cardRef}>
        {empty ? (
          <div className="tl-empty">{empty}</div>
        ) : (
          <>
            <div className="tl-eyebrow">{eyebrow}</div>
            <div className="tl-headline">{headline}</div>
            {headlineSub && <div className="tl-headline-sub">{headlineSub}</div>}
            {rows.length > 0 && (
              <dl className="tl-rows">
                {rows.map(([l, v, n]) => (
                  <div className="tl-row" key={l}>
                    <dt>{l}</dt>
                    <dd>{v}{n && <small>{n}</small>}</dd>
                  </div>
                ))}
              </dl>
            )}
            {children}
            {note && <p className="tl-note">{note}</p>}
            <div className="tl-actions">
              {enquiry && (
                <a rel="nofollow" className="tl-btn tl-btn-primary" href={enquiryPath(enquiry.brand, (enquiry.product || '').slice(0, 80))}>
                  Send enquiry for this
                </a>
              )}
              <div className="tl-actions-2">
                {onDownload && <button type="button" className="tl-btn tl-btn-ghost" onClick={downloadReport} aria-busy={making === 'busy'}>{making === 'busy' ? 'Preparing PDF' : making === 'failed' ? 'Try again' : 'Download PDF report'}</button>}
                <button type="button" className="tl-btn tl-btn-ghost" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

export function FullTable({ title, open = false, children }) {
  return (
    <details className="tl-table" open={open}>
      <summary>{title}</summary>
      <div className="tl-table-scroll">{children}</div>
    </details>
  );
}

export function ToolInfo({ info }) {
  if (!info) return null;
  return (
    <section className="tl-info">
      <div className="tl-info-grid">
        <div>
          <h2>How the tool works</h2>
          <ol className="tl-how">
            {info.how.map((h) => <li key={h}>{h}</li>)}
          </ol>
          {info.formula && (
            <pre className="tl-formula">{info.formula.join('\n')}</pre>
          )}
          <div className="tl-links">
            {info.guides?.map((g) => (
              <Link key={g.href} href={g.href + '/'} className="tl-link-card">
                <span className="tl-link-k">Read the guide</span>
                <span className="tl-link-t">{g.label}</span>
              </Link>
            ))}
          </div>
          {info.products?.length > 0 && (
            <div className="tl-prod">
              <span className="tl-link-k">Products</span>
              <ul>
                {info.products.map((p) => <li key={p.href}><Link href={p.href + '/'}>{p.label}</Link></li>)}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h2>Questions engineers ask</h2>
          <div className="tl-faq">
            {info.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Keep tool inputs in the URL (?kw=7.5&duty=LD) so a selection can be shared or bookmarked.
// `read(params)` runs once on mount; `values` are written back with replaceState.
export function useUrlState(values, read) {
  const ready = useRef(false);
  useEffect(() => {
    read(new URLSearchParams(window.location.search));
    ready.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const key = JSON.stringify(values);
  useEffect(() => {
    if (!ready.current) return;
    const q = new URLSearchParams();
    Object.entries(values).forEach(([k, v]) => { if (v !== '' && v != null) q.set(k, String(v)); });
    const url = `${window.location.pathname}?${q.toString()}`;
    window.history.replaceState(null, '', url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
