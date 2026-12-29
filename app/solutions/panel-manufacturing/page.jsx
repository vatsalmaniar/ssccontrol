import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import '../solution.css';
import './panel-manufacturing.css';
import CadBackdrop from '@/components/CadBackdrop';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, orgRef } from '@/lib/schema';
import { ROUTES, quotePath } from '@/lib/routes';
import { PANELS, PM_BASE, panelHref } from '@/data/panels';
import PanelNav from './PanelNav';
import PmCta from './PmCta';
import PmContact from './PmContact';
import PmStory from './PmStory';
import PmFaq, { faqNode } from './PmFaq';
import { OVERVIEW_FAQ } from '@/data/panel-seo';

const SITE = 'https://www.ssccontrol.com';
const PATH = '/solutions/panel-manufacturing';
const DESC =
  'PCC, MCC, APFC, ATS, PLC, VFD and servo panels designed, built, tested and commissioned by our sister concern SSC Automation, Ahmedabad. Up to 5000 A.';

export const metadata = withOg({
  title: 'Electrical Control Panel Manufacturer in India',
  alternates: { canonical: PATH },
  description: DESC,
});

const POWER = PANELS.filter((p) => p.group === 'power');
const AUTOMATION = PANELS.filter((p) => p.group === 'automation');

const MORE = [
  { t: 'Remote I/O Panels', d: 'Field I/O close to the machine, linked back to the main PLC.' },
  { t: 'Desk Control Panels', d: 'Operator desks with HMI, push buttons and indicators.' },
  { t: 'IoT-enabled Panels', d: 'Panels that send energy, alarms and running data to the cloud or SCADA.' },
  { t: 'HMI Design', d: 'Operator screens designed with the panel, not added later.' },
];

const WHY = [
  '60 years of legacy in the electrical and automation industry',
  'Panels designed to IS and CE standards and safety norms',
  'In-house design and manufacturing',
  'Designed in ETAP and SEE Electrical',
  'Strong service support and execution record',
  'Engineering with aesthetics',
  'A QR code on every panel for its drawings and warranty',
];

const PROCESS = [
  { n: '01', t: 'Design', d: 'Single-line diagram, GA drawing and bill of material to your load and standards.' },
  { n: '02', t: 'Components', d: 'Genuine switchgear and automation, supplied through SSC Control.' },
  { n: '03', t: 'Manufacture', d: 'Fabrication, busbar work, wiring and labelling on our own shop floor.' },
  { n: '04', t: 'Test & inspect', d: 'Inspection and testing before dispatch, with your team welcome to witness.' },
  { n: '05', t: 'Commission', d: 'Installation, PLC and drive start-up and handover at site.' },
  { n: '06', t: 'Maintain', d: 'Preventive maintenance and service after handover.' },
];

const BRANDS = [
  { slug: 'mitsubishi', logo: '/logos/mitsubishi.svg', name: 'Mitsubishi Electric', role: 'PLC, HMI, drives, servo' },
  { slug: 'abb', logo: '/logos/abb-card.svg', name: 'ABB', role: 'Breakers, contactors, OLR' },
  { slug: 'schmersal', logo: '/logos/schmersal.svg', name: 'Schmersal', role: 'Machine safety' },
  { slug: 'connectwell', logo: '/logos/connectwell-brand.svg', name: 'Connectwell', role: 'Terminals, relays, SMPS' },
  { slug: 'nvent', logo: '/logos/nvent.svg', name: 'nVent Hoffman', role: 'Enclosures, panel AC' },
  { slug: 'hicool', logo: '/logos/hicool.png', name: 'Hicool', role: 'Panel fans and blowers' },
];

const INDUSTRIES = [
  'Plastic processing machinery', 'Pharma machines', 'Packaging machines', 'Textile machines',
  'Cranes', 'Refrigeration', 'Chemical machinery', 'Special purpose machines',
  'Steel & aluminium', 'Power generation', 'Hospitals & hotels', 'Commercial complexes',
];

const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Panel Manufacturing', PATH],
  ]),
  {
    '@type': 'Service',
    '@id': `${SITE}${PATH}#service`,
    name: 'Control and power panel manufacturing',
    serviceType: 'Electrical control panel manufacturing',
    description: DESC,
    url: `${SITE}${PATH}`,
    provider: {
      '@type': 'Organization',
      name: 'SSC Automation Pvt Ltd',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Survey No. 421/P, Mahagujarat Industrial Estate',
        addressLocality: 'Moraiya, Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '382213',
        addressCountry: 'IN',
      },
    },
    broker: orgRef,
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Panels',
      itemListElement: PANELS.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: p.name, description: p.card, url: `${SITE}${panelHref(p.slug)}` } })),
    },
  },
  faqNode(`${SITE}${PATH}`, OVERVIEW_FAQ),
);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
);

function PanelGrid({ items, ask }) {
  return (
    <div className="pm-grid">
      {items.map((p) => (
        <Link className="pm-card pm-card-link" key={p.slug} href={panelHref(p.slug)}>
          <div className="pm-photo"><img src={p.photo} alt={`${p.name} built by SSC Automation`} loading="lazy" decoding="async" /></div>
          <div className="pm-card-body">
            <h3>{p.name}</h3>
            <p>{p.card}</p>
            <span className="pm-card-go">View panel</span>
          </div>
        </Link>
      ))}
      <Link href={quotePath(ask)} className="pm-card pm-ask">
        <div className="pm-ask-t">Need something else?</div>
        <p>Every panel can be built to your drawing and specification. Send us your single-line diagram or load list.</p>
        <span className="pm-ask-go">Share your requirement</span>
      </Link>
    </div>
  );
}

export default function PanelManufacturingPage() {
  return (
    <main className="page-solution page-pm">
      <JsonLd data={ld} />

      {/* HERO */}
      <div className="sol-hero">
        <CadBackdrop variant="pcc" align="right" />
        <div className="sol-hero-inner">
          <div className="breadcrumb">
            <Link href={ROUTES.home}>Home</Link>
            <span>/</span>
            <span>Solutions</span>
            <span>/</span>
            <span>Panel Manufacturing</span>
          </div>
          <div className="hero-tag">Solutions</div>
          <h1>Panel Manufacturing</h1>
          <p className="sol-hero-sub">
            Power and automation panels, designed, built, tested and commissioned by our sister
            concern SSC Automation Pvt Ltd in its own factory, with genuine components from SSC Control.
          </p>
          <div className="sol-hero-badges">
            <span className="sol-badge">Sister concern: SSC Automation</span>
            <span className="sol-badge">Up to 5000 A, IEC 61439</span>
            <span className="sol-badge">Own factory, Moraiya</span>
          </div>
        </div>
      </div>

      <PanelNav active="overview" />
      <PmContact />

      {/* NUMBERS */}
      <div className="pm-stats">
        <div className="pm-stat"><b>500+</b><span>Panels manufactured</span></div>
        <div className="pm-stat"><b>4,000 sq ft</b><span>Shop floor</span></div>
        <div className="pm-stat"><b>5000 A</b><span>Rated current, up to</span></div>
        <div className="pm-stat"><b>IEC 61439</b><span>Built to standard</span></div>
      </div>

      {/* POWER PANELS */}
      <section className="sol-section alt pm-anchor" id="power">
        <div className="sol-wrap">
          <div className="sec-label center">Power Distribution</div>
          <h2 className="sec-title center">LT power panels</h2>
          <PanelGrid items={POWER} ask="LT power panel" />
        </div>
      </section>

      {/* AUTOMATION PANELS */}
      <section className="sol-section pm-anchor" id="automation">
        <div className="sol-wrap">
          <div className="sec-label center">Automation &amp; Control</div>
          <h2 className="sec-title center">Machine and process control panels</h2>
          <PanelGrid items={AUTOMATION} ask="Automation control panel" />
          <div className="pm-more">
            {MORE.map((m) => (
              <div className="pm-more-item" key={m.t}>
                <div className="pm-more-t">{m.t}</div>
                <div className="pm-more-d">{m.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="sol-section alt pm-zero">
        <div className="sol-wrap">
          <h2 className="sec-title pm-zero-title">Built to reduce downtime</h2>
          <div className="pm-zero-grid">
            <img className="pm-zero-photo" src="/panel-manufacturing/factory.webp" alt="Inside the SSC Automation factory at Moraiya" loading="lazy" decoding="async" />
            <ul className="pm-zero-list">
              {WHY.map((w) => (
                <li key={w}>
                  <Check />
                  <span className="pm-zero-t">
                    {w}
                    {w.startsWith('Designed in ETAP') && (
                      <span className="pm-tools" aria-hidden="true">
                        <img src="/logos/etap.svg" alt="" className="pm-tool-etap" />
                        <span className="pm-tool-see">SEE Electrical</span>
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ONE GROUP */}
      <section className="sol-section">
        <div className="sol-wrap pm-group">
          <div>
            <div className="sec-label">One Group</div>
            <h2 className="sec-title">From component to commissioned panel</h2>
            <p className="sec-body">
              SSC Control supplies the switchgear, automation and safety products as an authorised
              partner. Our sister concern SSC Automation turns them into finished panels: design,
              fabrication, wiring, testing and commissioning. One group answers for the parts and the
              panel, so there is no gap between the two.
            </p>
            <ul className="why-list">
              <li><Check /><span>Genuine components with full manufacturer warranty</span></li>
              <li><Check /><span>Panel design, PLC programming and HMI under one roof</span></li>
              <li><Check /><span>Installation, commissioning and maintenance after handover</span></li>
            </ul>
          </div>
          <figure className="pm-team">
            <img src="/panel-manufacturing/team.webp" alt="The SSC Automation team on the shop floor" loading="lazy" decoding="async" />
            <figcaption>The SSC Automation team, Moraiya factory</figcaption>
          </figure>
        </div>
      </section>

      {/* BRANDS */}
      <section className="sol-section alt">
        <div className="sol-wrap">
          <div className="sec-label center">Inside Every Panel</div>
          <h2 className="sec-title center">Built with the brands we represent</h2>
          <div className="partner-logos pm-brands">
            {BRANDS.map((b) => (
              <Link key={b.slug} href={ROUTES.brand(b.slug)} className="partner-logo-card">
                <div className="partner-logo-box"><img src={b.logo} alt={b.name} /></div>
                <div className="partner-focus">{b.name}</div>
                <div className="partner-sub">{b.role}</div>
              </Link>
            ))}
          </div>
          <p className="pm-note">Other makes can be used when your specification calls for them.</p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sol-section">
        <div className="sol-wrap">
          <div className="sec-label center">How a Panel Is Made</div>
          <h2 className="sec-title center">From drawing to running plant</h2>
          <div className="proc-grid">
            {PROCESS.map((p) => (
              <div className="proc-step" key={p.n}>
                <div className="proc-n">{p.n}</div>
                <div className="proc-t">{p.t}</div>
                <div className="proc-d">{p.d}</div>
              </div>
            ))}
          </div>
          <p className="pm-note"><Link href={`${PM_BASE}/factory`} className="sol-link">See the factory and how every panel is checked →</Link></p>
        </div>
      </section>

      {/* INDUSTRIES + FACTORY */}
      <section className="sol-section alt">
        <div className="sol-wrap pm-ind-wrap">
          <div>
            <div className="sec-label">Where Our Panels Run</div>
            <h2 className="sec-title">Industries</h2>
            <ul className="pm-ind">
              {INDUSTRIES.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div className="pm-factory">
            <div className="pm-factory-label">Visit the factory</div>
            <h3>SSC Automation Pvt Ltd</h3>
            <p>
              Survey No. 421/P, Mahagujarat Industrial Estate,<br />
              Moraiya, Ahmedabad, Gujarat 382213
            </p>
            <div className="pm-factory-btns">
              <a className="btn-w" href="https://www.google.com/maps/search/?api=1&query=Survey+No+421%2FP+Mahagujarat+Industrial+Estate+Moraiya+Ahmedabad+382213" target="_blank" rel="noopener noreferrer">Get Directions</a>
              <Link className="btn-ghost" href={`${PM_BASE}/factory`}>Factory &amp; Quality</Link>
            </div>
          </div>
        </div>
      </section>

      <PmStory builders />
      <PmFaq items={OVERVIEW_FAQ} title="About our panels" alt />

      <PmCta />
    </main>
  );
}
