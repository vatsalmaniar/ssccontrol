// Pre-download every product image used by the catalogues into catalogue/assets/img/
// so PDF rendering is instant & offline (no waiting on manufacturer CDNs).
// Writes a manifest (url -> local relative path) that generate.mjs reads.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMG_DIR = path.join(__dirname, 'assets/img');
fs.mkdirSync(IMG_DIR, { recursive: true });

const ALL = ['mitsubishi','abb','schmersal','connectwell','gic','nvent','hicool','klauke','hummel','novotecnik','unison','axelon'];

// Collect every image URL referenced in the brand data (category images).
const urls = new Set();
for (const slug of ALL) {
  const b = (await import(`../data/brands/${slug}.js`)).default;
  for (const c of b.categories || []) if (c.image) urls.add(c.image);
  if (b.heroImage) urls.add(b.heroImage);
}

const extFor = (url, ct) => {
  const m = url.split('?')[0].match(/\.(png|jpe?g|webp|gif|svg|ashx)$/i);
  if (m) return m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
  if (ct?.includes('png')) return 'png';
  if (ct?.includes('webp')) return 'webp';
  if (ct?.includes('svg')) return 'svg';
  return 'jpg';
};

const manifest = {};
let ok = 0, fail = 0;
await Promise.all([...urls].map(async (url) => {
  const hash = crypto.createHash('sha1').update(url).digest('hex').slice(0, 16);
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // Only real raster/SVG images, and nothing huge.
    const type = (res.headers.get('content-type') || '').toLowerCase();
    if (!type.startsWith('image/')) throw new Error(`not an image (${type || 'no content-type'})`);
    const MAX_BYTES = 15 * 1024 * 1024;
    if (Number(res.headers.get('content-length') || 0) > MAX_BYTES) throw new Error('too large');
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > MAX_BYTES) throw new Error('too large');
    let ext = extFor(url, res.headers.get('content-type'));
    if (ext === 'ashx') ext = 'jpg';
    const file = `${hash}.${ext}`;
    fs.writeFileSync(path.join(IMG_DIR, file), buf);
    manifest[url] = `assets/img/${file}`;
    ok++;
  } catch (e) {
    console.warn('  ✗ failed:', url.slice(0, 70), '-', e.message);
    fail++;
  }
}));

fs.writeFileSync(path.join(IMG_DIR, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`Images: ${ok} downloaded, ${fail} failed (${urls.size} total). Manifest written.`);
