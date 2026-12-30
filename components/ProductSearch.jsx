'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from '@/components/SiteLink';
import { enquiryPath } from '@/lib/routes';
import { prepare, search } from '@/lib/productSearch';
import { track } from '@/lib/track';
import './product-search.css';

let loading; // the list is downloaded once per visit, when the search is first opened
const load = () => {
  loading ||= fetch('/product-search.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(prepare);
  loading.catch(() => { loading = undefined; });
  return loading;
};

const Icon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" />
  </svg>
);

// The full match: photo, main ratings and links, without leaving the search.
function Match({ ix, hit, go }) {
  const item = hit.item >= 0 ? ix.items[hit.item] : null;
  const T = ix.texts;
  const brand = ix.brands.find(([, label]) => label === hit.brand);
  const enquire = enquiryPath(brand[0], `${hit.brand} ${hit.code}`);
  return (
    <section className="ps-match" aria-label="Matching part">
      {item && item[6] > 0 && <img src={T[item[6]]} alt="" width={132} height={132} />}
      <div className="ps-match-body">
        <p className="ps-kicker">{hit.brand} · {hit.range}</p>
        <h3>{hit.code}</h3>
        <p className="ps-sum">{hit.label || T[item?.[3]]}</p>
        {item && item[5].length > 0 && (
          <dl>{item[5].map(([k, v]) => <div key={k}><dt>{T[k]}</dt><dd>{T[v]}</dd></div>)}</dl>
        )}
        <div className="ps-actions">
          <Link className="ui-btn ui-btn-primary" href={hit.href} onClick={() => go(hit)}>{item ? 'See all details' : 'See it in the range'}</Link>
          {item && item[7] > 0 && <a className="ui-link" href={T[item[7]]} target="_blank" rel="noopener noreferrer">Datasheet (PDF)</a>}
          <Link className="ui-link" href={enquire} rel="nofollow" onClick={() => go(null)}>Enquire</Link>
        </div>
      </div>
    </section>
  );
}

export default function ProductSearch({ onOpen }) {
  const [open, setOpen] = useState(false);
  const [ix, setIx] = useState(null);
  const [failed, setFailed] = useState(false);
  const [text, setText] = useState('');
  const [all, setAll] = useState(false);
  const box = useRef(null);
  const enterPending = useRef(false);
  const router = useRouter();
  const pathname = usePathname();

  const get = () => { setFailed(false); load().then(setIx, () => setFailed(true)); };
  const show = () => { onOpen?.(); setOpen(true); get(); };
  const close = () => setOpen(false);

  useEffect(() => {
    const d = box.current;
    if (open && !d.open) { d.showModal(); d.querySelector('input').select(); }
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle('ps-lock', open);
    return () => document.documentElement.classList.remove('ps-lock');
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);
  // "/" opens the search, unless the visitor is typing somewhere.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.('input,textarea,select,[contenteditable="true"],dialog')) return;
      e.preventDefault();
      show();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const found = useMemo(() => (ix ? search(ix, text, all ? 60 : 8) : null), [ix, text, all]);
  const asked = text.replace(/[^a-z0-9]/gi, '').length > 1;
  const nothing = found && asked && !found.exact && !found.codes.length && !found.ranges.length;
  // A search that finds nothing: counted once the visitor stops typing for 1.5 s, once per
  // search text, without the text itself (it may hold a name or number).
  const missed = useRef('');
  useEffect(() => {
    if (!nothing) return undefined;
    const q = text.trim().toLowerCase();
    if (q === missed.current) return undefined;
    const t = setTimeout(() => { missed.current = q; track('product_search', { found: 'no', length: q.length }); }, 1500);
    return () => clearTimeout(t);
  }, [nothing, text]);

  const go = (hit) => {
    if (hit) track('product_search', { found: 'yes', product: hit.code, brand: hit.brand }); // the part opened, never the typed text
    close();
  };
  const openFirst = (r) => {
    const hit = r.exact || r.codes[0];
    const href = hit?.href || r.ranges[0]?.href;
    if (href) { go(hit); router.push(href); }
  };
  // A barcode scanner types the code and presses Enter at once, sometimes before the list has arrived.
  const onSubmit = (e) => {
    e.preventDefault();
    if (!ix) { enterPending.current = true; return; }
    openFirst(search(ix, text));
  };
  useEffect(() => {
    if (ix && enterPending.current) { enterPending.current = false; openFirst(search(ix, text)); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ix]);
  const onKeys = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; } // otherwise the first press only clears the text
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const stops = [...box.current.querySelectorAll('input,.ps-body a')];
    const next = stops[stops.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)];
    if (next) { e.preventDefault(); next.focus(); }
  };

  return (
    <>
      <button type="button" className="ps-open" aria-label="Search products" aria-haspopup="dialog" onClick={show}><Icon /></button>
      <dialog ref={box} className="ps" aria-label="Search products" onClose={close} onKeyDown={onKeys} onClick={(e) => { if (e.target === box.current) close(); }}>
        <div className="ps-panel">
          <form role="search" className="ps-bar" onSubmit={onSubmit}>
            <Icon size={20} />
            <input type="search" value={text} onChange={(e) => { setText(e.target.value); setAll(false); enterPending.current = false; }} placeholder="Part number or product" aria-label="Part number or product" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="search" maxLength={80} />
            <button type="button" className="ps-close" onClick={close}>Close</button>
          </form>
          <div className="ps-body">
            <p className="ps-status" role="status">
              {failed ? 'The product list did not load.' : !ix ? 'Loading the product list' : !asked ? `Search ${ix.codes.length.toLocaleString('en-IN')} part numbers, or a product such as contactor or panel AC.` : !found.total ? '' : `${found.total.toLocaleString('en-IN')} ${found.total === 1 ? 'part number' : 'part numbers'} found`}
              {failed && <> <button type="button" className="ps-more" onClick={get}>Try again</button></>}
            </p>
            {found?.exact && <Match ix={ix} hit={found.exact} go={go} />}
            {found?.ranges.length > 0 && !found.exact && (
              <ul className="ps-ranges">
                {found.ranges.map((r) => <li key={r.href}><Link href={r.href} onClick={() => go(null)}>{r.title}<span>{r.sub}</span></Link></li>)}
              </ul>
            )}
            {found?.codes.length > 0 && (
              <>
                {found.exact && <h4 className="ps-head">Similar part numbers</h4>}
                <ul className="ps-list">
                  {found.codes.map((c) => (
                    <li key={`${c.brand}/${c.code}/${c.href}`}>
                      <Link href={c.href} onClick={() => go(c)}>
                        <span className="ps-code">{c.code}</span><span className="ps-brand">{c.brand}</span><span className="ps-label">{c.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {!all && found.total > found.codes.length + (found.exact ? 1 : 0) && <button type="button" className="ps-more" onClick={() => setAll(true)}>Show more</button>}
                {all && found.total > 61 && <p className="ps-note">Showing the closest 60. Type more of the part number to narrow it down.</p>}
              </>
            )}
            {nothing && (
              <div className="ps-none">
                <h3>No match for “{text.trim()}”</h3>
                <p>We supply many more parts than the site lists. Send us the part number and our engineers will check it.</p>
                <Link className="ui-btn ui-btn-primary" href={enquiryPath('', text.trim())} rel="nofollow" data-track-product="no" onClick={() => go(null)}>Send this part number</Link>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
