import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import '../../solution.css';
import '../panel-manufacturing.css';
import CadBackdrop from '@/components/CadBackdrop';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode } from '@/lib/schema';
import { ROUTES } from '@/lib/routes';
import { PM_BASE } from '@/data/panels';
import PanelNav from '../PanelNav';
import PmCta from '../PmCta';
import PmContact from '../PmContact';
import PmFaq, { faqNode } from '../PmFaq';
import { FACTORY_FAQ } from '@/data/panel-seo';

const PATH = `${PM_BASE}/factory`;
const DESC =
  'Visit the SSC Automation control panel factory at Moraiya, Ahmedabad: in-house design, wiring and testing, with inspection before dispatch.';

export const metadata = withOg({
  title: 'Control Panel Factory in Ahmedabad',
  alternates: { canonical: PATH },
  description: DESC,
});

const STEPS = [
  { n: '01', t: 'Design', d: 'Single-line diagram, general arrangement drawing and bill of material, worked out with your team to your load, standards and site.' },
  { n: '02', t: 'Components', d: 'Genuine switchgear, automation and safety products, supplied through SSC Control as an authorised partner, with full manufacturer warranty.' },
  { n: '03', t: 'Fabrication', d: 'Enclosures, mounting plates and busbar work, with modular construction and compartments as the design calls for.' },
  { n: '04', t: 'Wiring', d: 'Colour-coded, ferruled and labelled wiring that follows the drawing, so the panel is easy to commission and maintain.' },
  { n: '05', t: 'Test & inspect', d: 'Inspection and testing before dispatch. Your team is welcome to witness it at the factory.' },
  { n: '06', t: 'Commission & support', d: 'Installation, PLC and drive start-up and handover at site, then preventive maintenance and service.' },
];

const CHECKS = [
  'Drawings and bill of material checked before work starts',
  'Genuine components, checked as they arrive',
  'Wiring and terminations checked against the drawing',
  'Functional testing of the control circuits',
  'Final inspection before dispatch, open to your team',
  'Drawings and documents handed over with the panel',
  'A QR code on every panel that opens its drawings and warranty',
];

const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Panel Manufacturing', PM_BASE],
    ['Factory & Quality', PATH],
  ]),
  faqNode(`https://www.ssccontrol.com${PATH}`, FACTORY_FAQ),
);

export default function FactoryPage() {
  return (
    <main className="page-solution page-pm">
      <JsonLd data={ld} />

      <div className="sol-hero">
        <CadBackdrop variant="distribution" align="right" />
        <div className="sol-hero-inner">
          <div className="breadcrumb">
            <Link href={ROUTES.home}>Home</Link>
            <span>/</span>
            <Link href={PM_BASE}>Panel Manufacturing</Link>
            <span>/</span>
            <span>Factory &amp; Quality</span>
          </div>
          <div className="hero-tag">Panel Manufacturing</div>
          <h1>Factory &amp; Quality</h1>
          <p className="sol-hero-sub">
            Every panel is designed, built and checked under one roof, at SSC Automation&apos;s
            factory in Moraiya, Ahmedabad.
          </p>
          <div className="sol-hero-badges">
            <span className="sol-badge">4,000 sq ft shop floor</span>
            <span className="sol-badge">In-house design and manufacturing</span>
            <span className="sol-badge">Visits welcome</span>
          </div>
        </div>
      </div>

      <PanelNav active="factory" />
      <PmContact />

      <div className="pm-stats">
        <div className="pm-stat"><b>4,000 sq ft</b><span>Shop floor</span></div>
        <div className="pm-stat"><b>500+</b><span>Panels manufactured</span></div>
        <div className="pm-stat"><b>In-house</b><span>Design and manufacturing</span></div>
        <div className="pm-stat"><b>IEC 61439</b><span>Built to standard</span></div>
      </div>

      {/* PROCESS IN DETAIL */}
      <section className="sol-section">
        <div className="sol-wrap">
          <div className="sec-label center">How a Panel Is Made</div>
          <h2 className="sec-title center">From drawing to running plant</h2>
          <div className="pm-steps">
            {STEPS.map((s) => (
              <div className="pm-step" key={s.n}>
                <div className="proc-n">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="sol-section alt">
        <div className="sol-wrap pm-group">
          <div>
            <div className="sec-label">Quality</div>
            <h2 className="sec-title">Checked before it leaves the factory</h2>
            <ul className="pm-zero-list">
              {CHECKS.map((c) => (
                <li key={c}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                  <span className="pm-zero-t">{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="pm-team">
            <img src="/panel-manufacturing/pcc-lt-panel.webp" alt="A finished LT PCC panel ready for dispatch" loading="lazy" decoding="async" />
            <figcaption>A finished LT PCC panel, ready for dispatch</figcaption>
          </figure>
        </div>
      </section>

      {/* TEAM */}
      <section className="sol-section">
        <div className="sol-wrap pm-group">
          <figure className="pm-team">
            <img src="/panel-manufacturing/team.webp" alt="The SSC Automation team on the shop floor" loading="lazy" decoding="async" />
            <figcaption>The SSC Automation team, Moraiya factory</figcaption>
          </figure>
          <div>
            <div className="sec-label">The Team</div>
            <h2 className="sec-title">Engineers who build what they design</h2>
            <p className="sec-body">
              The same team designs the panel, builds it on the shop floor and starts it up at your
              site. With SSC Control supplying the components, one group answers for the parts and
              the panel.
            </p>
            <Link href={PM_BASE} className="sol-link">See the panels we build →</Link>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="sol-section alt">
        <div className="sol-wrap pm-group">
          <figure className="pm-team">
            <img src="/panel-manufacturing/factory.webp" alt="Inside the SSC Automation factory at Moraiya" loading="lazy" decoding="async" />
          </figure>
          <div className="pm-visit-copy">
            <div>
              <div className="sec-label">Visit the Factory</div>
              <h2 className="sec-title">See your panel being built</h2>
              <p className="sec-body">
                SSC Automation Pvt Ltd, Survey No. 421/P, Mahagujarat Industrial Estate,
                Moraiya, Ahmedabad, Gujarat 382213.
              </p>
            </div>
            <div className="pm-factory-btns">
              <a className="btn-w" href="https://www.google.com/maps/search/?api=1&query=Survey+No+421%2FP+Mahagujarat+Industrial+Estate+Moraiya+Ahmedabad+382213" target="_blank" rel="noopener noreferrer">Get Directions</a>
              <a className="btn-ghost" href="tel:+919313080866">Call to Plan a Visit</a>
            </div>
          </div>
        </div>
      </section>

      <PmFaq items={FACTORY_FAQ} title="About the factory" />

      <PmCta />
    </main>
  );
}
