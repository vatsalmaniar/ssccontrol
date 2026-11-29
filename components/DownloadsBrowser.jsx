'use client';

import { useMemo, useState } from 'react';

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </svg>
);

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
        <a className="dl-feature" href={featured.file} target="_blank" rel="noopener noreferrer" download>
          <div className="dl-feature-body">
            <div className="dl-feature-label">{featured.brand}</div>
            <h2 className="dl-feature-title">{featured.title}</h2>
            <div className="dl-feature-meta">{featured.effective} &middot; {featured.type} &middot; {featured.size}</div>
            <span className="ui-btn ui-btn-primary dl-feature-btn">
              <DownloadIcon />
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
                    <span className="dl-get"><DownloadIcon />Download</span>
                  )}
                </span>
              </>
            );
            return d.comingSoon ? (
              <div className="dl-row dl-row-soon" role="row" key={d.title}>{cells}</div>
            ) : (
              <a className="dl-row" role="row" key={d.title} href={d.file} target="_blank" rel="noopener noreferrer" download>
                {cells}
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
