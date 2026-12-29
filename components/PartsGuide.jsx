import Link from '@/components/SiteLink';
import { grouped } from './part-groups';

// Everything on the selected machine or panel, sorted by the job it does. Every
// machine's list is in the page's HTML (for search engines, agents and screen
// readers); only the one showing in 3D is visible.
export default function PartsGuide({ items, selected, logos, onShow, noun }) {
  return Object.entries(items).filter(([, v]) => !v.hidden).map(([key, m]) => {
    const brands = [...new Set(m.parts.flatMap((p) => p.brand.split(' \u00b7 ')))].filter((b) => logos[b]);
    return (
      <section key={key} className="pg" hidden={key !== selected} aria-label={`Parts: ${m.label}`}>
        <header className="pg-head">
          <h3 className="pg-title">{m.label}</h3>
          <p className="pg-intro">{m.intro}</p>
          <ul className="pg-brands" aria-label="Brands">
            {brands.map((b) => <li key={b}><img src={logos[b]} alt={b} loading="lazy" decoding="async" /></li>)}
          </ul>
        </header>
        {grouped(m.parts).map((g) => (
          <div key={g.key} className="pg-group">
            <div className="pg-side">
              <h4 className="pg-group-title">{g.title}</h4>
              <p className="pg-note">{g.note}</p>
            </div>
            <ul className="pg-list">
              {g.parts.map((p) => (
                <li key={p.id}>
                  <details className="pg-item" name={`pg-${key}`}>
                    <summary>
                      <span className="pg-text">
                        <span className="pg-name">{p.name}</span>
                        <span className="pg-sub">{p.sub}</span>
                      </span>
                      <span className="pg-brand">{p.brand}</span>
                    </summary>
                    <div className="pg-more">
                      <p>{p.desc}</p>
                      <p className="pg-links">
                        {p.links.map((l) => <Link key={l.href + l.label} href={l.href} className="ui-link">{l.label}</Link>)}
                        {p.tool && <Link href={p.tool.href} className="ui-link">{p.tool.label}</Link>}
                        <button type="button" className="pg-show" onClick={() => onShow(p.id)}>Show on the {noun}</button>
                      </p>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    );
  });
}
