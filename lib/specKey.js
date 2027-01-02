// One key for a model however it is written. The selection tables and the part number pages
// differ in small ways: MS132-2,50 / MS132-2.5, A9 / A09, TA75DU42 / TA75DU 42, FR-D840-...-163(-60).
// Ekip M, MA and MF breakers are listed by order code on the site, so those match on type, trip
// unit and rated current (see lib/toolSpecs.js).
const SAME = { 'EF460-500': 'EF460', 'EF750-800': 'EF750' }; // same setting range on both names

export function specKey(name) {
  let s = (SAME[name] || String(name)).toUpperCase().replace(/,/g, '.').replace(/\s/g, '');
  const mccb = s.match(/^(XT\dS)\d*(MA|MF|EKIPMDIP(?:IN)?)([\d.]+)$/);
  if (mccb) return `${mccb[1]}|${mccb[2].slice(0, 5)}|${Number(mccb[3])}`;
  s = s.replace(/-/g, '');
  if (/^(A|AF)\d+$/.test(s)) return s.replace(/^(AF?)0+/, '$1');
  if (/^TA\d+DU[\d.]+M?$/.test(s)) return s.replace(/M$/, '').replace(/\.0$/, '');
  if (/^MS\d/.test(s)) return s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  return s.replace(/^(FRD8.*)60$/, '$1');
}
