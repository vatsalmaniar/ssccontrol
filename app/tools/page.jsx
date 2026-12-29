import { withOg } from '@/lib/og';
import Link from '@/components/SiteLink';
import './tools.css';
import CadBackdrop from '@/components/CadBackdrop';
import JsonLd from '@/components/JsonLd';
import { TOOLS } from '@/lib/llms';
import { graph, breadcrumbNode, webPageNode, abs } from '@/lib/schema';

export const metadata = withOg({
  alternates: { canonical: '/tools' },
  title: 'Free Selection Tools for Panel and Machine Builders',
  description: 'Free engineering tools: select an ABB Type 2 motor starter, size a panel air conditioner, and pick a Mitsubishi VFD, convert HP to kW and find the cable size. No sign-up.',
});

const CARDS = [
  {
    path: '/tools/motor-starter',
    tag: 'ABB, IEC Type 2',
    name: 'Motor Starter Selection',
    text: 'Get the coordinated breaker, contactor and overload relay for your motor.',
    points: ['DOL and star-delta', 'MMS or MCCB protection', '0.06 to 400 kW at 400/415 V'],
  },
  {
    path: '/tools/panel-ac',
    tag: 'nVent Hoffman',
    name: 'Panel AC Selection',
    text: 'Work out the heat load in an enclosure and the panel AC size it needs.',
    points: ['Wall gain plus equipment heat', 'Floor-standing or wall-mounted', 'Shows every step of the working'],
  },
  {
    path: '/tools/vfd',
    tag: 'Mitsubishi Electric',
    name: 'VFD Selection',
    text: 'Pick the drive model and rated current for your motor, supply and duty.',
    points: ['FR-D800 and FR-A800', '230 V single-phase to 400 V', '0.1 to 630 kW, SLD, LD and ND'],
  },
  {
    path: '/tools/hp-to-kw',
    tag: 'Motor power',
    name: 'HP to kW Converter',
    text: 'Convert motor power both ways and see the standard size and approximate amps.',
    points: ['1 HP = 0.746 kW', 'Nearest standard size and next size up', 'HP, kW and amps table'],
  },
  {
    path: '/tools/cable-size',
    tag: 'Power cables',
    name: 'Cable Size Calculator',
    text: 'Find the cable size for your load, length and laying conditions.',
    points: ['Current, voltage drop and short circuit', 'Copper or aluminium, XLPE or PVC', 'Shows every step of the working'],
  },
];

const ld = graph(
  breadcrumbNode([
    ['Home', '/'],
    ['Tools', '/tools'],
  ]),
  webPageNode({
    type: 'CollectionPage',
    path: '/tools',
    name: 'Free selection tools',
    description: metadata.description,
    extra: {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(t.path), name: t.name })),
      },
    },
  }),
);

export default function ToolsPage() {
  return (
    <main>
      <JsonLd data={ld} />
      <header className="tl-hero">
        <CadBackdrop variant="grid" align="right" />
        <div className="tl-hero-inner">
          <nav className="tl-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><span aria-current="page">Tools</span>
          </nav>
          <div className="tl-tag">Free tools</div>
          <h1>Selection tools for panel and machine builders</h1>
          <p>Size the parts for your next panel in a minute, using the manufacturers&apos; own rating tables. Free, no sign-up, and every result can be shared as a link.</p>
        </div>
      </header>
      <div className="tl-hub">
        {CARDS.map((c) => (
          <Link key={c.path} href={c.path + '/'} className="tl-hub-card">
            <span className="tl-tag">{c.tag}</span>
            <h2>{c.name}</h2>
            <p>{c.text}</p>
            <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <span className="tl-hub-go">Open the tool →</span>
          </Link>
        ))}
      </div>
      <section className="tl-hub-cta">
        <h2>Need a selection the tools don&apos;t cover?</h2>
        <p>Send the motor, panel or load details and our engineers will size it with you.</p>
        <Link href="/enquiry/" className="tl-btn tl-btn-primary">Send an enquiry</Link>
      </section>
    </main>
  );
}
