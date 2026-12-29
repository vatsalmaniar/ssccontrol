import Link from '@/components/SiteLink';
import './product.css';
import { ROUTES, enquiryPath } from '@/lib/routes';
import CadBackdrop from '@/components/CadBackdrop';
import { COMPANY } from '@/data/site';
import { PRODUCT_PAGES } from '@/data/products';
import { productFaqs, productGuides } from '@/data/product-faqs';

const WA = (COMPANY.phoneHref || '').replace(/[^0-9]/g, '');
export const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

const CHECK = (
  <svg className="pd-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// "Label: value" features become a comparison table. Columns are the labels most models share.
const SPEC = /^([A-Z][^:]{1,22}): (.+)$/;
export function specTable(series) {
  if (series.length < 2) return null;
  const rows = series.map((s) => ({
    name: s.name,
    specs: Object.fromEntries(s.features.map((f) => SPEC.exec(f)).filter(Boolean).map((m) => [m[1], m[2]])),
  }));
  const count = new Map();
  rows.forEach((r) => Object.keys(r.specs).forEach((k) => count.set(k, (count.get(k) || 0) + 1)));
  const cols = [...count].filter(([, n]) => n >= Math.max(2, rows.length * 0.6)).map(([k]) => k).slice(0, 6);
  return cols.length >= 2 ? { cols, rows } : null;
}

// The next products of the same brand, wrapping round, so every page is linked from several others.
export function relatedProducts(product) {
  const all = Object.values(PRODUCT_PAGES).filter((p) => p.brandSlug === product.brandSlug);
  const i = all.findIndex((p) => p.slug === product.slug);
  return [...all.slice(i + 1), ...all.slice(0, i)].slice(0, 6);
}

export default function ProductDetail({ product, brand }) {
  const accent = brand.accent;
  const table = specTable(product.series);
  const faqs = productFaqs(product.brandSlug, product.slug);
  const guides = productGuides(product.brandSlug, product.slug);
  const related = relatedProducts(product);
  return (
    <main className="page-product" style={{ '--brand': accent }}>

      {/* HERO */}
      <div className="pd-hero">
        <CadBackdrop variant="grid" align="right" />
        <div className="pd-hero-inner">
          <div className="pd-hero-left">
            <div className="pd-breadcrumb">
              <Link href={ROUTES.home}>Home</Link><span>/</span>
              <Link href={ROUTES.partners}>Partners</Link><span>/</span>
              <Link href={ROUTES.brand(brand.slug)}>{brand.name}</Link><span>/</span>
              <span className="pd-bc-current">{product.category}</span>
            </div>
            <div className="pd-tag">{brand.name}</div>
            <h1>{product.title} <em>{product.titleEm}</em></h1>
            <div className="pd-tagline">{product.tagline}</div>
            <p className="pd-intro">{product.intro}</p>
            <div className="pd-hero-actions">
              <Link href={enquiryPath(brand.slug, `${brand.name} ${product.category}`)} rel="nofollow" className="pd-btn-primary">Enquire Now</Link>
              <Link href={ROUTES.brand(brand.slug)} className="pd-btn-ghost">All {brand.name} Products</Link>
            </div>
          </div>
          {product.heroImage && (
            <div className="pd-hero-right">
              <div className="pd-hero-photo">
                <img src={product.heroImage} alt={`${brand.name} ${product.category}`} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SERIES LINEUP */}
      <div className="pd-series-section">
        <div className="pd-inner">
          <div className="pd-label">{product.seriesLabel}</div>
          <div className="pd-title">{product.seriesTitle}</div>
          <div className="pd-series-grid">
            {product.series.map((s) => (
              <div className="pd-series-card" key={s.name}>
                {/* no photo yet: show the brand logo so the card is never empty */}
                {(s.image || brand.logo) && (
                  <div className={`pd-series-photo${s.image ? '' : ' pd-photo-logo'}`}>
                    <img src={s.image || brand.logo} alt={s.image ? `${brand.name} ${s.name}` : `${brand.name} logo`} loading="lazy" decoding="async" />
                  </div>
                )}
                <div className="pd-series-body">
                  <div className="pd-series-tag">{s.tag}</div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                  <ul className="pd-feats">
                    {s.features.map((f) => (
                      <li key={f}>{CHECK}{f}</li>
                    ))}
                  </ul>
                  <Link href={enquiryPath(brand.slug, `${brand.name} ${s.name}`)} rel="nofollow" className="pd-series-enq">
                    Enquire about {s.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COMPARISON */}
      {table && (
        <section className="pd-more">
          <div className="pd-inner">
            <h2 className="pd-h2">Compare {brand.name} models</h2>
            <div className="pd-table-wrap" tabIndex={0} role="region" aria-label={`${brand.name} ${product.category} comparison`}>
              <table className="pd-table">
                <thead><tr><th scope="col">Model</th>{table.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
                <tbody>
                  {table.rows.map((r) => (
                    <tr key={r.name}><th scope="row">{r.name}</th>{table.cols.map((c) => <td key={c}>{r.specs[c] || 'Ask us'}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* HIGHLIGHTS */}
      {product.highlights && (
        <div className="pd-highlights">
          <div className="pd-inner">
            <div className="pd-hl-grid">
              {product.highlights.map((h) => (
                <div className="pd-hl" key={h.title}>
                  <div className="pd-hl-title">{h.title}</div>
                  <div className="pd-hl-text">{h.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QUESTIONS */}
      {faqs.length > 0 && (
        <section className="pd-more">
          <div className="pd-inner pd-qa">
            <h2 className="pd-h2">Questions our engineers get asked</h2>
            <div className="pd-faq">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED */}
      <section className="pd-more pd-related">
        <div className="pd-inner">
          <h2 className="pd-h2">More from {brand.name}</h2>
          <div className="pd-links">
            {guides.map((g) => <Link key={g.href} href={g.href} className="pd-link pd-link-guide">{g.label}</Link>)}
            {related.map((p) => <Link key={p.slug} href={`/partners/${p.brandSlug}/${p.slug}`} className="pd-link">{brand.name} {p.category}</Link>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="pd-cta-section">
        <CadBackdrop variant="rung" grid={false} />
        <div className="pd-cta-inner">
          <h2>{product.ctaTitle}</h2>
          <p>{product.ctaText}</p>
          <div className="pd-cta-btns">
            <Link href={enquiryPath(brand.slug, `${brand.name} ${product.category}`)} rel="nofollow" className="pd-btn-white">Enquire Now</Link>
            {WA && (
              <a href={waLink(`Hi SSC Control, I need price and availability for ${brand.name} ${product.category}.`)} className="pd-btn-ow" target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            )}
          </div>
        </div>
      </div>

    </main>
  );
}
