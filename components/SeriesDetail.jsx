import Link from '@/components/SiteLink';
import './product.css';
import './item.css';
import './series.css';
import { ROUTES, enquiryPath } from '@/lib/routes';
import CadBackdrop from '@/components/CadBackdrop';
import PartFinder from '@/components/PartFinder';
import { specTable, relatedProducts, waLink } from '@/components/ProductDetail';
import { productFaqs, productGuides } from '@/data/product-faqs';
import { codesOnPage } from '@/data/items';

// The range a product tile belongs to: "NCS HT Single Door" is NCS HT, "ASR Single Door" starts with ASR 304L.
const familyOf = (name, families) =>
  [...families].sort((a, b) => b.name.length - a.name.length).find((f) => name.startsWith(`${f.name} `) || name === f.name)
  || families.find((f) => f.name.startsWith(`${name.split(' ')[0]} `));

// Series page for ranges with a full part number list: the ranges first, then a size finder.
export default function SeriesDetail({ product, brand }) {
  const families = codesOnPage(product.brandSlug, product.slug);
  const total = families.reduce((n, f) => n + f.rows.length, 0);
  const sized = families.flatMap((f) => f.rows).filter((r) => r[4]).length > total * 0.8;
  // With one or two ranges the tiles already sit side by side, so a table would only repeat them.
  const table = product.series.length > 2 ? specTable(product.series) : null;
  const faqs = productFaqs(product.brandSlug, product.slug);
  const guides = productGuides(product.brandSlug, product.slug);
  const enquire = enquiryPath(brand.slug, `${brand.name} ${product.category}`);
  const many = product.series.length > 6;
  const cols = many ? 'sr-many' : product.series.length > 4 || product.series.length === 3 ? 'sr-three' : product.series.length === 1 ? 'sr-one' : 'sr-two';

  return (
    <main className="page-product page-item page-series" style={{ '--brand': brand.accent }}>
      <header className="sr-head">
        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
          <Link href={ROUTES.home}>Home</Link><span>/</span>
          <Link href={ROUTES.partners}>Partners</Link><span>/</span>
          <Link href={ROUTES.brand(brand.slug)}>{brand.name}</Link><span>/</span>
          <span className="pd-bc-current">{product.category}</span>
        </nav>
        <img className="it-logo" src={brand.logo} alt={brand.name} />
        <div className="sr-head-row">
          <h1>{product.title} <em>{product.titleEm}</em></h1>
          <div>
            <p className="sr-tagline">{product.tagline}</p>
            <p className="sr-intro">{product.intro}</p>
            <div className="pd-hero-actions">
              <a href="#part-numbers" className="pd-btn-primary">Find a part number</a>
              <Link href={enquire} rel="nofollow" className="pd-btn-ghost">Enquire</Link>
            </div>
          </div>
        </div>
      </header>

      <section className="sr-ranges" aria-label={product.seriesTitle}>
        <div className={`pd-inner sr-grid ${cols}`}>
          {product.series.map((s) => {
            // `family` names the part number list of a tile; false means the tile has no list of its own. `item` is the page of a single part.
            const f = s.family === undefined ? familyOf(s.name, families) : families.find((x) => x.name === s.family);
            const src = s.image || brand.logo;
            return (
              <article className="sr-tile" key={s.name}>
                <div className={`sr-photo${s.image ? (/\/parts\/(mas|mad|asr|stb)\./.test(s.image) ? ' is-scene' : '') : ' is-logo'}`}>
                  <img src={src} alt={s.image ? `${brand.name} ${s.name}` : `${brand.name} logo`} loading="lazy" decoding="async" />
                </div>
                <div className="sr-body">
                  <p className="sr-tag">{s.tag}</p>
                  <h2>{s.name}</h2>
                  <p className="sr-desc">{s.desc}</p>
                  {s.features.length > 0 && (
                    <ul>
                      {s.features.map((x) => {
                        const m = /^([A-Z][^:]{1,22}): (.+)$/.exec(x);
                        return <li key={x}>{m ? <><span>{m[1]}</span>{m[2]}</> : x}</li>;
                      })}
                    </ul>
                  )}
                  <div className="sr-links">
                    {s.item && <Link className="ui-link" href={`/partners/${brand.slug}/${s.item}`} aria-label={`View details of ${s.name}`}>View details</Link>}
                    {f && <a className="ui-link" href={`#sizes-${f.id}`}>See {f.rows.length} {f.name} {f.rows.length === 1 ? 'part number' : 'part numbers'}</a>}
                    <Link className="ui-link" href={enquiryPath(brand.slug, `${brand.name} ${s.name}`)} rel="nofollow" aria-label={`Enquire about ${s.name}`}>Enquire</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="it-section it-grey sr-finder" id="part-numbers">
        {families.map((f) => <span key={f.id} id={`sizes-${f.id}`} className="sr-anchor" />)}
        <div className="pd-inner">
          <h2 className="it-h2">Find your part number</h2>
          <p className="sr-sub">{total === 1 ? 'One part number' : `${total} part numbers`} from the {brand.name} range.{sized ? ' Sizes are height x width x depth.' : ''}{product.finderNote ? ` ${product.finderNote}` : ''}</p>
          <PartFinder families={families} brandSlug={brand.slug} brandName={brand.name} />
        </div>
      </section>

      {table && (
        <section className="it-section">
          <div className="pd-inner">
            <h2 className="it-h2">Compare the ranges</h2>
            <div className="pd-table-wrap" tabIndex={0} role="region" aria-label={`${brand.name} ${product.category} comparison`}>
              <table className="pd-table">
                <thead><tr><th scope="col">Range</th>{table.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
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

      {product.highlights && (
        <section className={`it-section${table ? ' it-tight' : ''}`}>
          <div className="pd-inner">
            <h2 className="it-h2">Why SSC Control</h2>
            <div className="sr-why">
              {product.highlights.map((h) => <div key={h.title}><h3>{h.title}</h3><p>{h.text}</p></div>)}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="it-section it-tight">
          <div className="pd-inner pd-qa">
            <h2 className="it-h2">Questions our engineers get asked</h2>
            <div className="pd-faq">
              {faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </div>
        </section>
      )}

      <section className="it-section it-tight">
        <div className="pd-inner">
          <h2 className="it-h2">More from {brand.name}</h2>
          <div className="pd-links">
            {guides.map((g) => <Link key={g.href} href={g.href} className="pd-link pd-link-guide">{g.label}</Link>)}
            {relatedProducts(product).map((p) => <Link key={p.slug} href={`/partners/${p.brandSlug}/${p.slug}`} className="pd-link">{brand.name} {p.category}</Link>)}
          </div>
        </div>
      </section>

      <div className="pd-cta-section it-cta">
        <CadBackdrop variant="rung" grid={false} />
        <div className="pd-cta-inner">
          <h2>{product.ctaTitle}</h2>
          <p>{product.ctaText}</p>
          <div className="pd-cta-btns">
            <Link href={enquire} rel="nofollow" className="pd-btn-white">Enquire now</Link>
            <a href={waLink(`Hi SSC Control, I have a question about ${brand.name} ${product.category}.`)} className="pd-btn-ow" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
      </div>
    </main>
  );
}
