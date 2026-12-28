// More 3D machines for the Machine Builders page: power press, palletising cell,
// textile printing line, furnace and overhead crane. Same conventions as
// machines3d.js: roughly 1 unit = 0.25 m, floor at y = 0, operator side +z.
import { openCabinet, hmiOnArm } from './machines3d';
import { timeline, mover, conveyor, robotArm, polar } from './machine-motion';

export const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// materials and small helpers every machine uses
export function kit(THREE, h) {
  const { std, add, boxMesh, cyl, scene, tag } = h;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const box = (w, hh, d, m, x, y, z) => put(boxMesh(w, hh, d, m), x, y, z);
  const rod = (r, len, m, x, y, z, axis = 'y', seg = 28) => {
    const o = put(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m), x, y, z);
    if (axis === 'x') o.rotation.z = Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2;
    return o;
  };
  const tube = (pts, r, m, seg = 40) => add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 8, false), m));
  const canvas = (w, hh, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = hh; draw(c.getContext('2d'), w, hh);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const M = {
    steel: std('#aab2ba', { metalness: 0.6, roughness: 0.35 }),
    bright: std('#d5dade', { metalness: 0.75, roughness: 0.24 }),
    dark: std('#2f363d', { roughness: 0.5 }),
    black: std('#1d2024', { roughness: 0.6 }),
    white: std('#eceef0', { roughness: 0.42 }),
    blue: std('#1e5faa', { roughness: 0.4 }),
    yellow: std('#f5c518', { roughness: 0.42 }),
    red: std('#d0342c', { roughness: 0.38 }),
    green: std('#1f9d4d', { roughness: 0.4 }),
    motor: std('#262c34', { roughness: 0.45 }),
    clear: std('#cfe0f2', { transparent: true, opacity: 0.16, roughness: 0.05 }),
  };
  const lit = (c, k = 1.2) => std(c, { emissive: c, emissiveIntensity: k, roughness: 0.35 });
  // an emergency stop box facing +z
  const estop = (x, y, z, id, s = 1) => {
    tag(box(0.62 * s, 0.62 * s, 0.32 * s, M.yellow, x, y, z), id, []);
    tag(put(cyl(0.11 * s, 0.16 * s, M.dark), x, y, z + 0.22 * s), id, []);
    tag(put(cyl(0.21 * s, 0.14 * s, M.red), x, y, z + 0.34 * s), id, []);
    return V(x, y, z + 0.45 * s);
  };
  // two-hand control on a pedestal, y = height of the panel: a shrouded button at each end, stop in the middle
  const twoHand = (x, z, y, id, stopId) => {
    box(1.8, 0.14, 1.4, M.dark, x, 0.07, z); box(0.42, y - 0.4, 0.42, M.steel, x, y / 2 - 0.1, z);
    tag(box(4.0, 0.8, 1.1, M.yellow, x, y, z), id, []);
    [-1, 1].forEach((s) => {
      const bx = x + s * 1.5;
      tag(rod(0.3, 0.2, M.green, bx, y + 0.48, z + 0.05), id, []);
      [-1, 1].forEach((k) => tag(box(0.1, 0.7, 1.1, M.dark, bx + k * 0.45, y + 0.65, z), id, []));
      tag(box(1.0, 0.1, 1.1, M.dark, bx, y + 1.02, z - 0.1), id, []);
    });
    tag(rod(0.16, 0.16, M.black, x, y + 0.46, z + 0.05), stopId, []); tag(rod(0.32, 0.2, M.red, x, y + 0.62, z + 0.05), stopId, []);
  };
  // a pair of light-curtain columns: beams run along x between them
  const curtain = (x0, x1, y0, y1, z, id) => {
    [[x0, 1], [x1, -1]].forEach(([x, s]) => {
      tag(box(0.26, y1 - y0, 0.26, M.yellow, x, (y0 + y1) / 2, z), id, []);
      box(0.03, y1 - y0 - 0.3, 0.12, M.black, x + s * 0.135, (y0 + y1) / 2, z);
      box(0.3, 0.14, 0.3, M.dark, x, y0, z); box(0.3, 0.14, 0.3, M.dark, x, y1, z);
    });
    const n = Math.round((y1 - y0) / 0.34);
    const beam = std('#ff3b30', { emissive: '#ff3b30', emissiveIntensity: 0.9, transparent: true, opacity: 0.28 });
    for (let i = 1; i < n; i++) { const b = box(x1 - x0 - 0.3, 0.014, 0.014, beam, (x0 + x1) / 2, y0 + (i * (y1 - y0)) / n, z); b.castShadow = false; }
  };
  // signal tower
  const tower = (x, y, z) => {
    rod(0.05, 0.5, M.steel, x, y + 0.25, z);
    ['#22c55e', '#f59e0b', '#ef4444'].forEach((c, i) => rod(0.15, 0.26, i ? std(c, { roughness: 0.35 }) : lit(c), x, y + 0.63 + i * 0.28, z));
  };
  return { ...h, V, put, box, rod, tube, canvas, M, lit, estop, twoHand, curtain, tower, scene };
}

const ACC = {}; // openCabinet adds the common accessories itself

// ── Power press: frame, slide and die, flywheel, light curtain, two-hand control ──
export function buildPress(THREE, h) {
  const { std, tag, V, put, cyl, box, rod, tube, M, estop, twoHand, curtain, tower, scene } = kit(THREE, h);
  const A = { ...ACC };
  const CX = -4;
  const frame = std('#e2e5e8', { roughness: 0.45 });
  const blue = std('#1b5a9e', { roughness: 0.42 });
  // bed, bolster with T-slots, columns, crown
  box(10.4, 0.3, 6, M.black, CX, 0.15, 0);
  box(9.6, 3.2, 5.0, frame, CX, 1.9, 0);
  box(9.64, 0.34, 5.04, blue, CX, 3.3, 0);
  box(6.6, 0.5, 4.2, M.steel, CX, 3.72, 0.1);
  [-2.4, -0.8, 0.8, 2.4].forEach((dx) => box(0.16, 0.05, 4.22, M.black, CX + dx, 3.97, 0.1));
  [-1, 1].forEach((s) => {
    box(1.7, 8.8, 4.6, frame, CX + s * 3.95, 7.8, 0);
    box(0.3, 7.2, 0.5, M.bright, CX + s * 2.98, 8.6, 1.3); box(0.3, 7.2, 0.5, M.bright, CX + s * 2.98, 8.6, -1.3); // gibs
    rod(0.34, 0.5, M.steel, CX + s * 3.95, 16.15, 1.2); rod(0.34, 0.5, M.steel, CX + s * 3.95, 16.15, -1.2); // tie-rod nuts
  });
  box(9.6, 3.6, 5.0, frame, CX, 14.0, 0);
  box(9.64, 0.4, 5.04, blue, CX, 12.5, 0);
  box(3.6, 0.9, 0.06, blue, CX, 14.4, 2.52);
  // slide, connections, die set and the pressed sheet
  const slide = mover(THREE, scene, [
    ...[-1.5, 1.5].flatMap((dx) => [rod(0.52, 3.8, M.bright, CX + dx, 12.1, 0), rod(0.7, 0.5, M.steel, CX + dx, 10.5, 0)]), // rods run up inside the crown
    box(5.6, 2.3, 3.6, blue, CX, 9.2, 0),
    box(5.0, 0.3, 3.2, M.steel, CX, 7.9, 0.1),
    box(4.2, 0.9, 2.6, std('#6b747d', { metalness: 0.5, roughness: 0.4 }), CX, 7.3, 0.1),
    box(2.6, 0.35, 1.7, M.bright, CX, 6.7, 0.1),
  ]);
  box(4.8, 0.35, 3.0, M.steel, CX, 4.15, 0.1);
  box(4.2, 0.7, 2.6, std('#6b747d', { metalness: 0.5, roughness: 0.4 }), CX, 4.65, 0.1);
  [-1.9, 1.9].forEach((dx) => [-1.0, 1.2].forEach((dz) => rod(0.16, 2.6, M.bright, CX + dx, 5.8, dz)));
  // strip fed from column to column; every stroke forms one part, then the strip moves on
  const sheet = std('#e8ecef', { metalness: 0.85, roughness: 0.2 });
  const PITCH = 2.6; const STROKE = 1.2;
  box(7.4, 0.07, 1.8, sheet, CX, 5.05, 0.1);
  const formed = [0, 1].map((k) => mover(THREE, scene, [box(1.3, 0.26, 1.1, sheet, CX + k * PITCH, 5.2, 0.1)], [CX + k * PITCH, 5.07, 0.1]));
  const pilots = [];
  for (let k = -4; k < 3; k++) [-0.68, 0.88].forEach((z) => { const p = rod(0.07, 0.02, M.black, CX + (k + 0.5) * (PITCH / 2), 5.083, z, 'y', 14); p.castShadow = false; pilots.push(p); });
  const holes = mover(THREE, scene, pilots);
  // flywheel with belts, main motor on the crown
  const fx = CX + 5.35;
  const wheel = mover(THREE, scene, [
    rod(1.9, 0.7, M.dark, fx, 13.7, -0.6, 'x', 48), rod(1.62, 0.74, std('#c23a2f', { roughness: 0.45 }), fx, 13.7, -0.6, 'x', 48), rod(0.5, 0.95, M.bright, fx, 13.7, -0.6, 'x'),
    ...row(6, (i) => rod(0.27, 0.76, M.black, fx, 13.7 + Math.sin(i * Math.PI / 3) * 1.06, -0.6 + Math.cos(i * Math.PI / 3) * 1.06, 'x', 24)),
  ], [fx, 13.7, -0.6]);
  box(2.4, 0.3, 2.2, M.dark, CX + 3.2, 16.0, -0.7);
  rod(0.8, 2.0, M.blue, CX + 3.0, 16.95, -0.7, 'x', 36);
  for (let i = 0; i < 6; i++) rod(0.86, 0.07, M.blue, CX + 2.3 + i * 0.28, 16.95, -0.7, 'x', 36);
  const pulley = mover(THREE, scene, [
    rod(0.5, 0.6, M.steel, fx, 16.95, -0.7, 'x', 30),
    ...row(3, (i) => rod(0.09, 0.63, M.black, fx, 16.95 + Math.sin(i * 2.094) * 0.3, -0.7 + Math.cos(i * 2.094) * 0.3, 'x', 14)),
  ], [fx, 16.95, -0.7]);
  rod(0.18, 1.6, M.steel, CX + 4.5, 16.95, -0.7, 'x');
  [-0.12, 0.12].forEach((dx) => tube([V(fx + dx, 17.4, -0.95), V(fx + dx, 16.6, -1.2), V(fx + dx, 15.0, -2.05), V(fx + dx, 13.6, -2.52)], 0.07, M.black));
  [-0.12, 0.12].forEach((dx) => tube([V(fx + dx, 17.4, -0.45), V(fx + dx, 16.6, -0.2), V(fx + dx, 15.0, 0.85), V(fx + dx, 13.6, 1.32)], 0.07, M.black));
  tower(CX - 3.9, 15.8, 1.7);

  // Schmersal light curtain across the front opening, on brackets from the columns
  curtain(CX - 3.35, CX + 3.35, 4.2, 9.4, 2.9, 'pr-curtain');
  [-1, 1].forEach((s) => [4.9, 8.6].forEach((y) => box(0.3, 0.16, 0.7, M.steel, CX + s * 3.45, y, 2.55)));
  A['pr-curtain'] = V(CX + 3.35, 8.2, 3.1);

  // side guard with a locked door (Schmersal solenoid interlock)
  const gx = CX + 5.0;
  [2.5, 5.4].forEach((z) => { box(0.18, 8.2, 0.18, M.yellow, gx, 4.1, z); box(0.5, 0.06, 0.5, M.dark, gx, 0.03, z); });
  [0.5, 4.2, 8.1].forEach((y) => box(0.14, 0.14, 2.8, M.yellow, gx, y, 3.95));
  const g1 = box(0.04, 7.4, 2.7, M.clear, gx, 4.3, 3.95); g1.castShadow = false;
  [2.5, 5.4].forEach((z) => box(0.18, 8.2, 0.18, M.yellow, CX - 5.0, 4.1, z));
  [0.5, 4.2, 8.1].forEach((y) => box(0.14, 0.14, 2.8, M.yellow, CX - 5.0, y, 3.95));
  const g2 = box(0.04, 7.4, 2.7, M.clear, CX - 5.0, 4.3, 3.95); g2.castShadow = false;
  tag(box(0.36, 1.5, 0.5, M.yellow, gx + 0.26, 5.0, 5.4), 'pr-lock', []);
  tag(box(0.38, 0.4, 0.52, M.dark, gx + 0.26, 5.3, 5.4), 'pr-lock', []);
  tag(box(0.3, 0.3, 0.6, M.bright, gx + 0.24, 5.45, 4.85), 'pr-lock', []);
  tag(put(cyl(0.06, 0.04, h.std('#22c55e', { emissive: '#22c55e', emissiveIntensity: 1.2 })), gx + 0.26, 4.6, 5.67), 'pr-lock', []);
  A['pr-lock'] = V(gx + 0.3, 5.0, 5.75);

  // Schmersal two-hand control on a pedestal: shrouded buttons, stop in the middle
  const tz = 6.4; const tx = CX - 0.7;
  twoHand(tx, tz, 3.8, 'pr-twohand', 'pr-estop');
  A['pr-twohand'] = V(tx - 1.5, 4.4, tz + 0.6);
  A['pr-estop'] = V(tx, 4.6, tz + 0.2);

  // Schmersal foot switch with hood
  const fxx = CX + 3.0;
  tag(box(1.3, 0.16, 1.7, M.dark, fxx, 0.08, 6.7), 'pr-foot', []);
  tag(box(1.3, 0.14, 1.4, M.yellow, fxx, 0.98, 6.5), 'pr-foot', []);
  [-1, 1].forEach((s) => tag(box(0.12, 0.9, 1.5, M.yellow, fxx + s * 0.6, 0.55, 6.6), 'pr-foot', []));
  const pd = box(0.95, 0.14, 1.2, M.black, fxx, 0.42, 6.75); pd.rotation.x = 0.22; tag(pd, 'pr-foot', []);
  tube([V(fxx, 0.12, 5.8), V(fxx + 0.3, 0.07, 4.8), V(fxx + 0.1, 0.07, 3.0)], 0.07, M.black);
  tube([V(tx, 0.12, 5.7), V(tx + 0.3, 0.07, 4.6), V(tx, 0.07, 3.0)], 0.07, M.black);
  A['pr-foot'] = V(fxx, 0.7, 7.45);

  // Schmersal position switches read the slide at the top and bottom of its stroke
  [10.0, 7.2].forEach((y, k) => {
    tag(box(0.42, 0.7, 0.4, M.yellow, CX + 3.5, y, 2.5), 'pr-limit', []);
    tag(box(0.42, 0.2, 0.4, M.dark, CX + 3.5, y - 0.42, 2.5), 'pr-limit', []);
    const l = box(0.52, 0.08, 0.08, M.bright, CX + 3.15, y - 0.5, 2.6); l.rotation.z = 0.35; tag(l, 'pr-limit', []);
    if (!k) A['pr-limit'] = V(CX + 3.5, y, 2.75);
  });
  box(0.3, 3.4, 0.16, M.steel, CX + 3.05, 8.9, 1.88);

  A['pr-hmi'] = hmiOnArm(THREE, h, CX - 4.1, 7.4, 4.0, 'pr-hmi', 'Press 160 t', ['45 spm', '118 t', 'Die 24']);
  const cab = openCabinet(THREE, h, {
    x: 6.4, z: 1.2, w: 4.8, ht: 9.2, d: 1.8, prefix: 'pr', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 66], id: 'pr-plc' },
      { t: 'mccb', r: [200, 8, 60, 78], id: 'pr-switchgear' },
      { t: 'safetyplc', r: [8, 104, 160, 80], id: 'pr-safeplc' },
      ...row(5, (i) => ({ t: 'mcb', r: [184 + i * 19, 110, 17, 60], id: 'pr-switchgear' })),
      { t: 'vfd', r: [8, 212, 92, 176], id: 'pr-vfd' },
      ...row(4, (i) => ({ t: 'contactor', r: [120 + i * 42, 216, 38, 52], id: 'pr-switchgear' })),
      ...row(4, (i) => ({ t: 'olr', r: [120 + i * 42, 272, 38, 28], id: 'pr-switchgear' })),
    ],
  });
  tube([V(4.6, 0.12, 0), V(3, 0.12, 0), V(CX + 5, 0.12, 0)], 0.12, M.steel, 10);

  // one stroke: the strip moves on by a part, the slide comes down and forms the next one
  const run = timeline({ slide: 0, feed: 0, form: 1 }, [
    [0.7, {}], [0.8, { feed: PITCH }], [0.001, { feed: 0, form: 0 }], [0.25, {}],
    [0.75, { slide: -STROKE }], [0.12, { form: 1 }], [0.75, { slide: 0 }], [0.3, {}],
  ]);
  const motion = {
    ...run,
    movers: [slide, ...formed, holes, wheel, pulley],
    apply: (s, dt) => {
      slide.position.y = s.slide;
      formed.forEach((g, k) => { const x = k * PITCH + s.feed; g.position.x = CX + x; g.visible = x < 3.9 && (k > 0 || s.form > 0.02); });
      formed[0].scale.y = Math.max(0.02, s.form);
      holes.position.x = s.feed % (PITCH / 2);
      wheel.rotation.x += dt * 2.2; pulley.rotation.x += dt * 2.2 * 3.8;
    },
  };
  return { ...A, ...cab.A, motion };
}

// ── Robotic palletising cell: robot, conveyor, pallets, fence and its safety ──
export function buildPallet(THREE, h) {
  const { std, tag, V, put, cyl, box, boxMesh, rod, tube, canvas, M, estop, curtain, tower, scene } = kit(THREE, h);
  const A = {};
  const kraftT = canvas(256, 192, (q) => {
    q.fillStyle = '#c69c6d'; q.fillRect(0, 0, 256, 192); q.fillStyle = '#b98c5b'; q.fillRect(0, 88, 256, 14);
    q.fillStyle = '#6e4f2e'; q.font = 'bold 26px sans-serif'; q.fillText('FRAGILE', 18, 160);
    q.fillStyle = '#ffffff'; q.fillRect(172, 118, 66, 52); q.fillStyle = '#23282e'; for (let i = 0; i < 9; i++) q.fillRect(178 + i * 6, 124, i % 3 ? 2 : 4, 30);
  });
  const kraft = std('#ffffff', { map: kraftT, roughness: 0.85 });
  const wood = std('#c9a26a', { roughness: 0.9 });
  const carton = (x, y, z, w = 1.7, hh = 1.2, d = 1.3) => box(w, hh, d, kraft, x, y, z);
  const pallet = (x, z) => {
    [-1.5, 0, 1.5].forEach((dz) => box(4.2, 0.16, 0.36, wood, x, 0.12, z + dz));
    [-1.8, 0, 1.8].forEach((dx) => [-1.5, 0, 1.5].forEach((dz) => box(0.44, 0.32, 0.36, wood, x + dx, 0.34, z + dz)));
    for (let i = 0; i < 7; i++) box(0.46, 0.12, 3.5, wood, x - 1.86 + i * 0.62, 0.56, z);
  };
  const stack = (x, z, layers, last = 4) => {
    for (let l = 0; l < layers; l++) for (let i = 0; i < (l === layers - 1 ? last : 4); i++) carton(x + (i % 2 ? 0.96 : -0.96), 1.24 + l * 1.22, z + (i < 2 ? -0.78 : 0.78), 1.86, 1.18, 1.5);
  };

  // infeed roller conveyor with cartons, driven by a Mitsubishi servo
  const cz = -1.0;
  [-0.85, 0.85].forEach((dz) => box(9.0, 0.42, 0.14, M.blue, -8.0, 2.9, cz + dz));
  for (let i = 0; i < 20; i++) rod(0.15, 1.6, M.bright, -12.2 + i * 0.45, 2.98, cz, 'z', 16);
  [-12, -8.8, -5.2].forEach((x) => [-0.85, 0.85].forEach((dz) => { box(0.18, 2.7, 0.18, M.dark, x, 1.35, cz + dz); box(0.4, 0.06, 0.4, M.dark, x, 0.03, cz + dz); }));
  // cartons come out of the case sealer and stop, one after another, at the robot's pick point
  const PICK = -4.7; const GAP = 3.3; const CW = [1.86, 1.18, 1.5];
  const line = row(4, (i) => { const c = carton(PICK, 3.72, cz, ...CW); c.userData.noFit = i > 2; return mover(THREE, scene, [c]); });
  box(2.3, 2.3, 2.3, std('#e2e5e8', { roughness: 0.45 }), -12.7, 4.2, cz); box(2.34, 0.2, 2.34, M.blue, -12.7, 5.2, cz); box(0.05, 1.5, 1.7, M.black, -11.54, 3.9, cz);
  box(1.8, 3.1, 1.9, M.dark, -12.9, 1.55, cz);
  tag(rod(0.36, 1.0, M.motor, -6.6, 2.5, cz + 1.45, 'z'), 'pl-servo', []); tag(box(0.62, 0.62, 0.3, M.motor, -6.6, 2.5, cz + 1.02), 'pl-servo', []);
  tag(box(0.3, 0.3, 0.4, M.black, -6.6, 2.95, cz + 1.5), 'pl-servo', []);

  // Mitsubishi robot on a riser
  const rw = std('#f1f3f4', { roughness: 0.32 }); const rj = std('#3a4048', { roughness: 0.45 });
  const bx = -0.8; const bz = -1.0; const BASE = [bx, bz];
  box(2.4, 1.3, 2.4, M.dark, bx, 0.65, bz);
  const own = (m, x, y, z, tagged = true) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (tagged) tag(m, 'pl-robot', []); return m; };
  const drum = (r, len, m, x, y, z, axis = 'y') => { const o = own(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 36), m), x, y, z); if (axis === 'z') o.rotation.x = Math.PI / 2; return o; };
  const block = (w, hh, d, m, x, y, z) => own(boxMesh(w, hh, d, m), x, y, z);
  const hose = (pts) => own(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.1, 8, false), M.black), 0, 0, 0);
  const A1 = 4.3; const A2 = 4.55;
  const arm = robotArm(THREE, scene, { base: BASE, reach: 0.1, h: 4.0, a: A1, b: A2 }, {
    turret: [drum(0.95, 0.5, rj, 0, 1.55, 0), drum(0.8, 1.5, rw, 0, 2.5, 0), block(1.5, 1.2, 1.3, rw, 0, 3.6, 0)],
    upper: [drum(0.72, 1.7, rj, 0, 0, 0, 'z'), block(0.95, A1, 0.85, rw, 0, A1 / 2, 0), hose([V(0.1, 0.1, 0.75), V(0.62, 1.4, 0.62), V(0.62, 3.0, 0.62), V(0.1, A1, 0.8)])],
    fore: [drum(0.62, 1.5, rj, 0, 0, 0, 'z'), block(0.95, 1.0, 1.0, rw, 0, 0, 0), block(0.7, A2, 0.66, rw, 0, A2 / 2, 0), hose([V(0.1, 0.1, 0.72), V(-0.5, 1.5, 0.45), V(-0.5, 3.2, 0.4), V(0, A2 - 0.2, 0.42)])],
    tool: [drum(0.42, 0.9, rj, 0, 0, 0, 'z'), drum(0.26, 0.8, rj, 0, -0.55, 0), drum(0.4, 0.18, M.bright, 0, -1.0, 0), block(2.0, 0.2, 1.5, M.steel, 0, -1.2, 0), // vacuum gripper
      ...[-0.7, 0, 0.7].flatMap((dx) => [-0.45, 0.45].map((dz) => drum(0.14, 0.24, M.black, dx, -1.42, dz)))],
  });
  A['pl-robot'] = { obj: arm.groups[1], off: V(0, 2.2, 0.55) };
  const HANG = 2.13; // wrist down to the middle of a held carton
  const held = mover(THREE, scene, [own(boxMesh(...CW, kraft), 0, 0, 0, false)]);

  // pallets: one being filled, one finished
  pallet(3.6, 1.3); stack(3.6, 1.3, 3, 2);
  // the robot finishes this layer: its two cartons
  const slots = [-0.96, 0.96].map((dx) => ({ x: 3.6 + dx, y: 1.24 + 2 * 1.22, z: 1.3 + 0.78 }));
  const soft = std('#ffffff', { map: kraftT, roughness: 0.85 });
  const laid = slots.map((p) => mover(THREE, scene, [box(...CW, soft, p.x, p.y, p.z)]));
  pallet(3.6, -3.4); stack(3.6, -3.4, 5);

  // fence: posts and clear panels at the back and sides, door with interlock at the front left
  const post = (x, z) => { box(0.2, 7.2, 0.2, M.yellow, x, 3.6, z); box(0.5, 0.06, 0.5, M.dark, x, 0.03, z); };
  const wall = (x0, z0, x1, z1, y0 = 0.4) => {
    const len = Math.hypot(x1 - x0, z1 - z0); const alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    const g = box(alongX ? len - 0.2 : 0.04, 7.0 - y0, alongX ? 0.04 : len - 0.2, M.clear, (x0 + x1) / 2, (7 + y0) / 2, (z0 + z1) / 2); g.castShadow = false;
    [y0, 7.0].forEach((y) => box(alongX ? len : 0.12, 0.12, alongX ? 0.12 : len, M.yellow, (x0 + x1) / 2, y, (z0 + z1) / 2));
  };
  const L = -5.6; const Rr = 6.9; const Bk = -6.0; const Fr = 4.4;
  [[L, Bk], [-1.4, Bk], [2.7, Bk], [Rr, Bk], [L, Fr], [-2.4, Fr], [1.0, Fr], [Rr, Fr], [Rr, -0.8], [L, 0.8], [L, -2.8]].forEach(([x, z]) => post(x, z));
  wall(L, Bk, -1.4, Bk); wall(-1.4, Bk, 2.7, Bk); wall(2.7, Bk, Rr, Bk);
  wall(L, Bk, L, -2.8); wall(L, -2.8, L, 0.8, 5.0); wall(L, 0.8, L, Fr); wall(Rr, Bk, Rr, -0.8); wall(Rr, -0.8, Rr, Fr);
  wall(L, Fr, -2.4, Fr); wall(-2.4, Fr, 1.0, Fr);
  // the guard door: handle and Schmersal solenoid interlock
  tag(box(0.42, 1.5, 0.4, M.yellow, -2.4, 3.9, Fr + 0.28), 'pl-lock', []); tag(box(0.44, 0.4, 0.42, M.dark, -2.4, 4.2, Fr + 0.28), 'pl-lock', []);
  tag(box(0.7, 0.28, 0.26, M.bright, -1.86, 4.25, Fr + 0.24), 'pl-lock', []); tag(box(0.14, 0.9, 0.3, M.black, -1.6, 3.8, Fr + 0.24), 'pl-lock', []);
  A['pl-lock'] = V(-2.4, 3.9, Fr + 0.55);
  // pallet exit: Schmersal light curtain and safety mat
  curtain(1.4, 6.5, 0.7, 5.8, Fr, 'pl-curtain');
  A['pl-curtain'] = V(6.5, 4.6, Fr + 0.2);
  tag(box(4.6, 0.08, 2.0, std('#2b2d30', { roughness: 0.9 }), 3.95, 0.04, Fr + 1.7), 'pl-mat', []);
  box(4.8, 0.09, 0.16, M.yellow, 3.95, 0.045, Fr + 2.76);
  A['pl-mat'] = V(3.95, 0.1, Fr + 1.9);
  // Schmersal area scanner low on the corner post
  tag(box(0.62, 0.55, 0.6, M.yellow, -3.6, 0.75, Fr + 0.5), 'pl-scan', []); tag(box(0.5, 0.2, 0.05, M.black, -3.6, 0.72, Fr + 0.82), 'pl-scan', []);
  box(0.16, 0.5, 0.3, M.dark, -3.6, 0.25, Fr + 0.4);
  const zoneT = canvas(256, 128, (q) => { const g = q.createRadialGradient(128, 0, 6, 128, 0, 126); g.addColorStop(0, 'rgba(245,197,24,.55)'); g.addColorStop(1, 'rgba(245,197,24,.06)'); q.fillStyle = g; q.beginPath(); q.moveTo(128, 0); q.arc(128, 0, 126, 0, Math.PI); q.fill(); });
  const zone = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 2.5), std('#ffffff', { map: zoneT, transparent: true, depthWrite: false }));
  zone.rotation.x = -Math.PI / 2; zone.position.set(-3.6, 0.02, Fr + 2.05); zone.userData.noAO = zone.userData.noFit = true; h.scene.add(zone);
  A['pl-scan'] = V(-3.6, 0.8, Fr + 0.9);
  // Schmersal field box collects the cell's safety devices
  tag(box(0.8, 1.7, 0.4, std('#3a4048', { roughness: 0.45 }), 1.0, 2.6, Fr + 0.3), 'pl-field', []);
  tag(box(0.82, 0.3, 0.42, M.yellow, 1.0, 3.2, Fr + 0.3), 'pl-field', []);
  for (let i = 0; i < 6; i++) tag(put(cyl(0.1, 0.12, M.bright), 0.8 + (i % 2) * 0.4, 2.0 + Math.floor(i / 2) * 0.4, Fr + 0.55), 'pl-field', []);
  A['pl-field'] = V(1.0, 2.6, Fr + 0.65);
  // enabling device: three-position handle hanging by the door
  tag(rod(0.17, 1.1, M.black, -0.6, 4.2, Fr + 0.32), 'pl-enable', []); tag(rod(0.18, 0.2, M.yellow, -0.6, 4.75, Fr + 0.32), 'pl-enable', []); tag(box(0.14, 0.5, 0.12, M.yellow, -0.6, 4.25, Fr + 0.48), 'pl-enable', []);
  tube([V(-0.6, 3.65, Fr + 0.32), V(-0.5, 2.5, Fr + 0.45), V(0.1, 1.6, Fr + 0.4), V(0.8, 1.72, Fr + 0.32)], 0.05, M.black);
  A['pl-enable'] = V(-0.6, 4.3, Fr + 0.6);
  A['pl-estop'] = estop(L, 4.4, Fr + 0.26, 'pl-estop', 1.1);
  tower(Rr, 7.2, Fr);

  A['pl-hmi'] = hmiOnArm(THREE, h, 8.3, 5.6, 4.6, 'pl-hmi', 'Pallet cell', ['14 /min', 'Layer 3', '98.7 %']);
  A['pl-servo'] = V(-6.6, 2.6, cz + 2.0);
  const cab = openCabinet(THREE, h, {
    x: 11.8, z: 1.4, w: 4.6, ht: 8.6, d: 1.8, prefix: 'pl', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 66], id: 'pl-plc' }, { t: 'mccb', r: [200, 8, 60, 78], id: 'pl-switchgear' },
      { t: 'safetyplc', r: [8, 104, 160, 80], id: 'pl-safeplc' }, ...row(5, (i) => ({ t: 'mcb', r: [184 + i * 19, 110, 17, 60], id: 'pl-switchgear' })),
      ...row(3, (i) => ({ t: 'servoamp', r: [8 + i * 36, 212, 32, 150], id: 'pl-amp' })),
      ...row(4, (i) => ({ t: 'contactor', r: [124 + i * 42, 216, 38, 52], id: 'pl-switchgear' })),
    ],
  });

  // from the held position: lay a carton, fetch the next one, lay it, fetch again
  const home = { ...polar(BASE, 2.9, 0.5), y: 8.5 }; const fetch = polar(BASE, PICK, cz); fetch.yaw = -Math.PI; // turns past the front of the cell
  const lay = (n) => { const p = polar(BASE, slots[n].x, slots[n].z); return [
    [0.7, { yaw: p.yaw, r: p.r, y: 7.0 }], [0.6, { y: slots[n].y + HANG }], [0.2, {}], [0.001, { held: 0, [`on${n}`]: 1 }], [0.55, { y: 7.6 }]]; };
  const get = [[1.5, { yaw: fetch.yaw, r: fetch.r, y: 7.4, belt: 0 }], [0.6, { y: 3.72 + HANG }], [0.2, {}], [0.001, { held: 1, gone: 1 }], [0.6, { y: 7.6 }]];
  const back = [[1.5, { yaw: home.yaw, r: home.r, y: home.y, belt: 1 }], [0.001, { belt: 0, gone: 0 }]];
  const run = timeline({ yaw: home.yaw, r: home.r, y: home.y, held: 1, on0: 0, on1: 0, belt: 0, gone: 0, fade: 1 }, [
    [0.5, {}], ...lay(0), ...get, ...back, [0.2, {}], ...lay(1), ...get, [0.001, { on0: 1 }],
    [1.5, { yaw: home.yaw, r: home.r, y: home.y, belt: 1, fade: 0 }], [0.001, { belt: 0, gone: 0, on0: 0, on1: 0 }], [0.001, { fade: 1 }],
  ]);
  const apply = (s) => {
    arm.pose(s.yaw, s.r, s.y);
    held.visible = s.held > 0.5; held.position.copy(arm.tool.position); held.position.y -= HANG;
    line.forEach((g, i) => { const x = -i * GAP + s.belt * GAP; g.position.x = x; g.visible = PICK + x > -12.6 && (i > 0 || s.gone < 0.5); });
    laid.forEach((g, i) => { g.visible = s[`on${i}`] > 0.5 && s.fade > 0.02; });
    soft.transparent = true; soft.opacity = s.fade; // the finished layer fades out before the next one starts
  };
  apply(run.state(0));
  return { ...A, ...cab.A, motion: { ...run, apply, movers: [...line, held, ...laid, ...arm.groups] } };
}

// ── Textile printing line: unwinder, rotary screens, dryer, winder ───────────
export function buildTextile(THREE, h) {
  const { std, tag, V, put, cyl, box, rod, tube, canvas, M, estop, tower, scene } = kit(THREE, h);
  const A = {};
  const frame = std('#e2e5e8', { roughness: 0.45 });
  const inks = ['#1e5faa', '#d0342c', '#f0a81e', '#1f9d6d', '#7b3fa0'];
  const SX = row(5, (i) => -7.3 + i * 2.25); // print stations
  // the design builds up colour by colour as the fabric passes each screen
  const X0 = -9.4; const X1 = 9.6;
  const motif = (q, x, y, stage, s = 1) => {
    if (stage > 0) { q.fillStyle = inks[0]; q.beginPath(); q.arc(x, y, 19 * s, 0, 7); q.fill(); q.fillStyle = '#fbfaf6'; q.beginPath(); q.arc(x, y, 14 * s, 0, 7); q.fill(); }
    if (stage > 1) { q.fillStyle = inks[1]; for (let k = 0; k < 6; k++) { q.beginPath(); q.arc(x + Math.cos(k * 1.047) * 9 * s, y + Math.sin(k * 1.047) * 9 * s, 4.4 * s, 0, 7); q.fill(); } }
    if (stage > 2) { q.fillStyle = inks[2]; q.beginPath(); q.arc(x, y, 5 * s, 0, 7); q.fill(); }
    if (stage > 3) { q.fillStyle = inks[3]; [0, 1, 2, 3].forEach((k) => { q.beginPath(); q.ellipse(x + 25 * s, y + 25 * s, 11 * s, 3.6 * s, k * 0.785, 0, 7); q.fill(); }); }
    if (stage > 4) { q.fillStyle = inks[4]; q.beginPath(); q.arc(x + 25 * s, y + 25 * s, 4 * s, 0, 7); q.fill(); }
  };
  const webT = canvas(2048, 400, (q) => {
    q.fillStyle = '#fbfaf6'; q.fillRect(0, 0, 2048, 400);
    for (let x = 0; x < 2060; x += 50) { const wx = X0 + (x / 2048) * (X1 - X0); const st = SX.filter((s) => wx > s).length; for (let y = 25; y < 400; y += 50) motif(q, x, y, st); }
  });
  const fullT = canvas(512, 512, (q) => { q.fillStyle = '#fbfaf6'; q.fillRect(0, 0, 512, 512); for (let x = 25; x < 540; x += 50) for (let y = 25; y < 512; y += 50) motif(q, x, y, 5); });
  const Z = -0.6; const WY = 4.0; const W = 4.2;
  // printing table with blanket, rollers at both ends
  box(11.6, 1.0, W + 0.5, frame, -3.0, 3.2, Z);
  box(11.6, 0.16, W + 0.54, M.blue, -3.0, 3.5, Z);
  [-8.4, -5.4, -2.2, 1.0, 2.4].forEach((x) => [-1.9, 1.9].forEach((dz) => { box(0.36, 2.8, 0.36, frame, x, 1.4, Z + dz); box(0.6, 0.08, 0.6, M.dark, x, 0.04, Z + dz); }));
  box(11.4, 0.1, W, M.black, -3.0, 3.8, Z);
  const web = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, W - 0.3), std('#ffffff', { map: webT, roughness: 0.85, side: THREE.DoubleSide }));
  web.rotation.x = -Math.PI / 2; web.position.set((X0 + X1) / 2, WY - 0.1, Z); h.add(web);
  // unwinder: roll of white cloth on a stand
  const plain = std('#f7f5ef', { roughness: 0.9 });
  [-1, 1].forEach((s) => { const l = box(0.3, 3.4, 0.4, M.blue, -11.0, 1.7, Z + s * 2.35); l.rotation.z = 0; box(2.2, 0.2, 0.5, M.dark, -11.0, 0.1, Z + s * 2.35); rod(0.34, 0.3, M.steel, -11.0, 3.1, Z + s * 2.35, 'z'); });
  rod(1.35, W - 0.3, plain, -11.0, 3.1, Z, 'z', 48); rod(0.16, W + 1.0, M.bright, -11.0, 3.1, Z, 'z');
  const ramp = new THREE.Mesh(new THREE.PlaneGeometry(1.75, W - 0.3), plain.clone()); ramp.material.side = THREE.DoubleSide; ramp.rotation.set(-Math.PI / 2, 0, 0); ramp.rotation.order = 'ZYX';
  ramp.position.set(-10.2, 4.17, Z); ramp.rotation.set(-Math.PI / 2, 0.32, 0); h.add(ramp);
  rod(0.2, W + 0.2, M.bright, X0, WY - 0.3, Z, 'z');
  // rotary screens, each with its own Mitsubishi servo and ink feed
  const screens = [];
  SX.forEach((x, i) => {
    const ink = std(inks[i], { roughness: 0.5 });
    // the pattern is open in the screen's mesh, so you can see it turn
    const mesh = canvas(512, 512, (q) => { q.fillStyle = '#ccd1d6'; q.fillRect(0, 0, 512, 512); q.fillStyle = inks[i]; q.globalAlpha = 0.55; for (let a = 0; a < 6; a++) for (let b = 0; b < 8; b++) { q.beginPath(); q.arc(43 + a * 85.33, 32 + b * 64, 11, 0, 7); q.fill(); } });
    screens.push(mover(THREE, scene, [rod(0.5, W - 0.2, std('#ffffff', { map: mesh, metalness: 0.45, roughness: 0.4 }), x, WY + 0.58, Z, 'z', 44)], [x, WY + 0.58, Z]));
    [-1, 1].forEach((s) => { rod(0.58, 0.18, ink, x, WY + 0.58, Z + s * (W / 2 - 0.05), 'z', 44); box(0.5, 1.7, 0.36, frame, x, WY + 0.6, Z + s * (W / 2 + 0.4)); });
    rod(0.09, W + 1.2, ink, x, WY + 0.58, Z, 'z'); // colour pipe through the screen
    tag(rod(0.3, 0.8, M.motor, x, WY + 0.58, Z + W / 2 + 1.0, 'z'), 'tx-servo', []);
    tag(box(0.62, 0.62, 0.22, M.motor, x, WY + 0.58, Z + W / 2 + 0.68), 'tx-servo', []);
    tag(box(0.24, 0.24, 0.3, M.black, x, WY + 0.98, Z + W / 2 + 1.05), 'tx-servo', []);
    // ink drum on the floor behind the hose
    rod(0.42, 1.1, ink, x + 0.55, 0.6, Z + 3.0, 'y', 28); rod(0.44, 0.08, M.bright, x + 0.55, 1.18, Z + 3.0, 'y', 28);
    tube([V(x + 0.55, 1.15, Z + 3.0), V(x + 0.6, 2.2, Z + 3.1), V(x + 0.42, 3.6, Z + 2.8), V(x + 0.36, 4.2, Z + 2.75)], 0.055, ink, 24);
  });
  A['tx-servo'] = V(SX[2], WY + 0.6, Z + W / 2 + 1.5);
  // Schmersal guard sensors on hinged covers over the screens
  const cover = box(10.6, 0.05, 1.9, M.clear, SX[2], WY + 2.1, Z - 0.9); cover.castShadow = false; cover.rotation.x = -0.22;
  box(10.8, 0.14, 0.14, M.yellow, SX[2], WY + 1.9, Z + 0.05);
  [-5.4, 5.4].forEach((dx) => { box(0.16, 2.2, 0.16, M.yellow, SX[2] + dx, WY + 0.9, Z + 0.05); });
  [-5.0, 5.0].forEach((dx, k) => { tag(box(0.6, 0.3, 0.26, M.yellow, SX[2] + dx, WY + 1.65, Z + 0.24), 'tx-guard', []); tag(box(0.4, 0.2, 0.2, M.dark, SX[2] + dx - Math.sign(dx) * 0.6, WY + 1.68, Z + 0.24), 'tx-guard', []); if (k) A['tx-guard'] = V(SX[2] + dx, WY + 1.65, Z + 0.5); });
  // Schmersal pull-wire along the operator side
  const wy = 2.6; const wz = Z + 2.62;
  [-8.6, 2.7].forEach((x, k) => { tag(box(0.62, 0.42, 0.36, M.yellow, x, wy, wz), 'tx-pull', []); tag(put(cyl(0.12, 0.1, M.red), x, wy, wz + 0.22), 'tx-pull', []); if (!k) A['tx-pull'] = V(x, wy, wz + 0.4); });
  tag(rod(0.03, 10.8, M.red, -2.95, wy, wz, 'x', 8), 'tx-pull', []);
  // dryer: insulated body, Hicool blowers on the roof, warm slot
  const dx0 = 6.0;
  box(4.8, 2.6, W + 1.0, frame, dx0, 5.4, Z); box(4.84, 0.3, W + 1.04, std('#c9682f', { roughness: 0.5 }), dx0, 6.6, Z);
  box(4.8, 1.0, W + 1.0, frame, dx0, 3.1, Z);
  [3.9, 8.1].forEach((x) => [-2.2, 2.2].forEach((dz) => box(0.36, 2.6, 0.36, M.dark, x, 1.3, Z + dz)));
  box(4.7, 0.04, W, std('#ffb066', { emissive: '#ff8a3c', emissiveIntensity: 0.9 }), dx0, 4.08, Z);
  [-1.18, 1.18].forEach((dx) => { box(2.1, 1.7, 0.08, std('#d3d7db', { roughness: 0.4 }), dx0 + dx, 5.35, Z + W / 2 + 0.53); box(0.1, 0.6, 0.14, M.dark, dx0 + dx + 0.85, 5.35, Z + W / 2 + 0.6); });
  [-1.55, 0, 1.55].forEach((dx) => {
    tag(rod(0.7, 0.5, M.white, dx0 + dx, 7.0, Z + 0.6, 'y', 40), 'tx-fan', []);
    tag(rod(0.3, 0.3, M.dark, dx0 + dx, 7.32, Z + 0.6), 'tx-fan', []);
    for (let k = 0; k < 3; k++) { const t = put(new THREE.Mesh(new THREE.TorusGeometry(0.3 + k * 0.18, 0.03, 8, 40), M.steel), dx0 + dx, 7.28, Z + 0.6); t.rotation.x = Math.PI / 2; tag(t, 'tx-fan', []); }
  });
  rod(0.34, 2.0, M.steel, dx0 + 1.8, 7.6, Z - 1.5); box(3.8, 0.6, 0.7, M.steel, dx0, 7.0, Z - 1.5);
  A['tx-fan'] = V(dx0, 7.35, Z + 0.9);
  // winder: finished cloth, driven by a VFD motor
  const done = std('#ffffff', { map: fullT, roughness: 0.88 }); fullT.wrapS = fullT.wrapT = THREE.RepeatWrapping; fullT.repeat.set(2, 0.8);
  rod(0.2, W + 0.2, M.bright, X1, WY - 0.3, Z, 'z');
  const finished = mover(THREE, scene, [rod(1.55, W - 0.3, done, 11.0, 2.7, Z, 'z', 52)], [11.0, 2.7, Z]); rod(0.16, W + 1.0, M.bright, 11.0, 2.7, Z, 'z');
  tube([V(X1, WY - 0.1, Z - 1.9), V(10.3, 4.08, Z - 1.9), V(11, 4.25, Z - 1.9)], 0.01, M.bright, 6);
  const drop = new THREE.Mesh(new THREE.PlaneGeometry(1.45, W - 0.3), std('#ffffff', { map: canvas(270, 512, (q) => { q.fillStyle = '#fbfaf6'; q.fillRect(0, 0, 270, 512); for (let x = 25; x < 270; x += 90) for (let y = 34; y < 512; y += 68) motif(q, x, y, 5, 1.5); }), roughness: 0.86, side: THREE.DoubleSide }));
  drop.rotation.set(-Math.PI / 2, -0.18, 0); drop.position.set(10.3, 4.08, Z); h.add(drop);
  [-1, 1].forEach((s) => { box(0.3, 3.0, 0.4, M.blue, 11.0, 1.5, Z + s * 2.35); box(2.4, 0.2, 0.5, M.dark, 11.0, 0.1, Z + s * 2.35); });
  tag(rod(0.5, 1.2, M.blue, 11.0, 2.7, Z + 3.0, 'z', 32), 'tx-vfd', []);
  tower(4.0, 6.75, Z + 1.6);
  A['tx-estop'] = estop(-9.0, 4.6, Z + 2.62, 'tx-estop');
  box(0.14, 1.4, 0.14, M.dark, -9.0, 3.7, Z + 2.5);
  A['tx-hmi'] = hmiOnArm(THREE, h, 5.2, 5.0, 4.4, 'tx-hmi', 'Print line', ['42 m/min', '5 colours', '145 °C']);
  const cab = openCabinet(THREE, h, {
    x: 16.2, z: 1.2, w: 4.8, ht: 8.4, d: 1.8, prefix: 'tx', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'tx-plc' }, { t: 'mccb', r: [204, 8, 54, 72], id: 'tx-switchgear' },
      ...row(5, (i) => ({ t: 'servoamp', r: [8 + i * 25, 100, 23, 118], id: 'tx-amp' })),
      { t: 'vfd', r: [142, 100, 62, 118], id: 'tx-vfd' },
      ...row(3, (i) => ({ t: 'ssr', r: [214 + i * 28, 104, 26, 62], id: 'tx-ssr' })),
      ...row(5, (i) => ({ t: 'mcb', r: [212 + i * 17, 182, 16, 44], id: 'tx-switchgear' })),
    ],
  });
  // the cloth runs on. Its picture slides by one repeat of the design and starts again;
  // the step between colours stays hidden under each screen.
  const repeat = (50 / 2048) * (X1 - X0); const SPEED = 0.85;
  const cloth = conveyor(repeat, SPEED); const dropMap = drop.material.map; dropMap.wrapS = THREE.RepeatWrapping;
  const motion = {
    period: 9, state: () => ({ run: 1 }), movers: [...screens, finished],
    apply: (s, dt) => {
      webT.offset.x = -cloth(dt) / (X1 - X0);
      dropMap.offset.x = (dropMap.offset.x - (dt * SPEED) / 1.45) % 1;
      screens.forEach((g) => { g.rotation.z += (dt * SPEED) / 0.5; });
      finished.rotation.z -= (dt * SPEED) / 1.55;
    },
  };
  return { ...A, ...cab.A, motion };
}

// ── Continuous furnace: heated tunnel (cut open), cooling zone, control cabinet ──
export function buildFurnace(THREE, h) {
  const { std, tag, V, put, cyl, box, rod, tube, M, lit, estop, tower, scene } = kit(THREE, h);
  const A = {};
  const shell = std('#dfe2e5', { roughness: 0.5 });
  const brick = std('#efe3cf', { roughness: 0.95 });
  const hotBrick = std('#f3c79a', { roughness: 0.95, emissive: '#ff6a1f', emissiveIntensity: 0.2 });
  const orange = std('#d8632a', { roughness: 0.45 });
  const X0 = -11; const X1 = 0.8; const mid = (X0 + X1) / 2; const len = X1 - X0; const D = 4.6;
  // base frame, floor, back wall, roof; front wall cut open to show the heating zone
  box(len + 0.2, 0.3, D + 0.2, M.black, mid, 0.15, 0);
  for (let i = 0; i < 6; i++) [-1, 1].forEach((s) => box(0.34, 2.2, 0.34, M.dark, X0 + 0.5 + i * (len - 1) / 5, 1.3, s * (D / 2 - 0.3)));
  box(len, 0.9, D, shell, mid, 2.6, 0); box(len, 0.1, D - 0.6, hotBrick, mid, 3.1, 0);
  box(len, 5.0, 0.24, shell, mid, 5.2, -D / 2 + 0.12); box(len - 0.4, 3.6, 0.36, hotBrick, mid, 4.95, -D / 2 + 0.42);
  box(len, 0.9, D, shell, mid, 7.25, 0); box(len - 0.4, 0.3, D - 0.6, hotBrick, mid, 6.66, 0);
  box(len + 0.04, 0.26, D + 0.04, orange, mid, 7.55, 0);
  // front wall: cut edges show steel skin, then insulation
  [[X0, -8.6], [-1.2, X1]].forEach(([a, b]) => { box(b - a, 5.0, 0.24, shell, (a + b) / 2, 5.2, D / 2 - 0.12); box(b - a - 0.02, 3.6, 0.36, brick, (a + b) / 2, 4.95, D / 2 - 0.42); });
  box(7.4, 0.5, 0.24, shell, -4.9, 6.75, D / 2 - 0.12); box(7.4, 0.5, 0.24, shell, -4.9, 3.0, D / 2 - 0.12);
  [[-8.6], [-1.2]].forEach(([x]) => box(0.12, 3.7, 0.7, orange, x, 4.85, D / 2 - 0.32));
  // heating elements above and below the rollers
  const glow = lit('#ff7a2a', 1.5);
  for (let i = 0; i < 13; i++) { const x = -8.2 + i * 0.56; tag(rod(0.09, D - 1.2, glow, x, 6.25, 0, 'z', 14), 'fu-heat', []); if (i % 2 === 0) tag(rod(0.09, D - 1.2, glow, x, 3.45, 0, 'z', 14), 'fu-heat', []); }
  const L = new THREE.PointLight('#ff9a50', 9, 7, 1.6); L.position.set(-4.9, 5.2, 1.0); scene.add(L);
  A['fu-heat'] = V(-6.6, 6.2, 1.6);
  // roller bed runs through the furnace, cooling zone and out
  const roller = std('#c9b8a4', { metalness: 0.3, roughness: 0.5 });
  for (let x = X0 - 1.6; x < 9.6; x += 0.56) rod(0.16, D - 1.0, roller, x, 4.0, 0, 'z', 16);
  [-1, 1].forEach((s) => { box(1.9, 0.4, 0.16, M.steel, X0 - 0.95, 3.95, s * 1.95); box(2.0, 0.4, 0.16, M.steel, 8.8, 3.95, s * 1.95); });
  [X0 - 1.6, 9.5].forEach((x) => [-1, 1].forEach((s) => box(0.24, 3.8, 0.24, M.dark, x, 1.9, s * 1.9)));
  // ware on trays: pale going in, glowing inside, cooling after
  const IN = -12.5; const STEP = 2.4;
  const trays = row(9, () => {
    const board = std('#b9a58c', { roughness: 0.9, emissive: '#ff6a1f', emissiveIntensity: 0 });
    const clay = std('#ece4d8', { roughness: 0.6, emissive: '#ff5a14', emissiveIntensity: 0 });
    const cups = [-0.42, 0.42].flatMap((dx) => [-0.8, 0, 0.8].map((dz) => put(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 0.62, 24), clay), dx, 4.62, dz)));
    return { board, clay, g: mover(THREE, scene, [box(1.7, 0.12, 2.6, board, 0, 4.24, 0), ...cups]) };
  });
  const raw = new THREE.Color('#ece4d8'); const hot = new THREE.Color('#e8803c'); const fired = new THREE.Color('#f4f1ea');
  const drift = conveyor(STEP * 9, 0.55); const ramp = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  const rollOn = (s, dt) => {
    const at = drift(dt);
    trays.forEach(({ board, clay, g }, i) => {
      const d = (i * STEP + 0.6 + at) % (STEP * 9); const x = IN + d;
      const heat = ramp(x, -10.5, -5.2) * (1 - ramp(x, -3.4, 4.5)); // warms up in the furnace, cools under the blowers
      g.position.x = x; clay.color.copy(x < -4 ? raw : fired).lerp(hot, heat);
      clay.emissiveIntensity = heat * 0.5; board.emissiveIntensity = heat * 0.25;
      const seen = Math.min(1, d / 0.9, (STEP * 9 - d) / 0.9); // eased in and out at the two ends of the line
      clay.transparent = board.transparent = true; clay.opacity = board.opacity = seen;
    });
  };
  // cooling zone with Hicool blowers and ducts
  const C0 = 0.8; const C1 = 7.8; const cm = (C0 + C1) / 2;
  box(C1 - C0, 0.3, D - 0.2, M.black, cm, 0.15, 0); box(C1 - C0, 0.8, D - 0.4, shell, cm, 2.7, 0); box(C1 - C0, 2.6, D - 0.4, shell, cm, 5.6, 0);
  for (let i = 0; i < 4; i++) [-1, 1].forEach((s) => box(0.3, 2.2, 0.3, M.dark, C0 + 0.5 + i * 2, 1.3, s * (D / 2 - 0.5)));
  [-1, 1].forEach((s) => box(C1 - C0, 1.2, 0.1, M.clear, cm, 3.75, s * (D / 2 - 0.25)).castShadow = false);
  box(C1 - C0 + 0.02, 0.22, D - 0.36, M.blue, cm, 6.8, 0);
  [-2.2, 0, 2.2].forEach((dx) => {
    const x = cm + dx;
    tag(rod(0.95, 0.62, M.white, x, 7.95, 0.5, 'z', 44), 'fu-fan', []);
    tag(box(0.8, 0.9, 0.6, M.white, x + 0.55, 7.3, 0.5), 'fu-fan', []);
    tag(rod(0.42, 0.7, M.dark, x, 7.95, 0.62, 'z', 32), 'fu-fan', []);
    [0.52, 0.66, 0.8].forEach((r) => tag(put(new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 8, 40), M.steel), x, 7.95, 0.83), 'fu-fan', []));
  });
  A['fu-fan'] = V(cm, 7.95, 1.1);
  // flue
  rod(0.5, 3.0, M.steel, -9.4, 9.1, -0.9, 'y', 32); rod(0.62, 0.2, M.dark, -9.4, 7.75, -0.9, 'y', 32); put(new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.5, 32), M.steel), -9.4, 11.0, -0.9);
  // lifting entry door with Schmersal position switch
  box(0.24, 3.0, D - 0.8, orange, X0 - 0.16, 6.6, 0); [-1, 1].forEach((s) => box(0.3, 5.6, 0.2, M.dark, X0 - 0.16, 6.2, s * (D / 2 - 0.25)));
  rod(0.14, D - 0.4, M.bright, X0 - 0.16, 9.0, 0, 'z');
  tag(box(0.4, 0.9, 0.44, M.yellow, X0 - 0.16, 7.7, D / 2 + 0.1), 'fu-limit', []); tag(box(0.4, 0.22, 0.44, M.dark, X0 - 0.16, 7.18, D / 2 + 0.1), 'fu-limit', []);
  const lv = box(0.09, 0.6, 0.09, M.bright, X0 - 0.05, 6.85, D / 2 + 0.36); lv.rotation.z = 0.6; tag(lv, 'fu-limit', []);
  A['fu-limit'] = V(X0 - 0.16, 7.7, D / 2 + 0.4);
  // thermocouples through the roof, one per zone
  [-7.4, -4.9, -2.4].forEach((x) => { rod(0.09, 1.2, M.bright, x, 8.1, 0.8); tag(rod(0.24, 0.34, M.steel, x, 8.75, 0.8), 'fu-pid', []); tube([V(x, 8.9, 0.8), V(x + 0.3, 9.3, 0.4), V(x + 0.6, 8.6, -0.6), V(x + 0.6, 7.75, -1.4)], 0.045, M.black, 24); });
  // roller drive
  const g = rod(0.42, 1.2, M.blue, 2.6, 2.0, D / 2 + 0.1, 'x', 32); tag(g, 'fu-vfd', []); tag(box(0.7, 0.9, 0.7, M.blue, 3.5, 2.0, D / 2 + 0.1), 'fu-vfd', []);
  box(2.2, 0.14, 0.9, M.dark, 3.0, 1.45, D / 2 + 0.1);
  A['fu-estop'] = estop(X1 - 0.6, 4.8, D / 2 + 0.16, 'fu-estop', 1.1);
  tower(X1 - 0.6, 7.7, 1.6);
  // operator desk: HMI and three GIC temperature controllers
  const px = -1.4; const pz = 6.0;
  box(3.4, 3.0, 1.2, shell, px, 1.6, pz); const top = box(3.5, 1.7, 0.2, M.dark, px, 3.75, pz - 0.2); top.rotation.x = -0.35;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.24), (() => { const t = h.studio.screenTexture('Kiln', ['1 180 °C', '0.8 m/min', 'Zone 3']); return std('#ffffff', { map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.4, roughness: 0.25 }); })());
  scr.position.set(px - 0.62, 3.79, pz - 0.085); scr.rotation.x = -0.35; tag(scr, 'fu-hmi', []); scene.add(scr);
  A['fu-hmi'] = V(px - 0.62, 3.9, pz);
  const pid = (pv) => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#101316'; q.fillRect(0, 0, 128, 128); q.textAlign = 'center'; q.font = 'bold 44px monospace'; q.fillStyle = '#ff4a3c'; q.fillText(pv, 64, 54); q.fillStyle = '#4ade80'; q.font = 'bold 34px monospace'; q.fillText(pv, 64, 96); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  ['950', '1180', '1040'].forEach((v, i) => {
    const y = 4.32 - i * 0.54; const dz = 0.13 - (y - 3.75) * 0.365;
    const t = pid(v); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), std('#ffffff', { map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.5 }));
    m.position.set(px + 0.95, y, pz - 0.2 + dz - 0.015); m.rotation.x = -0.35; tag(m, 'fu-pid', []); scene.add(m);
  });
  A['fu-pid'] = V(px + 1.05, 3.9, pz);

  const cab = openCabinet(THREE, h, {
    x: 12.6, z: 1.6, w: 5.0, ht: 9.0, d: 1.8, prefix: 'fu', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'fu-plc' }, { t: 'mccb', r: [204, 8, 60, 78], id: 'fu-switchgear' },
      ...row(3, (i) => ({ t: 'thyristor', r: [8 + i * 58, 106, 52, 138], id: 'fu-thy' })),
      ...row(4, (i) => ({ t: 'ssr', r: [186 + i * 28, 108, 26, 64], id: 'fu-ssr' })),
      ...row(5, (i) => ({ t: 'mcb', r: [188 + i * 20, 194, 18, 50], id: 'fu-switchgear' })),
      { t: 'vfd', r: [8, 272, 70, 124], id: 'fu-vfd' },
      ...row(3, (i) => ({ t: 'contactor', r: [96 + i * 40, 276, 36, 50], id: 'fu-switchgear' })),
      { t: 'dinmeter', r: [226, 276, 62, 70], id: 'fu-meter' },
    ],
  });
  return { ...A, ...cab.A, motion: { period: 9.6, state: () => ({ run: 1 }), apply: rollOn, movers: trays.map((t) => t.g) } };
}

// ── Overhead travelling crane: runway, double-girder bridge, hoist, pendant ──
export function buildCrane(THREE, h) {
  const { std, tag, V, put, cyl, box, rod, tube, canvas, M, tower, scene } = kit(THREE, h);
  const A = {};
  const cy = std('#f2b91c', { roughness: 0.42 });
  const col = std('#8f9aa5', { roughness: 0.5, metalness: 0.2 });
  const RY = 12.6; const HX = 10.4;
  // columns and runway beams (I-sections) with rails
  const ibeam = (l, x, y, z, m, hh = 1.0) => { box(0.6, 0.14, l, m, x, y + hh / 2, z); box(0.6, 0.14, l, m, x, y - hh / 2, z); box(0.16, hh, l, m, x, y, z); };
  [-1, 1].forEach((s) => {
    [-4.2, 4.2].forEach((z) => {
      box(0.16, RY - 1.2, 0.7, col, s * HX, (RY - 1.2) / 2, z); [-0.4, 0.4].forEach((dx) => box(0.12, RY - 1.2, 0.8, col, s * HX + dx, (RY - 1.2) / 2, z));
      box(1.6, 0.2, 1.6, M.dark, s * HX, 0.1, z); box(1.2, 0.2, 1.0, col, s * HX, RY - 1.15, z);
    });
    ibeam(11, s * HX, RY - 0.5, 0, col); box(0.22, 0.2, 11, M.steel, s * HX, RY + 0.16, 0);
  });
  // bridge: two box girders on end carriages, with walkway rail and capacity plate
  const by = RY + 1.05; const bz = 0.2;
  [-1, 1].forEach((s) => {
    box(1.0, 0.8, 4.6, cy, s * HX, RY + 0.72, bz);
    [-1.7, 1.7].forEach((dz) => rod(0.4, 0.34, M.dark, s * HX, RY + 0.44, bz + dz, 'x', 32));
    box(0.24, 0.5, 0.24, M.black, s * HX, RY + 0.6, bz + 2.42);
    tag(rod(0.34, 1.1, M.blue, s * (HX - 1.0), RY + 0.5, bz + 1.7, 'x', 28), 'cr-vfd', []); // long travel motors
  });
  [-1.15, 1.15].forEach((dz) => { box(HX * 2 - 0.6, 1.2, 0.7, cy, 0, by + 0.6, bz + dz); box(HX * 2 - 0.6, 0.16, 0.2, M.steel, 0, by + 1.28, bz + dz); });
  const plate = canvas(1024, 96, (q) => { q.fillStyle = '#f2b91c'; q.fillRect(0, 0, 1024, 96); q.fillStyle = '#1d2024'; q.font = 'bold 66px sans-serif'; q.textAlign = 'center'; q.fillText('SWL 10 TONNE', 512, 72); });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(8, 0.75), std('#ffffff', { map: plate, roughness: 0.45 })); pl.position.set(-3.2, by + 0.6, bz + 1.51); h.scene.add(pl);
  const haz = canvas(256, 64, (q) => { q.fillStyle = '#1d2024'; q.fillRect(0, 0, 256, 64); q.fillStyle = '#f2b91c'; for (let k = -64; k < 256; k += 48) { q.beginPath(); q.moveTo(k, 64); q.lineTo(k + 64, 0); q.lineTo(k + 88, 0); q.lineTo(k + 24, 64); q.fill(); } });
  [-1, 1].forEach((s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.75), std('#ffffff', { map: haz, roughness: 0.5 })); m.position.set(s * 9.2, by + 0.6, bz + 1.51); h.scene.add(m); });
  // trolley: frame, drum with rope, hoist motor, brake, travel motor
  const tx = 0; const ty = by + 1.75;
  let before = new Set(scene.children); const since = () => { const list = scene.children.filter((o) => !before.has(o)); before = new Set(scene.children); return list; };
  box(4.4, 0.36, 3.4, M.dark, tx, ty, bz);
  [-1.7, 1.7].forEach((dx) => [-1.15, 1.15].forEach((dz) => rod(0.32, 0.26, M.steel, tx + dx, ty - 0.18, bz + dz, 'z', 28)));
  rod(0.72, 2.0, M.steel, tx - 0.4, ty + 0.95, bz, 'x', 40);
  for (let i = 0; i < 16; i++) { const r = put(new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.035, 8, 40), M.black), tx - 1.2 + i * 0.105, ty + 0.95, bz); r.rotation.y = Math.PI / 2; }
  box(0.7, 1.4, 1.3, M.blue, tx + 0.95, ty + 0.85, bz); box(0.4, 1.1, 1.0, M.dark, tx - 1.65, ty + 0.7, bz);
  tag(rod(0.56, 1.5, M.blue, tx + 1.9, ty + 1.0, bz, 'x', 36), 'cr-vfd', []); for (let i = 0; i < 5; i++) tag(rod(0.61, 0.06, M.blue, tx + 1.35 + i * 0.25, ty + 1.0, bz, 'x', 36), 'cr-vfd', []);
  // ropes, hook block and a steel coil in a C-hook
  const trolley = since();
  const hy = 6.9; const fallLen = ty + 0.6 - hy;
  const falls = mover(THREE, scene, [-0.55, -0.2, 0.2, 0.55].map((dx) => rod(0.035, fallLen, M.black, tx - 0.4 + dx, (ty + 0.6 + hy) / 2, bz + 0.1, 'y', 8)), [0, ty + 0.6, 0]);
  since();
  box(1.6, 1.0, 0.7, cy, tx - 0.4, hy, bz + 0.1); [-0.4, 0.4].forEach((dx) => rod(0.42, 0.76, M.dark, tx - 0.4 + dx, hy + 0.05, bz + 0.1, 'z', 28));
  const hk = put(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.14, 14, 32, Math.PI * 1.5), M.steel), tx - 0.4, hy - 1.15, bz + 0.1); hk.rotation.z = Math.PI * 0.95; rod(0.14, 0.4, M.steel, tx - 0.4, hy - 0.6, bz + 0.1);
  const coilY = 2.9; const coil = std('#c5ccd3', { metalness: 0.85, roughness: 0.22 });
  const ring = new THREE.Shape(); ring.absarc(0, 0, 1.75, 0, Math.PI * 2); const hole = new THREE.Path(); hole.absarc(0, 0, 0.72, 0, Math.PI * 2, true); ring.holes.push(hole);
  const cg = new THREE.Mesh(new THREE.ExtrudeGeometry(ring, { depth: 2.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 56 }), coil); put(cg, tx - 0.4, coilY, bz + 0.1 - 1.15);
  [0.95, 1.15, 1.35, 1.55].forEach((r) => put(new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 6, 56), M.steel), tx - 0.4, coilY, bz + 0.1 + 1.21));
  // two web slings from the hook, through the coil's eye
  const sling = std('#d8632a', { roughness: 0.8 });
  [-0.7, 0.7].forEach((dz) => tube([V(tx - 0.4, hy - 1.5, bz + 0.1), V(tx - 0.4 - 0.9, coilY + 2.05, bz + 0.1 + dz * 0.8), V(tx - 0.4 - 1.86, coilY + 0.5, bz + 0.1 + dz), V(tx - 0.4 - 1.3, coilY - 1.4, bz + 0.1 + dz), V(tx - 0.4, coilY - 1.86, bz + 0.1 + dz), V(tx - 0.4 + 1.3, coilY - 1.4, bz + 0.1 + dz), V(tx - 0.4 + 1.86, coilY + 0.5, bz + 0.1 + dz), V(tx - 0.4 + 0.9, coilY + 2.05, bz + 0.1 + dz * 0.8), V(tx - 0.4, hy - 1.5, bz + 0.1)], 0.08, sling, 80));
  const load = mover(THREE, scene, since()); load.userData.noGround = true;

  // Schmersal limit switches: hoist upper limit, trolley and bridge ends
  const sw = (x, y, z, id, s = 1) => {
    tag(box(0.44, 0.84, 0.44, M.yellow, x, y, z), id, []); tag(box(0.44, 0.22, 0.44, M.dark, x, y - 0.5, z), id, []);
    const l = box(0.09, 0.66, 0.09, M.bright, x - s * 0.2, y - 0.86, z + 0.26); l.rotation.z = -s * 0.6; tag(l, id, []); tag(put(cyl(0.13, 0.1, M.dark), x - s * 0.4, y - 1.12, z + 0.28), id, []);
    return V(x, y, z + 0.32);
  };
  before = new Set(scene.children); const hoistAt = sw(tx + 1.0, by - 0.35, bz + 1.0, 'cr-hoist');
  const crab = mover(THREE, scene, [...trolley, ...since()]); A['cr-hoist'] = { obj: crab, off: hoistAt };
  A['cr-travel'] = sw(-8.4, by + 2.05, bz + 1.45, 'cr-travel', -1); sw(8.4, by + 2.05, bz + 1.45, 'cr-travel', 1);
  // Schmersal inductive switches: slow-down position before each end
  [-6.6, 6.9].forEach((x, k) => { box(0.12, 0.7, 0.5, M.dark, x, by + 1.6, bz + 1.4); const r = rod(0.13, 0.7, M.bright, x + 0.3, by + 1.75, bz + 1.4, 'x'); tag(r, 'cr-prox', []); tag(rod(0.135, 0.14, M.blue, x + 0.7, by + 1.75, bz + 1.4, 'x'), 'cr-prox', []); if (k) A['cr-prox'] = V(x + 0.4, by + 1.75, bz + 1.65); });
  // festoon cable along the bridge
  rod(0.05, 17, M.steel, -0.6, by - 0.1, bz + 1.75, 'x', 10);
  const festoon = mover(THREE, scene, row(9, (i) => { const x0 = -8.6 + i * 0.95; return tube([V(x0, by - 0.12, bz + 1.75), V(x0 + 0.24, by - 1.1, bz + 1.75), V(x0 + 0.72, by - 1.1, bz + 1.75), V(x0 + 0.95, by - 0.12, bz + 1.75)], 0.06, M.black, 16); }), [-8.6, 0, 0]);
  // pendant: push buttons, E-stop on top (Schmersal), with the operator's enabling grip beside it
  const px = -4.4; const pz = bz + 2.3;
  tube([V(px, by - 0.1, bz + 1.75), V(px, 9.6, pz - 0.1), V(px, 6.4, pz)], 0.06, M.black, 24);
  tag(box(0.9, 2.7, 0.55, M.yellow, px, 5.0, pz), 'cr-pendant', []);
  row(6, (i) => i).forEach((i) => tag(put(cyl(0.15, 0.12, i % 2 ? M.black : M.white), px + (i % 2 ? 0.2 : -0.2), 5.0 - Math.floor(i / 2) * 0.5, pz + 0.32), 'cr-pendant', []));
  tag(put(cyl(0.14, 0.14, M.dark), px, 5.85, pz + 0.34), 'cr-estop', []); tag(put(cyl(0.27, 0.16, M.red), px, 5.85, pz + 0.48), 'cr-estop', []);
  A['cr-estop'] = V(px, 5.85, pz + 0.6); A['cr-pendant'] = V(px, 4.4, pz + 0.45);
  tag(rod(0.19, 1.3, M.black, px - 1.5, 4.9, pz, 'y'), 'cr-enable', []); tag(rod(0.2, 0.24, M.yellow, px - 1.5, 5.55, pz), 'cr-enable', []); tag(box(0.16, 0.6, 0.14, M.yellow, px - 1.5, 4.95, pz + 0.18), 'cr-enable', []);
  tube([V(px - 1.5, 5.7, pz), V(px - 1.3, 6.7, pz), V(px - 0.3, 6.9, pz), V(px, 6.35, pz)], 0.05, M.black, 24);
  A['cr-enable'] = V(px - 1.5, 5.0, pz + 0.35);
  // warning light on the bridge
  tower(-9.6, by + 1.2, bz + 1.0);
  // load on the floor, ready for the next lift
  [[-0.2, -3.6]].forEach(([x, z]) => { const m = new THREE.Mesh(cg.geometry, coil); put(m, x - 5.6, 1.85, z); box(0.5, 0.4, 2.2, std('#a9814f', { roughness: 0.9 }), x - 6.7, 0.2, z + 1.15); box(0.5, 0.4, 2.2, std('#a9814f', { roughness: 0.9 }), x - 4.5, 0.2, z + 1.15); });

  const cab = openCabinet(THREE, h, {
    x: 14.8, z: 2.6, w: 4.8, ht: 8.2, d: 1.8, prefix: 'cr', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'cr-plc' }, { t: 'mccb', r: [200, 8, 60, 78], id: 'cr-switchgear' },
      ...row(3, (i) => ({ t: 'vfd', r: [8 + i * 64, 108, 60, 130], id: 'cr-vfd' })),
      ...row(4, (i) => ({ t: 'srb', r: [204 + i * 22, 108, 20, 62], id: 'cr-safe' })),
      ...row(5, (i) => ({ t: 'mcb', r: [204 + i * 17.5, 192, 16, 46], id: 'cr-switchgear' })),
      ...row(6, (i) => ({ t: 'contactor', r: [8 + i * 47, 262, 42, 52], id: 'cr-switchgear' })),
    ],
  });
  // lift, travel, lower, and back again; the festoon cable stretches out after the trolley
  const run = timeline({ x: 0, y: 0 }, [
    [0.8, {}], [1.6, { y: 1.5 }], [3.4, { x: 4.2 }], [2.0, { y: -1.08 }], [0.9, {}], [2.0, { y: 1.5 }],
    [4.4, { x: -2.6 }], [0.4, {}], [2.4, { x: 0 }], [1.5, { y: 0 }],
  ]);
  const apply = (s) => {
    crab.position.x = falls.position.x = s.x; load.position.set(s.x, s.y, 0);
    falls.scale.y = (fallLen - s.y) / fallLen; festoon.scale.x = (8.55 + s.x) / 8.55;
  };
  return { ...A, ...cab.A, motion: { ...run, apply, movers: [crab, falls, load, festoon] } };
}
