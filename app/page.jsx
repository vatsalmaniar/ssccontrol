import './home.css';
import Link from 'next/link';
import { CLIENTS, TESTIMONIALS, REEL, toEmbedSrc } from '@/data/home';
import { COMPANY } from '@/data/site';
import { ROUTES } from '@/lib/routes';
import AwardsShowcase from '@/components/AwardsShowcase';
import CadBackdrop from '@/components/CadBackdrop';
import JsonLd from '@/components/JsonLd';
import { graph, webPageNode, offerCatalogNode, orgRef } from '@/lib/schema';

export const metadata = {
  title: { absolute: 'Industrial Automation & Electrical Solutions | SSC Control' },
  description:
    'Automation, switchgear, machine safety and robotics for industry since 1966. Authorised Mitsubishi Electric, ABB and Schmersal partner, Ahmedabad and Vadodara.',
};

const ld = graph(
  webPageNode({
    path: '/',
    name: 'SSC Control Pvt Ltd, industrial automation and electrical distribution',
    description: metadata.description,
    extra: { about: orgRef },
  }),
  offerCatalogNode(),
);

const wa = (text) => `https://wa.me/${COMPANY.phoneHref.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
const WA_HELLO = wa('Hi SSC Control, I would like to talk to an engineer.');
const WA_URGENT = wa('Hi SSC Control, we have a breakdown and need help. The part or problem is: ');

const PATHS = [
  { t: 'Building a panel', d: 'Switchgear, enclosures, terminals and cooling that work together, for every type of panel.', cta: 'See panel solutions', href: '/solutions/panel-builders' },
  { t: 'Building a machine', d: 'Control, motion and safety for your machine, from the first drawing to commissioning.', cta: 'See machine solutions', href: '/solutions/machine-builders' },
  { t: 'Running a plant', d: 'Automate a line, connect your machines and see your production in real time.', cta: 'See plant automation', href: ROUTES.industrialAutomation },
  { t: 'Fixing a breakdown', d: 'Send a photo of the part or the fault code. An engineer will help you find the way forward.', cta: 'WhatsApp an engineer', href: WA_URGENT, urgent: true },
];

const MILESTONES = [
  { y: '1966', t: 'The beginning', d: 'Jayant and Sushila Maniar found the company in Ludhiana.' },
  { y: '1978', t: 'Growing across cities', d: 'From Vadodara, a second base opens in Ahmedabad.' },
  { y: '1988', t: 'Second generation', d: 'The business turns towards sensors and automation.' },
  { y: '2008', t: 'Machine safety', d: 'Partnerships with Schmersal, nVent Hoffman and Unison.' },
  { y: '2021', t: 'A new chapter', d: 'With the third generation on board, SSC Control Pvt Ltd is formed and panel manufacturing begins.' },
  { y: 'Next', t: 'Engineering for India', d: 'Automation, robotics and industrial software, wherever industry is being built.', next: true },
];

const SOLUTIONS = [
  { t: 'Industrial Automation', d: 'PLCs, drives, HMIs and servo systems, engineered around your process.', img: '/solution-industrial-automation.jpg', href: ROUTES.industrialAutomation },
  { t: 'Industrial Safety', d: 'Machine safety up to PLe that protects people and keeps production moving.', img: '/solution-industrial-safety.jpg', href: ROUTES.industrialSafety },
  { t: 'Robotics', d: 'Mitsubishi Electric robots with vision, for picking, placing and handling.', img: '/solution-robotics.jpg', href: ROUTES.robotics },
  { t: 'Industrial Software', d: 'SCADA, MES and IIoT that turn machine data into decisions.', img: '/solution-industrial-software.webp', href: ROUTES.industrialSoftware },
  { t: 'Panel Manufacturing', d: 'Control and power panels, designed and built by SSC Automation.', img: '/solution-panel-manufacturing.jpg', href: ROUTES.panelManufacturing, external: true },
  { t: 'Product Distribution', d: 'Genuine components from global brands, with the engineering advice to use them well.', img: '/solution-product-distribution.jpg', href: ROUTES.productDistribution },
];

const FIGURES = [
  { n: '60', l: 'years in industry' },
  { n: '3', l: 'generations of leadership' },
  { n: '50+', l: 'people on the team' },
  { n: '15+', l: 'brand partners' },
];

const PARTNERS = [
  { slug: 'mitsubishi', name: 'Mitsubishi Electric', logo: '/logos/mitsubishi.svg', d: 'PLCs, HMIs, servo motors, VFDs, robots and switchgear for complete factory automation.' },
  { slug: 'abb', name: 'ABB', logo: '/logos/abb-card.svg', d: 'Switchgear, drives, contactors and automation components for machine and panel builders.' },
  { slug: 'nvent', name: 'nVent Hoffman', logo: '/logos/nvent.svg', d: 'Enclosures, cable management and cooling that protect your electrical equipment.' },
  { slug: 'hicool', name: 'Hicool', logo: '/logos/hicool.png', d: 'Axial fans, compact fans and blowers that keep panels and machines cool.' },
  { slug: 'connectwell', name: 'Connectwell', logo: '/logos/connectwell-brand.svg', d: 'Terminal blocks and wiring accessories for safe, tidy panel connections.' },
  { slug: 'schmersal', name: 'Schmersal', logo: '/logos/schmersal.svg', d: 'Safety switches, interlocks and relays for machine guarding up to PLe.' },
];

// icons are the electrical line symbols for each part
const TOOLS = [
  { t: 'Motor starter', href: ROUTES.tools.motorStarter, icon: <><path d="M24 2v12M24 34v12" /><rect x="14" y="14" width="20" height="20" /><path d="M14 14l20 20M34 14L14 34" /></> },
  { t: 'Drive (VFD)', href: ROUTES.tools.vfd, icon: <><path d="M24 2v7M24 39v7" /><rect x="9" y="9" width="30" height="30" /><path d="M9 39L39 9M14 18q3-5 6 0t6 0M23 31q3-5 6 0t6 0" /></> },
  { t: 'Panel AC', href: ROUTES.tools.panelAc, icon: <><rect x="6" y="5" width="24" height="38" rx="1.5" /><path d="M11 15h14M11 24h14M11 33h14" /><rect x="30" y="13" width="12" height="22" rx="1.5" /><circle cx="36" cy="20" r="3" /><path d="M33 27h6M33 31h6" /></> },
];

const Prompt = ({ children }) => (
  <div className="hp-prompt">
    <p>{children}</p>
    <Link href={ROUTES.enquiry} className="ui-btn ui-btn-primary">Talk to an engineer</Link>
  </div>
);

const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>;

export default function HomePage() {
  return (
    <main className="page-home hp">
      <JsonLd data={ld} />
      {/* HERO */}
      <section className="hero">
        <CadBackdrop />
        <div className="hero-content">
          <div className="hero-tag">Since 1966</div>
          <h1>60 years strong. <span>Engineering India&rsquo;s next 60.</span></h1>
          <p>We help factories, machine builders and panel builders automate, protect and power what they make, with our engineers and the world&rsquo;s leading brands.</p>
          <div className="hero-btns">
            <Link href={ROUTES.enquiry} className="ui-btn ui-btn-primary">Talk to an engineer</Link>
            <Ext href={WA_HELLO} className="ui-btn ui-btn-outline">WhatsApp us</Ext>
          </div>
          <div className="hp-reply">Our team replies within 2 business hours.</div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="hp-trust">
        <h2>Trusted by leading manufacturers</h2>
        <ul>
          {CLIENTS.map((c) => <li key={c.name}><img src={c.logo} alt={c.name} decoding="async" /></li>)}
        </ul>
      </section>

      {/* PATHS */}
      <section className="hp-band hp-grey">
        <div className="hp-in">
          <header className="hp-head"><h2>What are you working on?</h2></header>
          <div className="hp-paths">
            {PATHS.map((p) => {
              const body = (<><h3>{p.t}</h3><p>{p.d}</p><span className="hp-go">{p.cta}</span></>);
              return p.urgent
                ? <Ext key={p.t} href={p.href} className="hp-path hp-urgent">{body}</Ext>
                : <Link key={p.t} href={p.href} className="hp-path">{body}</Link>;
            })}
          </div>
        </div>
      </section>

      {/* LEGACY */}
      <section className="reel-section">
        <div className="reel-inner">
          <div className="reel-head">
            <h2 className="reel-title">Three generations. One promise: to serve you and be with you.</h2>
            <p className="reel-text">Those words were on our shopfront in 1983. The technology has changed many times since. The promise has not.</p>
          </div>
          <div className="hp-then">
            <figure>
              <img src="/heritage/storefront-1983-upright.webp" alt="The Sales & Service Corporation shopfront, garlanded for its 1983 inauguration" loading="lazy" decoding="async" />
              <figcaption><b>1983</b> Sales &amp; Service Corporation, our original name</figcaption>
            </figure>
            <figure>
              <img src="/solution-panel-manufacturing.jpg" alt="Engineers working on control panels at SSC Automation" loading="lazy" decoding="async" />
              <figcaption><b>Today</b> Designing and building control panels</figcaption>
            </figure>
          </div>
          <ol className="hp-line">
            {MILESTONES.map((m) => (
              <li key={m.y} className={m.next ? 'next' : undefined}>
                <div className="hp-y">{m.y}</div>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </li>
            ))}
          </ol>
          <Link href="/about/heritage" className="ui-link hp-light">Read our full story</Link>
        </div>
      </section>

      {/* VISION */}
      <section className="hp-band">
        <div className="hp-in hp-vision">
          <div>
            <h2>Built on trust. Moving towards engineering at national scale.</h2>
            <p>We began by supplying components. Today we also design, build, automate and make machines safe. Our vision is to be a leading engineering company, with people at our core, driving the automation and electrification that help build the nation.</p>
            <Link href="/about" className="ui-link">Our vision and values</Link>
          </div>
          <dl>
            {FIGURES.map((f) => <div key={f.l}><dt>{f.l}</dt><dd>{f.n}</dd></div>)}
          </dl>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="hp-band hp-grey" id="solutions">
        <div className="hp-in">
          <header className="hp-head">
            <h2>One engineering partner, from component to complete line</h2>
          </header>
          <div className="hp-sols">
            {SOLUTIONS.map((s) => {
              const body = (<><img src={s.img} alt="" loading="lazy" decoding="async" /><div><h3>{s.t}</h3><p>{s.d}</p><span className="hp-go">{s.external ? 'Visit SSC Automation' : 'Explore'}</span></div></>);
              return s.external
                ? <Ext key={s.t} href={s.href} className="hp-sol">{body}</Ext>
                : <Link key={s.t} href={s.href} className="hp-sol">{body}</Link>;
            })}
          </div>
          <Prompt>Not sure where to start? Tell us about your application.</Prompt>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="hp-band" id="partners">
        <div className="hp-in">
          <header className="hp-head">
            <h2>Global technology, backed by our engineers</h2>
          </header>
          <div className="hp-partners">
            {PARTNERS.map((p) => (
              <Link key={p.slug} href={`/partners/${p.slug}`} className="partner-card">
                <div className="pc-logo"><img src={p.logo} alt="" loading="lazy" decoding="async" /></div>
                <div className="pc-body">
                  <h3 className="pc-name">{p.name}</h3>
                  <p className="pc-desc">{p.d}</p>
                  <span className="pc-link">Know more &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="hp-center"><Link href={ROUTES.partners} className="ui-link">Explore all our partners</Link></div>
        </div>
      </section>

      {/* PROOF */}
      <section className="hp-band hp-grey">
        <div className="hp-in">
          <header className="hp-head"><h2>Relationships built over six decades</h2></header>
          <div className="testi-grid">
            {TESTIMONIALS.map((t) => (
              <figure className="testi-card" key={t.author}>
                <blockquote className="testi-quote">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>
                  <div className="testi-author">{t.author}</div>
                  <div className="testi-role">{t.role}, {t.company}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <Prompt>Have a problem that needs the right answer?</Prompt>
        </div>
      </section>

      {/* TOOLS */}
      <section className="hp-band hp-toolband">
        <div className="hp-in hp-tools">
          <div>
            <h2>Free selection tools</h2>
            <p>Find the right size in a minute. No sign-up.</p>
          </div>
          <ul>
            {TOOLS.map((t) => (
              <li key={t.t}><Link href={t.href}><svg viewBox="0 0 48 48" aria-hidden="true">{t.icon}</svg><span>{t.t}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* AWARDS */}
      <section className="hp-band hp-grey hp-awards">
        <div className="hp-in">
          <header className="hp-head"><h2>Recognised across India by the brands we represent</h2></header>
          <AwardsShowcase />
          <div className="hp-center"><Link href="/about/awards" className="ui-link">See all awards</Link></div>
        </div>
      </section>

      {/* 60-YEAR FILM */}
      {REEL.url && (
        <section className="hp-band hp-film">
          <div className="hp-in">
            <header className="hp-head"><h2>Watch 60 years in one film</h2></header>
            <div className="reel-frame">
              <iframe className="reel-video" src={toEmbedSrc(REEL.url)} title={REEL.title} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen />
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-section" id="contact">
        <CadBackdrop variant="rung" grid={false} />
        <div className="cta-inner">
          <h2>Let&rsquo;s build what comes next.</h2>
          <p>Tell us what you are making, fixing or planning. An engineer will take it from there.</p>
          <div className="cta-btns">
            <Link href={ROUTES.enquiry} className="ui-btn ui-btn-primary">Talk to an engineer</Link>
            <a href={`tel:${COMPANY.phoneHref}`} className="ui-btn ui-btn-outline">Call {COMPANY.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
