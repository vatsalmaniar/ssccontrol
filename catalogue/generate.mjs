// SSC Product Catalogue generator.
// Reads the live website data (data/brands/*.js + data/products.js) and emits
// print-ready A4 HTML catalogues. Every brand goes down to its category pages:
// each category lists its ranges with photo, description and ratings. Single
// part numbers stay on the website; each category links to its page there.
//
//   node catalogue/generate.mjs                  -> every brand + complete + index
//   node catalogue/generate.mjs mitsubishi abb   -> only the listed brands
//   node catalogue/generate.mjs --combined       -> only the complete catalogue
//
// The pages are filled in the browser (script at the end of each file), so a
// category never splits from its heading and page numbers are always right.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PRODUCT_PAGES } from '../data/products.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Company facts (mirrors data/site.js COMPANY; that file uses a Next.js path
// alias we can't resolve in plain Node, so we keep the stable subset here).
const COMPANY = {
  name: 'SSC Control Pvt Ltd',
  legalName: 'SSC Control Pvt. Ltd.',
  cin: 'U51909GJ2021PTC122539',
  email: 'sales@ssccontrol.com',
  phone: '+91 93130 80866',
  phoneHref: '+919313080866',
  address: ['E-12, Siddhivinayak Tower,', 'S.G. Highway, Makarba,', 'Ahmedabad, Gujarat 380051'],
  blurb:
    'SSC Control has worked in industrial automation, machine safety and electrical distribution for 60 years, from Ahmedabad and Vadodara.',
};

// ---- CLI ------------------------------------------------------------------
// Brand order (owner, 29 Nov 2026): Mitsubishi, nVent Hoffman, Schmersal, Hicool,
// Connectwell, ABB, then the rest.
const ALL_SLUGS = [
  'mitsubishi', 'nvent', 'schmersal', 'hicool', 'connectwell', 'abb',
  'secure', 'gic', 'klauke', 'hummel', 'novotecnik', 'unison',
  // 'axelon', // hidden for now (owner, 29 Nov 2026)
];
const argv = process.argv.slice(2).filter(Boolean);
const combined = argv.includes('--combined');
const picked = argv.filter((a) => !a.startsWith('--'));
const unknown = picked.filter((s) => !ALL_SLUGS.includes(s));
if (unknown.length) {
  console.error(`Unknown brand slug(s): ${unknown.join(', ')}. Known: ${ALL_SLUGS.join(', ')}`);
  process.exit(1);
}
const slugs = picked.length ? picked : ALL_SLUGS;

// Brand data files use `export default`; load each requested slug explicitly.
const brands = {};
for (const slug of slugs) {
  const mod = await import(`../data/brands/${slug}.js`);
  brands[slug] = mod.default;
}

// ---- helpers -------------------------------------------------------------
const esc = (s = '') =>
  String(s)
    .replace(/mm2\b/g, 'mm²')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Photos are read from public/ and downscaled once into assets/thumbs, so the
// PDFs stay small. A query string on a photo address is ignored.
const THUMBS = path.join(__dirname, 'assets/thumbs');
fs.mkdirSync(THUMBS, { recursive: true });
const IMG_MAP = {};
async function makeThumb(url) {
  const src = path.join(ROOT, 'public', url.split('?')[0]);
  if (!fs.existsSync(src)) throw new Error(`Photo not found: ${url}`);
  const name = `${url.split('?')[0].replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-')}.jpg`;
  const out = path.join(THUMBS, name);
  if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(src).mtimeMs) {
    await sharp(src).flatten({ background: '#ffffff' })
      .resize(380, 380, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  }
  IMG_MAP[url] = `assets/thumbs/${name}`;
}
const photos = new Set();
for (const b of Object.values(brands)) {
  for (const c of b.categories || []) {
    const page = PRODUCT_PAGES[`${b.slug}/${c.slug}`];
    if (page) page.series.forEach((r) => r.image && photos.add(r.image));
    else if (c.image) photos.add(c.image);
  }
}
await Promise.all([...photos].map(makeThumb));
const img = (url) => IMG_MAP[url] || '';

// SSC 60th-anniversary logo (downscaled copies in catalogue/assets), inlined ONCE
// in the stylesheet as background-images so they aren't repeated per page.
const logoColor = fs.readFileSync(path.join(__dirname, 'assets/logo-color.png')).toString('base64');
const logoWhite = fs.readFileSync(path.join(__dirname, 'assets/logo-white.png')).toString('base64');
const LOGO_COLOR = `data:image/png;base64,${logoColor}`;
const LOGO_WHITE = `data:image/png;base64,${logoWhite}`;

// Geist (the website's typeface), inlined once so the PDF matches the site.
const GEIST = path.join(ROOT, 'node_modules/geist/dist/fonts/geist-sans');
const font = (file) => fs.readFileSync(path.join(GEIST, file)).toString('base64');
const FONT_FACES = [
  ['Geist-Regular.woff2', 400],
  ['Geist-Medium.woff2', 500],
  ['Geist-SemiBold.woff2', 600],
]
  .map(([f, w]) => `@font-face{font-family:'Geist';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${font(f)}) format('woff2');}`)
  .join('\n');

// Static engineering drawing for the cover (same language as the website headers):
// supply, transformer, main breaker, busbar and three motor feeders.
const COVER_DRAWING = `
<svg class="cv-drawing" viewBox="0 0 360 330" aria-hidden="true">
  <g class="d">
    <path d="M180 0 V40"/><circle cx="180" cy="56" r="16"/><circle cx="180" cy="80" r="16"/>
    <path d="M180 96 V120"/><rect x="168" y="120" width="24" height="24"/><path d="M168 120 L192 144 M192 120 L168 144"/>
    <path d="M180 144 V170"/><path class="b" d="M40 170 H320"/>
    ${[90, 180, 270].map((x) => `
    <path d="M${x} 170 V200"/><rect x="${x - 9}" y="200" width="18" height="18"/><path d="M${x - 9} 218 L${x + 9} 200"/>
    <path d="M${x} 218 V240 M${x - 8} 240 H${x + 8} M${x - 8} 248 H${x + 8} M${x} 248 V270"/>
    <circle cx="${x}" cy="292" r="20"/><path d="M${x} 312 V322 M${x - 10} 322 H${x + 10}"/>`).join('')}
  </g>
  <g class="t">
    <text x="194" y="22">415V 3Φ 50Hz</text><text x="204" y="72">TR-1</text><text x="200" y="137">Q1</text><text x="40" y="162">MCC-01 BUS</text>
    ${[90, 180, 270].map((x, i) => `<text x="${x}" y="297" text-anchor="middle" class="m">M</text>`).join('')}
  </g>
</svg>`;

// ---- print stylesheet (Nov 2026 refresh: mirrors the website) -------------
// Note: highlighted text uses solid blue, not the website's gradient text —
// Chrome's PDF printer renders background-clip:text with solid blocks.
const CSS = `
${FONT_FACES}
:root{
  --ink:#1d1d1f; --ink-2:#6e6e73; --ink-3:#86868b; --surface:#f5f5f7; --hair:#d2d2d7;
  --action:#0a62d9; --grad:linear-gradient(100deg,#0b3a8a 0%,#0a62d9 45%,#2f8bff 100%);
  --line:#b9c6d8; --line-2:#9fb0c8;
  --font:'Geist',system-ui,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0;}
html,body{background:#d2d2d7;font-family:var(--font);color:var(--ink);-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact;}

/* SSC logo: data URI lives here ONCE, reused everywhere via these classes (16:9). */
.ssc-logo{display:inline-block;background-repeat:no-repeat;background-position:left center;background-size:contain;flex:none;}
.ssc-logo.color{background-image:url(${LOGO_COLOR});}
.ssc-logo.white{background-image:url(${LOGO_WHITE});}

/* ---- A4 page frame ---- */
.page{
  position:relative;width:210mm;height:297mm;background:#fff;
  margin:10mm auto;padding:14mm 14mm 11mm;overflow:hidden;
  box-shadow:0 4px 24px rgba(0,0,0,.16);
  display:flex;flex-direction:column;
}
@page{size:A4;margin:0;}
@media print{
  html,body{background:#fff;}
  .page{margin:0;box-shadow:none;page-break-after:always;break-after:page;}
  .page:last-child{page-break-after:auto;}
  .no-print{display:none!important;}
}

/* ---- floating toolbar (screen only) ---- */
.toolbar{position:sticky;top:0;z-index:10;display:flex;justify-content:space-between;align-items:center;
  gap:16px;background:rgba(255,255,255,.9);backdrop-filter:blur(20px);border-bottom:1px solid rgba(0,0,0,.08);color:var(--ink);padding:10px 20px;font-size:13px;}
.toolbar button{background:var(--action);color:#fff;border:none;border-radius:980px;padding:9px 18px;
  font-family:var(--font);font-size:13px;font-weight:500;cursor:pointer;}

.kicker{font-size:12px;font-weight:600;color:var(--action);margin-bottom:8px;}

/* drafting grid (cover, divider) */
.grid-bg{position:absolute;inset:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(10,98,217,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(10,98,217,.05) 1px,transparent 1px),
    linear-gradient(rgba(10,98,217,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(10,98,217,.025) 1px,transparent 1px);
  background-size:30mm 30mm,30mm 30mm,6mm 6mm,6mm 6mm;
  -webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 60%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 60%,transparent 100%);}

/* ---- cover (white, grid paper, drawing) ---- */
.cover{padding:20mm 18mm 16mm;justify-content:space-between;}
.cover-top,.cover-mid,.cover-foot{position:relative;z-index:1;}
.cover-top{display:flex;justify-content:space-between;align-items:flex-start;}
.cover-logo{height:84px;width:150px;margin:-14px 0 0 -26px;}
.cover-tag{font-size:12px;color:var(--ink-2);text-align:right;max-width:180px;line-height:1.5;padding-top:6px;}
.cover-kicker{font-size:15px;font-weight:600;color:var(--action);margin-bottom:12px;}
.cover-title{font-size:60px;font-weight:600;line-height:1.02;letter-spacing:-.045em;color:var(--ink);max-width:150mm;}
.cover-title em{font-style:normal;color:var(--action);}
.cover-sub{margin-top:18px;max-width:115mm;font-size:13.5px;line-height:1.6;color:var(--ink-2);}
.cover-badges{margin-top:22px;display:flex;flex-wrap:wrap;gap:6px;max-width:120mm;}
.cover-badges span{font-size:11px;font-weight:500;color:var(--ink);background:rgba(0,0,0,.045);border-radius:980px;padding:5px 12px;}
.cover-foot{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--ink-2);border-top:1px solid var(--hair);padding-top:14px;}
.cv-drawing{position:absolute;right:10mm;bottom:30mm;width:88mm;height:auto;z-index:0;opacity:.95;}
.cv-drawing .d path,.cv-drawing .d circle,.cv-drawing .d rect{fill:none;stroke:var(--line);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;}
.cv-drawing .d .b{stroke:var(--line-2);stroke-width:2.6;}
.cv-drawing .t text{font-family:var(--font);font-size:9px;letter-spacing:.04em;fill:#9aa8bc;}
.cv-drawing .t .m{font-size:12px;font-weight:600;fill:#8d9bb0;letter-spacing:0;}
.cover-catline{margin-top:12px;font-size:19px;font-weight:500;color:var(--ink);letter-spacing:-.01em;}

/* ---- page header / footer ---- */
.ph{display:flex;align-items:center;gap:14px;padding-bottom:12px;border-bottom:1px solid var(--hair);margin-bottom:14px;}
.ph-logo{height:46px;width:82px;margin:-6px 0 -6px -14px;}
.ph-brand{display:flex;flex-direction:column;line-height:1.25;margin-left:auto;text-align:right;}
.ph-brand-name{font-size:13.5px;font-weight:600;color:var(--ink);}
.ph-brand-sub{font-size:10.5px;color:var(--ink-2);}
.pf-n{min-width:20px;text-align:right;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums;}
.pf{margin-top:auto;padding-top:12px;border-top:1px solid var(--hair);display:flex;justify-content:space-between;font-size:10px;color:var(--ink-3);}

/* ---- intro / about ---- */
.intro{margin-bottom:22px;}
.intro-h{font-size:28px;font-weight:600;letter-spacing:-.035em;color:var(--ink);line-height:1.12;max-width:80%;}
.intro-p{margin-top:10px;font-size:12.5px;line-height:1.6;color:var(--ink-2);max-width:96%;}
.stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;}
.stat{padding:4px 14px 2px;border-left:1px solid var(--hair);}
.stat:first-child{border-left:0;padding-left:0;}
.stat-n{font-size:28px;font-weight:600;letter-spacing:-.04em;line-height:1;color:var(--action);}
.stat-l{margin-top:6px;font-size:11px;font-weight:500;color:var(--ink-2);}

/* ---- table of contents ---- */
.contents-h{font-size:20px;font-weight:600;letter-spacing:-.025em;color:var(--ink);margin-bottom:12px;}
.toc{list-style:none;border-top:1px solid var(--hair);}
.toc li{display:flex;align-items:baseline;gap:14px;padding:7px 2px;border-bottom:1px solid var(--hair);}
.toc-n{font-size:11.5px;font-weight:600;color:var(--action);width:24px;flex:none;font-variant-numeric:tabular-nums;}
.toc-name{font-size:13.5px;font-weight:600;color:var(--ink);}
.toc-label{margin-left:auto;font-size:11px;color:var(--ink-2);}
.toc a,.principals a{flex:1;display:flex;align-items:inherit;gap:14px;color:inherit;text-decoration:none;}
.toc-p{width:26px;flex:none;text-align:right;font-size:12px;font-weight:500;color:var(--ink);font-variant-numeric:tabular-nums;}
.toc.long li{padding:3px 2px;}.toc.long .toc-name{font-size:12.5px;}
.toc.two{display:grid;grid-template-columns:1fr 1fr;column-gap:22px;margin-top:26px;}
.toc.two .toc-name{font-size:11.5px;}.toc.two .toc-p{margin-left:auto;}

/* ---- category sections: heading, then two range cards per row ---- */
.body{flex:1;min-height:0;}
.sec{padding:0 0 10px;}
.body > .sec:not(:first-child){padding-top:16px;}
.sec-top{display:flex;align-items:baseline;gap:10px;}
.sec-n{font-size:13px;font-weight:600;color:var(--action);font-variant-numeric:tabular-nums;}
.sec-name{font-size:21px;font-weight:600;letter-spacing:-.03em;line-height:1.15;color:var(--ink);}
.sec-cont{font-size:11px;font-weight:500;color:var(--ink-3);}
.sec-link{margin-left:auto;font-size:10px;font-weight:500;color:var(--action);text-decoration:none;white-space:nowrap;}
.sec-p{margin-top:5px;font-size:11.5px;line-height:1.5;color:var(--ink-2);max-width:165mm;}
.row{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding-bottom:7px;}
.row.one{grid-template-columns:1fr;}
.rc{display:flex;gap:10px;background:var(--surface);border-radius:12px;padding:6px;}
.rc-media{flex:none;width:27mm;min-height:29mm;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;}
.rc-media img{width:24mm;height:26mm;object-fit:contain;}
.rc-body{flex:1;min-width:0;padding:5px 6px 5px 0;}
.rc.plain .rc-body{padding-left:8px;}
.rc-name{font-size:13px;font-weight:600;letter-spacing:-.015em;line-height:1.2;color:var(--ink);}
.rc-tag{margin-top:1px;font-size:10.2px;font-weight:500;line-height:1.35;color:var(--action);}
.rc-desc{margin-top:3px;font-size:10px;line-height:1.4;color:var(--ink-2);}
.rc-specs{margin-top:5px;border-top:1px solid var(--hair);padding-top:4px;}
.rc-specs div{display:flex;gap:6px;font-size:9.9px;line-height:1.45;color:var(--ink);}
.rc-specs b{flex:none;width:16mm;font-weight:500;color:var(--ink-2);}
.rc-specs span{flex:1;min-width:0;}
.rc-specs b.w{width:auto;white-space:nowrap;}
/* category without its own page: one wide tile */
.wide{display:flex;gap:16px;background:var(--surface);border-radius:14px;padding:7px;margin-bottom:8px;}
.wide .rc-media{width:46mm;min-height:33mm;}
.wide .rc-media img{width:40mm;height:30mm;}
.wide .rc-body{padding:6px 12px 6px 0;}
.wide.plain .rc-body{padding-left:12px;}
.wide .sec-name{font-size:17px;}
.wide .rc-tag{font-size:11px;margin-top:3px;}
.wide .rc-desc{font-size:11.5px;line-height:1.5;margin-top:6px;}
.chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px;}
.chips span{font-size:10px;font-weight:500;background:#fff;border-radius:980px;padding:4px 10px;}

/* ---- back cover: black drafting sheet ---- */
.back{background:#000;color:#f5f5f7;justify-content:center;}
.back .grid-bg{background-image:
    linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px),
    linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);
  -webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 35%,#000 30%,transparent 100%);mask-image:radial-gradient(ellipse 80% 60% at 50% 35%,#000 30%,transparent 100%);}
.back-inner{position:relative;z-index:1;}
.back-logo{height:64px;width:114px;margin:0 0 30px -20px;}
.back-dim{display:flex;align-items:center;gap:14px;margin-bottom:34px;}
.back-dim-y{font-size:40px;font-weight:600;letter-spacing:-.05em;line-height:1;color:#f5f5f7;}
.back-dim-l{position:relative;flex:1;height:1px;background:rgba(255,255,255,.35);}
.back-dim-l::before,.back-dim-l::after{content:'';position:absolute;top:-8px;width:1px;height:17px;background:rgba(255,255,255,.55);}
.back-dim-l::before{left:0;}.back-dim-l::after{right:0;}
.back-dim-l span{position:absolute;left:50%;top:-8px;transform:translateX(-50%);padding:0 10px;background:#000;font-size:10px;font-weight:500;letter-spacing:.14em;color:#2997ff;white-space:nowrap;}
.back-h{font-size:36px;font-weight:600;letter-spacing:-.04em;line-height:1.08;max-width:75%;}
.back-p{margin-top:14px;font-size:13.5px;line-height:1.6;color:#a1a1a6;max-width:80%;}
.back-grid{margin-top:36px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px;border-top:1px solid rgba(255,255,255,.14);padding-top:24px;}
.bc-label{font-size:11.5px;font-weight:600;color:#2997ff;margin-bottom:8px;}
.bc-text{font-size:12.5px;line-height:1.7;color:rgba(255,255,255,.78);}
.bc-text a{color:rgba(255,255,255,.78);text-decoration:none;}
.back-meta{margin-top:32px;font-size:11px;color:rgba(255,255,255,.4);}

/* ---- principals index (combined) ---- */
.principals{list-style:none;border-top:1px solid var(--hair);margin-top:6px;}
.principals li{display:flex;align-items:center;gap:14px;padding:9px 2px;border-bottom:1px solid var(--hair);}
.pr-bar{width:8px;height:8px;border-radius:50%;flex:none;}
.pr-name{font-size:14px;font-weight:600;color:var(--ink);}
.pr-cat{margin-left:auto;font-size:11px;color:var(--ink-2);}

/* ---- brand divider (combined): white sheet, grid, small brand accent ---- */
.divider{padding:0;justify-content:center;}
.divider .dv-accent{margin-bottom:14px;width:16mm;height:3px;border-radius:2px;background:var(--ac,var(--action));}
.divider .dv-inner{position:relative;z-index:1;padding:0 20mm 0 24mm;}
.dv-kicker{font-size:13px;font-weight:600;color:var(--action);margin-bottom:12px;}
.dv-title{font-size:52px;font-weight:600;line-height:1.03;letter-spacing:-.045em;color:var(--ink);}
.dv-title em{font-style:normal;color:var(--ink-3);}
.dv-sub{margin-top:16px;max-width:120mm;font-size:13.5px;line-height:1.6;color:var(--ink-2);}
.dv-stats{margin-top:28px;display:flex;gap:0;}
.dv-stats > div{display:flex;flex-direction:column;padding:0 22px;border-left:1px solid var(--hair);}
.dv-stats > div:first-child{padding-left:0;border-left:0;}
.dv-n{font-size:30px;font-weight:600;letter-spacing:-.04em;line-height:1;color:var(--action);}
.dv-l{margin-top:6px;font-size:11px;font-weight:500;color:var(--ink-2);}
.divider .pf{position:absolute;left:14mm;right:14mm;bottom:11mm;}
`;

const SITE = 'www.ssccontrol.com';
const lines = (brand) => (brand.categories || []).length;
// `supplyOnly` brands (no signed agreement) never carry partner or warranty wording.
const partner = (brand) => (brand.supplyOnly ? '' : 'Authorised Channel Partner');
const stats = (brand) => (brand.stats || []).map((x) => (/product\s*line/i.test(x.label) ? { ...x, num: lines(brand) }
  // "From / Germany" reads better with the country as the large word
  : /^(from|made in)$/i.test(x.num) ? { num: x.label, label: x.num } : x));
const note = (brand) => (brand.partnerNote || '').replace('genuine products, competitive pricing and', 'genuine products and');
const no = (i) => String(i + 1).padStart(2, '0');
const catId = (brand, i) => `${brand.slug}-${i + 1}`;
const pageOf = (id) => `<span class="toc-p" data-page="${esc(id)}"></span>`;

// ---- page builders -------------------------------------------------------
function coverPage(brand) {
  return `
  <section class="page cover">
    <div class="grid-bg"></div>
    ${COVER_DRAWING}
    <div class="cover-top">
      <span class="cover-logo ssc-logo color" role="img" aria-label="SSC Control"></span>
      <div class="cover-tag">Engineering Industry. Powering Progress.</div>
    </div>
    <div class="cover-mid">
      <div class="cover-kicker">Product Catalogue &middot; 2026&ndash;2027</div>
      <h1 class="cover-title">${esc(brand.title)} <em>${esc(brand.titleEm || '')}</em></h1>
      <p class="cover-sub">${esc(brand.heroSub || brand.partnerNote || '')}</p>
      <div class="cover-badges">
        ${(brand.badges || []).map((b) => `<span>${esc(b)}</span>`).join('')}
      </div>
    </div>
    <div class="cover-foot">
      <span>${esc(COMPANY.legalName)}</span>
      <span>${partner(brand) ? `${partner(brand)}${brand.since ? ` &middot; Since ${brand.since}` : ''}` : SITE}</span>
    </div>
  </section>`;
}

function introPage(brand) {
  const cats = brand.categories || [];
  return `
  <section class="page">
    ${pageHeader(brand)}
    <div class="intro">
      <div class="kicker">About SSC Control</div>
      <h2 class="intro-h">${esc(brand.name)} from SSC Control</h2>
      <p class="intro-p">${esc(COMPANY.blurb)} ${esc(note(brand))}</p>
      <div class="stats">
        ${stats(brand).map((s) => `<div class="stat"><div class="stat-n">${esc(s.num)}</div><div class="stat-l">${esc(s.label)}</div></div>`).join('')}
      </div>
    </div>
    <div class="contents">
      <div class="kicker">${esc(brand.catsLabel || 'Product Range')}</div>
      <h3 class="contents-h">Contents</h3>
      <ol class="toc${cats.length > 16 ? ' long' : ''}">
        ${cats.map((c, i) => `<li><a href="#${catId(brand, i)}"><span class="toc-n">${no(i)}</span><span class="toc-name">${esc(c.name)}</span><span class="toc-label">${esc(c.label || '')}</span>${pageOf(catId(brand, i))}</a></li>`).join('')}
      </ol>
    </div>
    ${pageFooter(partner(brand))}
  </section>`;
}

// One range inside a category: photo, name, description and its ratings.
function rangeCard(r) {
  const specs = (r.features || []).map((f) => {
    const at = f.indexOf(': ');
    return at > 0 && at < 22
      ? `<div><b${f.slice(0, at).split(' ').some((w) => w.length > 11) ? ' class="w"' : ''}>${esc(f.slice(0, at))}</b><span>${esc(f.slice(at + 2))}</span></div>`
      : `<div><span>${esc(f)}</span></div>`;
  }).join('');
  return `<article class="rc${r.image ? '' : ' plain'}">
      ${r.image ? `<div class="rc-media"><img src="${esc(img(r.image))}" alt="${esc(r.name)}" /></div>` : ''}
      <div class="rc-body">
        <h4 class="rc-name">${esc(r.name)}</h4>
        ${r.tag ? `<div class="rc-tag">${esc(r.tag)}</div>` : ''}
        ${r.desc ? `<p class="rc-desc">${esc(r.desc)}</p>` : ''}
        ${specs ? `<div class="rc-specs">${specs}</div>` : ''}
      </div>
    </article>`;
}

// Blocks for one category. `data-keep` holds a heading together with the next block.
function categoryBlocks(brand, cat, i) {
  const page = PRODUCT_PAGES[`${brand.slug}/${cat.slug}`];
  const id = catId(brand, i);
  if (!page) {
    return `<div class="wide${cat.image ? '' : ' plain'}" id="${id}">
      ${cat.image ? `<div class="rc-media"><img src="${esc(img(cat.image))}" alt="${esc(cat.name)}" /></div>` : ''}
      <div class="rc-body">
        <div class="sec-top"><span class="sec-n">${no(i)}</span><h3 class="sec-name">${esc(cat.name)}</h3></div>
        <div class="rc-tag">${esc(cat.label || '')}</div>
        <p class="rc-desc">${esc(cat.desc || '')}</p>
        <div class="chips">${(cat.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      </div>
    </div>`;
  }
  const url = `${SITE}/partners/${brand.slug}/${cat.slug}`;
  const head = `<div class="sec" id="${id}" data-keep data-name="${esc(cat.name)}" data-no="${no(i)}">
      <div class="sec-top"><span class="sec-n">${no(i)}</span><h3 class="sec-name">${esc(cat.name)}</h3><a class="sec-link" href="https://${url}/">${url}</a></div>
      <p class="sec-p">${esc(cat.desc || page.tagline || '')}</p>
    </div>`;
  const rows = [];
  for (let k = 0; k < page.series.length; k += 2) {
    const pair = page.series.slice(k, k + 2);
    rows.push(`<div class="row${pair.length === 1 ? ' one' : ''}">${pair.map(rangeCard).join('')}</div>`);
  }
  return head + rows.join('');
}

// All categories of a brand in one long run; the page script cuts it into A4 pages.
function categoryPages(brand, foot = partner(brand)) {
  return `
  <div class="flow">
    <section class="page">${pageHeader(brand)}<div class="body"></div>${pageFooter(foot)}</section>
    <div class="blocks">${(brand.categories || []).map((c, i) => categoryBlocks(brand, c, i)).join('')}</div>
  </div>`;
}

function backPage(brand) {
  return `
  <section class="page back">
    <div class="grid-bg"></div>
    <div class="back-inner">
      <span class="back-logo ssc-logo white" role="img" aria-label="SSC Control"></span>
      <div class="back-dim"><span class="back-dim-y">1966</span><span class="back-dim-l"><span>60+ YEARS</span></span><span class="back-dim-y">2027</span></div>
      <h2 class="back-h">Let's power your next project.</h2>
      <p class="back-p">${esc(brand.supplyOnly ? brand.ctaText : `Tell us the machine, the load or the site condition. Our engineers will suggest the right product and help with sizing and technical questions.${brand.slug ? ' Genuine products, full warranty.' : ''}`)}</p>
      <div class="back-grid">
        <div class="back-col">
          <div class="bc-label">Ahmedabad (Head Office)</div>
          <div class="bc-text">${COMPANY.address.map(esc).join('<br/>')}</div>
        </div>
        <div class="back-col">
          <div class="bc-label">Baroda</div>
          <div class="bc-text">31 GIDC Estate, B/h Bank of Baroda,<br/>Makarpura, Vadodara &ndash; 390 010</div>
        </div>
        <div class="back-col">
          <div class="bc-label">Get in touch</div>
          <div class="bc-text"><a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a><br/><a href="tel:${esc(COMPANY.phoneHref)}">${esc(COMPANY.phone)}</a><br/>www.ssccontrol.com</div>
        </div>
      </div>
      <div class="back-meta">GSTIN: 24ABGCS0605M1ZE &nbsp;&middot;&nbsp; CIN: ${esc(COMPANY.cin)}</div>
    </div>
  </section>`;
}

function pageHeader(brand) {
  return `
    <header class="ph">
      <span class="ph-logo ssc-logo color" role="img" aria-label="SSC Control"></span>
      <div class="ph-brand">
        <span class="ph-brand-name">${esc(brand.name)}</span>
        <span class="ph-brand-sub">Product Catalogue 2026&ndash;2027</span>
      </div>
    </header>`;
}

function pageFooter(label) {
  return `
    <footer class="pf">
      <span>${esc(COMPANY.legalName)}${label ? ` &middot; ${label}` : ''}</span>
      <span>${esc(COMPANY.email)} &middot; ${SITE}</span>
      <span class="pf-n"></span>
    </footer>`;
}

// ---- master (combined) pages ---------------------------------------------
function masterCover(list) {
  return `
  <section class="page cover">
    <div class="grid-bg"></div>
    ${COVER_DRAWING}
    <div class="cover-top">
      <span class="cover-logo ssc-logo color" role="img" aria-label="SSC Control"></span>
      <div class="cover-tag">Engineering Industry. Powering Progress.</div>
    </div>
    <div class="cover-mid">
      <div class="cover-kicker">Industrial automation, safety and electrical</div>
      <h1 class="cover-title">SSC Control <em>Pvt. Ltd.</em></h1>
      <div class="cover-catline">Product Catalogue &middot; 2026&ndash;2027</div>
      <p class="cover-sub">${esc(COMPANY.blurb)} Factory automation, machine safety, switchgear, enclosures, metering and robotics, across ${list.length} brands.</p>
      <div class="cover-badges">
        ${list.map((b) => `<span>${esc(b.name)}</span>`).join('')}
      </div>
    </div>
    <div class="cover-foot">
      <span>${esc(COMPANY.legalName)}</span>
      <span>${SITE}</span>
    </div>
  </section>`;
}

const rangeCount = (b) => (b.categories || []).reduce((n, c) => n + (PRODUCT_PAGES[`${b.slug}/${c.slug}`]?.series.length || 0), 0);

function brandsPage(list) {
  const rows = list.map((b) => `<li><a href="#brand-${b.slug}">
        <span class="pr-bar" style="background:${esc(b.accent || '#1466c4')}"></span>
        <span class="pr-name">${esc(b.name)}</span>
        <span class="pr-cat">${lines(b)} categories${rangeCount(b) ? `, ${rangeCount(b)} ranges` : ''}</span>
        ${pageOf(`brand-${b.slug}`)}</a></li>`).join('');
  return `
  <section class="page">
    <header class="ph">
      <span class="ph-logo ssc-logo color" role="img" aria-label="SSC Control"></span>
      <div class="ph-brand"><span class="ph-brand-name">${esc(COMPANY.legalName)}</span><span class="ph-brand-sub">Product Catalogue 2026&ndash;2027</span></div>
    </header>
    <div class="intro">
      <div class="kicker">Brands in this catalogue</div>
      <h2 class="intro-h">${list.length} brands. One engineering team.</h2>
      <p class="intro-p">Each section opens with its list of categories. Every category then shows its ranges with a photo, a short description and the main ratings. The web address beside a category opens the same page on our website, with part numbers and datasheets where we have them.</p>
    </div>
    <ol class="principals">${rows}</ol>
    ${pageFooter('')}
  </section>`;
}

function brandDivider(brand) {
  return `
  <section class="page divider" id="brand-${brand.slug}" style="--ac:${esc(brand.accent || '#0a62d9')}">
    <div class="grid-bg"></div>
    <div class="dv-inner">
      <div class="dv-accent"></div>
      <div class="dv-kicker">${partner(brand) ? `${partner(brand)}${brand.since ? ` &middot; Since ${brand.since}` : ''}` : esc(brand.heroTag || '')}</div>
      <h2 class="dv-title">${esc(brand.title)} <em>${esc(brand.titleEm || '')}</em></h2>
      <p class="dv-sub">${esc(brand.heroSub || note(brand))}</p>
      <div class="dv-stats">
        ${stats(brand).map((s) => `<div><span class="dv-n">${esc(s.num)}</span><span class="dv-l">${esc(s.label)}</span></div>`).join('')}
      </div>
      <ol class="toc two">${(brand.categories || []).map((c, i) => `<li><a href="#${catId(brand, i)}"><span class="toc-n">${no(i)}</span><span class="toc-name">${esc(c.name)}</span>${pageOf(catId(brand, i))}</a></li>`).join('')}</ol>
    </div>
    ${pageFooter('')}
  </section>`;
}

function masterBack() {
  return backPage({});
}

// ---- assemble ------------------------------------------------------------
function buildBrand(brand) {
  return [coverPage(brand), introPage(brand), categoryPages(brand), backPage(brand)].join('\n');
}

// Combined: one cover + list of brands + per brand (divider + categories) + one back.
function buildCombined(list) {
  return [
    masterCover(list),
    brandsPage(list),
    list.map((b) => [brandDivider(b), categoryPages(b, '')].join('\n')).join('\n'),
    masterBack(),
  ].join('\n');
}

// Runs in the browser: cuts each brand's run of blocks into A4 pages, repeats the
// category name on a continued page, then numbers pages and fills the contents.
const PAGINATE = `
document.fonts.ready.then(() => {
  for (const flow of document.querySelectorAll('.flow')) {
    const tpl = flow.querySelector('.page');
    const blocks = [...flow.querySelector('.blocks').children];
    let page, body, head = null;
    const open = () => { page = tpl.cloneNode(true); body = page.querySelector('.body'); flow.before(page); };
    const over = () => body.lastElementChild.getBoundingClientRect().bottom > body.getBoundingClientRect().top + room;
    const room = tpl.querySelector('.body').getBoundingClientRect().height;
    open();
    for (let i = 0; i < blocks.length; i++) {
      const group = [blocks[i]];
      if (blocks[i].hasAttribute('data-keep')) { head = blocks[i]; group.push(blocks[++i]); }
      else if (blocks[i].classList.contains('wide')) head = null;
      body.append(...group);
      if (over() && body.children.length > group.length) {
        open();
        if (head && !group.includes(head)) {
          const c = document.createElement('div');
          c.className = 'sec';
          c.innerHTML = '<div class="sec-top"><span class="sec-n"></span><h3 class="sec-name"></h3><span class="sec-cont">continued</span></div>';
          c.querySelector('.sec-n').textContent = head.dataset.no;
          c.querySelector('.sec-name').textContent = head.dataset.name;
          body.append(c);
        }
        body.append(...group);
      }
      if (over()) document.documentElement.dataset.overflow = (document.documentElement.dataset.overflow || '') + blocks[i].textContent.trim().slice(0, 40) + ';';
    }
    flow.remove();
  }
  const pages = [...document.querySelectorAll('.page')];
  pages.forEach((p, i) => { const n = p.querySelector('.pf-n'); if (n) n.textContent = i + 1; });
  for (const el of document.querySelectorAll('[data-page]')) {
    el.textContent = pages.indexOf(document.getElementById(el.dataset.page).closest('.page')) + 1;
  }
  document.documentElement.dataset.ready = pages.length;
});`;

function htmlDoc(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<style>
${CSS}
</style>
</head>
<body>
<div class="toolbar no-print">
  <span>${esc(title)}</span>
  <button onclick="window.print()">Save as PDF / Print</button>
</div>
${body}
<script>${PAGINATE}</script>
</body>
</html>`;
}

function write(file, content) {
  const out = path.join(__dirname, file);
  fs.writeFileSync(out, content);
  console.log(`  ${file.padEnd(34)} ${(content.length / 1024).toFixed(0)} KB`);
}

const present = slugs.map((s) => brands[s]).filter(Boolean);

if (combined) {
  // One master file: master cover + principals + per-brand sections + back.
  const body = buildCombined(present);
  const title = `SSC Control · Product Catalogue · Complete Range`;
  console.log(`Building combined master catalogue :`);
  write('ssc-catalogue.html', htmlDoc(title, body));
} else {
  // One catalogue file per brand + the consolidated master + an index hub.
  console.log(`Building ${present.length} per-brand + consolidated + index:`);
  const entries = [];
  for (const brand of present) {
    const file = `ssc-catalogue-${brand.slug}.html`;
    const title = `SSC Control · ${brand.name} · Product Catalogue`;
    write(file, htmlDoc(title, buildBrand(brand)));
    entries.push({ brand, file });
  }
  // Consolidated catalogue (all brands in one file) — linked from the hub too.
  write('ssc-catalogue.html', htmlDoc('SSC Control · Product Catalogue · Complete Range', buildCombined(present)));
  write('index.html', indexPage(entries, { file: 'ssc-catalogue.html' }));
}

// ---- catalogue index hub --------------------------------------------------
function indexPage(entries, master) {
  const featured = master
    ? `
      <a class="ix-featured" href="${esc(master.file)}">
        <span class="ixf-left">
          <span class="ixf-kicker">Consolidated</span>
          <span class="ixf-name">Complete Catalogue &mdash; All ${entries.length} Brands</span>
          <span class="ixf-meta">Every category in one document</span>
        </span>
        <span class="ixf-go">Open &rarr;</span>
      </a>`
    : '';
  const cards = entries
    .map(
      (e) => `
      <a class="ix-card" href="${esc(e.file)}">
        <span class="ix-accent" style="background:${esc(e.brand.accent || '#1466c4')}"></span>
        <span class="ix-body">
          <span class="ix-name">${esc(e.brand.name)}</span>
          <span class="ix-meta">${lines(e.brand)} categories &middot; ${rangeCount(e.brand)} ranges</span>
        </span>
        <span class="ix-go">Open &rarr;</span>
      </a>`
    )
    .join('');
  const body = `
  <div class="ix-wrap">
    <header class="ix-head">
      <span class="ix-logo ssc-logo color" role="img" aria-label="SSC Control"></span>
      <div>
        <div class="ix-kicker">Product Catalogues</div>
        <h1 class="ix-title">Brand Catalogues</h1>
        <p class="ix-sub">${esc(COMPANY.legalName)} &middot; ${entries.length} brand catalogues Open a catalogue, then use “Save as PDF”.</p>
      </div>
    </header>
    ${featured}
    <div class="ix-label">Individual brand catalogues</div>
    <div class="ix-grid">${cards}</div>
  </div>`;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>SSC Control · Product Catalogues</title>
<style>
${CSS}
body{background:#fff;}
.ix-wrap{max-width:880px;margin:0 auto;padding:56px 24px 72px;}
.ix-head{display:flex;gap:20px;align-items:center;margin-bottom:36px;}
.ix-logo{height:72px;width:128px;margin-left:-22px;}
.ix-kicker{font-size:15px;font-weight:600;color:var(--action);}
.ix-title{font-size:40px;font-weight:600;color:var(--ink);letter-spacing:-.04em;margin-top:4px;}
.ix-sub{font-size:15px;color:var(--ink-2);margin-top:8px;max-width:560px;line-height:1.55;}
.ix-featured{display:flex;align-items:center;gap:16px;background:var(--surface);border-radius:22px;padding:26px 28px;text-decoration:none;margin-bottom:28px;}
.ix-featured:hover{background:#ededf0;}
.ixf-left{display:flex;flex-direction:column;flex:1;}
.ixf-kicker{font-size:13px;font-weight:600;color:var(--action);}
.ixf-name{font-size:22px;font-weight:600;color:var(--ink);margin-top:5px;letter-spacing:-.02em;}
.ixf-meta{font-size:13px;color:var(--ink-2);margin-top:5px;}
.ixf-go{font-size:14px;font-weight:500;color:#fff;background:var(--action);border-radius:980px;padding:10px 20px;flex:none;}
.ix-label{font-size:13px;font-weight:500;color:var(--ink-2);margin-bottom:12px;}
.ix-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.ix-card{display:flex;align-items:center;gap:14px;background:var(--surface);border-radius:18px;padding:16px 18px;text-decoration:none;}
.ix-card:hover{background:#ededf0;}
.ix-accent{width:8px;height:8px;border-radius:50%;flex:none;}
.ix-body{display:flex;flex-direction:column;flex:1;}
.ix-name{font-size:16px;font-weight:600;color:var(--ink);}
.ix-meta{font-size:12.5px;color:var(--ink-2);margin-top:3px;}
.ix-go{font-size:13px;font-weight:500;color:var(--action);flex:none;}
@media(max-width:640px){.ix-grid{grid-template-columns:1fr;}.ix-head{flex-direction:column;align-items:flex-start;}}
</style></head>
<body>${body}</body></html>`;
}
