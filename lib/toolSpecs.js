// Technical specifications for the models the selection tools recommend, taken from the part
// number pages (data/items). Server side: app/tools/specs.json/route.js publishes the result.
import { ITEMS, itemPath } from '@/data/items';
import { specKey } from '@/lib/specKey';

const PAGES = { mitsubishi: ['inverter'], abb: ['manual-motor-starters', 'contactors', 'overload-relays', 'mccb'] };
const TOOL_PARTS = /^(FR-A84[02]-\d{5}-2-60|FR-D8\d\dS?-[\d.]+K-\d+-60|MS1\d\d-.*|AF?\d+|TA\d+DU.*|EF.*)$/;

const mccbKey = (i) => {
  const m = i.summary.match(/^([\d.]+) A 3 pole MCCB for motor protection, Tmax (XT\dS), .*?(MA|MF|Ekip M Dip)/);
  return m && specKey(`${m[2]}1 ${m[3]} ${m[1]}`);
};

// "SLD: The rated current must be reduced at a temperature above 40 °C" -> "SLD reduced current above 40 °C"
const tidy = (v) => v.replace(/\.(?=;|$)/g, '')
  .replace(/(\w+): The rated current must be reduced at a temperature above/g, '$1 reduced current above');

// Lists of motors and coil codes belong on the product page, not in a selection report.
const groups = (i) => i.groups
  .filter(([t]) => !/^Motors in this range/.test(t))
  .map(([t, rows]) => [t, rows.filter(([l]) => !/^Code /.test(l)).map(([l, v]) => [l.replace('Input current, ', 'Input, ').replace('Built in auxiliary', 'Auxiliary'), tidy(v)])])
  .filter(([, rows]) => rows.length);

export function buildToolSpecs() {
  const out = {};
  for (const i of ITEMS) {
    if (!PAGES[i.brandSlug]?.includes(i.page)) continue;
    const key = i.page === 'mccb' ? mccbKey(i) : TOOL_PARTS.test(i.mpn) && specKey(i.mpn);
    if (!key) continue;
    if (out[key]) throw new Error(`Two parts for the tool report: ${out[key].name} and ${i.mpn}`);
    out[key] = { name: i.mpn, path: `${itemPath(i)}/`, photo: i.photo || i.range.photo, photoNote: i.photoNote, groups: groups(i) };
    // Breakers are listed by order code; the tools name them by type.
    if (i.page === 'mccb') out[key].groups[0][1].unshift(['Order code', i.mpn]);
  }
  return out;
}
