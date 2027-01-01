// Pages for individual part numbers: /partners/<brand>/<part number>/.
//
// The address uses only the brand and the maker's part number. It never contains a category
// or series, so those can be renamed or moved without breaking a link. `page` and `series`
// below only decide where a part is listed.
//
// The JSON files are reviewed exports: values come from the maker's datasheets and price book.
// Never add prices, discounts, stock or customer data. A part without verified values is left out.
import nventItems from './nvent.json';
import nventCodes from './nvent-codes.json';
import { NVENT_SERIES } from './nvent-series';
import mitsubishiItems from './mitsubishi.json';
import mitsubishiCodes from './mitsubishi-codes.json';
import { MITSUBISHI_SERIES } from './mitsubishi-series';
import hicoolItems from './hicool.json';
import hicoolCodes from './hicool-codes.json';
import { HICOOL_SERIES } from './hicool-series';
import connectwellItems from './connectwell.json';
import connectwellCodes from './connectwell-codes.json';
import { CONNECTWELL_SERIES } from './connectwell-series';
import schmersalItems from './schmersal.json';
import schmersalCodes from './schmersal-codes.json';
import { SCHMERSAL_SERIES } from './schmersal-series';
import abbItems from './abb.json';
import abbCodes from './abb-codes.json';
import { ABB_SERIES } from './abb-series';
import klaukeItems from './klauke.json';
import klaukeCodes from './klauke-codes.json';
import { KLAUKE_SERIES } from './klauke-series';
import unisonItems from './unison.json';
import unisonCodes from './unison-codes.json';
import { UNISON_SERIES } from './unison-series';
import secureItems from './secure.json';
import secureCodes from './secure-codes.json';
import { SECURE_SERIES } from './secure-series';
import { NVENT_ACCESSORIES, NVENT_ACCESSORY_SERIES } from './nvent-accessories';
import accessoryPhotos from './accessory-photos.json';
import codePhotos from './code-photos.json';
import { PRODUCT_PAGES } from '@/data/products';

const SOURCES = [
  { brandSlug: 'nvent', items: [...nventItems, ...NVENT_ACCESSORIES], series: { ...NVENT_SERIES, ...NVENT_ACCESSORY_SERIES } },
  { brandSlug: 'mitsubishi', items: mitsubishiItems, series: MITSUBISHI_SERIES },
  { brandSlug: 'hicool', items: hicoolItems, series: HICOOL_SERIES },
  { brandSlug: 'connectwell', items: connectwellItems, series: CONNECTWELL_SERIES },
  { brandSlug: 'schmersal', items: schmersalItems, series: SCHMERSAL_SERIES },
  { brandSlug: 'abb', items: abbItems, series: ABB_SERIES },
  { brandSlug: 'klauke', items: klaukeItems, series: KLAUKE_SERIES },
  { brandSlug: 'unison', items: unisonItems, series: UNISON_SERIES },
  { brandSlug: 'secure', items: secureItems, series: SECURE_SERIES },
];

export const ITEMS = SOURCES.flatMap(({ brandSlug, items, series }) =>
  items.map((i) => ({ ...i, brandSlug, range: series[i.series] })));

export const itemPath = (i) => `/partners/${i.brandSlug}/${i.slug}`;
export const itemSize = (i) => (i.h ? `${i.h} x ${i.w} x ${i.d} mm` : '');

const BY_KEY = new Map();
for (const i of ITEMS) {
  const key = `${i.brandSlug}/${i.slug}`;
  // A clash or a missing parent page would publish the wrong page, so stop the build.
  if (BY_KEY.has(key) || PRODUCT_PAGES[key]) throw new Error(`Duplicate product address: ${key}`);
  if (!i.range || !PRODUCT_PAGES[`${i.brandSlug}/${i.page}`]) throw new Error(`No range or series page for ${key}`);
  BY_KEY.set(key, i);
}

export const getItem = (brand, slug) => BY_KEY.get(`${brand}/${slug}`);
// A shared page covers one product with several part codes (coil, contacts, poles), listed in item.codes.
export const itemCodes = (i) => (i.codes ? i.codes.rows.map((r) => r[0]) : [i.mpn]);
// Looks up a part by its number, or by any part code listed on a shared page.
const BY_MPN = new Map([...ITEMS.flatMap((i) => itemCodes(i).map((c) => [`${i.brandSlug}/${c}`, i])), ...ITEMS.map((i) => [`${i.brandSlug}/${i.mpn}`, i])]);
const BY_CODE = new Map(ITEMS.flatMap((i) => itemCodes(i).map((c) => [`${i.brandSlug}/${c}`, `${itemPath(i)}/${i.codes ? '#part-codes' : ''}`])));
export const itemByMpn = (brand, mpn) => BY_MPN.get(`${brand}/${mpn}`);

// Small square picture of a part, made from its page photo by scripts/part-thumbs.mjs.
export const itemThumb = (i) => {
  const photo = i.photo || i.range.photo;
  return photo && `/products/${photo.split('/')[2]}/thumbs/${photo.split('/').pop()}`;
};
// Every part code on a shared page with its own picture. A code with no photo of its own uses the page photo when
// it looks the same, and a square of its colour when it does not.
const SWATCH = { Grey: '#a9adb8', Black: '#2b2b2e', Blue: '#2f6fc1', Green: '#2f9a57', Orange: '#ee7a22', Red: '#cf2f2f', White: '#ffffff', Yellow: '#f0c419', Beige: '#ddd0b0', Brown: '#7a4f33', 'Yellow-Green': 'linear-gradient(135deg,#f0c419 50%,#2f9a57 50%)' };
// Colours in lower case, with units and names such as LED left as they are.
const lower = (t) => t.replace(/\b[A-Z][a-z]+/g, (w) => w.toLowerCase());
export function codeVariants(item, brandName) {
  if (!item.codes) return [];
  const { cols, rows } = item.codes;
  const at = cols.indexOf('Colour') + 1;
  const shown = at && (rows.find((r) => r[0] === item.mpn) || rows[0])[at];
  return rows.map((r) => {
    const own = codePhotos[item.brandSlug]?.[r[0]];
    const label = r.slice(1).filter((v) => v && v !== 'Standard').join(', ');
    const colour = at ? r[at] : undefined;
    const other = colour !== shown && SWATCH[colour];
    return {
      code: r[0], label,
      thumb: own ? `/products/${item.brandSlug}/thumbs/${own}.webp` : other ? undefined : itemThumb(item),
      swatch: own ? undefined : other || undefined,
      photo: own && `/products/${item.brandSlug}/models/${own}.webp`,
      alt: `${brandName} ${r[0]} ${itemType(item).toLowerCase()}${at ? `, ${lower(label)}` : ''}`,
      caption: own || !other ? `${r[0]}${label ? `, ${lower(label)}` : ''}. Manufacturer photo.` : `${r[0]} is ${colour.toLowerCase()}. The photo shows the same part in ${String(shown).toLowerCase()}.`,
    };
  });
}
// An accessory uses the photo of its own page, or a photo of its type when it has no page. None means no picture is shown.
export const accessoryThumb = (brand, mpn) => {
  const page = itemByMpn(brand, mpn);
  if (page) return itemThumb(page);
  const name = accessoryPhotos[brand]?.[mpn];
  return name && `/products/${brand}/thumbs/acc-${name}.webp`;
};
export const itemType = (i) => i.type || i.range.type;

// Every part number the maker lists for a series page: [part number, description, height, width, depth, page address].
// Only parts with verified ratings have a page of their own; the rest are listed by size.
const CODES = { nvent: nventCodes, mitsubishi: mitsubishiCodes, hicool: hicoolCodes, connectwell: connectwellCodes, schmersal: schmersalCodes, abb: abbCodes, klauke: klaukeCodes, unison: unisonCodes, secure: secureCodes };
export const codesOnPage = (brand, page) => (CODES[brand]?.[page] || []).map((f) => ({
  id: f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name: f.name,
  rows: f.rows.map((r) => {
    const href = BY_CODE.get(`${brand}/${r[0]}`);
    return href ? [r[0], r[1], r[2] || 0, r[3] || 0, r[4] || 0, href] : r;
  }),
}));
for (const i of ITEMS) {
  // A page that its series page does not link to would be hard to find, so stop the build.
  const listed = new Set(CODES[i.brandSlug][i.page]?.flatMap((f) => f.rows.map((r) => r[0])));
  const missing = itemCodes(i).find((c) => !listed.has(c));
  if (missing) throw new Error(`${missing} is not on its series list`);
}

// Models that are compared with each other, in catalogue order.
const groupOf = (i) => i.range.group || i.series;
const inGroup = (item) => ITEMS.filter((o) => o.brandSlug === item.brandSlug && o.page === item.page && groupOf(o) === groupOf(item));

// A part with `options` (rating, poles, curve) has a page per rating. The closest match to a part is the one
// that shares most options with it, then the one nearest in current.
const closest = (item, list) => {
  const same = (o) => o.options.filter(([, v], n) => v === item.options[n]?.[1]).length;
  return [...list].sort((a, b) => same(b) - same(a) || Math.abs(a.amps - item.amps) - Math.abs(b.amps - item.amps))[0];
};
const splitBy = (list, key) => {
  const groups = new Map();
  for (const o of list) groups.set(key(o), [...(groups.get(key(o)) || []), o]);
  return [...groups.values()];
};

// The choices beside the photo: for each option, every value and the part it leads to.
export function itemChoices(item) {
  if (!item.options) return [];
  const family = ITEMS.filter((o) => o.brandSlug === item.brandSlug && o.family === item.family);
  return item.options.map(([label, on], n) => ({
    label,
    values: splitBy(family, (o) => o.options[n][1]).map((list) => (list.includes(item) ? item : closest(item, list)))
      .sort((a, b) => (n ? 0 : a.amps - b.amps)).map((o) => ({ value: o.options[n][1], on: o.options[n][1] === on, item: o })),
  })).filter((c) => c.values.length > 1);
}

// The comparison table: other models at the nearest rating, or other ratings of the same type.
export function itemModels(item) {
  if (!item.range.compare) return [];
  if (!item.options) return inGroup(item);
  if (item.range.compareBy === 'model') return splitBy(inGroup(item), (o) => o.model).map((list) => (list.includes(item) ? item : closest(item, list)));
  return ITEMS.filter((o) => o.brandSlug === item.brandSlug && o.family === item.family && o.options.slice(1).every(([, v], n) => v === item.options[n + 1][1]))
    .sort((a, b) => a.amps - b.amps);
}

// The rated current that every code on the page shares, from the comparison table.
export const sameRating = (item) => { const v = item.compare?.[item.range.compare?.indexOf('Rated current')]; return /^\d/.test(v || '') ? v : undefined; };
// The choice beside the photo: Connectwell parts offer the same family at the same current first.
export function itemPicks(item) {
  const all = itemModels(item);
  if (item.brandSlug !== 'connectwell' || !sameRating(item)) return all;
  const same = all.filter((i) => sameRating(i) === sameRating(item));
  return same.length > 1 ? same : all;
}

// A short list of other products on the same series page: the closest match from each other model or range.
// The full list is on the series page, which every part links to.
const MAX_SIBLINGS = 6;
const size1 = (i) => parseFloat(i.compare?.[0]) || 0;
const alike = (item, o) => (o.compare || []).filter((v) => item.compare?.includes(v)).length;
const nearest = (item, list) => [...list].sort((a, b) => Math.abs(size1(a) - size1(item)) - Math.abs(size1(b) - size1(item)) || alike(item, b) - alike(item, a))[0];
export function itemSiblings(item) {
  const list = ITEMS.filter((i) => !i.h && i.brandSlug === item.brandSlug && i.page === item.page && i.slug !== item.slug);
  if (!item.options) {
    if (!item.range.compare) return list.slice(0, MAX_SIBLINGS);
    return splitBy(list.filter((i) => groupOf(i) !== groupOf(item)), (i) => i.series).map((l) => nearest(item, l)).slice(0, MAX_SIBLINGS);
  }
  const shown = new Set(itemModels(item).map((i) => i.model));
  // On a page with several kinds of product, such as servo motors and amplifiers, stay with the same kind.
  const kind = (i) => !item.range.kind || i.range.kind === item.range.kind;
  const all = splitBy(list.filter((i) => i.options && kind(i) && !shown.has(i.model)), (i) => i.model).map((l) => closest(item, l));
  const best = [...all].sort((a, b) => Math.abs(a.amps - item.amps) - Math.abs(b.amps - item.amps)).slice(0, MAX_SIBLINGS);
  return all.filter((i) => best.includes(i));
}

// Other sizes in the same range, closest first (by height, width and depth).
export function nearbyItems(item, n = 6) {
  if (!item.h) return [];
  const gap = (o) => Math.abs(o.h - item.h) + Math.abs(o.w - item.w) + Math.abs(o.d - item.d);
  return ITEMS.filter((o) => o.series === item.series && o.brandSlug === item.brandSlug && o.slug !== item.slug && (!o.range.floor || o.version === item.version))
    .sort((a, b) => gap(a) - gap(b)).slice(0, n)
    .sort((a, b) => a.h - b.h || a.w - b.w || a.d - b.d);
}

// The same size in another version: with or without mounting plate, rear door, steel grade or console section.
export const itemVersions = (item) => (item.vgroup ? ITEMS.filter((o) => o.brandSlug === item.brandSlug && o.vgroup === item.vgroup)
  .sort((a, b) => (item.range.versions === 'Section' ? a.mpn.localeCompare(b.mpn) : 0)) : []);

// Heat a closed enclosure gives off through its walls: k x area x temperature difference.
// Same method and k values as the Panel AC tool; the back face is against the wall.
export function wallHeat(item, rise = 10) {
  if (!item.h || !item.range.k) return null;
  const [h, w, d] = [item.h, item.w, item.d].map((v) => v / 1000);
  const area = 2 * h * d + 2 * w * d + h * w;
  return { area, watts: Math.round(item.range.k * area * rise), rise };
}
