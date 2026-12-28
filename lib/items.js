// Wording and structured data for a part number page. Everything is worked out from the reviewed
// values in data/items, so a missing value is left out, never filled in.
import { SITE_URL } from '@/data/site';
import { itemCodes, itemPath, itemSize, itemType } from '@/data/items';
import { abs } from '@/lib/schema';

const threePoint = (i) => String(i.locks || '').includes('*');

export function itemIntro(i) {
  if (i.intro) return i.intro;
  const s = [`${i.mpn} is ${i.range.lead}, ${i.h} mm high, ${i.w} mm wide and ${i.d} mm deep, rated ${i.range.ip}.`];
  if (i.plateH) s.push(`It comes with a ${i.plateH} x ${i.plateW} mm mounting plate and has ${i.usableD} mm of usable depth.`);
  return s.join(' ');
}

export function itemSpecs(i) {
  const r = i.range;
  return [
    ['Part number', i.mpn],
    ['Brand', 'nVent Hoffman'],
    ['Category', r.taxonomy.join(', ')],
    ['Size (H x W x D)', itemSize(i)],
    ['Mounting plate', i.plateH && `${i.plateH} x ${i.plateW} mm, ${r.plate}`],
    ['Usable depth', i.usableD && `${i.usableD} mm`],
    ['Cable entry', i.gland ? `${i.glandCount} gland plate opening${i.glandCount === '1' ? '' : 's'}, ${i.gland} mm${i.glandCount === '1' ? '' : ' each'}` : r.entry],
    ['Weight', i.weight && `${i.weight} kg (datasheet)`],
    ['Protection', r.rating],
    ['Material', r.material],
    ['Finish', !i.specs?.some(([k]) => k === 'Finish') && r.finish],
    [i.series === 'STB' ? 'Cover' : 'Door', r.door],
    ['Locking', i.locks && (threePoint(i) ? `${r.lock}, three point locking` : `${r.lock}, ${i.locks === '1' ? 'one lock' : `${i.locks} locks`}`)],
    ['Supplied with', i.series === 'MAS' && i.h >= 600 ? r.supplied.replace('gland plate with gasket', 'two door mounting profiles, gland plate with gasket') : r.supplied],
    ...(i.specs || []),
  ].filter(([, v]) => v);
}

// The specification list in reading order, grouped the way people look for it.
const GROUPS = [
  ['Size and weight', ['Size (H x W x D)', 'Outside size (H x W x D)', 'Bracket size', 'Front size', 'Cut-out', 'Thread', 'Mounting plate', 'Usable depth', 'Weight']],
  ['Performance', ['Supply', 'Power supply', 'Airflow, free air', 'Airflow with exhaust filter', 'Power', 'Noise', 'Operating temperature']],
  ['Protection and material', ['Protection', 'Filter', 'Material', 'Finish', 'Standard']],
  ['Door and cable entry', ['Door', 'Cover', 'Locking', 'Cable entry']],
  ['Fixing', ['Fixing']],
  ['In the box', ['Supplied with']],
  ['Product', ['Part number', 'Brand', 'Category']],
];
export function itemSpecGroups(i, brand) {
  if (i.groups) {
    const code = i.codes ? [i.codes.rows.length > 1 ? 'Model' : 'Part number', i.mpn] : ['Part number', i.mpn];
    const model = i.model ? [['Model', i.model]] : [];
    return [...i.groups, ['Product', [code, ...model, ['Brand', brand.name], ['Category', i.range.taxonomy.join(', ')]]]];
  }
  const specs = itemSpecs(i);
  const known = new Set(GROUPS.flatMap(([, keys]) => keys));
  const missed = specs.find(([k]) => !known.has(k));
  if (missed) throw new Error(`Specification "${missed[0]}" on ${i.mpn} has no group`);
  return GROUPS.map(([name, keys]) => [name, specs.filter(([k]) => keys.includes(k))]).filter(([, rows]) => rows.length);
}

// Four facts shown beside the photo.
export function itemFacts(i) {
  if (i.facts) return i.facts;
  if (!i.h) return (i.specs || []).filter(([k]) => k !== 'Supplied with').slice(0, 4);
  return [
    ['Protection', i.range.ip],
    ['Material', i.range.material],
    i.plateH ? ['Mounting plate', `${i.plateH} x ${i.plateW} mm`] : ['Cover', 'Screwed'],
    i.weight ? ['Weight', `${i.weight} kg`] : ['Impact rating', i.range.rating.split(', ').pop()],
  ];
}

export function itemNotes(i, heat) {
  if (i.notes) return i.notes;
  const out = [];
  if (i.plateH) {
    out.push({
      title: `${((i.plateH * i.plateW) / 1e6).toFixed(2)} m² of mounting plate`,
      text: `The plate is ${i.plateH} mm high and ${i.plateW} mm wide. Any device you fit, with its rail and wiring, has to stay within ${i.usableD} mm of depth.`,
    });
  }
  if (heat && heat.watts >= 5) {
    out.push({
      title: `About ${heat.watts} W without cooling`,
      text: `With the panel ${heat.rise} °C warmer than the room, the closed walls give off roughly ${heat.watts} W. This is an estimate from ${heat.area.toFixed(2)} m² of exposed surface. If your devices lose more heat, plan a fan or panel AC.`,
      link: { label: 'Check your heat load', href: `/tools/panel-ac/?mat=${i.range.mat}&mount=wall&w=${i.w}&h=${i.h}&d=${i.d}` },
    });
  }
  if (i.series === 'MAS' || i.series.startsWith('ASR')) {
    out.push({ title: 'Door clearance', text: `The single door is about ${i.w} mm wide, so allow at least that much free space in front.${i.w >= 800 && i.series === 'MAS' ? ' Where space is tight, compare the double door MAD range.' : ''}` });
  }
  if (i.series === 'MAD') out.push({ title: 'Door clearance', text: `Two doors of about ${i.w / 2} mm each need half the front clearance of a single ${i.w} mm door.` });
  if (i.weight >= 25) out.push({ title: `${i.weight} kg before wiring`, text: 'Check the wall and fixings for the enclosure weight plus the devices, and plan for two people or lifting equipment.' });
  if (i.series === 'STB') out.push({ title: 'Terminals inside', text: 'Four M6 studs in the base take a mounting plate or bottom profiles, which are separate accessories.' });
  if (i.series === 'ASR316') out.push({ title: 'Why 316L', text: 'Grade 316L contains molybdenum, so it resists chlorides such as salt and many cleaning agents better than 304L. For drier or milder areas, compare the ASR 304L size.' });
  if (i.series === 'ASR') out.push({ title: '304L or 316L', text: 'Grade 304L suits most washdown and food areas. Near salt or strong chlorides, compare the same size in ASR 316L.' });
  if (i.range.outdoor) out.push({ title: 'Outdoor use', text: i.range.outdoor });
  return out;
}

const q = (value, unitCode) => ({ '@type': 'QuantitativeValue', value, unitCode });

// Product without an offer: there is no public price, and stock is confirmed per enquiry.
export function itemNode(i, brand, description) {
  const url = abs(itemPath(i));
  const name = `${brand.name} ${i.mpn}`;
  const specs = i.groups ? i.groups.flatMap(([, rows]) => rows)
    : itemSpecs(i).filter(([k]) => i.specs || ['Mounting plate', 'Usable depth', 'Cable entry', 'Protection', 'Finish', 'Locking'].includes(k));
  return {
    '@type': i.codes ? 'ProductGroup' : 'Product',
    '@id': `${url}#product`,
    name,
    ...(i.codes ? { productGroupID: i.mpn } : { mpn: i.mpn }),
    description,
    url,
    ...(i.model ? { isVariantOf: { '@type': 'ProductGroup', name: `${brand.name} ${i.model}`, productGroupID: i.model } } : {}),
    category: i.range.taxonomy.slice(0, 2).join(' > '),
    brand: { '@type': 'Brand', name: brand.name },
    ...(i.photo || i.range.photo ? { image: new URL(i.photo || i.range.photo, SITE_URL).href } : {}),
    ...(i.range.material ? { material: i.range.material } : {}),
    ...(i.h ? { height: q(i.h, 'MMT'), width: q(i.w, 'MMT'), depth: q(i.d, 'MMT') } : {}),
    ...(i.weight ? { weight: q(i.weight, 'KGM') } : {}),
    additionalProperty: specs.map(([k, value]) => ({ '@type': 'PropertyValue', name: k, value })),
    ...(i.codes ? { hasVariant: itemCodes(i).map((c) => ({ '@type': 'Product', name: `${brand.name} ${c}`, mpn: c })) } : {}),
  };
}

export const itemTitle = (i, brand) => (i.range.compare ? `${brand.name} ${i.mpn} ${i.range.titleType || i.range.abbr || itemType(i)}${i.titleNote ? `, ${i.titleNote}` : ''}` : `${brand.name} ${i.mpn}${i.h ? `, ${i.h}x${i.w}x${i.d} mm` : ` ${itemType(i)}`}`);
export function itemDescription(i, brand) {
  if (!i.h) {
    const what = `${brand.name} ${i.mpn}: ${i.summary}.`;
    const tails = [' Specifications and datasheet. Available across India from SSC Control.', ' Available across India from SSC Control.', ' From SSC Control, India.', ''];
    return what + tails.find((t) => (what + t).length <= 160 || !t);
  }
  const plate = i.plateH ? ` ${i.plateH} x ${i.plateW} mm mounting plate.` : '';
  const kg = i.weight ? ` ${i.weight} kg.` : '';
  const text = `${brand.name} ${i.mpn}: ${i.range.short.replace(/^[A-Z]/, (c) => c.toLowerCase())}, ${itemSize(i)}, ${i.range.ip}.${plate}${kg}`;
  const long = `${text} Available across India from SSC Control.`;
  return long.length <= 158 ? long : `${text} From SSC Control, India.`;
}
