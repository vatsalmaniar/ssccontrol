import { withOg } from '@/lib/og';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '../../solution.css';
import '../panel-manufacturing.css';
import CadBackdrop from '@/components/CadBackdrop';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode } from '@/lib/schema';
import { ROUTES, quotePath } from '@/lib/routes';
import { PANELS, PM_BASE, LT_SPECS, AUTO_SPECS, panelBySlug, panelHref } from '@/data/panels';
import PanelNav from '../PanelNav';
import PmCta from '../PmCta';

const SITE = 'https://www.ssccontrol.com';

export const dynamicParams = false;
export function generateStaticParams() {
  return PANELS.map((p) => ({ panel: p.slug }));
}

const describe = (p) => `${p.name} manufacturing by SSC Automation Pvt Ltd, the sister concern of SSC Control. ${p.card}`;

export async function generateMetadata({ params }) {
  const { panel } = await params;
  const p = panelBySlug(panel);
  if (!p) return {};
  return withOg({
    title: `${p.name} Manufacturer`,
    alternates: { canonical: panelHref(p.slug) },
    description: describe(p),
  });
}

export default async function PanelPage({ params }) {
  const { panel } = await params;
  const p = panelBySlug(panel);
  if (!p) notFound();

  const specs = p.specs === 'lt' ? LT_SPECS : AUTO_SPECS;
  const related = p.related.map(panelBySlug).filter(Boolean);
  const groupLabel = p.group === 'power' ? 'Power Panels' : 'Automation Panels';

  const ld = graph(
    breadcrumbNode([
      ['Home', '/'],
      ['Panel Manufacturing', PM_BASE],
      [p.short, panelHref(p.slug)],
    ]),
    {
      '@type': 'Product',
      '@id': `${SITE}${panelHref(p.slug)}#product`,
      name: p.name,
      description: describe(p),
      image: `${SITE}${p.photo}`,
      url: `${SITE}${panelHref(p.slug)}`,
      category: groupLabel,
      manufacturer: { '@type': 'Organization', name: 'SSC Automation Pvt Ltd' },
    },
  );

  return (
    <main className="page-solution page-pm">
      <JsonLd data={ld} />

      <div className="sol-hero">
        <CadBackdrop variant={p.group === 'power' ? 'distribution' : 'automation'} align="right" />
        <div className="sol-hero-inner pm-hero">
          <div>
            <div className="breadcrumb">
              <Link href={ROUTES.home}>Home</Link>
              <span>/</span>
              <Link href={PM_BASE}>Panel Manufacturing</Link>
              <span>/</span>
              <span>{p.short}</span>
            </div>
            <div className="hero-tag">{groupLabel}, by SSC Automation</div>
            <h1 className="pm-h1-panel">{p.name}</h1>
            <p className="sol-hero-sub">{p.intro}</p>
            <div className="pm-hero-btns">
              <Link href={quotePath(p.short)} className="btn-w">Share Your {p.short} Requirement</Link>
              <a href="#inside" className="btn-ghost">What Goes Inside</a>
            </div>
          </div>
          <div className="pm-hero-photo">
            <img src={p.photo} alt={`${p.name} built by SSC Automation`} fetchPriority="high" decoding="async" />
          </div>
        </div>
      </div>

      <PanelNav active={p.group} />

      {/* INSIDE */}
      <section className="sol-section" id="inside">
        <div className="sol-wrap">
          <div className="sec-label">Inside the Panel</div>
          <h2 className="sec-title">What goes into a {p.short}</h2>
          <p className="sec-body pm-lead">Genuine components from the brands SSC Control represents, with full manufacturer warranty.</p>
          <ul className="pm-inside">
            {p.inside.map((i) => (
              <li key={i.part}>
                <span className="pm-inside-part">{i.part}</span>
                {i.href ? (
                  <Link href={i.href} className="pm-inside-brand">{i.brand}</Link>
                ) : (
                  <span className="pm-inside-brand plain">{i.brand}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OPTIONS + USES */}
      <section className="sol-section alt">
        <div className="sol-wrap pm-two">
          <div>
            <div className="sec-label">Build Options</div>
            <h2 className="pm-h3">Built to your drawing</h2>
            <ul className="pm-chips">
              {p.options.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
          <div>
            <div className="sec-label">Where It Is Used</div>
            <h2 className="pm-h3">Applications</h2>
            <ul className="pm-chips">
              {p.uses.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* RATINGS */}
      <section className="sol-section">
        <div className="sol-wrap pm-spec-wrap">
          <div>
            <div className="sec-label">Specification</div>
            <h2 className="sec-title">{p.specs === 'lt' ? 'LT panel ratings' : 'How we build it'}</h2>
            <p className="sec-body">
              {p.specs === 'lt'
                ? 'Standard sizes are available, and every panel can be built to your drawing. Feeder widths from 500 to 1000 mm and depths of 1000, 1200 and 1600 mm.'
                : 'Every automation panel is built to your control architecture and documented, so it is easy to commission and maintain.'}
            </p>
            <Link href={`${PM_BASE}/factory`} className="sol-link">How a panel is made and checked →</Link>
          </div>
          <table className="pm-spec">
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* RELATED */}
      <section className="sol-section alt">
        <div className="sol-wrap">
          <div className="sec-label center">More Panels</div>
          <h2 className="sec-title center">Often built alongside</h2>
          <div className="pm-grid">
            {related.map((r) => (
              <Link key={r.slug} href={panelHref(r.slug)} className="pm-card pm-card-link">
                <div className="pm-photo"><img src={r.photo} alt={r.name} loading="lazy" decoding="async" /></div>
                <div className="pm-card-body">
                  <h3>{r.name}</h3>
                  <p>{r.card}</p>
                  <span className="pm-card-go">View panel</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PmCta title={`Planning a ${p.short}? Send us the drawing.`} ask={p.short} />
    </main>
  );
}
