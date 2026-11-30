// Layouts for the open-door VFD and APFC panels. One source for both the 3D view
// (components/Panel3D.jsx) and the 2D fallback (PanelExplorer.jsx).
// Coordinates are the 2D drawing's units: the cabinet frame spans x 400–800,
// y 40–602; left bay plate x 416–594, right bay x 606–784.
// part types are built in components/panel3d-parts.js.
// door items: door 'L' or 'R', y = height in 3D units (0 = floor), id = callout.

const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export const OPEN_SPECS = {
  vfd: {
    ducts: [
      [420, 58, 170, 10], [420, 144, 170, 11], [420, 206, 170, 11], [420, 384, 170, 11], [420, 452, 170, 11],
      [610, 58, 172, 10], [610, 248, 172, 11], [610, 336, 172, 10], [610, 378, 172, 10], [610, 420, 172, 10], [610, 462, 172, 10],
      [412, 58, 8, 405], [782, 58, 8, 415],
    ],
    rails: [[426, 104, 164, 5], [426, 176, 164, 5], [426, 414, 164, 5], [614, 296, 168, 5], ...row(3, (r) => [614, 360 + r * 42, 168, 5])],
    parts: [
      { t: 'mccb', r: [424, 70, 40, 68], id: 'v-mccb' },
      { t: 'filter', r: [472, 72, 46, 64], id: 'v-reactor' },
      { t: 'reactor', r: [524, 70, 62, 68], id: 'v-reactor' },
      ...row(8, (i) => ({ t: 'mcb', r: [430 + i * 12.6, 158, 12, 40], id: 'v-mcb' })),
      { t: 'smps', r: [538, 156, 24, 44], id: 'v-supply' },
      { t: 'smps', r: [564, 156, 24, 44], id: 'v-supply' },
      { t: 'vfd', r: [428, 222, 74, 156], id: 'v-drives' },
      { t: 'vfd', r: [510, 222, 74, 156], id: 'v-drives' },
      ...row(5, (i) => ({ t: 'contactor', r: [428 + i * 32, 398, 28, 32], id: 'v-bypass' })),
      ...row(5, (i) => ({ t: 'olr', r: [428 + i * 32, 432, 28, 18], id: 'v-bypass' })),
      { t: 'vfd', r: [614, 72, 82, 170], id: 'v-drives' },
      { t: 'vfd', r: [702, 72, 80, 170], id: 'v-drives' },
      { t: 'reactor', r: [614, 262, 74, 70], id: 'v-reactor' },
      { t: 'relaycard', r: [694, 268, 86, 30], id: 'v-supply' },
      ...row(3, (r) => ({ t: 'terms', r: [615, 350 + r * 42, 163, 24], id: 'v-terms' })),
    ],
    cables: [432, 444, 456],
    door: [
      { door: 'L', t: 'meter', y: 15.4, id: 'v-door' },
      { door: 'L', t: 'lamps', y: 12.6, id: 'v-door' },
      { door: 'R', t: 'ac', y: 15.6, id: 'v-encl' },
      { door: 'R', t: 'fan', y: 4.6, id: 'v-fan' },
    ],
  },
  apfc: {
    ducts: [
      [420, 156, 170, 10], [420, 214, 170, 10], [420, 516, 170, 10],
      [610, 244, 172, 10], [610, 452, 172, 10], [610, 494, 172, 10],
      [412, 58, 8, 470], [782, 58, 8, 450],
    ],
    rails: [[426, 186, 164, 5], [614, 476, 168, 5]],
    parts: [
      { t: 'mccb', r: [430, 66, 52, 82], id: 'a-mccb' },
      { t: 'busbar', r: [490, 72, 96, 44] },
      ...row(5, (i) => ({ t: 'contactor', r: [428 + i * 32, 172, 28, 36], id: 'a-contactors' })),
      ...row(9, (i) => ({ t: 'capacitor', r: [434 + (i % 3) * 52, 228 + Math.floor(i / 3) * 96, 44, 86], id: 'a-caps' })),
      ...row(4, (i) => ({ t: 'reactor', r: [614 + (i % 2) * 86, 66 + Math.floor(i / 2) * 88, 80, 78], id: 'a-reactor' })),
      ...row(6, (i) => ({ t: 'capacitor', r: [620 + (i % 3) * 54, 262 + Math.floor(i / 3) * 94, 46, 84], id: 'a-caps' })),
      { t: 'terms', r: [615, 466, 163, 24], id: 'a-terms' },
    ],
    cables: [440, 456, 472],
    door: [
      { door: 'L', t: 'apfc', y: 15.8, id: 'a-relay' },
      { door: 'L', t: 'meter', y: 11.8, id: 'a-relay' },
      { door: 'R', t: 'fan', y: 17.0, id: 'a-fan' },
      { door: 'R', t: 'fan', y: 5.2, id: 'a-fan' },
      { door: 'R', t: 'plate', y: 11.0, id: 'a-encl' },
    ],
  },
};

// 2D position of a door item (for the 2D fallback + hotspot defaults)
export const doorPoint = (d) => ({ x: d.door === 'L' ? 366 : 834, y: 622 - d.y / 0.04 });
