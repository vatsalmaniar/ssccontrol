import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import './about.css';
import CadBackdrop from '@/components/CadBackdrop';
import AboutNav from '@/components/AboutNav';
import CountUp from '@/components/CountUp';
import JsonLd from '@/components/JsonLd';
import { graph, breadcrumbNode, webPageNode, orgRef } from '@/lib/schema';

export const metadata = withOg({
  title: 'About Us, Company Overview',
  alternates: { canonical: '/about' },
  description:
    "SSC Control Pvt Ltd, 60 years of engineering excellence. India's trusted partner in electrical, automation and engineering solutions.",
});

const STATS = [
  { n: 60, suffix: '+', label: 'Years of Trust' },
  { n: 15, suffix: '+', label: 'Brand Partners' },
  { n: 4, suffix: '', label: 'Solution Verticals' },
  { n: 3, suffix: '', label: 'Offices' },
];

const Icon = ({ children, sw = 1.8 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const VALUES = [
  { name: 'Integrity', desc: 'We do what we say. Honest, ethical, and consistent, in every interaction with the businesses we serve, partners, and colleagues.' },
  { name: 'Ownership & Transparency', desc: 'We take full accountability for our actions and results, and we communicate openly, without filters, at every level.' },
  { name: 'Innovation', desc: 'We challenge the status quo. Constantly seeking smarter solutions and better ways to serve the industries we work with and grow the business.' },
  { name: 'People Centric', desc: 'Our people are our greatest asset. We invest in their growth, wellbeing, and success, because when our people thrive, the businesses we serve do too.' },
];

const WHAT_WE_DO = [
  {
    name: 'Industrial Automation',
    desc: 'PLCs, HMIs, servo systems, VFDs, and complete automation solutions for machine builders and OEMs.',
    icon: <Icon><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></Icon>,
  },
  {
    name: 'Product Distribution',
    desc: 'Authorised distribution of 15+ global brands, switchgear, terminals, enclosures, safety devices and more.',
    icon: <Icon><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></Icon>,
  },
  {
    name: 'Safety Solutions',
    desc: 'Machine safety products, interlocks, light curtains, safety PLCs and area scanners to SIL3 / PLe.',
    icon: <Icon><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></Icon>,
  },
  {
    name: 'Robotics',
    desc: 'Industrial robot solutions, MELFA series articulated and SCARA robots for assembly, welding and handling.',
    icon: <Icon><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18" /></Icon>,
  },
];

const PILLARS = [
  { t: 'Engineering Excellence', s: 'Technical depth across every solution we deliver' },
  { t: '60 Years of Trust', s: 'A legacy built on reliability and relationships' },
  { t: 'People First', s: 'Our team and the industries we serve are at our core' },
  { t: 'Innovation-Driven Growth', s: 'Evolving beyond distribution into full solutions' },
];

const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['About', '/about'],
  ]),
  webPageNode({ type: 'AboutPage', path: '/about', name: 'About SSC Control', description: metadata.description, extra: { mainEntity: orgRef } }),
);

export default function AboutPage() {
  return (
    <main className="page-about">
      <JsonLd data={ld} />

      {/* HERO — centred statement over the drafting grid */}
      <div className="ab-hero ab-hero-center">
        <CadBackdrop variant="grid" align="center" />
        <div className="ab-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <span>About Us</span>
          </div>
          <div className="hero-tag">Established 1966</div>
          <h1>Engineering Industries.<br /><em>Powering Progress.</em></h1>
          <p className="ab-lede">A 60-year legacy of trust in electrical, automation, and engineering solutions, built on strong partnerships, deep expertise, and a relentless commitment to shared success.</p>
        </div>
      </div>

      {/* key figures as a spec row */}
      <div className="ab-figures">
        {STATS.map((s) => (
          <div className="ab-figure" key={s.label}>
            <div className="ab-figure-num"><em><CountUp to={s.n} /></em>{s.suffix}</div>
            <div className="ab-figure-lbl">{s.label}</div>
          </div>
        ))}
      </div>

      <AboutNav />

      {/* WHO WE ARE — editorial split */}
      <section className="ab-band">
        <div className="ab-split">
          <div>
            <div className="sec-label">Who We Are</div>
            <h2 className="sec-title">India&apos;s Trusted Engineering Partner</h2>
          </div>
          <div className="ab-prose">
            <p>SSC Control Pvt. Ltd. is a 60-year-old organisation and one of India&apos;s most trusted names in the field of electrical, automation, and engineering solutions. Over the decades, we have built strong partnerships with machine builders, OEMs, panel builders, and industrial enterprises, delivering quality products, deep technical expertise, and dependable service.</p>
            <p>At SSC, we are evolving beyond distribution, with a clear focus on becoming a future-ready engineering company driven by innovation, technology, and a service-first mindset.</p>
          </div>
        </div>
      </section>

      {/* VISION & MISSION — two statement tiles */}
      <section className="ab-band ab-band-grey">
        <div className="ab-wrap ab-vm">
          <article className="ab-vm-tile">
            <div className="ab-vm-head">
              <span className="ab-chip-ic"><Icon sw={2}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /><line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" /><line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" /></Icon></span>
              Our Vision
            </div>
            <p className="ab-vm-text">To become a leading engineering company, built on innovation, a service-first approach, and people at our core, driving automation and electrification solutions that contribute to nation building.</p>
          </article>
          <article className="ab-vm-tile">
            <div className="ab-vm-head">
              <span className="ab-chip-ic"><Icon sw={2}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></Icon></span>
              Our Mission
            </div>
            <p className="ab-vm-text">To deliver smart, reliable, and innovative automation and electrification solutions through engineering excellence, with people at the heart of everything we do and a strong focus on shared success.</p>
          </article>
        </div>
      </section>

      {/* CORE VALUES — numbered spec row */}
      <section className="ab-band">
        <div className="ab-wrap">
          <div className="ab-head">
            <div className="sec-label">What We Stand For</div>
            <h2 className="sec-title">Our Core Values</h2>
          </div>
          <ol className="ab-values">
            {VALUES.map((v, i) => (
              <li className="ab-value" key={v.name}>
                <span className="ab-value-n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="ab-value-name">{v.name}</h3>
                <p className="ab-value-desc">{v.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHAT WE DO — four tiles */}
      <section className="ab-band ab-band-grey">
        <div className="ab-wrap">
          <div className="ab-head">
            <div className="sec-label">What We Do</div>
            <h2 className="sec-title">End-to-End Engineering Solutions</h2>
          </div>
          <div className="ab-wwd">
            {WHAT_WE_DO.map((w, i) => (
              <article className="ab-wwd-tile" key={w.name}>
                <div className="ab-wwd-top">
                  <span className="ab-chip-ic">{w.icon}</span>
                  <span className="ab-wwd-n">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="ab-wwd-name">{w.name}</h3>
                <p className="ab-wwd-desc">{w.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENT — statement + ruled list */}
      <section className="ab-band">
        <div className="ab-split ab-split-top">
          <div>
            <div className="sec-label">Our Commitment</div>
            <h2 className="sec-title">Engineering Excellence, Built for the Future</h2>
            <p className="ab-prose-p">With a legacy of trust and a vision for the future, SSC continues to empower industries by combining engineering excellence, innovative thinking, and a people-first approach, ensuring sustainable growth for the industries we serve and contributing to the progress of the nation.</p>
          </div>
          <ul className="ab-pillars">
            {PILLARS.map((p) => (
              <li className="ab-pillar" key={p.t}>
                <span className="ab-pillar-dot" aria-hidden="true" />
                <div>
                  <div className="ab-pillar-t">{p.t}</div>
                  <div className="ab-pillar-s">{p.s}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section">
        <CadBackdrop variant="rung" grid={false} />
        <div className="cta-inner">
          <h2>Let&apos;s Build Something Great Together</h2>
          <p>Partner with SSC Control for your next automation, electrical, or safety project.</p>
          <div className="cta-btns">
            <Link href="/enquiry" className="ui-btn ui-btn-primary">Get in Touch</Link>
          </div>
        </div>
      </div>

    </main>
  );
}
