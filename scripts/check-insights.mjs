#!/usr/bin/env node
// Pre-publish checks for /content/insights posts. Run: npm run check:insights
// (optionally with one or more file names). The rules come from docs/INSIGHTS_SOP.md.
// ERROR = must fix before publishing. WARN = fix unless there is a reason not to.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'content', 'insights');
const CATEGORIES = ['News & Awards', 'Partner Updates', 'Technical Guides', 'Project Stories', 'Company'];
const GENERIC_AUTHORS = /^(SSC Control( Technical Team)?|Admin|Team)$/i;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// ---- Every internal route that exists, so links can be checked ----------
function knownRoutes() {
  const routes = new Set(['/']);
  const walk = (dir, base = '') => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || e.name.startsWith('[') || e.name === 'api') continue;
      const sub = path.join(dir, e.name);
      const route = `${base}/${e.name}`;
      if (fs.existsSync(path.join(sub, 'page.jsx'))) routes.add(route);
      walk(sub, route);
    }
  };
  walk(path.join(ROOT, 'app'));
  const brandsIdx = fs.readFileSync(path.join(ROOT, 'data/brands/index.js'), 'utf8');
  const block = brandsIdx.slice(brandsIdx.indexOf('export const brands = {'));
  for (const m of block.slice(0, block.indexOf('};')).matchAll(/^\s*([a-z0-9]+),/gm)) routes.add(`/partners/${m[1]}`);
  const products = fs.readFileSync(path.join(ROOT, 'data/products.js'), 'utf8');
  for (const m of products.matchAll(/^\s*['"]([a-z0-9-]+\/[a-z0-9-]+)['"]\s*:/gm)) routes.add(`/partners/${m[1]}`);
  // Part number pages: data/items/<brand>.json, one page per slug.
  const itemsDir = path.join(ROOT, 'data/items');
  for (const f of fs.readdirSync(itemsDir)) {
    if (!/^[a-z0-9]+\.json$/.test(f)) continue;
    for (const i of JSON.parse(fs.readFileSync(path.join(itemsDir, f), 'utf8'))) routes.add(`/partners/${f.slice(0, -5)}/${i.slug}`);
  }
  const panels = fs.readFileSync(path.join(ROOT, 'data/panels.js'), 'utf8');
  for (const m of panels.matchAll(/^\s*slug: '([a-z0-9-]+)'/gm)) routes.add(`/solutions/panel-manufacturing/${m[1]}`);
  // Drafts aren't built in production, so only a draft may link to another draft.
  const drafts = new Set();
  for (const f of fs.readdirSync(DIR)) {
    if (!f.endsWith('.md')) continue;
    const r = `/insights/${f.slice(0, -3)}`;
    if (matter(fs.readFileSync(path.join(DIR, f), 'utf8')).data.draft) drafts.add(r);
    else routes.add(r);
  }
  return { routes, drafts };
}

const norm = (href) => href.split(/[?#]/)[0].replace(/\/$/, '') || '/';
const n_words = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const words = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);

function check(file, routes) {
  const out = [];
  const err = (m) => out.push(['ERROR', m]);
  const warn = (m) => out.push(['WARN ', m]);
  const slug = file.replace(/\.md$/, '');
  const { data: fm, content } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'));
  const guide = fm.category === 'Technical Guides';

  // Identity and metadata
  if (!SLUG_RE.test(slug)) err(`file name must be lowercase-words-with-hyphens.md`);
  if (slug.split('-').length > 9) warn(`slug is long (${slug.split('-').length} words); 3 to 7 keyword words is ideal`);
  if (!fm.title) err('missing title');
  if (!fm.metaTitle) err('missing metaTitle');
  else if (fm.metaTitle.length > 60) err(`metaTitle is ${fm.metaTitle.length} chars; keep it to 60 or less (it gets " | SSC Control" added)`);
  if (!(fm.date instanceof Date)) err('date must be YYYY-MM-DD');
  else if (fm.date > new Date() && !fm.draft) warn('date is in the future');
  if (fm.updated && !(fm.updated instanceof Date)) err('updated must be YYYY-MM-DD');
  if (!CATEGORIES.includes(fm.category)) err(`category must be one of: ${CATEGORIES.join(', ')}`);
  const ex = (fm.excerpt || '').length;
  if (!ex) err('missing excerpt (used as the meta description)');
  else if (ex < 110 || ex > 170) warn(`excerpt is ${ex} chars; 120 to 160 fits search snippets`);
  const tags = fm.tags || [];
  if (tags.length < 3 || tags.length > 8) warn(`${tags.length} tags; use 3 to 8`);
  if (fm.cover && !fs.existsSync(path.join(ROOT, 'public', fm.cover))) err(`cover image not found: public${fm.cover}`);
  if (fm.cover && !fm.coverAlt) err('cover has no coverAlt');

  // Images: every guide needs a visual, and every image needs real alt text
  const bodyImgs = [...content.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  if (guide && !fm.cover) err('no cover: guides need a diagram or photo (see docs/INSIGHTS_SOP.md, Images)');
  if (fm.cover && String(fm.coverAlt || '').split(/\s+/).length < 8) warn('coverAlt is short; describe what the image shows, with the key numbers');
  if (fm.coverCaption && fm.coverCaption.length > 160) warn('coverCaption is long; keep the visible caption to one sentence');
  for (const tag of bodyImgs) {
    const src = (tag.match(/src="([^"]+)"/) || [])[1];
    const alt = (tag.match(/alt="([^"]*)"/) || [])[1];
    if (!src || !src.startsWith('/')) err(`body image must use a site path: ${src}`);
    else if (!fs.existsSync(path.join(ROOT, 'public', src))) err(`body image not found: public${src}`);
    if (!alt || alt.split(/\s+/).length < 5) err(`body image needs descriptive alt text: ${src}`);
    if (!/width="\d+"/.test(tag) || !/height="\d+"/.test(tag)) warn(`set width and height on ${src} (stops the page jumping as it loads)`);
  }
  if (/!\[[^\]]*\]\(/.test(content)) warn('markdown image syntax has no caption or size; use a <figure> block (see template)');
  if (guide && n_words(content) > 1200 && bodyImgs.length === 0) warn('long guide with only a cover; add a diagram in the body');

  // Trust (E-E-A-T)
  if (!fm.author || GENERIC_AUTHORS.test(String(fm.author).trim())) {
    (guide ? warn : () => {})('byline is a team name; technical guides should name the engineer (author + authorRole)');
  } else if (!fm.authorRole) warn('named author without authorRole');
  if (guide && !fm.reviewedBy) warn('no reviewedBy: who checked the technical facts?');

  // Answer-first structure for search and AI
  const summary = Array.isArray(fm.summary) ? fm.summary : [];
  const faq = Array.isArray(fm.faq) ? fm.faq : [];
  if (guide && (summary.length < 3 || summary.length > 5)) err(`summary has ${summary.length} items; guides need 3 to 5 key takeaways`);
  summary.forEach((t, i) => words(String(t)) > 35 && warn(`summary item ${i + 1} is ${words(String(t))} words; keep each under 35`));
  if (guide && faq.length < 3) err(`faq has ${faq.length} entries; guides need at least 3`);
  faq.forEach((f, i) => {
    if (!f?.q || !f?.a) err(`faq ${i + 1} needs both q and a`);
    else {
      if (!/\?$/.test(String(f.q).trim())) warn(`faq ${i + 1} question should end with "?"`);
      if (words(String(f.a)) > 80) warn(`faq ${i + 1} answer is ${words(String(f.a))} words; keep under 80`);
    }
  });
  const h2s = content.match(/^## .+/gm) || [];
  if (guide && h2s.length < 3) warn(`only ${h2s.length} H2 sections; break guides into question-style sections`);
  if (/^# /m.test(content)) err('body contains an H1 (#); the title is the only H1, start sections at ##');
  const firstPara = content.trim().split(/\n\s*\n/)[0] || '';
  if (words(firstPara) > 70) warn(`opening paragraph is ${words(firstPara)} words; answer the question in the first 2 to 3 sentences`);
  const n = words(content);
  if (guide && n < 700) warn(`${n} words; guides usually need 800 to 2,000 to be complete`);

  // Links: every guide should lead to a product page and, where one fits, a tool
  const related = fm.related || [];
  const bodyLinks = [...content.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]);
  for (const href of [...related.map((r) => r.href), ...bodyLinks]) {
    if (typeof href !== 'string' || !href.startsWith('/')) err(`link must be a site path: ${href}`);
    else if (!href.startsWith('/downloads/') && !routes.has(norm(href))) {
      if (routes.drafts?.has(norm(href))) (fm.draft ? warn : err)(`links to a draft post (404 in production until it is published): ${href}`);
      else err(`broken internal link: ${href}`);
    }
  }
  const all = [...related.map((r) => r.href), ...bodyLinks].filter(Boolean);
  if (guide && !all.some((h) => h.startsWith('/partners/'))) err('guide links to no product page (/partners/...)');
  if (guide && !all.some((h) => h.startsWith('/tools/'))) warn('guide links to no tool; link one if any tool fits');
  if (!bodyLinks.some((h) => h.startsWith('/contact') || h.startsWith('/enquiry'))) warn('no /enquiry or /contact link in the body');

  // House rules
  const text = `${fm.title} ${fm.excerpt} ${content} ${summary.join(' ')} ${faq.map((f) => `${f?.q} ${f?.a}`).join(' ')}`;
  if (/\b(clients?|customers?)\b/i.test(text)) warn('uses "clients"/"customers"; house style prefers "businesses", "the industries we serve"');
  if (/\b(apple|iphone|macos|wwdc)\b/i.test(text)) err('mentions a design-source name (see SOP house rules)');
  if (/—/.test(text)) warn('contains an em dash; house style uses commas or full stops');
  if (/lorem ipsum|TODO|TBD|\[citation/i.test(text)) err('placeholder text left in');

  return out;
}

const { routes: known, drafts } = knownRoutes();
const routes = Object.assign(known, { drafts });
const args = process.argv.slice(2).map((a) => path.basename(a));
const files = (args.length ? args : fs.readdirSync(DIR)).filter((f) => f.endsWith('.md'));
let errors = 0;
for (const f of files) {
  const res = check(f, routes);
  errors += res.filter(([l]) => l === 'ERROR').length;
  const draft = matter(fs.readFileSync(path.join(DIR, f), 'utf8')).data.draft ? ' (draft)' : '';
  console.log(`\n${res.length ? (res.some(([l]) => l === 'ERROR') ? '✗' : '!') : '✓'} ${f}${draft}`);
  for (const [l, m] of res) console.log(`   ${l}  ${m}`);
}
console.log(`\n${files.length} post(s) checked, ${errors} error(s).`);
process.exit(errors ? 1 : 0);
