// Wording and structured data for a part number page. Everything is worked out from the reviewed
// values in data/items, so a missing value is left out, never filled in.
import { SITE_URL } from '@/data/site';
import { itemCodes, itemPath, itemSize, itemType } from '@/data/items';
import { abs } from '@/lib/schema';

const threePoint = (i) => String(i.locks || '').includes('*');

// Consoles are rated by width: IP66 with one door, IP55 with two.
export const itemIp = (i) => i.ip || i.range.ip;
const itemRating = (i) => (i.ip ? (i.ip === 'IP66' ? 'IP66, Type 4, 12 and 13, IK10' : 'IP55, Type 12 and 13, IK10') : i.range.rating);
const itemDoor = (i) => i.range.door || (i.doors && (i.doors === 2 ? 'Two doors' : 'Single door, for left or right hand opening'));

export function itemIntro(i) {
  if (i.intro) return i.intro;
  const s = [`${i.mpn} is ${i.range.lead}, ${i.h} mm high, ${i.w} mm wide and ${i.d} mm deep, rated ${itemIp(i)}.`];
  if (i.rear) s.push(`This version has ${i.plates ? `${i.plates === 2 ? 'two mounting plates' : 'a mounting plate'} (${i.plateH} x ${i.plateW} mm)` : 'no mounting plate'} and a ${i.rear}.${i.usableD ? ` The usable depth is ${i.usableD} mm.` : ''}`);
  else if (i.plateH) s.push(`It comes with a ${i.plateH} x ${i.plateW} mm mounting plate${i.usableD ? ` and has ${i.usableD} mm of usable depth` : ''}.`);
  return s.join(' ');
}

export function itemSpecs(i) {
  const r = i.range;
  return [
    ['Part number', i.mpn],
    ['Brand', 'nVent Hoffman'],
    ['Category', r.taxonomy.join(', ')],
    ['Size (H x W x D)', itemSize(i)],
    ['Version', i.rear && i.version],
    ['Section', r.versions === 'Section' && i.version],
    ['Mounting plate', i.plateH && `${i.plates === 2 ? 'Two, ' : ''}${i.plateH} x ${i.plateW} mm${i.plates === 2 ? ' each' : ''}, ${r.plate}`],
    ['Rear', i.rear && (i.rear === 'rear door' ? 'Rear door' : 'Rear panel fixed with M6 Torx screws, with provision for a rear door')],
    ['Usable depth', i.usableD && `${i.usableD} mm`],
    ['Cable entry', i.gland ? `${i.glandCount} gland plate opening${i.glandCount === '1' ? '' : 's'}, ${i.gland} mm${i.glandCount === '1' ? '' : ' each'}` : r.entry],
    ['Weight', i.weight && `${i.weight} kg (datasheet)`],
    ['Protection', itemRating(i)],
    ['Material', r.material],
    ['Finish', !i.specs?.some(([k]) => k === 'Finish') && r.finish],
    [i.series.includes('STB') ? 'Cover' : 'Door', itemDoor(i)],
    ['Locking', i.locks && (threePoint(i) ? `${r.lock}, three point locking` : `${r.lock}, ${i.locks === '1' ? 'one lock' : `${i.locks} locks`}`)],
    ['Supplied with', i.series === 'MAS' && i.h >= 600 ? r.supplied.replace('gland plate with gasket', 'two door mounting profiles, gland plate with gasket') : i.supplied || r.supplied],
    ...(r.more || []),
    ...(i.specs || []),
  ].filter(([, v]) => v);
}

// The specification list in reading order, grouped the way people look for it.
const GROUPS = [
  ['Version', ['Version', 'Section', 'Rear', 'System']],
  ['Size and weight', ['Size (H x W x D)', 'Outside size (H x W x D)', 'Bracket size', 'Front size', 'Cut-out', 'Thread', 'Mounting plate', 'Usable depth', 'Weight']],
  ['Performance', ['Supply', 'Power supply', 'Airflow, free air', 'Airflow with exhaust filter', 'Power', 'Noise', 'Operating temperature']],
  ['Protection and material', ['Protection', 'Filter', 'Material', 'Steel thickness', 'Finish', 'Gasket', 'Standard']],
  ['Door and cable entry', ['Door', 'Cover', 'Desk panel', 'Keyboard panel', 'Locking', 'Cable entry', 'Bottom plates']],
  ['Construction', ['Frame', 'Rear panel', 'Side panels', 'Fixing points', 'Mounting', 'Earthing']],
  ['Fixing', ['Fixing']],
  ['In the box', ['Supplied with']],
  ['Product', ['Part number', 'Brand', 'Category']],
];
export function itemSpecGroups(i, brand) {
  if (i.groups) {
    const code = i.noCode ? ['Model', i.mpn] : i.codes ? [i.codes.rows.length > 1 ? 'Model' : 'Part number', i.mpn] : ['Part number', i.mpn];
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
    ['Protection', itemIp(i)],
    i.rear || i.range.versions === 'Section' ? [i.range.versions, i.version] : ['Material', i.range.material],
    i.plateH ? ['Mounting plate', `${i.plateH} x ${i.plateW} mm`] : i.series.includes('STB') ? ['Cover', 'Screwed'] : i.series === 'MCM' ? ['Tray open', 'IP30'] : ['Material', i.range.material],
    i.weight ? ['Weight', `${i.weight} kg`] : i.usableD ? ['Usable depth', `${i.usableD} mm`] : i.rear ? ['Finish', 'RAL 7035'] : ['Impact rating', i.range.rating.split(', ').pop()],
  ];
}

const VERSION_NOTES = {
  0: {
    'rear panel': (i) => ({ title: 'Supplied without a plate', text: `Choose ${i.mpn} when the inside is built from profiles, a 19 inch frame or a swing frame. The frame has a 25 mm hole pattern for fixing them.` }),
    'rear door': (i) => ({ title: 'Open at both ends, no plate', text: `${i.mpn} has doors front and rear and no mounting plate. It suits rack equipment and busbars that need access from both sides.` }),
  },
  1: {
    'rear panel': (i) => ({ title: 'Wired from the front', text: `${i.mpn} is the usual choice for a panel that stands against a wall. The rear panel is screwed on, and a rear door can be fitted later.` }),
    'rear door': (i) => ({ title: 'Access from the back', text: `The rear door on ${i.mpn} opens to the back of the mounting plate, for busbars, cable runs and checks without removing a panel.` }),
  },
  2: {
    'rear door': (i) => ({ title: 'Two plates, back to back', text: `${i.mpn} carries devices on a front plate and a rear plate, each reached through its own door. The two sides share the ${i.d} mm depth, so check the tallest device on each side.` }),
  },
};

export function itemNotes(i, heat) {
  if (i.notes) return i.notes;
  const out = [];
  if (i.rear) out.push(VERSION_NOTES[i.plates][i.rear](i));
  if (i.plateH) {
    out.push({
      title: `${(((i.plates || 1) * i.plateH * i.plateW) / 1e6).toFixed(2)} m² of mounting plate`,
      text: `${i.plates === 2 ? 'Each plate' : 'The plate'} is ${i.plateH} mm high and ${i.plateW} mm wide.${i.usableD ? ` Any device you fit, with its rail and wiring, has to stay within ${i.usableD} mm of depth.` : ' Allow for the tallest device with its rail and wiring when you check the depth.'}`,
    });
  }
  if (heat && heat.watts >= 5) {
    out.push({
      title: `About ${heat.watts} W without cooling`,
      text: `With the panel ${heat.rise} °C warmer than the room, the closed walls give off roughly ${heat.watts} W. This is an estimate from ${heat.area.toFixed(2)} m² of exposed surface${i.rear ? ', with side panels fitted and the back near a wall' : ''}. If your devices lose more heat, plan a fan or panel AC.`,
      link: { label: 'Check your heat load', href: `/tools/panel-ac/?mat=${i.range.mat}&mount=wall&w=${i.w}&h=${i.h}&d=${i.d}` },
    });
  }
  if (i.series === 'MAS' || i.series.startsWith('ASR')) {
    out.push({ title: 'Door clearance', text: `The single door is about ${i.w} mm wide, so allow at least that much free space in front.${i.w >= 800 && i.series === 'MAS' ? ' Where space is tight, compare the double door MAD range.' : ''}` });
  }
  if (i.series === 'MAD') out.push({ title: 'Door clearance', text: `Two doors of about ${i.w / 2} mm each need half the front clearance of a single ${i.w} mm door.` });
  if (i.rear) out.push({ title: 'Joining or standing alone', text: `Several enclosures can be joined side by side without inner walls. At each end of the row, or for one enclosure alone, fit side panels${i.side ? ` (${i.side})` : ''}. They are not part of ${i.mpn}.` });
  if (i.rear || i.range.compact) {
    const two = ['MCD', 'NCD', 'NCDHT', 'EKDS', 'EKDS316', 'EKDS4X'].includes(i.series);
    out.push({ title: 'Door clearance', text: `${two ? `The two front doors are about ${i.w / 2} mm each, so allow that much free space in front.` : `The door is about ${i.w} mm wide, so allow at least that much free space in front.`}${i.rear === 'rear door' ? ' Leave room behind the enclosure as well.' : ''}` });
  }
  if (i.weight >= (i.range.console ? 50 : 25)) out.push({ title: `${i.weight} kg before wiring`, text: i.range.floor || i.range.console ? 'Add the weight of the devices when you check the floor, and plan lifting equipment for moving it into place.' : 'Check the wall and fixings for the enclosure weight plus the devices, and plan for two people or lifting equipment.' });
  if (i.series === 'EKSS316' || i.series === 'EKDS316' || i.series === 'SSTB316' || i.series === 'ADR316') out.push({ title: 'Why 316L', text: 'Grade 316L contains molybdenum, so it resists chlorides such as salt and many cleaning agents better than grade 304.' });
  if (['EKSS', 'EKDS', 'SSTB', 'ADR'].includes(i.series)) out.push({ title: '304 or 316L', text: 'Grade 304 suits most washdown and food areas. Near salt or strong chlorides, compare the same size in 316L.' });
  if (i.series === 'EKDS4X') out.push({ title: 'Why IP66 with two doors', text: 'Each door closes on its own seal against a fixed vertical divider. The divider stays in place, so check that wide devices can pass through one door opening.' });
  if (i.series === 'EKDS' || i.series === 'EKDS316') out.push({ title: 'IP55 with an open front', text: 'The two doors meet without a fixed divider, so the full width is clear when both are open. For IP66, compare the 4X version of this size.' });
  if (i.series.startsWith('SSTB')) out.push({ title: 'Terminals inside', text: 'Four M6 studs in the base take a mounting plate or bottom profile. The back corners are laser marked to show where to drill for wall brackets.' });
  if (i.range.versions === 'Section') out.push({ title: `Build a ${i.w} mm console`, text: `Combine top, desk and base sections of ${i.w} mm width. All openings between sections can be closed with an accessory plate.` });
  if (i.series === 'MPCT') out.push({ title: 'Eye level', text: 'The top section suits displays, meters and indicators that the operator watches while standing or sitting at the desk.' });
  if (i.series === 'MPCD') out.push({ title: 'Working surface', text: 'The desk panel suits push buttons, an HMI and other devices the operator touches. It opens to 90° for wiring from the front.' });
  if (i.doors) out.push({ title: i.doors === 2 ? 'IP55 at this width' : 'IP66 at this width', text: i.doors === 2 ? `Base units of ${i.w} mm have two doors, and the two door version is rated IP55. Widths up to 1000 mm have one door and are rated IP66.` : 'Widths up to 1000 mm have a single door and are rated IP66. The 1200 and 1600 mm widths have two doors and are rated IP55.' });
  if (i.series === 'MCM') out.push({ title: 'Glass top door', text: 'The monitor stays visible and protected behind safety glass. The PC sits in the lower part, on shelves that are added separately.' }, { title: 'Keep the keyboard tray closed', text: 'Protection is IP44 with the tray closed and drops to IP30 with it open. For a dusty or wet area, choose an enclosure with a higher rating.' });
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
    ...(i.codes ? { productGroupID: i.mpn } : i.noCode ? { model: i.mpn } : { mpn: i.mpn }),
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

// The type is left out when the part number already ends with it, as in "IP-TPN08 WAY MD DB".
const titleType = (i) => { const t = i.range.titleType || i.range.abbr || itemType(i); return i.mpn.endsWith(` ${t}`) ? '' : ` ${t}`; };
export const itemTitle = (i, brand) => (i.title ? `${brand.name} ${i.title}` : i.range.compare ? `${brand.name} ${i.mpn}${titleType(i)}${i.titleNote ? `, ${i.titleNote}` : ''}` : `${brand.name} ${i.mpn}${i.h ? `, ${i.h}x${i.w}x${i.d} mm` : ` ${itemType(i)}`}`);
export function itemDescription(i, brand) {
  if (!i.h) {
    const what = `${brand.name} ${i.mpn}: ${i.summary}.`;
    const tails = [` Specifications${i.datasheet ? ' and datasheet' : ''}. Available across India from SSC Control.`, ' Available across India from SSC Control.', ' From SSC Control, India.', ''];
    return what + tails.find((t) => (what + t).length <= 160 || !t);
  }
  const plate = i.rear ? ` ${i.version}.` : i.range.versions === 'Section' ? ` ${i.version}.` : i.plateH ? ` ${i.plateH} x ${i.plateW} mm mounting plate.` : '';
  const kg = i.weight ? ` ${i.weight} kg.` : '';
  const text = `${brand.name} ${i.mpn}: ${i.range.short.replace(/^[A-Z]/, (c) => c.toLowerCase())}, ${itemSize(i)}, ${itemIp(i)}.${plate}${kg}`;
  const long = `${text} Available across India from SSC Control.`;
  return long.length <= 158 ? long : `${text} From SSC Control, India.`;
}
