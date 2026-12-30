import Link from '@/components/SiteLink';
import './product.css';
import './item.css';
import { ROUTES, enquiryPath } from '@/lib/routes';
import CadBackdrop from '@/components/CadBackdrop';
import ItemGallery from '@/components/ItemGallery';
import ItemDrawing from '@/components/ItemDrawing';
import { COMPANY } from '@/data/site';
import { PRODUCT_PAGES } from '@/data/products';
import { productGuides } from '@/data/product-faqs';
import { itemByMpn, itemChoices, itemModels, itemSiblings, itemPath, itemSize, itemType, itemVersions, nearbyItems, wallHeat } from '@/data/items';
import { itemIntro, itemSpecGroups, itemFacts, itemNotes } from '@/lib/items';

const WA = (COMPANY.phoneHref || '').replace(/[^0-9]/g, '');

// One product: picture, key facts and the choice of size or model first, then part codes, ratings, notes, accessories and a comparison.
export default function ItemDetail({ item, brand }) {
  const { range } = item;
  const parent = PRODUCT_PAGES[`${item.brandSlug}/${item.page}`];
  const parentHref = `/partners/${item.brandSlug}/${item.page}`;
  const photo = item.photo || range.photo;
  const full = `${brand.name} ${item.mpn}`;
  const enquire = enquiryPath(brand.slug, full);
  const notes = itemNotes(item, wallHeat(item));
  const nearby = nearbyItems(item);
  const sizes = [...nearby, item].sort((a, b) => a.h - b.h || a.w - b.w || a.d - b.d);
  const choices = [...nearbyItems(item, 5), item].sort((a, b) => a.h - b.h || a.w - b.w || a.d - b.d);
  // Models of the same range, for ranges that are compared by model and not by size.
  const models = itemModels(item);
  const at = Math.max(0, Math.min(models.indexOf(item) - 3, models.length - 9));
  const picks = item.options ? [] : models.length > 9 ? models.slice(at, at + 9) : models;
  const choose = itemChoices(item);
  const versions = itemVersions(item);
  const codes = item.codes;
  const guides = productGuides(item.brandSlug, item.page);
  const showPlate = nearby.some((n) => n.plateH);
  const showWeight = nearby.some((n) => n.weight);
  const accessories = item.accessories || [];
  // Accessories have no size list, so they link to each other here.
  const siblings = item.h ? [] : itemSiblings(item);
  const accTitle = item.h ? 'Accessories' : 'Goes with';
  const notesTitle = range.notesTitle ? range.notesTitle : item.h ? 'Planning your panel' : models.length ? `Selecting ${item.mpn}` : `Using ${item.mpn}`;
  const notesTab = item.h ? 'Planning' : models.length ? 'Selection' : 'How to use it';
  const hasAccessoryPage = PRODUCT_PAGES[`${item.brandSlug}/panel-accessories`] && item.page !== 'panel-accessories';

  const views = [
    { label: 'Photo', src: photo, alt: `${brand.name} ${item.h ? range.name : item.mpn} ${itemType(item).toLowerCase()}`, caption: item.h ? `${range.name} range photo. Proportions vary with size.` : item.photoNote || (brand.name.startsWith('nVent') ? 'Manufacturer photo, shown fitted to an enclosure.' : 'Manufacturer photo.') },
    ...(item.h ? [{ label: 'Dimensions', node: <ItemDrawing item={item} />, caption: `${item.mpn} outline, drawn to scale.${item.plateH ? ' The dashed line is the mounting plate.' : ''}` }] : []),
    ...(item.box ? [{ label: 'Dimensions', node: <ItemDrawing item={{ ...item.box, mpn: item.mpn }} />, caption: `${item.box.note} Drawn to scale.` }] : []),
  ];

  return (
    <main className="page-product page-item" style={{ '--brand': brand.accent }}>
      <div className="it-top">
        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
          <Link href={ROUTES.home}>Home</Link><span>/</span>
          <Link href={ROUTES.partners}>Partners</Link><span>/</span>
          <Link href={ROUTES.brand(brand.slug)}>{brand.name}</Link><span>/</span>
          <Link href={parentHref}>{parent.category}</Link><span>/</span>
          <span className="pd-bc-current">{item.mpn}</span>
        </nav>

        <div className="it-buy">
          <ItemGallery key={item.slug} views={views} />

          <div className="it-info">
            {/* The logo is inside the heading so its alt text makes the heading read "brand + part number". */}
            <h1 className={item.mpn.length > 14 ? 'is-long' : undefined}><img className="it-logo" src={brand.logo} alt={`${brand.name} `} />{item.mpn}</h1>
            <p className="it-type">{brand.name} {itemType(item)}{range.abbr ? ` (${range.abbr})` : ''}</p>
            <p className="it-intro">{itemIntro(item)}</p>

            <dl className="it-facts">
              {itemFacts(item).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>

            {versions.length > 1 && (
              <div className="it-choose">
                <div className="it-choose-head"><h2>{range.versions}</h2></div>
                <ul className="is-wide">
                  {versions.map((i) => (
                    <li key={i.slug}>
                      {i.slug === item.slug
                        ? <span className="it-size is-on" aria-current="page">{i.version}</span>
                        : <Link prefetch={false} className="it-size" href={itemPath(i)} aria-label={`${i.version}, ${i.mpn}`}>{i.version}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {nearby.length > 0 && (
              <div className="it-choose">
                <div className="it-choose-head">
                  <h2>Size <span>H x W x D, mm</span></h2>
                  <Link href={`${parentHref}#part-numbers`}>All sizes</Link>
                </div>
                <ul>
                  {choices.map((i) => (
                    <li key={i.slug}>
                      {i.slug === item.slug
                        ? <span className="it-size is-on" aria-current="page">{i.h} x {i.w} x {i.d}</span>
                        : <Link className="it-size" href={itemPath(i)} aria-label={`${i.mpn}, ${itemSize(i)}`}>{i.h} x {i.w} x {i.d}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {choose.map((c) => (
              <div className={`it-choose${c.values.some((v) => v.value.length > 14) ? ' is-long' : ''}`} key={c.label}>
                <div className="it-choose-head"><h2>{c.label}</h2></div>
                <ul className={c.values.length > 9 ? 'is-many' : undefined}>
                  {c.values.map((v) => (
                    <li key={v.value}>
                      {v.on
                        ? <span className="it-size is-on" aria-current="page">{v.value}</span>
                        : <Link prefetch={false} className="it-size" href={itemPath(v.item)} aria-label={`${v.value}, ${v.item.mpn}`}>{v.value}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {picks.length > 1 && (
              <div className={`it-choose${picks.some((i) => String(i.pick).length > 18) ? ' is-long' : ''}`}>
                <div className="it-choose-head">
                  <h2>{range.choose} {range.chooseNote && <span>{range.chooseNote}</span>}</h2>
                  {models.length > picks.length && <a href="#models">All {models.length} models</a>}
                </div>
                <ul>
                  {picks.map((i) => (
                    <li key={i.slug}>
                      {i.slug === item.slug
                        ? <span className="it-size is-on" aria-current="page">{i.pick}</span>
                        : <Link className="it-size" href={itemPath(i)} aria-label={i.pick === i.mpn ? undefined : `${i.pick}, ${i.mpn}`}>{i.pick}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="it-actions">
              <Link href={enquire} rel="nofollow" className="pd-btn-primary">Enquire about {item.mpn}</Link>
              {WA && <a href={`https://wa.me/${WA}?text=${encodeURIComponent(`Hi SSC Control, I have a question about ${full}.`)}`} className="pd-btn-ghost" target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
            </div>

            <ul className="it-assure">
              <li>Available from SSC Control, authorised {brand.name} channel partner and distributor in Ahmedabad and Vadodara, supplying across India</li>
              <li>Genuine {brand.name}, with manufacturer warranty</li>
              <li>Selection help from our engineers</li>
              {item.datasheet && <li><a href={item.datasheet} target="_blank" rel="noopener noreferrer">Manufacturer datasheet{item.datasheetFor ? ` for ${item.datasheetFor}` : ''} (PDF)</a></li>}
              {item.manual && <li><a href={item.manual} target="_blank" rel="noopener noreferrer">Manufacturer operating instructions (PDF)</a></li>}
              {/* For a product with no datasheet of its own: the official catalogue, opened at its page. */}
              {item.catalogue && <li><a href={item.catalogue.href} target="_blank" rel="noopener noreferrer">Technical data in the {brand.name} catalogue, PDF page {item.catalogue.page} ({item.catalogue.size})</a></li>}
            </ul>
          </div>
        </div>
      </div>

      <div className="it-bar">
        <div className="it-bar-inner">
          <span className="it-bar-name">{item.mpn}</span>
          <nav aria-label="On this page">
            {codes && <a href="#part-codes">Part codes</a>}
            <a href="#specifications">Specifications</a>
            {notes.length > 0 && <a href="#planning">{notesTab}</a>}
            {accessories.length > 0 && <a href="#accessories">{accTitle}</a>}
            {nearby.length > 0 && <a href="#sizes">Compare sizes</a>}
            {models.length > 1 && <a href="#models">Compare</a>}
          </nav>
          <Link href={enquire} rel="nofollow" className="pd-btn-primary">Enquire</Link>
        </div>
      </div>

      {codes && (
        <section className="it-section" id="part-codes">
          <div className="pd-inner">
            <h2 className="it-h2 it-h2-sub">{item.mpn} part codes</h2>
            <p className="it-sub">{range.codesIntro ? range.codesIntro : codes.rows.length === 1 ? 'One part code.' : `${codes.rows.length} part codes share the ratings on this page.`}{range.codeNote && codes.rows.length > 1 ? ` ${range.codeNote}` : ''}</p>
            <div className="pd-table-wrap it-codes" tabIndex={0} role="region" aria-label={`${item.mpn} part codes`}>
              <table className="pd-table it-table">
                <thead><tr><th scope="col">Part code</th>{codes.cols.map((c) => <th scope="col" key={c}>{c}</th>)}<th scope="col"><span className="it-vh">Enquire</span></th></tr></thead>
                <tbody>
                  {codes.rows.map(([code, ...cells]) => (
                    <tr key={code}>
                      <th scope="row">{code}</th>
                      {cells.map((v, n) => <td key={codes.cols[n]}>{v}</td>)}
                      <td><Link prefetch={false} href={enquiryPath(brand.slug, `${brand.name} ${code}`)} rel="nofollow" aria-label={`Enquire about ${code}`}>Enquire</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className={`it-section${codes ? ' it-tight' : ''}`} id="specifications">
        <div className="pd-inner">
          <h2 className="it-h2">Specifications</h2>
          {itemSpecGroups(item, brand).map(([name, rows]) => (
            <div className="it-group-row" key={name}>
              <h3>{name}</h3>
              <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>

      {notes.length > 0 && (
        <section className="it-section it-grey" id="planning">
          <div className="pd-inner">
            <h2 className="it-h2">{notesTitle}</h2>
            <div className="it-notes">
              {notes.map((n) => (
                <div className="it-note" key={n.title}>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  {n.link && <Link className="ui-link" href={n.link.href}>{n.link.label}</Link>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {accessories.length > 0 && (
        <section className="it-section" id="accessories">
          <div className="pd-inner">
            <h2 className="it-h2">{accTitle} {item.h ? 'for ' : ''}{item.mpn}</h2>
            <ul className="it-acc">
              {accessories.map((a) => {
                const page = itemByMpn(item.brandSlug, a.mpn);
                return (
                  <li key={a.mpn}>
                    <h3>{a.mpn}</h3>
                    <p>{a.name}</p>
                    {page
                      ? <Link className="ui-link" href={itemPath(page)} aria-label={`View ${a.mpn}`}>View details</Link>
                      : <Link className="ui-link" href={enquiryPath(brand.slug, `${brand.name} ${a.mpn}`)} rel="nofollow" aria-label={`Enquire about ${a.mpn}`}>Enquire</Link>}
                  </li>
                );
              })}
            </ul>
            {item.h && <p className="it-foot">Selected from the nVent Hoffman range by enclosure type and size. Our engineers confirm the fit with your enquiry.</p>}
            {models.length > 0 && <p className="it-foot">Matched to {item.mpn} from the {brand.name} catalogue. Our engineers confirm the exact code with your enquiry.</p>}
          </div>
        </section>
      )}

      {nearby.length > 0 && (
        <section className="it-section it-tight" id="sizes">
          <div className="pd-inner">
            <h2 className="it-h2">Compare {range.name} sizes</h2>
            <div className="pd-table-wrap" tabIndex={0} role="region" aria-label={`${range.name} sizes`}>
              <table className="pd-table it-table">
                <thead><tr><th scope="col">Part number</th><th scope="col">Height x width x depth</th>{showPlate && <th scope="col">Mounting plate</th>}{showWeight && <th scope="col">Weight</th>}</tr></thead>
                <tbody>
                  {sizes.map((i) => (
                    <tr key={i.slug} className={i.slug === item.slug ? 'it-current' : undefined}>
                      <th scope="row">{i.slug === item.slug ? <>{i.mpn} <span className="it-this">This page</span></> : <Link href={itemPath(i)}>{i.mpn}</Link>}</th>
                      <td>{itemSize(i)}</td>
                      {showPlate && <td>{i.plateH ? `${i.plateH} x ${i.plateW} mm` : 'None'}</td>}
                      {showWeight && <td>{i.weight ? `${i.weight} kg` : ''}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {models.length > 1 && (
        <section className="it-section it-tight" id="models">
          <div className="pd-inner">
            <h2 className="it-h2">{range.compareTitle}</h2>
            <div className="pd-table-wrap" tabIndex={0} role="region" aria-label={range.compareTitle}>
              <table className="pd-table it-table">
                <thead><tr><th scope="col">{item.options ? 'Part code' : 'Model'}</th>{range.compare.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
                <tbody>
                  {models.map((i) => (
                    <tr key={i.slug} className={i.slug === item.slug ? 'it-current' : undefined}>
                      <th scope="row">{i.slug === item.slug ? <>{i.mpn} <span className="it-this">This page</span></> : <Link href={itemPath(i)}>{i.mpn}</Link>}</th>
                      {i.compare.map((v, n) => <td key={range.compare[n]}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="it-section it-tight">
        <div className="pd-inner">
          <h2 className="it-h2">Related pages</h2>
          <div className="pd-links">
            <Link href={parentHref} className="pd-link pd-link-guide">All {brand.name} {parent.category}</Link>
            {siblings.map((i) => <Link key={i.slug} href={itemPath(i)} className="pd-link">{i.pageName ? i.mpn : `${i.mpn} ${itemType(i)}`}</Link>)}
            {guides.map((g) => <Link key={g.href} href={g.href} className="pd-link">{g.label}</Link>)}
            {hasAccessoryPage && <Link href={`/partners/${item.brandSlug}/panel-accessories`} className="pd-link">{brand.name} Panel Accessories</Link>}
          </div>
        </div>
      </section>

      <div className="pd-cta-section it-cta">
        <CadBackdrop variant="rung" grid={false} />
        <div className="pd-cta-inner">
          <h2>{range.ctaTitle || `Is ${item.mpn} right for your ${range.ctaText ? 'machine' : 'panel'}?`}</h2>
          <p>{range.ctaText ? range.ctaText : models.length ? 'Tell us about the load, the supply and the panel. Our engineers will check the rating and accessories with you.' : 'Tell us what goes inside and where it will be installed. Our engineers will check the size, rating and cooling with you.'}</p>
          <div className="pd-cta-btns">
            <Link href={enquire} rel="nofollow" className="pd-btn-white">Enquire now</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
