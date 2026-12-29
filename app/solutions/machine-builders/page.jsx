import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import '../solution.css';
import CadBackdrop from '@/components/CadBackdrop';
import PanelExplorer from '@/components/PanelExplorer';
import { audienceLd } from '@/lib/audienceLd';
import { MACHINES } from '@/components/machines-data';
import { jsonLd } from '@/lib/jsonLd';
import { ROUTES } from '@/lib/routes';

const SITE = 'https://www.ssccontrol.com';
const DESC = 'Control, motion, safety and switchgear for machine builders: moulding machines, presses, pharma lines, cranes and EV chargers. Mitsubishi, ABB and more.';

export const metadata = withOg({
  title: 'For Machine Builders (OEMs)',
  alternates: { canonical: '/solutions/machine-builders' },
  description: DESC,
  openGraph: { title: 'For Machine Builders (OEMs) | SSC Control', description: DESC, url: '/solutions/machine-builders', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'For Machine Builders (OEMs) | SSC Control', description: DESC },
});

const MORE = [
  'Plastics & extrusion', 'Pharma & packaging', 'Food & beverage', 'Textiles', 'Printing & converting',
  'Material handling', 'Ready-mix concrete', 'Ceramics & glass', 'Metal processing', 'Furnaces & kilns', 'Cranes & hoists', 'Elevators', 'Water & wastewater', 'EV charging',
];

export default function MachineBuildersPage() {
  return (
    <main className="page-solution">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(audienceLd({ site: SITE, path: '/solutions/machine-builders', title: 'For Machine Builders', description: DESC, items: MACHINES })) }} />
      <div className="sol-hero">
        <CadBackdrop variant="automation" align="right" />
        <div className="sol-hero-inner">
          <div className="breadcrumb">
            <Link href={ROUTES.home}>Home</Link>
            <span>/</span>
            <span>Solutions</span>
            <span>/</span>
            <span>Machine Builders</span>
          </div>
          <div className="hero-tag">Who We Serve</div>
          <h1>For Machine Builders</h1>
          <p className="sol-hero-sub">
            Control, motion, safety and switchgear for the machines you build, from one authorised
            partner, with engineering support from selection to commissioning.
          </p>
          <div className="sol-hero-badges">
            <span className="sol-badge">Automation & motion</span>
            <span className="sol-badge">Machine safety</span>
            <span className="sol-badge">Switchgear & control</span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE MACHINE */}
      <section className="sol-section">
        <div className="sol-wrap">
          <div className="sec-label">Inside the Machine</div>
          <h2 className="sec-title">Everything a machine needs, one partner</h2>
          <p className="sec-body" style={{ maxWidth: '680px', marginBottom: '32px' }}>
            Hover or tap any part of the machine to see what it does and the brands we supply for it.
          </p>
          <PanelExplorer set="machines" />
        </div>
      </section>

      {/* MORE INDUSTRIES */}
      <section className="sol-section">
        <div className="sol-wrap">
          <div className="sec-label">And Many More</div>
          <h2 className="sec-title">These are just a few examples</h2>
          <p className="sec-body" style={{ maxWidth: '720px' }}>
            The machines above are only a few of the applications we support. We work with machine
            builders across many more industries, and the same range of automation, safety and
            switchgear goes into all of them.
          </p>
          <div className="mb-tags">
            {MORE.map((m) => <span key={m} className="sol-badge">{m}</span>)}
          </div>
        </div>
      </section>

      {/* FINISHED PANELS */}
      <section className="sol-section alt">
        <div className="sol-wrap">
          <div className="sec-label">Control Panels</div>
          <h2 className="sec-title">Need the finished panel too?</h2>
          <p className="sec-body" style={{ maxWidth: '720px' }}>
            Our sister concern SSC Automation designs, builds and commissions machine control panels
            in its own factory, with the PLC program and HMI screens.
          </p>
          <div className="cap-grid" style={{ marginTop: '32px' }}>
            <Link href="/solutions/panel-manufacturing/plc-panel" className="cap-card">
              <h3>PLC control panels</h3>
              <p>PLC, HMI, I/O and networking, built to your control architecture.</p>
              <span className="sol-link">See PLC panels ›</span>
            </Link>
            <Link href="/solutions/panel-manufacturing/servo-panel" className="cap-card">
              <h3>Servo and VFD panels</h3>
              <p>Drives and servo amplifiers with the right protection, layout and cooling.</p>
              <span className="sol-link">See servo panels ›</span>
            </Link>
            <Link href="/solutions/panel-manufacturing" className="cap-card">
              <h3>All panels</h3>
              <p>Every power and automation panel we build, from PCC and MCC to safety PLC.</p>
              <span className="sol-link">See panel manufacturing ›</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="sol-cta">
        <CadBackdrop variant="rung" grid={false} />
        <div className="sol-cta-inner">
          <h2>Building a machine? Talk to our engineers.</h2>
          <p>Share your machine and its I/O, motion and safety needs, and we will put together the right selection.</p>
          <div className="sol-cta-btns">
            <Link href={ROUTES.enquiry} className="btn-w">Get in Touch</Link>
            <Link href={ROUTES.partners} className="btn-ghost">View All Partners</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
