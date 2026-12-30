'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from '@/components/SiteLink';
import { enquiryPath } from '@/lib/routes';

const FIRST = 12;
const uniq = (rows, n) => [...new Set(rows.map((r) => r[n]).filter(Boolean))].sort((a, b) => a - b);
const size = (r) => [r[2], r[3], r[4]].filter(Boolean).join(' x ');
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9.]/g, '');

// Every part number in a range, with search and size filters. Rows are [part number, description, height, width, depth, page address].
// All rows are in the page, so the list also reads without scripts.
export default function PartFinder({ families, brandSlug, brandName }) {
  const [fam, setFam] = useState('');
  const [text, setText] = useState('');
  const [dims, setDims] = useState(['', '', '']);
  const [all, setAll] = useState(false);

  // Links such as #sizes-mas open the list on that range.
  useEffect(() => {
    const read = () => {
      const f = families.find((x) => `#sizes-${x.id}` === window.location.hash);
      if (f) { setFam(f.id); setText(''); setDims(['', '', '']); setAll(false); }
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [families]);

  const rows = useMemo(() => families.flatMap((f) => f.rows.map((r) => ({ r, f: f.id, key: plain(`${r[0]} ${r[1]} ${size(r)}`) }))), [families]);
  const inFam = rows.filter((x) => !fam || x.f === fam);
  const sized = rows.filter((x) => x.r[4]).length > rows.length * 0.8;
  // "600 x 600" is one size, and it has to match from the start of a dimension.
  // The brand name is ignored, so "nVent MAS0606021R5" finds the part.
  const brandWords = brandName.toLowerCase().split(/\s+/).map(plain);
  const words = text.trim().replace(/(\d)\s*[x×*]\s*(?=\d)/gi, '$1x').split(/\s+/).map(plain).filter((w) => w && !brandWords.includes(w));
  const hit = (x, skip = -1) => (!fam || x.f === fam) && words.every((w) => (/^\d+x\d/.test(w) ? `x${plain(size(x.r))}`.includes(`x${w}`) : x.key.includes(w))) && dims.every((v, n) => n === skip || !v || x.r[n + 2] === Number(v));
  const count = rows.filter((x) => hit(x)).length;
  const first = count <= FIRST + 3 ? count : FIRST; // no button just to show the last few rows
  const filtered = Boolean(text || dims.some(Boolean));
  let shown = 0;

  return (
    <div className="pf">
      {families.length > 1 && (
        <div className="pf-tabs" role="group" aria-label="Range">
          <button type="button" aria-pressed={!fam} onClick={() => setFam('')}>All <span>{rows.length}</span></button>
          {families.map((f) => (
            <button key={f.id} type="button" aria-pressed={fam === f.id} onClick={() => { setFam(f.id); setDims(['', '', '']); setAll(false); }}>{f.name} <span>{f.rows.length}</span></button>
          ))}
        </div>
      )}
      <div className="pf-tools">
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={sized ? 'Part number or size, such as 600 x 600' : 'Part number or description'} aria-label="Search part numbers" />
        {sized && ['Height', 'Width', 'Depth'].map((name, n) => (
          <select key={name} aria-label={name} value={dims[n]} onChange={(e) => setDims(dims.map((v, k) => (k === n ? e.target.value : v)))}>
            <option value="">{name}</option>
            {uniq(inFam.filter((x) => hit(x, n)).map((x) => x.r), n + 2).map((v) => <option key={v} value={v}>{v} mm</option>)}
          </select>
        ))}
      </div>
      <div className="pf-status">
        <span aria-live="polite">{count} {count === 1 ? 'part number' : 'part numbers'}</span>
        {filtered && <button type="button" onClick={() => { setText(''); setDims(['', '', '']); }}>Clear filters</button>}
      </div>
      <ul className={rows.some((x) => size(x.r)) ? 'pf-list' : 'pf-list pf-plain'}>
        {rows.map((x) => {
          const on = hit(x) && (all || shown < first);
          if (on) shown += 1;
          const [mpn, label, , , , href] = x.r;
          return (
            <li key={mpn} hidden={!on}>
              {href ? <Link prefetch={false} className="pf-code" href={href}>{mpn}</Link> : <span className="pf-code">{mpn}</span>}
              <span className="pf-label">{label}</span>
              {size(x.r) && <span className="pf-size">{size(x.r)} mm</span>}
              {href
                ? <Link prefetch={false} className="ui-link" href={href} aria-label={`View ${mpn}`}>View</Link>
                : <Link prefetch={false} className="ui-link pf-ask" href={enquiryPath(brandSlug, `${brandName} ${mpn}`)} rel="nofollow" aria-label={`Enquire about ${mpn}`}>Enquire</Link>}
            </li>
          );
        })}
      </ul>
      {count === 0 && <p className="pf-none">No part number matches. Clear the filters, or send us what you need.</p>}
      {count > first && <button type="button" className="pf-more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${count}`}</button>}
    </div>
  );
}
