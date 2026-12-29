import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import '../solution.css';
import CadBackdrop from '@/components/CadBackdrop';
import PanelExplorer from '@/components/PanelExplorer';
import { audienceLd } from '@/lib/audienceLd';
import { PANELS } from '@/components/panels-data';
import { jsonLd } from '@/lib/jsonLd';
import { ROUTES } from '@/lib/routes';

const SITE = 'https://www.ssccontrol.com';
const DESC = 'Components for control, MCC, PCC, VFD, heater, ATS and safety panels from one authorised partner: Mitsubishi Electric, ABB, Schmersal, nVent and more.';

export const metadata = withOg({
  title: 'For Panel Builders',
  alternates: { canonical: '/solutions/panel-builders' },
  description: DESC,
  openGraph: { title: 'For Panel Builders | SSC Control', description: DESC, url: '/solutions/panel-builders', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'For Panel Builders | SSC Control', description: DESC },
});

const TOOLS = [
  {
    title: 'Motor Starter selector',
    desc: 'Type-2 coordinated starter selection: MPCB, contactor and overload relay for your motor rating.',
    href: ROUTES.tools.motorStarter,
  },
  {
    title: 'Panel AC selector',
    desc: 'Size enclosure cooling from heat load, enclosure size, ambient temperature and altitude.',
    href: ROUTES.tools.panelAc,
  },
  {
    title: 'VFD selector',
    desc: 'Pick the right Mitsubishi FR-A800 drive for your motor power and duty.',
    href: ROUTES.tools.vfd,
  },
];

export default function PanelBuildersPage() {
  return (
    <main className="page-solution">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(audienceLd({ site: SITE, path: '/solutions/panel-builders', title: 'For Panel Builders', description: DESC, items: PANELS })) }} />
      <div className="sol-hero">
        <CadBackdrop variant="distribution" align="right" />
        <div className="sol-hero-inner">
          <div className="breadcrumb">
            <Link href={ROUTES.home}>Home</Link>
            <span>/</span>
            <span>Solutions</span>
            <span>/</span>
            <span>Panel Builders</span>
          </div>
          <div className="hero-tag">Who We Serve</div>
          <h1>For Panel Builders</h1>
          <p className="sol-hero-sub">
            Everything that goes inside a control panel or a power panel, from one authorised
            partner, with genuine products and full manufacturer warranty.
          </p>
          <div className="sol-hero-badges">
            <span className="sol-badge">Control panels</span>
            <span className="sol-badge">Power panels</span>
            <span className="sol-badge">Safety panels</span>
            <span className="sol-badge">Free selection tools</span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE PANEL */}
      <section className="sol-section">
        <div className="sol-wrap">
          <div className="sec-label">Inside the Panel</div>
          <h2 className="sec-title">Every component, one partner</h2>
          <p className="sec-body" style={{ maxWidth: '680px', marginBottom: '32px' }}>
            Hover or tap any part of the panel to see what it does and the brands we supply for it.
          </p>
          <PanelExplorer />
        </div>
      </section>

      {/* TOOLS */}
      <section className="sol-section">
        <div className="sol-wrap">
          <div className="sec-label">Free Selection Tools</div>
          <h2 className="sec-title">Spec the panel faster</h2>
          <div className="cap-grid">
            {TOOLS.map((t) => (
              <Link key={t.title} href={t.href} className="cap-card pb-tool">
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <span className="sol-link">Open the tool ›</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINISHED PANELS */}
      <section className="sol-section alt">
        <div className="sol-wrap">
          <div className="sec-label">Extra Capacity</div>
          <h2 className="sec-title">Need a panel built for you?</h2>
          <p className="sec-body" style={{ maxWidth: '720px' }}>
            When your shop floor is full, or a project needs a panel you do not usually make, our
            sister concern SSC Automation can build it to your drawing.
          </p>
          <Link href="/solutions/panel-manufacturing" className="sol-link">See panel manufacturing ›</Link>
        </div>
      </section>

      {/* CTA */}
      <div className="sol-cta">
        <CadBackdrop variant="rung" grid={false} />
        <div className="sol-cta-inner">
          <h2>Building a panel? Send us your BOM.</h2>
          <p>Our team will check selections, suggest equivalents and quote genuine products.</p>
          <div className="sol-cta-btns">
            <Link href={ROUTES.enquiry} className="btn-w">Get in Touch</Link>
            <Link href={ROUTES.partners} className="btn-ghost">View All Partners</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
