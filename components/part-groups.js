// The section under the 3D view lists a machine's or panel's parts by the job they do.
// The job comes from where the part's product pages live, so new parts sort themselves.
export const GROUPS = [
  { key: 'control', title: 'Control and drives', note: 'Decides, displays and drives' },
  { key: 'safety', title: 'Safety', note: 'Protects the people nearby' },
  { key: 'sensing', title: 'Sensing and metering', note: 'Measures position, load and energy' },
  { key: 'power', title: 'Power and switchgear', note: 'Feeds, switches and protects every load' },
  { key: 'cabinet', title: 'Enclosure and wiring', note: 'Houses, cools and connects it all' },
];

const RULES = [
  [/^(hmi|e-stop, push|pendant push|reset, start|amf controller)/, 'control'],
  [/^[^/]*(mccb|\bacb\b|incomer|barrel heating)/, 'power'],
  [/novotechnik|sensopart|sensor(s)? &|load cell|proximity|\/inductive-switches|\/reed-switches|secure meters|energy meter|metering/, 'sensing'],
  [/\/elevator-control|\/mitsubishi\/|temperature controller|\/solutions\/(robotics|industrial)|gic/, 'control'],
  [/\/schmersal/, 'safety'],
  [/\/abb\/|\/unison|heater|switchgear|busbar/, 'power'],
  [/\/hicool|\/hummel|\/connectwell|\/nvent|\/klauke/, 'cabinet'],
];

export function groupOf(p) {
  if (p.group) return p.group;
  const text = `${p.name} ${p.brand} ${p.links[0]?.href || ''}`.toLowerCase();
  return (RULES.find(([re]) => re.test(text)) || [null, 'power'])[1];
}

export function grouped(parts) {
  return GROUPS.map((g) => ({ ...g, parts: parts.filter((p) => groupOf(p) === g.key) })).filter((g) => g.parts.length);
}
