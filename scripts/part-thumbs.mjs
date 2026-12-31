// Makes the small square pictures shown beside part codes, from the photos already on the part pages.
// Run `node scripts/part-thumbs.mjs` after adding or changing a photo. `--check` only reports what is missing.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const check = process.argv.includes('--check');
const photos = new Set();
for (const f of fs.readdirSync('data/items')) {
  if (!/\.(js|json)$/.test(f)) continue;
  for (const [, p] of fs.readFileSync(`data/items/${f}`, 'utf8').matchAll(/['"]?photo['"]?:\s*['"](\/products\/[^'"]+)['"]/g)) photos.add(p);
}
for (const [brand, list] of Object.entries(JSON.parse(fs.readFileSync('data/items/code-photos.json', 'utf8')))) for (const name of Object.values(list)) photos.add(`/products/${brand}/models/${name}.webp`);
const out = (p) => { const [, , brand, ...rest] = p.split('/'); return `public/products/${brand}/thumbs/${path.basename(rest.join('/'))}`; };
const owner = new Map(); let made = 0; const missing = [];
const todo = [];
for (const p of photos) {
  const to = out(p), from = `public${p}`;
  if (owner.has(to)) throw new Error(`Two photos share one thumbnail name: ${p} and ${owner.get(to)}`);
  owner.set(to, p);
  if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) continue;
  if (check) { missing.push(p); continue; }
  todo.push([from, to]);
}
async function make([from, to]) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  const flat = await sharp(from).flatten({ background: '#fff' }).toBuffer();
  const cut = await sharp(flat).trim({ background: '#fff', threshold: 12 }).toBuffer().catch(() => flat);
  await sharp(cut).resize(180, 180, { fit: 'contain', background: '#fff' }).extend({ top: 6, bottom: 6, left: 6, right: 6, background: '#fff' }).webp({ quality: 80 }).toFile(to);
  made += 1;
}
await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length) await make(todo.pop()); }));
console.log(`${photos.size} photos, ${made} thumbnails made, ${missing.length} missing or out of date`);
if (missing.length) { console.log(missing.slice(0, 20).join('\n')); process.exit(1); }
