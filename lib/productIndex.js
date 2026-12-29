// The list behind the product search box (components/ProductSearch.jsx). Built once with the site
// and downloaded only when a visitor opens the search, so normal page views cost nothing extra.
// Holds part codes, names, main ratings and page addresses only. Never prices or stock.
import { ITEMS, codesOnPage, itemPath, itemType } from '@/data/items';
import { itemFacts } from '@/lib/items';
import { PRODUCT_PAGES } from '@/data/products';
import { brands } from '@/data/brands';
import { BRAND_LINKS, TOOL_LINKS } from '@/lib/routes';

export function buildProductIndex() {
  const names = {};
  const shown = BRAND_LINKS.map((b) => b.href.split('/').pop());
  shown.forEach((s) => { names[s] = BRAND_LINKS.find((b) => b.href.endsWith(`/${s}`)).label; });

  // Repeated text (photos, datasheets, fact names) is stored once and referred to by number.
  const texts = [''];
  const seen = new Map([['', 0]]);
  const ref = (t = '') => {
    if (!seen.has(t)) { seen.set(t, texts.length); texts.push(t); }
    return seen.get(t);
  };

  const pages = [];
  const pageNo = new Map();
  for (const [key, p] of Object.entries(PRODUCT_PAGES)) {
    const [brand, slug] = key.split('/');
    if (!names[brand]) continue;
    pageNo.set(key, pages.length);
    pages.push([brand, `/partners/${key}/`, p.category || p.label, p.label || p.category]);
  }

  // [part code shown on the page, page address, series page, type, summary, facts, photo, datasheet]
  const itemNo = new Map();
  const items = ITEMS.map((i, n) => {
    const path = `${itemPath(i)}/`;
    itemNo.set(path, n);
    return [i.mpn, path, pageNo.get(`${i.brandSlug}/${i.page}`), ref(itemType(i)), i.summary || '',
      itemFacts(i).map(([k, v]) => [ref(k), ref(String(v))]), ref(i.photo), ref(i.datasheet)];
  });

  // [part code, description, item number], or for a part without its own page
  // [part code, description, -1, series page, place on that page]
  const codes = [];
  const listed = new Set();
  for (const [key, n] of pageNo) {
    const [brand, slug] = key.split('/');
    for (const f of codesOnPage(brand, slug)) {
      for (const [code, text, h, w, d, href] of f.rows) {
        const label = `${text}${h && w && d ? `, ${h} x ${w} x ${d} mm` : ''}`;
        const item = href ? itemNo.get(href.replace(/#.*$/, '')) : -1;
        if (item === undefined) throw new Error(`Search: no page for ${code}`);
        codes.push(item >= 0 ? [code, label, item] : [code, label, -1, n, f.id]);
        listed.add(`${brand}/${code}`);
      }
    }
  }
  // A shared page is also found by its model name, such as S-T21.
  ITEMS.forEach((i, n) => { if (!listed.has(`${i.brandSlug}/${i.mpn}`)) codes.push([i.mpn, i.summary || itemType(i), n]); });

  return {
    brands: shown.map((s) => [s, names[s], brands[s]?.name || names[s]]),
    tools: TOOL_LINKS.map((t) => [t.label, `${t.href}/`, t.desc]),
    texts, pages, items, codes,
  };
}
