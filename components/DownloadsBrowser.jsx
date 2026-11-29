'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

// Download glyph (same control as the ERP's export button): an arrow inside a
// ring; on press a quarter of the ring spins round the arrow, then the ring
// closes and the arrow becomes a green tick. The ring is an HTML layer rotated
// with a CSS transform so the spin runs on the compositor.
const Glyph = ({ phase }) => (
  <span className={`dlg is-${phase}`} aria-hidden="true">
    <span className="dlg-ring" />
    <svg viewBox="0 0 20 20">
      <circle className="dlg-track" cx="10" cy="10" r="8.25" />
      <g className="dlg-arrow"><path d="M10 5.5v7.2" /><path d="M6.9 9.9L10 13l3.1-3.1" /></g>
      <path className="dlg-tick" d="M6.4 10.3l2.4 2.4 4.8-5" />
    </svg>
  </span>
);

// The browser takes over a static file download at once, so the ring spins
// briefly to acknowledge the press, then the tick confirms the download started.
function useDownloadPhase() {
  const [state, setState] = useState({ key: null, phase: 'idle' });
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const start = (key) => {
    if (state.phase !== 'idle') return; // one press = one file
    timers.current.forEach(clearTimeout);
    setState({ key, phase: 'busy' });
    timers.current = [
      setTimeout(() => setState({ key, phase: 'done' }), 700),
      setTimeout(() => setState({ key: null, phase: 'idle' }), 2300),
    ];
  };
  const phaseOf = (key) => (state.key === key ? state.phase : 'idle');
  return { start, phaseOf };
}

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// A catalogue cover drawn in the site's engineering-drawing style (static).
const CoverDrawing = () => (
  <svg className="dl-cover" viewBox="0 0 220 280" aria-hidden="true">
    <path className="dl-cover-sheet" d="M20 10 H160 L200 50 V270 H20 Z" />
    <path className="dl-cover-line" d="M160 10 V50 H200" />
    <rect className="dl-cover-fill" x="40" y="44" width="34" height="34" rx="8" />
    <path className="dl-cover-line" d="M40 98 H150 M40 112 H120" />
    {/* a tiny single-line diagram on the cover */}
    <path className="dl-cover-line" d="M110 140 V160 M70 160 H150 M80 160 V196 M110 160 V196 M140 160 V196" />
    <circle className="dl-cover-line" cx="80" cy="208" r="12" />
    <circle className="dl-cover-line" cx="110" cy="208" r="12" />
    <circle className="dl-cover-line" cx="140" cy="208" r="12" />
    <path className="dl-cover-line" d="M40 244 H180 M40 244 V252 M180 244 V252" />
  </svg>
);

// One-line helper shown under the tabs, per category.
const BLURBS = {
  Catalogues: 'Product brochures for each brand we represent, plus the complete combined catalogue.',
  'Price Lists': 'The latest manufacturer price lists. Prices are subject to change, GST extra.',
};

const BrandMark = ({ d }) =>
  d.logoSrc ? <img className="dl-logo" src={d.logoSrc} alt={d.brand} loading="lazy" decoding="async" /> : <span className="dl-logo-text">{d.brand}</span>;

export default function DownloadsBrowser({ items, categories }) {
  const [active, setActive] = useState(categories[0]);
  const [query, setQuery] = useState('');
  const dl = useDownloadPhase();

  const counts = useMemo(() => {
    const c = {};
    for (const cat of categories) c[cat] = items.filter((d) => d.category === cat).length;
    return c;
  }, [items, categories]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (d) =>
        d.category === active &&
        (!q || `${d.title} ${d.brand}`.toLowerCase().includes(q))
    );
  }, [items, active, query]);

  // The combined SSC catalogue is featured on top (when not searching); the rest
  // are listed in the register below.
  const featured = !query.trim() ? visible.find((d) => d.brand === 'SSC Control' && !d.comingSoon) : null;
  const rows = featured ? visible.filter((d) => d !== featured) : visible;

  return (
    <div className="dl-browser">
      <div className="dl-toolbar">
        <div className="dl-tabs" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`dl-tab${active === cat ? ' active' : ''}`}
              onClick={() => {
                setActive(cat);
                setQuery('');
              }}
            >
              {cat}
              <span className="dl-tab-count">{counts[cat]}</span>
            </button>
          ))}
        </div>
        <div className="dl-search">
          <SearchIcon />
          <input
            type="search"
            placeholder={`Search ${active.toLowerCase()}…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={`Search ${active}`}
          />
        </div>
      </div>
      <p className="dl-blurb">{BLURBS[active] || ''}</p>

      {featured && (
        <a className="dl-feature" href={featured.file} target="_blank" rel="noopener noreferrer" download onClick={() => dl.start(featured.file)}>
          <div className="dl-feature-body">
            <div className="dl-feature-label">{featured.brand}</div>
            <h2 className="dl-feature-title">{featured.title}</h2>
            <div className="dl-feature-meta">{featured.effective} &middot; {featured.type} &middot; {featured.size}</div>
            <span className={`ui-btn ui-btn-primary dl-feature-btn dlb-${dl.phaseOf(featured.file)}`}>
              <Glyph phase={dl.phaseOf(featured.file)} />
              Download
            </span>
          </div>
          <div className="dl-feature-art">
            <CoverDrawing />
          </div>
        </a>
      )}

      {rows.length === 0 && !featured ? (
        <p className="dl-empty">No {active.toLowerCase()} match “{query}”.</p>
      ) : rows.length > 0 ? (
        <div className="dl-register" role="table" aria-label={`${active}`}>
          <div className="dl-row dl-row-head" role="row">
            <span role="columnheader">Brand</span>
            <span role="columnheader">Document</span>
            <span role="columnheader">Edition</span>
            <span role="columnheader">Size</span>
            <span role="columnheader" className="dl-sr">Download</span>
          </div>
          {rows.map((d) => {
            const cells = (
              <>
                <span className="dl-cell-brand" role="cell"><BrandMark d={d} /></span>
                <span className="dl-cell-title" role="cell">
                  {d.title}
                  <span className="dl-cell-sub">{d.comingSoon ? 'Available soon' : <>{d.effective} &middot; {d.type} &middot; {d.size}</>}</span>
                </span>
                <span className="dl-cell-ed" role="cell">{d.comingSoon ? 'Available soon' : d.effective}</span>
                <span className="dl-cell-size" role="cell">{d.comingSoon ? '—' : `${d.type} · ${d.size}`}</span>
                <span className="dl-cell-act" role="cell">
                  {d.comingSoon ? (
                    <span className="dl-soon">Coming soon</span>
                  ) : (
                    <span className={`dl-get dlb-${dl.phaseOf(d.file)}`}><Glyph phase={dl.phaseOf(d.file)} />Download</span>
                  )}
                </span>
              </>
            );
            return d.comingSoon ? (
              <div className="dl-row dl-row-soon" role="row" key={d.title}>{cells}</div>
            ) : (
              <a className="dl-row" role="row" key={d.title} href={d.file} target="_blank" rel="noopener noreferrer" download onClick={() => dl.start(d.file)}>
                {cells}
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
