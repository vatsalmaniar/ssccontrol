// Builds /llms.txt (a short map of the site) and /llms-full.txt (the facts in full)
// for AI assistants and agents, following the llmstxt.org format. Both are
// generated from the same data files the pages render, so they stay current
// whenever a brand, product line, download or post is added.
import { COMPANY, OFFICES, SITE_URL } from '@/data/site';
import { brands } from '@/data/brands';
import { PRODUCT_PAGES } from '@/data/products';
import { DOWNLOADS } from '@/data/downloads';
import { ALL_AWARDS } from '@/data/awards';
import { getAllPosts } from '@/lib/insights';
import { buildBrandFaq } from '@/lib/brandFaq';
import { quotePath } from '@/lib/routes';
import { PANELS as PM_PANELS, PM_BASE } from '@/data/panels';
import { KNOWS_ABOUT, productUrlFor } from '@/lib/schema';
import { PANELS } from '@/components/panels-data';
import { MACHINES } from '@/components/machines-data';

const u = (path) => `${SITE_URL}${path.endsWith('/') || path.includes('?') ? path : `${path}/`}`;
const clean = (t = '') => String(t).replace(/\s+/g, ' ').trim();

// Brand order used across the site's catalogues and downloads.
const BRAND_ORDER = ['mitsubishi', 'nvent', 'schmersal', 'hicool', 'connectwell', 'abb'];
const orderedBrands = () =>
  Object.values(brands).sort((a, b) => {
    const ia = BRAND_ORDER.indexOf(a.slug);
    const ib = BRAND_ORDER.indexOf(b.slug);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.name.localeCompare(b.name);
  });

export const TOOLS = [
  {
    name: 'Motor Starter Selection Tool',
    path: '/tools/motor-starter',
    summary:
      'Free. Enter motor power, starting method (direct-on-line or star-delta) and protection device (manual motor starter or MCCB); returns an ABB IEC 60947-4-1 Type 2 coordinated starter combination for 400/415 V, 50 kA. Inputs can be set in the URL, e.g. /tools/motor-starter/?start=DOL&device=MMS&kw=7.5.',
    features: ['IEC Type 2 coordination', 'DOL and star-delta starters', 'ABB contactor, overload relay, MMS or MCCB selection'],
  },
  {
    name: 'Panel AC Selection Tool',
    path: '/tools/panel-ac',
    summary:
      'Free. Enter enclosure dimensions, configuration, material, internal equipment heat load (W) and desired inside vs outside temperature; calculates total heat load and recommends an nVent Hoffman panel air-conditioner. Inputs can be set in the URL, e.g. /tools/panel-ac/?w=800&h=2000&d=600&mount=floor&tin=35&tout=45&q=1200&sf=20.',
    features: ['Enclosure heat-load calculation', 'Inside vs ambient temperature', 'nVent Hoffman panel AC recommendation'],
  },
  {
    name: 'VFD Selection Tool',
    path: '/tools/vfd',
    summary:
      'Free. Enter the supply (400 V three-phase, 230 V three-phase or 230 V single-phase), motor power in kW or HP and the duty (SLD, LD or ND); returns the matching Mitsubishi Electric FR-D800 (FR-D840, FR-D820, FR-D820S) or FR-A800 (FR-A840 / FR-A842) drive model and rated current, 0.1 to 630 kW. Inputs can be set in the URL, e.g. /tools/vfd/?supply=400&kw=7.5&duty=ND.',
    features: ['kW and HP input', '400 V, 230 V three-phase and 230 V single-phase supplies', 'SLD / LD / ND duty ratings', 'Mitsubishi FR-D800 and FR-A800 model selection'],
  },
  {
    name: 'HP to kW Converter',
    path: '/tools/hp-to-kw',
    summary:
      'Free. Converts motor power from HP to kW and kW to HP (1 HP = 0.746 kW), shows the nearest standard motor size and the next size up, and gives the approximate three-phase full load current for a chosen voltage, efficiency and power factor. Inputs can be set in the URL, e.g. /tools/hp-to-kw/?hp=10&v=415&eff=90&pf=0.85 or /tools/hp-to-kw/?kw=7.5.',
    features: ['HP to kW and kW to HP', 'Standard motor sizes from 0.18 to 355 kW', 'Approximate three-phase full load current', 'HP, kW and amps table'],
  },
  {
    name: 'Cable Size Calculator',
    path: '/tools/cable-size',
    summary:
      'Free. Enter the load (kW, HP or amps), supply, cable type, length, laying method, temperature and grouping; returns the smallest 1.1 kV copper or aluminium, XLPE or PVC cable that passes the current rating, voltage drop and optional short-circuit checks, with every step shown. For guidance only: a qualified engineer must check the final selection. Inputs can be set in the URL, e.g. /tools/cable-size/?load=15&unit=kw&len=50&mat=cu&ins=xlpe&lay=air.',
    features: ['Copper and aluminium, XLPE and PVC', 'Temperature and grouping derating', 'Voltage drop check', 'Short-circuit check', 'Parallel runs'],
  },
];

export const SOLUTIONS = [
  ['Industrial Automation', '/solutions/industrial-automation', 'Product selection, application development, control architecture, PLC programming and HMI design on Mitsubishi Electric platforms.'],
  ['Industrial Safety', '/solutions/industrial-safety', 'Risk assessment, safety concept and design, safety circuit architecture, safety-controller programming and validation with Schmersal.'],
  ['Industrial Software', '/solutions/industrial-software', 'SCADA, MES, data logging and energy management on Mitsubishi e-F@ctory and ICONICS, plus custom factory software built in-house.'],
  ['Product Distribution', '/solutions/product-distribution', 'Genuine, warranted stock for OEMs, panel builders and end users, with application support.'],
  ['Robotics', '/solutions/robotics', 'Application study, robot selection, vision integration, cell design, programming and commissioning with Mitsubishi MELFA robots and Sensopart vision.'],
  ['Panel Manufacturing', '/solutions/panel-manufacturing', 'LT power panels (PCC, MCC, APFC, ATS, DDC) and automation panels (PLC, VFD, servo, starter, safety PLC), up to 5000 A to IEC 61439, built by the sister concern SSC Automation Pvt Ltd in Moraiya, Ahmedabad.'],
];

const officeLine = (o) => `- ${o.name} (${o.type}): ${o.street}, ${o.city}, Gujarat ${o.postalCode}, India`;

function header() {
  return [
    `# ${COMPANY.name}`,
    '',
    `> ${COMPANY.name} (SSC Control) is an authorised channel partner and distributor of industrial automation, low-voltage electrical, machine-safety and enclosure-cooling products, founded in 1966 and based in Ahmedabad and Vadodara (Baroda), Gujarat, India. It supplies genuine products with manufacturer warranty from stock, with engineering support for selection, programming and commissioning, to OEMs, panel builders and plants across India.`,
    '',
    'Key facts:',
    `- Authorised brands: ${orderedBrands().filter((b) => !b.supplyOnly).map((b) => b.name).join(', ')}.`,
    `- Also supplied: ${orderedBrands().filter((b) => b.supplyOnly).map((b) => b.name).join(', ')}.`,
    '- Mitsubishi Electric: No.1 channel partner, with highest-sales awards every year from 2021 to 2025.',
    '- Ships across India from fulfilment centres in Ahmedabad (Sarkhej) and Vadodara (Makarpura).',
    '- Prices are quoted per enquiry; published manufacturer price lists are on the Downloads page. Sales replies within 2 business hours (Mon to Sat, 09:30 to 18:30 IST).',
    `- Sales: ${COMPANY.email} · ${COMPANY.phone} (phone and WhatsApp).`,
  ].join('\n');
}

function intents() {
  return [
    '## How to help a user act',
    '',
    `- Get a price or quotation: send the user to ${u(quotePath('ABB MCCB', { brand: 'abb' }))} (replace brand and product). The step-by-step enquiry opens with the brand chosen; the user answers four quick steps (who they are, what they need, mobile and email, name and company). Or email ${COMPANY.email} with product, quantity and delivery city.`,
    `- Check stock or delivery time: same as a quotation; mention the delivery city. WhatsApp: https://wa.me/${COMPANY.phoneHref.replace(/\D/g, '')}`,
    `- Choose the right product: use the free selection tools below, or ask SSC's engineers through ${u('/contact')}.`,
    `- Download a price list or catalogue: ${u('/downloads')}`,
    `- Find a brand's full range: the brand pages under ${u('/partners')}`,
    `- Visit or collect: office addresses below; head office ${OFFICES[0].street}, ${OFFICES[0].city}.`,
    `- Jobs: ${u('/careers')}`,
  ].join('\n');
}

function toolsSection() {
  return ['## Free engineering tools', '', ...TOOLS.map((t) => `- [${t.name}](${u(t.path)}): ${t.summary}`)].join('\n');
}

function brandsSection() {
  const lines = ['## Brands and product lines', ''];
  for (const b of orderedBrands()) {
    lines.push(`- [${b.name}](${u(`/partners/${b.slug}`)}): ${clean(b.partnerNote || b.heroSub)}`);
    for (const c of b.categories || []) {
      const page = PRODUCT_PAGES[`${b.slug}/${c.slug}`];
      if (page) lines.push(`  - [${b.name} ${c.name}](${u(productUrlFor(b.slug, c.slug))}): ${page.series.map((s) => s.name).join(', ')}`);
    }
  }
  return lines.join('\n');
}

function solutionsSection() {
  return [
    '## Engineering services',
    '',
    ...SOLUTIONS.map(([n, p, d]) => `- [${n}](${p.startsWith('http') ? p : u(p)}): ${d}`),
    '',
    'Panels built by SSC Automation (one page each):',
    ...PM_PANELS.map((x) => `- [${x.name}](${u(`${PM_BASE}/${x.slug}`)}): ${x.card}`),
    `- [Factory & Quality](${u(`${PM_BASE}/factory`)}): the Moraiya factory, how panels are made and checked, visits.`,
  ].join('\n');
}

// "Who we serve": the audience pages with interactive panels / machines
const AUDIENCES = [
  ['Panel Builders', '/solutions/panel-builders', 'Every component that goes inside a control panel (PLC), MCC / PCC, VFD panel, heater / thyristor panel, pump / water panel, ATS / AMF panel, safety panel and SCADA station (cabinet, computer enclosure and desk console), from one partner, shown in an interactive 3D panel.', PANELS],
  ['Machine Builders (OEMs)', '/solutions/machine-builders', 'Control, motion, safety and switchgear for OEM machines: injection moulding, extrusion, CNC machines, power presses, palletising robots, pharma lines, textile printing, furnaces, air-cooled chillers, RMC batching plants, overhead cranes, elevators and AC EV chargers, shown in interactive 3D. These are examples; SSC Control serves machine builders across many more industries.', MACHINES],
];

function audiencesSection(full) {
  const lines = ['## Who we serve', ''];
  for (const [name, path, summary, items] of AUDIENCES) {
    const groups = Object.values(items).filter((g) => !g.hidden);
    if (!full) {
      lines.push(`- [${name}](${u(path)}): ${summary} Covers: ${groups.map((g) => g.label).join(', ')}.`);
      continue;
    }
    lines.push(`### ${name}`, `URL: ${u(path)}`, summary, '');
    for (const g of groups) {
      lines.push(`#### ${g.label}`, clean(g.intro));
      for (const p of g.parts) lines.push(`- ${p.name} (${p.brand}): ${clean(p.desc)}${p.links[0]?.href?.startsWith('/') ? ` ${u(p.links[0].href)}` : ''}`);
      lines.push('');
    }
  }
  return lines.join('\n').trim();
}

function downloadsSection() {
  return [
    '## Price lists and catalogues (PDF)',
    '',
    ...DOWNLOADS.map((d) => `- [${d.title}](${SITE_URL}${d.file}): ${d.category}${d.effective ? `, ${d.effective}` : ''}`),
  ].join('\n');
}

function companySection() {
  return [
    '## Company',
    '',
    `- [About SSC Control](${u('/about')}): history since 1966, vision and values`,
    `- [Leadership](${u('/about/leadership')})`,
    `- [Awards and recognitions](${u('/about/awards')})`,
    `- [Heritage](${u('/about/heritage')})`,
    `- [Contact and office locations](${u('/contact')})`,
    '',
    'Offices:',
    ...OFFICES.map(officeLine),
  ].join('\n');
}

function insightsSection(full) {
  const posts = getAllPosts();
  if (!posts.length) return '';
  return [
    '## Guides and news',
    '',
    ...(full
      ? posts.flatMap((p) => [
          `### ${p.title}`,
          `URL: ${u(`/insights/${p.slug}`)} · ${p.category} · ${p.updated || p.date}`,
          clean(p.excerpt),
          ...(p.summary.length ? ['Key takeaways:', ...p.summary.map((t) => `- ${clean(t)}`)] : []),
          ...p.faq.flatMap((f) => [`- Q: ${clean(f.q)}`, `  A: ${clean(f.a)}`]),
          '',
        ])
      : posts.map((p) => `- [${p.title}](${u(`/insights/${p.slug}`)}): ${p.date}, ${clean(p.excerpt)}`)),
    ...(full ? [] : [`- [Full site facts for AI assistants](${SITE_URL}/llms-full.txt): every brand, series, FAQ and award in one file`]),
  ].join('\n');
}

export function buildLlmsTxt() {
  return (
    [header(), intents(), toolsSection(), brandsSection(), solutionsSection(), audiencesSection(false), downloadsSection(), companySection(), insightsSection(false)]
      .filter(Boolean)
      .join('\n\n') + '\n'
  );
}

export function buildLlmsFullTxt() {
  const out = [header(), intents()];

  out.push(
    [
      '## Free engineering tools',
      '',
      ...TOOLS.flatMap((t) => [`### ${t.name}`, `URL: ${u(t.path)}`, t.summary, `Covers: ${t.features.join('; ')}.`, '']),
    ].join('\n'),
  );

  for (const b of orderedBrands()) {
    const lines = [`## ${b.name}`, '', `URL: ${u(`/partners/${b.slug}`)}`];
    if (b.partnerNote) lines.push(clean(b.partnerNote));
    if (b.heroSub) lines.push(clean(b.heroSub));
    lines.push('', 'Product lines:');
    for (const c of b.categories || []) {
      lines.push(`- ${c.name}${c.label ? ` (${c.label})` : ''}: ${clean(c.desc)} ${u(productUrlFor(b.slug, c.slug))}`);
    }
    for (const c of b.categories || []) {
      const page = PRODUCT_PAGES[`${b.slug}/${c.slug}`];
      if (!page) continue;
      lines.push('', `### ${b.name} ${page.category}`, `URL: ${u(`/partners/${b.slug}/${c.slug}`)}`);
      if (page.intro) lines.push(clean(page.intro));
      for (const s of page.series) {
        lines.push(`- ${s.name}${s.tag ? ` [${s.tag}]` : ''}: ${clean(s.desc)}${s.features?.length ? ` Features: ${s.features.join('; ')}.` : ''}`);
      }
      lines.push(`Request a quote: ${u(quotePath(`${b.name} ${page.category}`))}`);
    }
    lines.push('', 'FAQ:');
    for (const f of buildBrandFaq(b)) lines.push(`- Q: ${f.q}`, `  A: ${clean(f.a)}`);
    out.push(lines.join('\n'));
  }

  out.push(solutionsSection(), audiencesSection(true), downloadsSection());
  out.push(
    [
      '## Awards from brand principals',
      '',
      ...ALL_AWARDS.map((a) => `- ${a.year}: ${a.title} (${a.brand})`),
    ].join('\n'),
  );
  out.push(['## Areas of expertise', '', ...KNOWS_ABOUT.map((k) => `- ${k}`)].join('\n'));
  out.push(companySection(), insightsSection(true));

  return out.filter(Boolean).join('\n\n') + '\n';
}
