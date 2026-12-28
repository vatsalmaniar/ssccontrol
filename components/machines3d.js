// 3D machines for the Machine Builders page. Each builder adds a simplified,
// real-proportioned machine to the scene, tags the meshes of every callout part
// (so hover/tap highlights them) and returns a 3D anchor point per callout.
// Units: roughly 1 unit = 0.25 m; floor at y = 0; the operator side faces +z.
import { timeline, mover, conveyor, robotArm, polar, many } from './machine-motion';

// lit operator screen
const screenMat = ({ std, studio }, title, values) => {
  const t = studio.screenTexture(title, values);
  return std('#ffffff', { map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.4, roughness: 0.25 });
};

export function buildImm(THREE, h) {
  const { std, add, boxMesh, cyl, scene, tag, makeParts } = h;
  const A = {};
  const at = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const body = std('#e4e6e8', { roughness: 0.45 });
  const accent = std('#1e5faa', { roughness: 0.4 });
  const steel = std('#9aa3ad', { metalness: 0.6, roughness: 0.35 });
  const chrome = std('#dfe4e9', { metalness: 0.9, roughness: 0.18 });
  const dark = std('#2f363d', { roughness: 0.5 });

  // ── machine bed (front skin leaves an opening for the electrical cabinet) ──
  at(boxMesh(20, 2.6, 3.4, body), 0, 1.3, -0.3);
  at(boxMesh(14.4, 2.6, 0.6, body), -2.8, 1.3, 1.7);   // x -10 .. 4.4
  at(boxMesh(2.6, 2.6, 0.6, body), 8.7, 1.3, 1.7);     // x 7.4 .. 10
  at(boxMesh(3.0, 0.25, 0.6, body), 5.9, 2.475, 1.7);
  at(boxMesh(3.0, 0.3, 0.6, body), 5.9, 0.15, 1.7);
  at(boxMesh(20.04, 0.24, 4.04, accent), 0, 2.55, 0);  // blue top band
  at(boxMesh(20.2, 0.18, 4.2, std('#3a3f45')), 0, 0.09, 0); // plinth

  // ── clamp unit: rear platen, moving platen, fixed platen on 4 tie bars ──
  at(boxMesh(0.9, 4.2, 4.0, dark), -8.6, 4.7, 0);
  const clamp = [at(boxMesh(0.7, 3.8, 3.6, steel), -4.6, 4.7, 0)]; // the moving platen and all it carries
  at(boxMesh(0.8, 4.2, 4.0, dark), -1.2, 4.7, 0);
  [[1.5, 1.5], [1.5, -1.5], [-1.5, 1.5], [-1.5, -1.5]].forEach(([dy, dz]) => {
    const bar = at(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7.4, 20), chrome), -4.9, 4.7 + dy, dz);
    bar.rotation.z = Math.PI / 2;
  });
  // toggle links: two pairs, straight when the mould is locked, folding out as it opens
  const HALF = 1.64;
  const links = [[4.25, -1], [5.3, 1]].flatMap(([y, s]) => [0, 1].map((k) => ({ y, s, k,
    g: mover(THREE, scene, [at(boxMesh(HALF + 0.3, 0.32, 0.5, dark), -8.2 + HALF * (k + 0.5), y, 0)], [k ? -8.2 + HALF * 2 : -8.2, y, 0]) })));
  clamp.push(at(boxMesh(1.4, 2.6, 2.6, std('#7f8b97', { metalness: 0.55, roughness: 0.4 })), -3.55, 4.7, 0)); // mould halves
  at(boxMesh(1.1, 2.6, 2.6, std('#5d6b78', { metalness: 0.55, roughness: 0.4 })), -2.3, 4.7, 0);

  // safety guard over the clamp: polycarbonate front door in a blue frame, top cover
  const pc = std('#cfe0f2', { transparent: true, opacity: 0.22, roughness: 0.05 });
  at(boxMesh(7.8, 4.4, 0.06, pc), -4.9, 5.0, 2.25);
  [[-4.9, 7.2, 7.9, 0.16], [-4.9, 2.8, 7.9, 0.16]].forEach(([x, y, w, hh]) => at(boxMesh(w, hh, 0.14, accent), x, y, 2.25));
  [-8.85, -0.95].forEach((x) => at(boxMesh(0.16, 4.5, 0.14, accent), x, 5.0, 2.25));
  at(boxMesh(0.12, 0.6, 0.12, dark), -1.4, 5.0, 2.36); // door handle
  at(boxMesh(8.0, 0.14, 4.6, std('#cfd3d7', { roughness: 0.5 })), -4.9, 7.32, 0);

  // ── Schmersal limit switch on the guard door frame ──
  const lsMat = std('#f5c518', { roughness: 0.45 });
  const ls = at(boxMesh(0.32, 0.6, 0.3, lsMat), -0.62, 5.3, 2.3);
  const lever = at(boxMesh(0.06, 0.4, 0.06, dark), -0.62, 5.72, 2.42); lever.rotation.z = 0.5;
  tag(ls, 'm-limit', [lsMat]); tag(lever, 'm-limit', []);
  A['m-limit'] = V(-0.62, 5.3, 2.5);

  // ── Schmersal safety edge on the guard door's closing edge ──
  const edgeMat = std('#1d2024', { roughness: 0.85 });
  const sedge = at(boxMesh(0.14, 4.2, 0.2, edgeMat), -1.12, 5.0, 2.36);
  at(boxMesh(0.15, 0.18, 0.21, std('#f5c518')), -1.12, 7.0, 2.36);
  tag(sedge, 'm-edge', [edgeMat]);
  A['m-edge'] = V(-1.12, 4.0, 2.5);

  // ── Schmersal RSS RFID safety sensor (sensor on frame + actuator on door) ──
  const rssMat = std('#f5c518', { roughness: 0.4 });
  const rss = at(boxMesh(0.5, 0.28, 0.22, rssMat), -1.6, 6.85, 2.42);
  at(boxMesh(0.48, 0.06, 0.23, std('#2b2f35')), -1.6, 6.85, 2.425);
  const act = at(boxMesh(0.36, 0.2, 0.14, std('#2b2f35')), -2.2, 6.85, 2.42);
  tag(rss, 'm-rss', [rssMat]); tag(act, 'm-rss', []);
  A['m-rss'] = V(-1.6, 6.85, 2.6);

  // ── Schmersal light curtain at the rear take-out opening ──
  const lcMat = std('#f5c518', { roughness: 0.4 });
  [-7.6, -2.2].forEach((x) => {
    const post = at(boxMesh(0.22, 4.4, 0.22, lcMat), x, 5.0, -2.45);
    tag(post, 'm-curtain', [lcMat]);
    for (let k = 0; k < 10; k++) at(boxMesh(0.04, 0.1, 0.03, std('#d0342c', { emissive: '#d0342c', emissiveIntensity: 0.8 })), x + (x < -5 ? 0.12 : -0.12), 3.2 + k * 0.4, -2.45);
  });
  A['m-curtain'] = V(-2.2, 6.4, -2.45);

  // ── injection unit: barrel with heater bands, nozzle, hopper, drive with servo ──
  const barrel = at(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 7.6, 24), steel), 2.9, 4.6, 0);
  barrel.rotation.z = Math.PI / 2;
  const heaterMat = std('#b8763e', { metalness: 0.5, roughness: 0.4 });
  for (let i = 0; i < 6; i++) {
    const band = at(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.5, 24), heaterMat), 0.6 + i * 0.95, 4.6, 0);
    band.rotation.z = Math.PI / 2;
  }
  at(boxMesh(6.4, 0.25, 1.9, std('#cfd3d7')), 3.0, 5.35, 0); // purge guard hood
  at(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.34, 1.8, 28), std('#c9ced4', { metalness: 0.5, roughness: 0.3 })), 6.2, 6.6, 0);
  at(boxMesh(0.7, 0.9, 0.7, steel), 6.2, 5.4, 0);
  at(boxMesh(2.6, 2.6, 2.8, body), 8.4, 4.0, 0);
  at(boxMesh(2.62, 0.24, 2.82, accent), 8.4, 5.2, 0);
  const servoMat = std('#262c34', { roughness: 0.45 });
  const servo = at(cyl(0.5, 1.4, servoMat), 8.4, 4.0, -2.1);
  tag(servo, 'm-servo', [servoMat]);
  A['m-servo'] = V(8.4, 4.0, -2.85);
  at(boxMesh(1.0, 0.7, 0.2, servoMat), 8.4, 4.0, -1.45);

  // ── Hicool blower (barrel / hopper-throat cooling) + filter fan on the bed ──
  const fanMat = std('#e3e7eb', { metalness: 0.3, roughness: 0.4 });
  const blower = at(cyl(0.62, 0.42, fanMat), 6.2, 3.3, 1.95);
  at(boxMesh(0.42, 0.9, 0.42, fanMat), 6.75, 3.65, 1.95);
  tag(blower, 'm-fans', [fanMat]);
  const ff = at(boxMesh(1.1, 1.1, 0.12, fanMat), 2.3, 1.35, 2.06);
  for (let k = 0; k < 4; k++) at(boxMesh(0.9, 0.08, 0.04, std('#8f9aa8')), 2.3, 1.0 + k * 0.24, 2.13);
  tag(ff, 'm-fans', []);
  A['m-fans'] = V(6.2, 3.3, 2.2);

  // ── electrical cabinet, built into the bed, door open ──
  at(boxMesh(3.0, 2.05, 0.04, std('#dfe3e7', { metalness: 0.3, roughness: 0.42 })), 5.9, 1.33, 1.42);
  const S = 0.01;
  const X = (x) => 4.45 + x * S;
  const Y = (y) => 2.33 - y * S;
  const lib = makeParts(THREE, { S, X, Y, plateZ: 1.44 });
  const parts = [
    { t: 'iqr', r: [8, 8, 173, 60], id: 'm-plc' },
    { t: 'smps', r: [190, 10, 26, 46], id: 'm-terms' },
    ...[0, 1, 2].map((i) => ({ t: 'srb', r: [224 + i * 19, 10, 17, 46], id: 'm-saferelay' })),
    ...Array.from({ length: 7 }, (_, i) => ({ t: 'mcb', r: [8 + i * 12.6, 84, 12, 36], id: 'm-switchgear' })),
    ...[0, 1, 2, 3].map((i) => ({ t: 'contactor', r: [100 + i * 31, 82, 27, 34], id: 'm-switchgear' })),
    ...[0, 1, 2, 3].map((i) => ({ t: 'olr', r: [100 + i * 31, 118, 27, 18], id: 'm-switchgear' })),
    ...[0, 1, 2].map((i) => ({ t: 'ssr', r: [232 + i * 22, 82, 20, 52], id: 'm-heat' })),
    { t: 'terms', r: [8, 160, 284, 22], id: 'm-terms' },
  ];
  const tops = {};
  parts.forEach(({ t, r, id }) => {
    const { g, top } = lib.build(t, r, id || t);
    g.scale.z = 0.28; // shallow cabinet: compress depth
    scene.add(g);
    if (!id) return;
    tops[id] = Math.max(tops[id] || 0, top * 0.28);
    const ms = new Set();
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; ms.add(o.material); tag(o, id, []); } });
    h.addMats(id, [...ms].filter((m) => !m.map && !m.transparent));
  });
  const ctr = (r) => [X(r[0] + r[2] / 2), Y(r[1] + r[3] / 2)];
  const [px, py] = ctr([8, 8, 173, 60]); A['m-plc'] = V(px, py, 1.44 + tops['m-plc'] + 0.02);
  const [sx, sy] = ctr([224, 10, 55, 46]); A['m-saferelay'] = V(sx, sy, 1.44 + tops['m-saferelay'] + 0.02);
  const [wx, wy] = ctr([100, 82, 120, 54]); A['m-switchgear'] = V(wx, wy, 1.44 + tops['m-switchgear'] + 0.02);
  const [hx, hy] = ctr([232, 82, 64, 52]); A['m-heat'] = V(hx, hy, 1.44 + tops['m-heat'] + 0.02);
  const [tx, ty] = ctr([8, 160, 284, 22]); A['m-terms'] = V(tx, ty, 1.44 + (tops['m-terms'] || 0.2) + 0.02);
  // enclosure frame and its door, hinged at the right edge
  const mSkin = std('#e4e7e6', { roughness: 0.5 }); [[3.04, 0.07, 5.9, 2.37], [3.04, 0.07, 5.9, 0.29], [0.07, 2.1, 4.42, 1.33], [0.07, 2.1, 7.38, 1.33]].forEach(([w, hh, x, y]) => tag(at(boxMesh(w, hh, 0.1, mSkin), x, y, 2.0), 'm-encl', []));
  A['m-encl'] = enclosureDoor(THREE, h, { x: 7.4, y: 1.33, z: 2.06, w: 3.0, ht: 2.05, side: 'R', open: 2.2, skin: mSkin, id: 'm-encl' }).at;

  // ── Secure Meters energy meter on the operator panel (left of the cabinet) ──
  const lcd = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#c8f0d4'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#14361f'; q.font = 'bold 50px monospace'; q.textAlign = 'center'; q.fillText('38.6kW', 128, 82); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const meterMat = std('#2b3038', { roughness: 0.5 });
  const meter = at(boxMesh(0.9, 0.9, 0.18, meterMat), 3.55, 1.9, 2.08);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.38), std('#ffffff', { map: lcd, roughness: 0.3 }));
  face.position.set(3.55, 2.0, 2.175); scene.add(face);
  tag(meter, 'm-meter', [meterMat]);
  A['m-meter'] = V(3.55, 1.9, 2.25);

  // ── Schmersal emergency stop on the operator panel ──
  const esBase = std('#f5c518', { roughness: 0.45 });
  const es = at(boxMesh(0.5, 0.5, 0.14, esBase), 2.95, 2.0, 2.07);
  const mush = at(cyl(0.17, 0.16, std('#d0342c', { roughness: 0.35 })), 2.95, 2.0, 2.22);
  tag(es, 'm-estop', [esBase]); tag(mush, 'm-estop', []);
  A['m-estop'] = V(2.95, 2.0, 2.32);

  // ── Hummel glands under the cabinet, cables to the floor ──
  const glandMat = std('#9aa5b2', { metalness: 0.45, roughness: 0.35 });
  for (let i = 0; i < 5; i++) {
    const gx = 4.8 + i * 0.55;
    const gl = at(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.18, 6), glandMat), gx, 0.22, 2.1);
    gl.rotation.x = Math.PI / 2;
    tag(gl, 'm-glands', i === 0 ? [glandMat] : []);
    const curve = new THREE.CatmullRomCurve3([V(gx, 0.22, 2.18), V(gx, 0.16, 2.6), V(gx + 0.1, 0.06, 3.1)]);
    add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.06, 8, false), std('#1d2024', { roughness: 0.6 })));
  }
  A['m-glands'] = V(5.9, 0.22, 2.25);

  // ── Mitsubishi GOT HMI on a swing arm at the operator side ──
  const armMat = std('#bfc4c9', { metalness: 0.5, roughness: 0.35 });
  at(boxMesh(0.16, 1.3, 0.16, armMat), 0.3, 7.95, 1.6);
  at(boxMesh(0.16, 0.16, 1.3, armMat), 0.3, 8.6, 2.2);
  const hmiMat = std('#262c34', { roughness: 0.45 });
  const hmi = at(boxMesh(1.9, 1.35, 0.16, hmiMat), 0.3, 7.95, 2.9);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 1.1), screenMat(h, 'Injection unit'));
  scr.position.set(0.3, 7.95, 2.985); scene.add(scr);
  tag(hmi, 'm-hmi', [hmiMat]);
  A['m-hmi'] = V(0.3, 7.95, 3.05);

  // ── sensors: Novotechnik linear transducer on the clamp + Schmersal proximity switches ──
  const rodMat = std('#d8dde2', { metalness: 0.8, roughness: 0.25 });
  const rod = at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.2, 12), rodMat), -6.6, 2.9, 2.08);
  rod.rotation.z = Math.PI / 2;
  const slider = at(boxMesh(0.36, 0.28, 0.28, std('#2f363d')), -4.8, 2.9, 2.1); clamp.push(slider);
  const proxMat = std('#c9ced4', { metalness: 0.7, roughness: 0.3 });
  [-7.8, -3.4].forEach((x) => { const p = at(cyl(0.09, 0.4, proxMat), x, 3.2, 2.15); tag(p, 'm-sensor', []); });
  tag(rod, 'm-sensor', [rodMat]); tag(slider, 'm-sensor', []);
  A['m-sensor'] = V(-6.0, 2.95, 2.25);

  // ── STB: field junction box on the frame, sensor cables terminate here ──
  const jbMat = std('#c9ced4', { metalness: 0.35, roughness: 0.4 });
  const jb = at(boxMesh(1.2, 0.9, 0.42, jbMat), -9.0, 1.55, 2.2);
  for (let i = 0; i < 4; i++) at(cyl(0.025, 0.04, std('#8b939d', { metalness: 0.8 })), -9.5 + (i % 2) * 1.0, 1.2 + Math.floor(i / 2) * 0.7, 2.43);
  [-9.3, -9.0, -8.7].forEach((gx, i) => {
    const gl = at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 6), std('#9aa5b2', { metalness: 0.45, roughness: 0.35 })), gx, 2.06, 2.2);
    const curve = new THREE.CatmullRomCurve3([V(gx, 2.1, 2.2), V(gx + 0.6 + i * 0.4, 2.6, 2.25), V(-7.8 + i * 1.5, 3.0, 2.15)]);
    add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.035, 6, false), std('#1d2024', { roughness: 0.6 })));
    tag(gl, 'm-stb', []);
  });
  tag(jb, 'm-stb', [jbMat]);
  A['m-stb'] = V(-9.0, 1.55, 2.45);

  // ── Schmersal safety mat in front of the operator door ──
  const matT = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#26282b'; q.fillRect(0, 0, 128, 128); q.fillStyle = '#f5c518'; for (let k = -128; k < 256; k += 32) { q.beginPath(); q.moveTo(k, 0); q.lineTo(k + 16, 0); q.lineTo(k + 16 - 128, 128); q.lineTo(k - 128, 128); q.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 1); return t; })();
  const matMat = std('#2b2d30', { roughness: 0.9 });
  const mat = at(boxMesh(6.4, 0.08, 2.2, matMat), -4.9, 0.04, 3.45);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.1, 0.18), std('#ffffff', { map: matT, roughness: 0.8 }));
  edge.position.set(-4.9, 0.05, 4.6); scene.add(edge);
  tag(mat, 'm-mat', [matMat]);
  A['m-mat'] = V(-4.9, 0.1, 3.6);

  // ── Schmersal safety area scanner on a floor stand, covering the end zone ──
  const scMat = std('#f5c518', { roughness: 0.4 });
  at(boxMesh(0.14, 0.7, 0.14, dark), -10.9, 0.35, 2.6);
  at(boxMesh(0.7, 0.06, 0.7, dark), -10.9, 0.03, 2.6);
  const scan = at(boxMesh(0.6, 0.5, 0.55, scMat), -10.9, 0.95, 2.6);
  at(boxMesh(0.48, 0.18, 0.04, std('#16191c', { roughness: 0.2 })), -10.9, 0.92, 2.89);
  tag(scan, 'm-scanner', [scMat]);
  A['m-scanner'] = V(-10.9, 0.95, 2.95);

  // one shot: the mould opens, the moulded part drops out, the mould closes and locks
  const platen = mover(THREE, scene, clamp);
  const crate = std('#e2622a', { roughness: 0.4 });
  const part = mover(THREE, scene, [at(boxMesh(0.34, 1.3, 1.5, crate), -2.66, 4.8, 0), at(boxMesh(0.12, 1.5, 1.7, crate), -2.86, 4.8, 0)]);
  const run = timeline({ open: 0, fall: 0 }, [
    [1.6, {}], [1.1, { open: 1.6 }], [0.55, { fall: 1 }], [0.45, {}], [1.1, { open: 0 }], [0.4, {}],
  ]);
  const apply = (s) => {
    platen.position.x = -s.open;
    const span = HALF * 2 - s.open; const bend = Math.acos(Math.min(1, span / 2 / HALF));
    links.forEach(({ g, s: up, k }) => { g.position.x = k ? -8.2 + span : -8.2; g.rotation.z = up * bend * (k ? -1 : 1); });
    part.visible = s.open > 0.05 && s.fall < 0.98;
    part.position.set(-s.open * 0.55, -3 * s.fall * s.fall, 0);
  };
  apply(run.state(0));
  return { ...A, motion: { ...run, apply, movers: [platen, ...links.map((l) => l.g), part] } };
}

// An enclosure door standing open, after the nVent Hoffman floor-standing range: sheet door with
// gasket, perforated door frame, hinges and the lock rod. x = hinge edge, y = middle, side = the
// side it is hinged on. Returns the point for its marker, on the inside of the door.
export function enclosureDoor(THREE, h, { x, y, z, w, ht, side, open = 2.25, skin, id }) {
  const { std, boxMesh, scene, tag } = h; const s = side === 'R' ? 1 : -1;
  const holes = document.createElement('canvas'); holes.width = 32; holes.height = 256; const q = holes.getContext('2d');
  q.fillStyle = '#e6e9e7'; q.fillRect(0, 0, 32, 256); q.fillStyle = '#5a6168'; for (let i = 0; i < 8; i++) { q.fillRect(5, 8 + i * 32, 8, 14); q.beginPath(); q.arc(23, 15 + i * 32, 5, 0, 7); q.fill(); }
  const t = new THREE.CanvasTexture(holes); t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, Math.max(1, Math.round(ht * 0.8)));
  const holed = std('#ffffff', { map: t, roughness: 0.5 }); const rubber = std('#2c3035', { roughness: 0.9 }); const steel = std('#c3c9ce', { metalness: 0.7, roughness: 0.3 }); const black = std('#1d2024', { roughness: 0.6 });
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = s * open; scene.add(g);
  const on = (m, dx, dy, dz) => { m.position.set(-s * dx, dy, dz); m.castShadow = m.receiveShadow = true; g.add(m); tag(m, id, []); };
  const k = Math.min(1, ht / 6); // small doors get finer details
  on(boxMesh(w, ht, 0.08, skin), w / 2, 0, 0);
  [[w - 0.16 * k, 0.08 * k, w / 2, ht / 2 - 0.1 * k], [w - 0.16 * k, 0.08 * k, w / 2, 0.1 * k - ht / 2], [0.08 * k, ht - 0.2 * k, 0.1 * k, 0], [0.08 * k, ht - 0.2 * k, w - 0.1 * k, 0]].forEach(([a, b, dx, dy]) => on(boxMesh(a, b, 0.05, rubber), dx, dy, -0.06));
  [0.3 * k, w - 0.32 * k].forEach((dx) => on(boxMesh(0.17 * k, ht - 0.55 * k, 0.07, holed), dx, 0, -0.08));
  [-1, 1].forEach((e) => on(boxMesh(w - 0.6 * k, 0.12 * k, 0.07, skin), w / 2, e * (ht / 2 - 0.28 * k), -0.08));
  [-0.39, 0, 0.39].forEach((e) => on(boxMesh(0.18 * k, 0.55 * k, 0.14, steel), 0.02, e * ht, -0.1));
  on(boxMesh(0.05 * k, ht - 0.45 * k, 0.05, steel), w - 0.08 * k, 0, -0.12); [-0.45, -0.14, 0, 0.14, 0.45].forEach((e) => on(boxMesh(0.15 * k, 0.17 * k, 0.1, black), w - 0.08 * k, e * ht, -0.13));
  g.updateMatrixWorld();
  return { at: g.localToWorld(new THREE.Vector3(-s * w / 2, ht * 0.2, -0.18)), local: (dx, dy, dz) => g.localToWorld(new THREE.Vector3(-s * dx, dy, dz)), on, holed };
}

// ── shared: a freestanding enclosure, door open, components on the plate ─────
// Every cabinet also gets the common panel accessories (Connectwell SMPS, relays
// and terminals, Hicool filter fan) tagged as `${prefix}-acc`; glands as `${prefix}-glands`.
export function openCabinet(THREE, h, o) {
  const { std, add, boxMesh, scene, tag, makeParts } = h;
  const { x, z, w, ht, d = 1.6, color = '#d8d9d4', metal = false, plateW = 300, parts, prefix, doorSide = 'R', y0 = 0.25, scaleZ = 0.45, encl = `${prefix}-encl` } = o;
  const V = (a, b, c) => new THREE.Vector3(a, b, c);
  const shell = std(color, metal ? { metalness: 0.75, roughness: 0.28 } : { roughness: 0.5 });
  const put = (m, px, py, pz) => { m.position.set(px, py, pz); add(m); return m; };
  put(boxMesh(w + 0.1, y0, d + 0.1, std('#1d242c', { roughness: 0.8 })), x, y0 / 2, z);
  tag(put(boxMesh(w, ht, 0.06, shell), x, y0 + ht / 2, z - d / 2 + 0.03), encl, []);
  tag(put(boxMesh(0.06, ht, d, shell), x - w / 2 + 0.03, y0 + ht / 2, z), encl, []);
  tag(put(boxMesh(0.06, ht, d, shell), x + w / 2 - 0.03, y0 + ht / 2, z), encl, []);
  tag(put(boxMesh(w, 0.06, d, shell), x, y0 + ht - 0.03, z), encl, []);
  tag(put(boxMesh(w, 0.06, d, shell), x, y0 + 0.03, z), encl, []);
  put(boxMesh(w - 0.3, ht - 0.3, 0.03, std('#dfe3e7', { metalness: 0.3, roughness: 0.42 })), x, y0 + ht / 2, z - d / 2 + 0.08);
  // plate coordinates
  const pw = w - 0.5;
  const S = pw / plateW;
  const X = (u) => x - pw / 2 + u * S;
  const Y = (v) => y0 + ht - 0.25 - v * S;
  const plateZ = z - d / 2 + 0.1;
  const plateH = (ht - 0.5) / S;
  const lib = makeParts(THREE, { S, X, Y, plateZ });
  const acc = `${prefix}-acc`;
  const all = [
    ...parts,
    { t: 'smps', r: [plateW - 64, plateH - 118, 30, 50], id: acc },
    { t: 'smps', r: [plateW - 32, plateH - 118, 30, 50], id: acc },
    { t: 'relaycard', r: [8, plateH - 118, 86, 34], id: acc },
    { t: 'terms', r: [8, plateH - 46, plateW - 16, 26], id: acc },
  ];
  // field terminals fill the free middle of the plate, as in a real cabinet
  const used = Math.max(...parts.map((p) => p.r[1] + p.r[3]));
  const free = plateH - 118 - used;
  const rows = Math.max(0, Math.floor((free - 40) / 62));
  for (let i = 0; i < rows; i++) all.push({ t: 'terms', r: [8, used + 34 + i * (free - 30) / rows, plateW - 16, 26], id: acc });
  // wire ducts in every gap between rows, then wires from the devices into them
  const ducts = [];
  let gap = -1;
  for (let v = 2; v <= plateH; v++) {
    const taken = v === Math.floor(plateH) || all.some(({ r }) => v >= r[1] - 1 && v <= r[1] + r[3] + 1);
    if (!taken) { if (gap < 0) gap = v; continue; }
    if (gap >= 0 && v - gap >= 12) {
      const th = Math.min(12, (v - gap) * 0.6);
      ducts.push([2, (gap + v - th) / 2, plateW - 4, th]);
    }
    gap = -1;
  }
  const ductMat = std('#a9acca', { roughness: 0.6 });
  ducts.forEach(([dx, dy, dw, dh]) => put(boxMesh(dw * S, dh * S, 0.42 * scaleZ * (S / 0.012), ductMat), X(dx + dw / 2), Y(dy + dh / 2), plateZ + 0.21 * scaleZ * (S / 0.012)));

  const rects = {};
  const tops = {};
  all.forEach(({ t, r, id }) => {
    const { g, top } = lib.build(t, r, id || t);
    g.scale.z = scaleZ;
    scene.add(g);
    if (!id) return;
    tops[id] = Math.max(tops[id] || 0, top * scaleZ);
    (rects[id] ||= []).push(r);
    const ms = new Set();
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; ms.add(m.material); tag(m, id, []); } });
    h.addMats(id, [...ms].filter((m) => !m.map && !m.transparent));
  });
  const wires = new THREE.Group(); wires.position.z = plateZ; wires.scale.z = scaleZ; scene.add(wires);
  h.studio.addWiring(wires, all, ducts, { S, X, Y, plateZ: 0 });
  // gland plate in the cabinet floor: Hummel glands, cables rising to the bottom terminals
  const glandId = `${prefix}-glands`;
  const glandMat = std('#aeb7c1', { metalness: 0.55, roughness: 0.32 });
  const sheath = std('#1d2024', { roughness: 0.6 });
  const fl = y0 + 0.06; const gz = z + d * 0.16; const gr = Math.min(0.15, w * 0.036);
  tag(put(boxMesh(w * 0.8, 0.04, gr * 4, glandMat), x, fl + 0.02, gz), glandId, [glandMat]);
  for (let i = 0; i < 5; i++) {
    const gx = x + (i - 2) * w * 0.155;
    tag(put(new THREE.Mesh(new THREE.CylinderGeometry(gr, gr, gr * 0.9, 6), glandMat), gx, fl + 0.04 + gr * 0.45, gz), glandId, []);
    tag(put(new THREE.Mesh(new THREE.CylinderGeometry(gr * 0.55, gr * 0.85, gr * 0.8, 18), glandMat), gx, fl + 0.04 + gr * 1.3, gz), glandId, []);
    const top = Y(plateH - 24); const g0 = fl + gr * 1.6;
    const path = new THREE.CatmullRomCurve3([V(gx, g0, gz), V(gx, g0 + gr * 1.2, gz - 0.02), V(gx, Math.max(top, g0 + gr * 1.8), (gz + plateZ) / 2), V(gx, top, plateZ + 0.12)]);
    put(new THREE.Mesh(new THREE.TubeGeometry(path, 18, gr * 0.42, 8), sheath), 0, 0, 0);
  }
  const fanMat = std('#e3e7eb', { metalness: 0.25, roughness: 0.4 });
  const sideX = doorSide === 'R' ? x - w / 2 - 0.05 : x + w / 2 + 0.05;
  if (!o.noFan) {
  const fan = put(boxMesh(0.12, 1.1, 1.1, fanMat), sideX, y0 + ht * 0.3, z);
  for (let k = 0; k < 4; k++) put(boxMesh(0.04, 0.08, 0.9, std('#8f9aa8')), sideX + (doorSide === 'R' ? -0.06 : 0.06), y0 + ht * 0.3 - 0.36 + k * 0.24, z);
  tag(fan, acc, [fanMat]);
  }
  const A = { [glandId]: V(x, fl + gr * 1.5, gz + gr) };
  if (!o.noDoor) {
    const door = enclosureDoor(THREE, h, { x: doorSide === 'R' ? x + w / 2 : x - w / 2, y: y0 + ht / 2, z: z + d / 2 + 0.05, w: w - 0.02, ht: ht - 0.04, side: doorSide, skin: shell, id: encl });
    A[encl] = door.at;
    // the frame around the opening shows the same hole pattern
    [-1, 1].forEach((s) => tag(put(boxMesh(0.14, ht - 0.12, 0.08, door.holed), x + s * (w / 2 - 0.1), y0 + ht / 2, z + d / 2 - 0.05), encl, []));
  }
  // anchors: centre of each callout's components, on their front face
  Object.entries(rects).forEach(([id, list]) => {
    let rs = list;
    if (id === acc) rs = [[plateW - 64, plateH - 118, 62, 50]]; // point at the power supplies, clear of the gland marker
    const x0 = Math.min(...rs.map((r) => r[0])), x1 = Math.max(...rs.map((r) => r[0] + r[2]));
    const yA = Math.min(...rs.map((r) => r[1])), yB = Math.max(...rs.map((r) => r[1] + r[3]));
    // keep the marker on one of the part's own devices, not on a neighbour in between
    let mx = (x0 + x1) / 2; let my = (yA + yB) / 2;
    if (!rs.some((r) => mx >= r[0] - 4 && mx <= r[0] + r[2] + 4 && my >= r[1] && my <= r[1] + r[3])) {
      const c = rs.map((r) => [r[0] + r[2] / 2, r[1] + r[3] / 2]).sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my))[0];
      [mx, my] = c;
    }
    A[id] = V(X(mx), Y(my), plateZ + tops[id] + 0.03);
  });
  return { A, plateH, S };
}

// a GOT HMI on a short swing arm, facing the operator (+z)
export function hmiOnArm(THREE, h, x, y, z, id, title, values) {
  const { std, add, boxMesh, scene, tag } = h;
  const arm = std('#bfc4c9', { metalness: 0.5, roughness: 0.35 });
  const put = (m, px, py, pz) => { m.position.set(px, py, pz); add(m); return m; };
  put(boxMesh(0.14, y - 2.4, 0.14, arm), x, 2.4 + (y - 2.4) / 2, z - 0.6);
  put(boxMesh(0.14, 0.14, 0.7, arm), x, y, z - 0.3);
  const m = std('#262c34', { roughness: 0.45 });
  const body = put(boxMesh(1.7, 1.2, 0.15, m), x, y, z);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 0.98), screenMat(h, title, values));
  scr.position.set(x, y, z + 0.08); scene.add(scr);
  tag(body, id, [m]);
  return new THREE.Vector3(x, y, z + 0.12);
}

// barrel with heater bands along x (extruders)
function barrel(THREE, h, x0, x1, y, bands) {
  const { std, add } = h;
  const steel = std('#9aa3ad', { metalness: 0.6, roughness: 0.35 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, x1 - x0, 24), steel);
  b.rotation.z = Math.PI / 2; b.position.set((x0 + x1) / 2, y, 0); add(b);
  const heat = std('#b8763e', { metalness: 0.5, roughness: 0.4 });
  const xs = [];
  for (let i = 0; i < bands; i++) {
    const bx = x0 + 0.6 + i * ((x1 - x0 - 1.2) / (bands - 1));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.5, 24), heat);
    band.rotation.z = Math.PI / 2; band.position.set(bx, y, 0); add(band);
    xs.push(bx);
  }
  return xs;
}

// ── Extrusion line: extruder, die, cooling tank, haul-off, cutter ───────────
export function buildExtrusion(THREE, h) {
  const { std, add, boxMesh, cyl, scene, tag } = h;
  const A = {};
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const body = std('#e4e6e8', { roughness: 0.45 });
  const accent = std('#1e5faa', { roughness: 0.4 });
  const ss = std('#cfd5da', { metalness: 0.7, roughness: 0.3 });
  put(boxMesh(10, 2.2, 2.6, body), -5.5, 1.1, 0);
  put(boxMesh(10.04, 0.2, 2.64, accent), -5.5, 2.25, 0);
  put(cyl(0.95, 2.4, std('#33404d', { roughness: 0.45 })), -9.6, 3.2, 0).rotation.set(0, 0, Math.PI / 2);
  put(boxMesh(1.9, 2.0, 2.0, std('#7d8792', { metalness: 0.4 })), -7.8, 3.2, 0);
  const xs = barrel(THREE, h, -6.8, 0, 3.2, 6);
  put(new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.32, 1.7, 28), std('#c9ced4', { metalness: 0.5, roughness: 0.3 })), -6.2, 5.1, 0);
  put(boxMesh(0.6, 0.8, 0.6, ss), -6.2, 4.0, 0);
  put(cyl(0.7, 0.9, std('#7d8792', { metalness: 0.5 })), 0.4, 3.2, 0).rotation.set(0, 0, Math.PI / 2);
  // Hicool blowers under the barrel zones
  const blowMat = std('#e3e7eb', { metalness: 0.3, roughness: 0.4 });
  xs.slice(0, 5).forEach((bx) => { const b = put(boxMesh(0.6, 0.55, 0.7, blowMat), bx, 2.55, 0.25); tag(b, 'e-blowers', [blowMat]); });
  A['e-blowers'] = V(xs[2], 2.55, 0.65);
  // cooling / vacuum tank, product pipe, haul-off, cutter
  put(boxMesh(6.6, 1.6, 1.6, ss), 5.0, 2.4, 0);
  [2.2, 5.0, 7.8].forEach((lx) => [-0.6, 0.6].forEach((lz) => put(boxMesh(0.16, 1.6, 0.16, ss), lx, 0.8, lz)));
  put(boxMesh(5.8, 0.12, 0.12, ss), 5.0, 0.5, 0.6);
  for (let k = 0; k < 7; k++) put(cyl(1.02, 0.09, std('#2a3541', { roughness: 0.5 }), 32), -10.6 + k * 0.32, 3.2, 0).rotation.set(0, 0, Math.PI / 2);
  put(boxMesh(0.7, 0.5, 0.7, std('#2a3541')), -9.6, 4.25, 0);
  for (let k = 0; k < 4; k++) put(boxMesh(0.12, 1.6, 1.62, std('#9aa3ad', { metalness: 0.6 })), 2.2 + k * 1.9, 2.4, 0);
  put(boxMesh(6.4, 0.06, 1.4, std('#cfe0f2', { transparent: true, opacity: 0.3, roughness: 0.05 })), 5.0, 3.22, 0);
  const pipeMat = std('#1d2024', { roughness: 0.5 }); const mark = std('#5aa2ff', { roughness: 0.5 });
  const tubeAt = (r, len, m, x, y = 3.0, z = 0) => { const o = put(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 20), m), x, y, z); o.rotation.z = Math.PI / 2; return o; };
  tubeAt(0.26, 11.2, pipeMat, 6.1);
  // printed marks travel along the pipe; past the cutter it comes out, is cut and rolls onto the rack
  const CUT = 1.95; const marks = mover(THREE, scene, Array.from({ length: 6 }, (_, i) => tubeAt(0.264, 0.2, mark, 12.2 - CUT * (i + 1.5))));
  const fresh = mover(THREE, scene, [tubeAt(0.26, CUT, pipeMat, 12.2 - CUT / 2), tubeAt(0.264, 0.2, mark, 12.2 - CUT / 2)]);
  const cutPiece = mover(THREE, scene, [tubeAt(0.26, CUT, pipeMat, 12.2 + CUT / 2), tubeAt(0.264, 0.2, mark, 12.2 + CUT / 2)]);
  const rack = std('#1e5faa', { roughness: 0.4 });
  [12.8, 13.8].forEach((x) => { put(boxMesh(0.14, 2.5, 0.14, rack), x, 1.25, -0.4); put(boxMesh(0.14, 0.14, 2.7, rack), x, 2.1, 0.8).rotation.x = 0.55; });
  put(boxMesh(2.5, 2.1, 1.1, body), 13.4, 1.05, 2.42); put(boxMesh(2.54, 0.16, 1.14, accent), 13.4, 1.9, 2.42); put(boxMesh(2.2, 0.04, 0.85, std('#16191c')), 13.4, 2.11, 2.42); // collecting bin
  const SLOT = 0.445; const SLOPE = 0.613; const slotY = (z) => 2.407 + (0.95 - z) * SLOPE;
  const lying = mover(THREE, scene, [0, 1, 2].flatMap((i) => { const z = 0.71 + i * SLOT; return [tubeAt(0.26, CUT, pipeMat, 13.4, slotY(z), z), tubeAt(0.264, 0.2, mark, 13.4, slotY(z), z)]; }));
  put(boxMesh(2.0, 2.8, 2.0, body), 9.4, 1.6, 0);
  put(boxMesh(2.04, 0.2, 2.04, accent), 9.4, 3.1, 0);
  put(boxMesh(1.6, 2.6, 2.0, body), 11.4, 1.5, 0);
  put(boxMesh(1.5, 1.5, 0.05, std('#cfe0f2', { transparent: true, opacity: 0.25, roughness: 0.05 })), 11.4, 2.3, 1.03);
  // Schmersal limit switches on the haul-off and cutter guards
  const lsMat = std('#f5c518', { roughness: 0.45 });
  [[10.38, 2.6], [12.15, 2.3]].forEach(([lx, ly]) => {
    const ls = put(boxMesh(0.26, 0.5, 0.24, lsMat), lx, ly, 1.1);
    const lv = put(boxMesh(0.05, 0.34, 0.05, std('#2f363d')), lx, ly + 0.38, 1.18); lv.rotation.z = 0.5;
    tag(ls, 'e-limit', [lsMat]); tag(lv, 'e-limit', []);
  });
  A['e-limit'] = V(12.15, 2.3, 1.3);
  A['e-hmi'] = hmiOnArm(THREE, h, -2.8, 5.4, 1.9, 'e-hmi', 'Extruder', ['195 °C', '210 bar', '85 rpm']);
  // electrical cabinet at the extruder end
  const cab = openCabinet(THREE, h, {
    x: -14.4, z: 0.4, w: 3.6, ht: 6.4, prefix: 'e', doorSide: 'L',
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'e-plc' },
      { t: 'vfd', r: [8, 86, 64, 140], id: 'e-vfd' },
      { t: 'vfd', r: [80, 86, 64, 140], id: 'e-vfd' },
      ...[0, 1, 2, 3].map((i) => ({ t: 'ssr', r: [158 + i * 34, 86, 30, 70], id: 'e-ssr' })),
      ...[0, 1, 2, 3].map((i) => ({ t: 'contactor', r: [158 + i * 34, 170, 30, 36], id: 'e-switchgear' })),
      ...Array.from({ length: 8 }, (_, i) => ({ t: 'mcb', r: [8 + i * 14, 244, 13, 40], id: 'e-switchgear' })),
      { t: 'mccb', r: [158, 230, 50, 74], id: 'e-switchgear' },
    ],
  });
  Object.assign(A, cab.A);
  const line = conveyor(1, 1 / 3.2); let at = 0;
  const motion = {
    period: 9.6, state: () => ({ run: 1 }), movers: [marks, fresh, cutPiece, lying],
    apply: (s, dt) => {
      at = line(dt); const out = at * CUT;
      marks.position.x = fresh.position.x = out;
      const clear = Math.min(1, at / 0.1); const k = Math.min(1, Math.max(0, (at - 0.12) / 0.3)); const roll = k * k * (3 - 2 * k);
      cutPiece.position.set(clear * 0.225, roll * (slotY(0.71) - 3.0), roll * 0.71); // pushed clear, then rolls down
      lying.position.set(0, -roll * SLOT * SLOPE, roll * SLOT);
    },
  };
  return { ...A, motion };
}

// ── Pharma line: filling → labelling → packaging with a robot; SS cabinet ───
export function buildPharma(THREE, h) {
  const { std, add, boxMesh, cyl, scene, tag } = h;
  const A = {};
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ss = std('#cfd5da', { metalness: 0.75, roughness: 0.28 });
  const pc = std('#cfe0f2', { transparent: true, opacity: 0.22, roughness: 0.05 });
  // conveyor + bottles
  put(boxMesh(22, 0.3, 1.2, ss), 0, 2.6, 0);
  put(boxMesh(22, 0.06, 0.9, std('#2b2f35', { roughness: 0.6 })), 0, 2.78, 0);
  for (let i = -10; i <= 10; i += 2.5) [0.45, -0.45].forEach((lz) => { put(boxMesh(0.1, 2.5, 0.1, ss), i, 1.25, lz); put(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.08, 16), std('#2b2f35')), i, 0.04, lz); });
  const bottle = std('#f1f4f7', { roughness: 0.2, metalness: 0.05 });
  // bottles move one place at a time; they get their cap at x = CAP and the robot takes them at x = PICK
  const PITCH = 0.7; const PICK = 6.3; const CAP = PICK - PITCH * 13;
  const capMat = std('#1e5faa');
  const vial = (x, y, z, cap = true) => [put(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 14), bottle), x, y, z), ...(cap ? [put(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), capMat), x, y + 0.34, z)] : [])];
  const queue = mover(THREE, scene, Array.from({ length: 24 }, (_, i) => vial(PICK - (i + 1) * PITCH, 3.1, 0, i + 1 < 13)).flat());
  const next = mover(THREE, scene, vial(PICK, 3.1, 0));
  const lid = mover(THREE, scene, [put(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), capMat), CAP, 3.44, 0)]);
  put(boxMesh(1.5, 1.25, 1.5, ss), -10.75, 3.4, 0); put(boxMesh(0.04, 0.8, 0.6, std('#2b2f35')), -9.99, 3.2, 0); // infeed tunnel
  // guard enclosures with polycarbonate doors; Schmersal magnetic safety switches on each door
  const magMat = std('#e9ecef', { roughness: 0.4 });
  const guard = (cx, w) => {
    put(boxMesh(w, 0.12, 2.6, ss), cx, 6.0, 0);
    [-w / 2, w / 2].forEach((dx) => put(boxMesh(0.12, 3.2, 0.12, ss), cx + dx, 4.4, 1.3));
    put(boxMesh(w, 3.2, 0.05, pc), cx, 4.4, 1.3);
    const s1 = put(boxMesh(0.22, 0.36, 0.14, magMat), cx + w / 2 - 0.22, 4.6, 1.37);
    const s2 = put(boxMesh(0.22, 0.36, 0.14, magMat), cx + w / 2 + 0.06, 4.6, 1.37);
    tag(s1, 'p-mag', [magMat]); tag(s2, 'p-mag', []);
    return V(cx + w / 2 - 0.08, 4.6, 1.5);
  };
  // 1 filling: filler bowl + nozzles
  A['p-mag'] = guard(-7, 4);
  put(cyl(0.9, 0.7, ss), -7, 5.4, 0).rotation.set(0, 0, 0);
  const NOZ = PICK - PITCH * 20; // nozzles stand over four bottles
  const nozzles = mover(THREE, scene, [...Array.from({ length: 4 }, (_, k) => put(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 10), ss), NOZ + k * PITCH, 4.45, 0)), put(boxMesh(2.7, 0.14, 0.3, ss), NOZ + PITCH * 1.5, 4.9, 0)]);
  // capper: a small head that presses the cap on
  put(boxMesh(0.6, 0.9, 0.7, ss), CAP, 5.0, -0.1); put(boxMesh(0.16, 2.4, 0.16, ss), CAP, 4.0, -0.75);
  const ram = mover(THREE, scene, [put(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.0, 16), std('#7d8792', { metalness: 0.5 })), CAP, 4.4, 0)]);
  const servoMat = std('#262c34', { roughness: 0.45 });
  const s1 = put(cyl(0.32, 0.9, servoMat), -7, 6.5, 0); s1.rotation.set(0, 0, 0);
  tag(s1, 'p-servo', [servoMat]);
  // 2 labelling: head + label roll + sensor
  guard(-1, 4);
  put(boxMesh(1.4, 1.6, 0.8, ss), -1, 3.9, -0.95);
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.3, 28), std('#ffffff', { roughness: 0.6 })), -1.6, 5.0, -0.95).rotation.set(Math.PI / 2, 0, 0);
  const s2 = put(cyl(0.28, 0.7, servoMat), -0.3, 5.0, -1.2); tag(s2, 'p-servo', []);
  const sensMat = std('#c9ced4', { metalness: 0.7, roughness: 0.3 });
  const sen = put(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 12), sensMat), -0.2, 3.5, -0.6); sen.rotation.x = Math.PI / 2;
  const sen2 = put(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 12), sensMat), -7.9, 3.5, -0.6); sen2.rotation.x = Math.PI / 2;
  tag(sen, 'p-sensors', [sensMat]); tag(sen2, 'p-sensors', []);
  A['p-sensors'] = V(-0.2, 3.5, -0.3);
  A['p-servo'] = V(-7, 6.5, 0.4);
  // 3 packaging: cartoner + Mitsubishi robot
  put(boxMesh(6.8, 3.2, 2.0, ss), 6.6, 1.6, -1.8);
  put(boxMesh(6.8, 0.6, 2.0, std('#e9ecef')), 6.6, 3.5, -1.8);
  // open cartons, filled by the robot
  const kraft = std('#c49a6c', { roughness: 0.85 });
  [6.9, 8.5].forEach((cx) => {
    put(boxMesh(1.2, 0.05, 1.1, kraft), cx, 3.85, -1.75);
    [-0.6, 0.6].forEach((dx) => put(boxMesh(0.05, 0.6, 1.1, kraft), cx + dx, 4.12, -1.75));
    [-0.55, 0.55].forEach((dz) => put(boxMesh(1.2, 0.6, 0.05, kraft), cx, 4.12, -1.75 + dz));
    for (let i = 0; i < 6; i++) {
      const q = [cx - 0.37 + (i % 3) * 0.37, 0, -2.0 + Math.floor(i / 3) * 0.48];
      if (cx > 7 || i !== 4) vial(q[0], 4.16, q[2]); // one place left open for the robot
    }
  });
  const rb = std('#eef0f1', { roughness: 0.35 });
  const rj = std('#3a4048', { roughness: 0.45 });
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.5, 24), rj), 4.4, 2.95, -0.95);
  const BASE = [4.4, -0.95]; const own = (m, x, y, z) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  const joint = (r, len) => cyl(r, len, rj, 28);
  const upper = [own(boxMesh(0.5, 2.0, 0.46, rb), 0, 1.0, 0), own(joint(0.36, 0.62), 0, 0, 0)];
  const fore = [own(boxMesh(0.4, 2.1, 0.38, rb), 0, 1.05, 0), own(joint(0.32, 0.56), 0, 0, 0)];
  const turret = [own(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.8, 24), rb), 0, 3.6, 0)];
  const steelD = std('#7d8792', { metalness: 0.5, roughness: 0.35 });
  const wrist = [own(joint(0.24, 0.46), 0, 0, 0), own(boxMesh(0.24, 0.6, 0.24, rj), 0, -0.4, 0), own(boxMesh(0.5, 0.1, 0.24, steelD), 0, -0.74, 0), ...[-0.17, 0.17].map((dx) => own(boxMesh(0.07, 0.5, 0.2, steelD), dx, -1.0, 0))];
  [...turret, ...upper, ...fore, ...wrist].forEach((m, i) => tag(m, 'p-robot', i === 0 ? [rb] : []));
  // vision camera on the robot wrist + photo sensors on the conveyor (Sensopart)
  const camMat = std('#2b3038', { roughness: 0.4 });
  const cam = own(boxMesh(0.42, 0.3, 0.3, camMat), 0.34, -0.2, 0.2);
  const lens = own(cyl(0.09, 0.08, std('#0d2a48', { roughness: 0.1, metalness: 0.5 })), 0.34, -0.2, 0.38);
  const peMat = std('#f2f3f4', { roughness: 0.4 });
  const pe1 = put(boxMesh(0.2, 0.3, 0.16, peMat), 3.6, 3.15, 0.72);
  const pe2 = put(boxMesh(0.2, 0.3, 0.16, peMat), 3.6, 3.15, -0.72);
  [cam, lens].forEach((m, i) => tag(m, 'p-vision', i === 0 ? [camMat] : []));
  [pe1, pe2].forEach((m, i) => tag(m, 'p-vision', i === 0 ? [peMat] : []));
  const held = new THREE.Group();
  [own(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 14), bottle), 0, 0, 0), own(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), capMat), 0, 0.34, 0)].forEach((m) => held.add(m)); scene.add(held);
  const arm = robotArm(THREE, scene, { base: BASE, reach: 0, h: 4.15, a: 2.0, b: 2.1 }, { turret, upper, fore, tool: [...wrist, cam, lens] });
  A['p-vision'] = { obj: arm.tool, off: V(0.34, -0.2, 0.5) };
  A['p-robot'] = { obj: arm.groups[1], off: V(0, 1.2, 0.3) };
  A['p-hmi'] = hmiOnArm(THREE, h, -4.0, 5.6, 1.9, 'p-hmi', 'Bottle line', ['120 /min', '99.8 %', '10 ml']);
  // nVent Hoffman stainless-steel cabinet
  const cab = openCabinet(THREE, h, {
    x: 13.6, z: 0.3, w: 3.4, ht: 6.2, prefix: 'p', doorSide: 'R', color: '#cfd5da', metal: true, encl: 'p-cabinet',
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'p-plc' },
      ...[0, 1, 2, 3].map((i) => ({ t: 'servoamp', r: [8 + i * 30, 86, 26, 130], id: 'p-servo' })),
      ...[0, 1, 2].map((i) => ({ t: 'contactor', r: [140 + i * 34, 86, 30, 36], id: 'p-switchgear' })),
      ...Array.from({ length: 8 }, (_, i) => ({ t: 'mcb', r: [140 + i * 15, 140, 14, 40], id: 'p-switchgear' })),
    ],
  });
  Object.assign(A, cab.A);
  // nVent Hoffman ZonEx boxes in 316 stainless steel on a post by the filler, for areas with solvents
  const exSkin = std('#c9cfd4', { metalness: 0.8, roughness: 0.3 }); const bolt = std('#8b949c', { metalness: 0.7, roughness: 0.3 });
  const exC = document.createElement('canvas'); exC.width = exC.height = 128; const eq = exC.getContext('2d');
  eq.fillStyle = '#f5c518'; eq.fillRect(0, 0, 128, 128); eq.strokeStyle = '#1d2024'; eq.lineWidth = 7; eq.beginPath(); for (let k = 0; k < 6; k++) eq[k ? 'lineTo' : 'moveTo'](64 + Math.cos(k * Math.PI / 3) * 54, 64 + Math.sin(k * Math.PI / 3) * 54); eq.closePath(); eq.stroke();
  eq.fillStyle = '#1d2024'; eq.font = '700 52px sans-serif'; eq.textAlign = 'center'; eq.fillText('Ex', 64, 82); const exT = new THREE.CanvasTexture(exC); exT.colorSpace = THREE.SRGBColorSpace;
  const EX = -11.2; const EZ = 2.3; const ex = (m, x, y, z) => { tag(put(m, x, y, z), 'p-ex', []); return m; };
  put(boxMesh(1.3, 0.1, 1.0, ss), EX, 0.05, EZ); put(boxMesh(0.2, 5.0, 0.2, ss), EX, 2.55, EZ);
  [[4.05, 1.9], [2.1, 1.3]].forEach(([y, hh], k) => {
    ex(boxMesh(1.7, hh, 0.8, exSkin), EX, y, EZ + 0.5); ex(boxMesh(1.76, hh + 0.06, 0.12, exSkin), EX, y, EZ + 0.94);
    [-0.55, 0.55].forEach((dx) => ex(boxMesh(0.3, 0.3, 0.05, bolt), EX + dx, y + hh / 2 + 0.12, EZ + 0.14));
    ex(cyl(0.11, 0.06, bolt, 24), EX + 0.62, y, EZ + 1.02); ex(boxMesh(0.13, 0.025, 0.02, std('#2b2f35')), EX + 0.62, y, EZ + 1.06); [-0.3, 0.3].forEach((e) => ex(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 14), bolt), EX - 0.9, y + e * hh, EZ + 0.9));
    const lab = ex(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), std('#ffffff', { map: exT, roughness: 0.5 })), EX - 0.35, y + (k ? 0.1 : 0.4), EZ + 1.005); lab.castShadow = false;
    [-0.45, 0, 0.45].forEach((dx) => ex(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.18, 6), bolt), EX + dx, y - hh / 2 - 0.08, EZ + 0.5));
  });
  [-0.45, 0, 0.45].forEach((dx) => put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(EX + dx, 1.4, EZ + 0.5), V(EX + dx, 0.5, EZ + 0.45), V(EX + dx * 0.6 + 0.4, 0.08, EZ - 0.2), V(-9.6, 0.08, 0.5)]), 24, 0.05, 8, false), std('#1d2024', { roughness: 0.6 })), 0, 0, 0));
  A['p-ex'] = V(EX + 0.6, 2.93, EZ + 1.0);
  // one beat of the line: fill, cap and pick while the bottles stand; then everything moves up a place
  const pickAt = polar(BASE, PICK, 0); const box = polar(BASE, 6.9, -1.52); const GRIP = 1.5; // wrist to middle of a held bottle
  const DOWN = 3.1 + GRIP; const HIGH = 6.35;
  const run = timeline({ yaw: pickAt.yaw, r: pickAt.r, y: 5.75, dip: 0, held: 0, taken: 0, move: 0, sink: 0 }, [
    [0.35, {}], [0.5, { y: DOWN, dip: 1 }], [0.16, { held: 1 }], [0.55, { y: HIGH }], [0.35, { dip: 0 }],
    [0.75, { yaw: box.yaw, r: box.r, move: 1 }], [0.4, { y: 5.75 }], [0.25, { sink: 1 }], [0.001, { held: 0 }],
    [0.35, { y: HIGH }], [0.75, { yaw: pickAt.yaw, r: pickAt.r }], [0.3, { y: 5.75 }],
  ]);
  const apply = (s) => {
    arm.pose(s.yaw, s.r, s.y);
    held.visible = s.held > 0.5; held.position.copy(arm.tool.position); held.position.y -= GRIP + s.sink * 0.95;
    next.visible = s.held < 0.5 && s.sink < 0.5;
    queue.position.x = s.move * PITCH;
    // the bottle that arrives at the pick point becomes the next one
    lid.position.set(s.move * PITCH, s.move > 0 ? 0 : (1 - s.dip) * 0.7 * (s.held > 0.5 || s.sink > 0 ? 0 : 1), 0);
    nozzles.position.y = -s.dip * 0.34; ram.position.y = -s.dip * 0.4;
  };
  apply(run.state(0));
  return { ...A, motion: { ...run, apply, movers: [queue, next, lid, nozzles, ram, held, ...arm.groups] } };
}

// ── RMC (ready-mix concrete) batching plant ────────────────────────────────
export function buildRmc(THREE, h) {
  const { std, add, boxMesh, cyl, tag } = h;
  const A = {};
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const steel = std('#b9c0c7', { metalness: 0.55, roughness: 0.4 });
  const yellow = std('#e8b81f', { roughness: 0.5 });
  const dark = std('#2f363d', { roughness: 0.55 });
  // aggregate bins on a frame, weigh conveyor below
  for (let i = 0; i < 4; i++) {
    const bx = -10 + i * 2.5;
    put(boxMesh(2.3, 1.6, 2.4, yellow), bx, 6.4, 0);
    put(boxMesh(2.06, 0.1, 2.16, std('#5b564e', { roughness: 0.95 })), bx, 7.2, 0);
    const heap = put(new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.5, 20), std(['#8d857a', '#a39a8c', '#77716a', '#b3a58c'][i], { roughness: 0.95 })), bx, 7.45, 0); heap.scale.z = 1.02;
    const cone = put(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 0.35, 1.4, 4), yellow), bx, 4.9, 0); cone.rotation.y = Math.PI / 4;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => put(boxMesh(0.14, 5.6, 0.14, steel), bx + sx * 1.05, 2.8, sz * 1.1));
  }
  put(boxMesh(10.4, 0.3, 1.3, dark), -6.2, 3.6, 0);
  // inclined belt conveyor to the mixer tower, with Schmersal pull-wire e-stop along it
  const conv = put(boxMesh(9.4, 0.32, 1.3, dark), 2.4, 7.0, 0); conv.rotation.z = 0.72;
  const cside = put(boxMesh(9.4, 0.5, 0.06, steel), 2.4, 7.2, 0.68); cside.rotation.z = 0.72;
  const wire = put(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 9.0, 6), std('#d0342c')), 2.4, 7.55, 0.78); wire.rotation.z = Math.PI / 2 + 0.72;
  const pwMat = std('#f5c518', { roughness: 0.45 });
  const pw = put(boxMesh(0.4, 0.5, 0.3, pwMat), -0.6, 4.6, 0.82);
  tag(pw, 'r-pullwire', [pwMat]); tag(wire, 'r-pullwire', []);
  A['r-pullwire'] = V(-0.6, 4.6, 1.0);
  // mixer tower: platform, twin-shaft mixer, weigh hoppers on load cells
  [[4.6, -1.4], [7.8, -1.4], [4.6, 1.4], [7.8, 1.4]].forEach(([tx, tz]) => put(boxMesh(0.2, 9.6, 0.2, steel), tx, 4.8, tz));
  put(boxMesh(4.0, 0.2, 3.4, steel), 6.2, 9.6, 0);
  put(boxMesh(3.6, 1.7, 2.4, std('#8a949e', { metalness: 0.4 })), 6.2, 8.6, 0);
  const hop = put(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.3, 1.4, 20), std('#c9ced4', { metalness: 0.5 })), 6.6, 11.1, 0);
  const lcMat = std('#dfe4e9', { metalness: 0.85, roughness: 0.2 });
  [[-0.8, 0], [0.8, 0]].forEach(([dx]) => { const lc = put(cyl(0.16, 0.28, lcMat), 6.6 + dx, 10.0, 0.55); tag(lc, 'r-loadcell', [lcMat]); });
  tag(hop, 'r-loadcell', []);
  put(new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.07, 10, 32), steel), 6.6, 11.5, 0).rotation.x = Math.PI / 2;
  [[-0.8, 0.55], [0.8, 0.55], [-0.8, -0.55], [0.8, -0.55]].forEach(([dx, dz]) => put(boxMesh(0.1, 1.85, 0.1, steel), 6.6 + dx, 10.6, dz * 0.9));
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.8, 16), std('#2f363d')), 6.6, 10.05, 0);
  A['r-loadcell'] = V(6.6, 10.0, 0.75);
  // cement silo + screw conveyor
  put(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 7.0, 28), std('#dfe3e7', { metalness: 0.3 })), 11.0, 10.5, -0.6);
  put(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 0.3, 2.2, 28), std('#dfe3e7', { metalness: 0.3 })), 11.0, 5.9, -0.6);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => put(boxMesh(0.2, 8.0, 0.2, steel), 11.0 + sx * 1.02, 4.0, -0.6 + sz * 1.02));
  [[0, 1.02, 2.04, 0.12], [0, -1.02, 2.04, 0.12]].forEach(([, dz, bw, bh]) => put(boxMesh(bw, bh, 0.12, steel), 11.0, 3.2, -0.6 + dz));
  [-1.02, 1.02].forEach((dx) => put(boxMesh(0.12, 0.12, 2.04, steel), 11.0 + dx, 3.2, -0.6));
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.42, 0.5, 32), std('#dfe3e7', { metalness: 0.3 })), 11.0, 14.25, -0.6);
  put(boxMesh(0.7, 0.8, 0.7, std('#c9ced4')), 11.0, 14.85, -0.6);
  [8, 10.5, 13].forEach((ry) => put(new THREE.Mesh(new THREE.TorusGeometry(1.41, 0.035, 8, 48), steel), 11.0, ry, -0.6).rotation.x = Math.PI / 2);
  const screw = put(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 6.0, 12), steel), 8.8, 8.2, -0.3); screw.rotation.z = 1.05;
  // SCADA desk + panel
  put(boxMesh(2.0, 0.1, 1.0, std('#cfd3d7')), 1.4, 2.2, 4.4);
  put(boxMesh(0.1, 2.1, 0.8, steel), 0.5, 1.1, 4.4); put(boxMesh(0.1, 2.1, 0.8, steel), 2.3, 1.1, 4.4);
  const monMat = std('#262c34', { roughness: 0.45 });
  const mon = put(boxMesh(1.6, 1.0, 0.1, monMat), 1.4, 2.95, 4.25);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.84), std('#1e5faa', { roughness: 0.25, emissive: '#0d3b78', emissiveIntensity: 0.45 }));
  scr.position.set(1.4, 2.95, 4.31); h.scene.add(scr);
  put(boxMesh(0.2, 0.3, 0.1, monMat), 1.4, 2.4, 4.22); put(boxMesh(0.7, 0.05, 0.4, monMat), 1.4, 2.27, 4.25);
  tag(mon, 'r-hmi', [monMat]);
  A['r-hmi'] = V(1.4, 2.95, 4.4);
  // SCADA connects the whole plant: dashed data links from the station to every area
  const scadaCanvas = document.createElement('canvas'); scadaCanvas.width = 256; scadaCanvas.height = 160;
  const sq = scadaCanvas.getContext('2d');
  sq.fillStyle = '#0d2a48'; sq.fillRect(0, 0, 256, 160); sq.fillStyle = '#1e5faa'; sq.fillRect(0, 0, 256, 28);
  sq.fillStyle = '#ffffff'; sq.font = 'bold 16px sans-serif'; sq.fillText('GENESIS · Plant', 10, 20);
  [[20, 50], [80, 50], [140, 50], [200, 50]].forEach(([x, y]) => { sq.fillStyle = '#e8b81f'; sq.fillRect(x, y, 36, 26); });
  sq.fillStyle = '#9fe2b5'; sq.fillRect(20, 100, 216, 10); sq.fillStyle = '#7fb2e5'; sq.fillRect(20, 120, 150, 10);
  const st = new THREE.CanvasTexture(scadaCanvas); st.colorSpace = THREE.SRGBColorSpace;
  scr.material.map = st; scr.material.emissiveMap = st; scr.material.needsUpdate = true;
  const from = V(1.4, 3.6, 4.3);
  [V(-3.4, 6.4, 4.2), V(-6.2, 7.4, 0), V(2.4, 7.4, 0.7), V(6.2, 9.8, 1.3), V(11.0, 12.4, 0.8)].forEach((to) => {
    const mid = from.clone().lerp(to, 0.5); mid.y += 1.6;
    const pts = new THREE.QuadraticBezierCurve3(from, mid, to).getPoints(30);
    const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: '#0a62d9', dashSize: 0.28, gapSize: 0.18 }));
    ln.computeLineDistances(); ln.userData.flow = true; h.scene.add(ln);
  });
  const cab = openCabinet(THREE, h, {
    x: -3.4, z: 4.2, w: 3.6, ht: 6.0, prefix: 'r', doorSide: 'L',
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'r-plc' },
      { t: 'vfd', r: [8, 86, 64, 140], id: 'r-vfd' },
      { t: 'vfd', r: [80, 86, 64, 140], id: 'r-vfd' },
      { t: 'mccb', r: [158, 86, 54, 80], id: 'r-switchgear' },
      ...[0, 1].map((i) => ({ t: 'contactor', r: [220 + i * 36, 86, 32, 40], id: 'r-switchgear' })),
      ...[0, 1].map((i) => ({ t: 'olr', r: [220 + i * 36, 130, 32, 22], id: 'r-switchgear' })),
      ...Array.from({ length: 8 }, (_, i) => ({ t: 'mcb', r: [158 + i * 15, 180, 14, 40], id: 'r-switchgear' })),
    ],
  });
  Object.assign(A, cab.A);
  // aggregate rides the weigh conveyor, then the inclined belt up to the mixer
  const N = 46; const GAP = 0.4; const LOW = 9.4; const UP = 8.9; const total = N * GAP; // path: LOW along the ground belt, UP on the incline
  const stone = many(THREE, h.scene, new THREE.IcosahedronGeometry(0.34, 0), std('#8d857a', { roughness: 0.95, flatShading: true }), N * 2);
  const belt = conveyor(GAP, 1.3); const dirX = Math.cos(0.72); const dirY = Math.sin(0.72);
  const motion = {
    period: 9, state: () => ({ run: 1 }), movers: [stone.group],
    apply: (s, dt) => {
      const at = belt(dt);
      for (let i = 0; i < N; i++) {
        const d = i * GAP + at; const up = d - LOW;
        const x = up < 0 ? -10.6 + d : -1.2 + up * dirX; const y = up < 0 ? 3.82 : 4.36 + up * dirY;
        const edge = Math.min(1, d / 0.5, (total - d) / 0.5);
        for (let k = 0; k < 2; k++) stone.set(i * 2 + k, x + k * 0.18, y + (k ? 0.05 : 0), k ? 0.24 : -0.22, edge * (0.8 + ((k * 3) % 5) * 0.08), k * 2.1 + 0.6);
      }
    },
  };
  motion.apply(null, 0);
  return { ...A, motion };
}

// the charger's display: charge level, power and current
function chargeScreen(THREE) {
  const c = document.createElement('canvas'); c.width = 736; c.height = 320; const q = c.getContext('2d');
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  let last = '';
  return { map, show: (level, on) => {
    const key = `${level}${on}`; if (key === last) return; last = key;
    q.fillStyle = '#0c1a2b'; q.fillRect(0, 0, 736, 320);
    q.fillStyle = '#ffffff'; q.font = '600 128px sans-serif'; q.fillText(`${level}%`, 36, 150);
    q.textAlign = 'right'; q.font = '600 46px sans-serif'; q.fillStyle = on ? '#4ade80' : '#9fb3c8';
    q.fillText(on ? 'Charging' : level > 99 ? 'Charged' : 'Ready', 700, 86); q.fillStyle = '#c9d6e4'; q.font = '500 42px sans-serif'; q.fillText(on ? '22 kW · 32 A' : '0 kW', 700, 146); q.textAlign = 'left';
    q.fillStyle = '#22354a'; q.beginPath(); q.roundRect(36, 206, 664, 70, 18); q.fill();
    q.fillStyle = '#22c55e'; q.beginPath(); q.roundRect(44, 214, Math.max(30, 648 * level / 100), 54, 12); q.fill();
    map.needsUpdate = true;
  } };
}

// a compact electric car. The body and cabin are smooth skins drawn through a row of
// cross-sections from nose to tail. In its own space: nose towards +z, charging port on +x.
function buildCar(THREE, h, { x, z, turn }) {
  const { std, add, boxMesh, scene } = h;
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = turn; scene.add(g);
  const put = (m, px, py, pz, o) => { m.position.set(px, py, pz); add(m, o, g); return m; };
  const paint = std('#1e5faa', { metalness: 0.35, roughness: 0.28 }); const glass = std('#141a21', { metalness: 0.3, roughness: 0.08 });
  const dark = std('#1d2024', { roughness: 0.7 }); const alloy = std('#d5dade', { metalness: 0.7, roughness: 0.28 });
  const ease = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
  // rings of points along z; `pick(i, j)` sorts each little face into one of the materials
  const skin = (stations, ring, section, mats, pick) => {
    const P = []; const idx = mats.map(() => []);
    stations.forEach((t) => { for (let j = 0; j <= ring; j++) { const a = (j / ring) * Math.PI * 2; P.push(...section(t, Math.cos(a), Math.sin(a))); } });
    for (let i = 0; i < stations.length - 1; i++) for (let j = 0; j < ring; j++) { const a = i * (ring + 1) + j; const b = a + ring + 1; idx[pick(i, j)].push(a, a + 1, b, b, a + 1, b + 1); }
    const all = new THREE.BufferGeometry(); all.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); all.setIndex(idx.flat()); all.computeVertexNormals();
    const N = all.attributes.normal; for (let i = 0; i < stations.length; i++) { const a = i * (ring + 1); const b = a + ring; const v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
    mats.forEach((m, k) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', all.attributes.position.clone()); geo.setAttribute('normal', N.clone()); geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); geo.setIndex(idx[k]); put(new THREE.Mesh(geo, m), 0, 0, 0); });
  };
  const sup = (c, n) => Math.sign(c) * Math.abs(c) ** (2 / n);
  // lower body
  const L = 5.5;
  const top = (v) => 3.35 - 0.75 * ease(1.6, 5.4, v) + 0.12 * ease(-1, -4.5, v); const low = (v) => 0.85 + 0.35 * ease(3.6, 5.5, Math.abs(v));
  skin(Array.from({ length: 49 }, (_, i) => Math.sin(((i / 48) * 2 - 1) * Math.PI / 2) * L), 64, (v, c, s) => {
    const e = Math.min(1, Math.abs(v) / L); const wide = 2.45 * (1 - e ** 7) ** 0.3 * (1 - 0.06 * e * e); const tall = (1 - e ** 9) ** 0.34;
    const y = (top(v) + low(v)) / 2 + sup(s, 4.5) * ((top(v) - low(v)) / 2) * tall;
    return [sup(c, 4.5) * wide * (1 - 0.05 * Math.max(0, y - 2.4)), y, v];
  }, [paint], () => 0);
  // cabin: glass all round, painted roof and pillars
  const zs = [-4.9, -4.7, -4.4, -4.0, -3.6, -3.2, -2.95, -2.6, -2.2, -1.8, -1.4, -1.0, -0.8, -0.6, -0.2, 0.2, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.4, 2.7, 2.9];
  const roof = (v) => 3.1 + 2.0 * Math.min(Math.sqrt(ease(-5.0, -2.6, v)), ease(3.6, 0.2, v) ** 0.8) * (1 - 0.012 * (v + 1) ** 2);
  const R = 48; // j = 12 is the middle of the roof; 0 and 24 the two sides
  skin(zs, R, (v, c, s) => { const hh = roof(v) - 2.7; const y = 2.7 + hh * (0.5 + 0.5 * sup(s, 3.4)); return [sup(c, 3.4) * 2.18 * (1 - 0.085 * Math.max(0, y - 3.2)), y, v]; }, [glass, paint], (i, j) => {
    const up = Math.min(j, 23 - j); const v = zs[i];
    if (j > 23) return 1;
    if (v >= -3.6 && v < 0.6 && up >= 6) return 1; // roof
    if (up === 5 || (v >= 1.5 && up < 5)) return 1; // the line over the side windows and down the front pillar
    if (v === -0.8 || (v >= -3.2 && v < -2.6 && up < 6)) return 1; // middle and rear pillars
    return 0;
  });
  // wheels in dark arches
  [-3.45, 3.45].forEach((wz) => [-1, 1].forEach((s) => {
    const disc = (r, len, m, px) => { const o = put(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 48), m), s * px, 1.0, wz); o.rotation.z = Math.PI / 2; return o; };
    disc(1.12, 0.5, dark, 2.2).position.y = 1.03; disc(0.98, 0.7, std('#24272b', { roughness: 0.85 }), 2.2); disc(0.68, 0.06, std('#3a4048', { roughness: 0.4 }), 2.55);
    for (let k = 0; k < 5; k++) { const sp = put(boxMesh(0.07, 0.62, 0.17, alloy), s * 2.58, 1.0 + Math.cos(k * 1.2566) * 0.36, wz + Math.sin(k * 1.2566) * 0.36); sp.rotation.x = k * 1.2566; }
    const rim = put(new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.045, 10, 48), alloy), s * 2.57, 1.0, wz); rim.rotation.y = Math.PI / 2; disc(0.16, 0.06, alloy, 2.6);
  }));
  // lights, front plate, mirrors, handles
  const white = std('#ffffff', { emissive: '#eaf3ff', emissiveIntensity: 0.9, roughness: 0.2 });
  [-1, 1].forEach((s) => {
    const l = put(new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 18), white), s * 1.62, 2.2, 5.03); l.scale.set(1, 0.42, 0.5); l.rotation.y = s * 0.45;
    const m = put(new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), paint), s * 2.5, 3.55, 1.75); m.scale.set(0.95, 0.65, 0.55);
    [-2.1, 0.1].forEach((hz) => put(boxMesh(0.06, 0.09, 0.5, alloy), s * 2.41, 2.85, hz));
    [-0.75, 1.75].forEach((dz) => put(boxMesh(0.012, 1.5, 0.03, dark), s * 2.447, 2.25, dz));
  });
  put(boxMesh(2.5, 0.34, 0.12, dark), 0, 1.45, 5.32);
  const pc = document.createElement('canvas'); pc.width = 256; pc.height = 64; const q = pc.getContext('2d'); q.fillStyle = '#1f8a4c'; q.fillRect(0, 0, 256, 64); q.fillStyle = '#ffffff'; q.font = 'bold 42px sans-serif'; q.textAlign = 'center'; q.fillText('ELECTRIC', 128, 47);
  const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace; put(new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.34), std('#ffffff', { map: pt, roughness: 0.5 })), 0, 1.95, 5.56);
  // battery under the floor, shown through the sill: ten cells that light up as it charges
  put(boxMesh(0.1, 0.62, 4.3, dark), 2.44, 1.32, 0);
  const cells = Array.from({ length: 10 }, (_, i) => { const m = std('#173a26', { emissive: '#22e06a', emissiveIntensity: 0, roughness: 0.35 }); put(boxMesh(0.06, 0.4, 0.34, m), 2.49, 1.32, -1.89 + i * 0.42).userData.noFit = true; return m; }); // noFit: each cell is drawn, and lit, on its own
  // charging port with its flap open
  const pz = 2.75; const py = 2.62;
  const ring = put(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 32), dark), 2.44, py, pz); ring.rotation.z = Math.PI / 2;
  const flap = put(boxMesh(0.05, 0.7, 0.7, paint), 2.72, py, pz + 0.52); flap.rotation.y = 0.95;
  g.updateMatrixWorld(true);
  // the marked bay it stands in
  const bc = document.createElement('canvas'); bc.width = 512; bc.height = 1024; const b = bc.getContext('2d');
  b.fillStyle = '#7dbf98'; b.fillRect(0, 0, 512, 1024); b.strokeStyle = '#ffffff'; b.lineWidth = 14; b.strokeRect(7, 7, 498, 1010);
  const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace; bt.anisotropy = 8;
  const bay = put(new THREE.Mesh(new THREE.PlaneGeometry(6.4, 12.8), std('#ffffff', { map: bt, roughness: 0.9 })), 0, 0.012, 0.2, { cast: false }); bay.rotation.x = -Math.PI / 2; bay.userData.noAO = true;
  const port = g.localToWorld(new THREE.Vector3(2.46, py, pz)); const out = new THREE.Vector3(1, 0, 0).applyQuaternion(g.quaternion);
  return { port, out, charge: (level) => cells.forEach((m, i) => { m.emissiveIntensity = Math.min(1, Math.max(0, level / 10 - i)) * 1.1; }) };
}

// ── AC fast charger (EV): pedestal with head unit, cabinet open, a car on charge ──
export function buildEv(THREE, h) {
  const { std, add, boxMesh, cyl, scene, tag } = h;
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const white = std('#eef0f1', { roughness: 0.4 });
  const cab = openCabinet(THREE, h, {
    x: 0, z: 0, w: 4.4, ht: 8.4, d: 1.8, prefix: 'ev', doorSide: 'R', color: '#eef0f1', noDoor: true,
    parts: [
      { t: 'mccb', r: [8, 8, 86, 120], id: 'ev-mccb' },
      { t: 'dinmeter', r: [110, 12, 66, 70], id: 'ev-meter' },
      { t: 'elr', r: [190, 12, 46, 70], id: 'ev-elr' },
      { t: 'dinmeter', r: [244, 12, 46, 70], id: 'ev-fanmon' },
      { t: 'contactor', r: [8, 150, 70, 96], id: 'ev-contactor' },
      { t: 'contactor', r: [86, 150, 70, 96], id: 'ev-contactor' },
      { t: 'olr', r: [8, 250, 70, 44], id: 'ev-olr' },
      { t: 'olr', r: [86, 250, 70, 44], id: 'ev-olr' },
      ...Array.from({ length: 6 }, (_, i) => ({ t: 'mcb', r: [172 + i * 20, 150, 18, 62], id: 'ev-mcb' })),
      ...[0, 1, 2, 3].map((i) => ({ t: 'glassrelay', r: [172 + i * 28, 228, 24, 66], id: 'ev-acc' })),
    ],
  });
  const A = { ...cab.A };
  // head unit: display, LED strip, two Type 2 sockets with cables on holsters
  const head = put(boxMesh(4.6, 1.4, 1.9, white), 0, 9.35, 0);
  const screen = chargeScreen(THREE);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.0), std('#ffffff', { map: screen.map, emissiveMap: screen.map, emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 0.25 }));
  disp.position.set(0, 9.42, 0.96); scene.add(disp);
  const glow = std('#22c55e', { emissive: '#22c55e', emissiveIntensity: 1.2 });
  put(boxMesh(4.4, 0.08, 0.02, glow), 0, 8.75, 0.96);
  tag(head, 'ev-encl', [white]);
  A['ev-encl'] = V(0, 9.9, 0.96);
  const rubber = std('#1d2024', { roughness: 0.55 });
  const outlet = (s) => { put(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.2, 16), std('#9aa5b2', { metalness: 0.5 })), s * 2.28, 2.08, 0.1).rotation.z = Math.PI / 2; };
  const holster = (s) => put(boxMesh(0.42, 1.1, 0.8, std('#2f363d')), s * 2.4, 6.5, 0.1);
  // right side: the spare connector rests in its holster, cable in a loop
  outlet(1); holster(1);
  const gun = put(cyl(0.24, 0.5, std('#e9ecef', { roughness: 0.4 }), 24), 2.45, 6.7, 0.68); gun.rotation.x = Math.PI / 2 - 0.25;
  const grip = put(boxMesh(0.26, 0.95, 0.32, rubber), 2.45, 6.25, 0.95); grip.rotation.x = -0.35;
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(2.45, 5.85, 1.08), V(2.57, 4.4, 1.2), V(2.85, 2.0, 1.15), V(3.05, 1.05, 0.8), V(2.85, 1.3, 0.35), V(2.32, 2.1, 0.1)]), 48, 0.1, 10, false), rubber));

  // left side: a car parked in the bay, plugged in and charging
  outlet(-1); holster(-1);
  const car = buildCar(THREE, h, { x: -7.0, z: 0.4, turn: -0.62 });
  const { port, out } = car;
  const at = (d, dy) => port.clone().addScaledVector(out, d).add(V(0, dy, 0));
  const stick = (a, b, rad, m) => { const o = put(new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, a.distanceTo(b), 24), m), ...a.clone().lerp(b, 0.5).toArray()); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return o; };
  stick(at(0.02, 0), at(0.5, 0), 0.25, std('#e9ecef', { roughness: 0.4 })); stick(at(0.42, 0.04), at(1.15, -0.42), 0.17, rubber);
  // light runs along the cable, from the charger to the car
  const pulse = document.createElement('canvas'); pulse.width = 256; pulse.height = 4;
  const pq = pulse.getContext('2d'); const pg = pq.createLinearGradient(0, 0, 256, 0);
  [[0, '#04140a'], [0.45, '#04140a'], [0.86, '#2bff7d'], [0.93, '#d8ffe6'], [1, '#04140a']].forEach(([k, c]) => pg.addColorStop(k, c));
  pq.fillStyle = pg; pq.fillRect(0, 0, 256, 4);
  const flow = new THREE.CanvasTexture(pulse); flow.colorSpace = THREE.SRGBColorSpace; flow.wrapS = THREE.RepeatWrapping; flow.repeat.x = 4;
  const live = std('#14171a', { roughness: 0.5, emissive: '#ffffff', emissiveMap: flow, emissiveIntensity: 1.5 });
  const lead = new THREE.CatmullRomCurve3([V(-2.36, 2.08, 0.1), V(-3.0, 1.55, 0.55), V(-3.45, 0.35, 1.9), V(-3.7, 0.13, 3.5), V(-4.0, 0.5, 5.0), at(1.75, -1.1), at(1.12, -0.4)]);
  add(new THREE.Mesh(new THREE.TubeGeometry(lead, 90, 0.13, 12, false), live));

  // the battery fills, the screen counts with it; at 100 % the flow stops, then it starts again
  const run = timeline({ level: 60, on: 1 }, [
    [6.5, { level: 100 }], [0.5, { on: 0 }], [1.6, {}], [0.9, { level: 20 }], [0.4, { on: 1 }], [6.5, { level: 60 }],
  ]);
  const motion = {
    ...run, lightOnly: true, movers: [],
    apply: (s, dt) => {
      flow.offset.x = (flow.offset.x - dt * 0.85) % 1; live.emissiveIntensity = 0.05 + s.on * 1.5;
      glow.emissiveIntensity = 1.2; car.charge(s.level); screen.show(Math.round(s.level), s.on > 0.5);
    },
  };
  motion.apply(run.state(0), 0);
  return { ...A, motion };
}

// ── Passenger elevator: cut-away shaft with car, machine and pit; cabinet ───
export function buildElevator(THREE, h) {
  const { std, add, boxMesh, cyl, scene, tag } = h;
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const rod = (r, len, mat, seg = 20) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const A = {};
  const CX = -4; const TOP = 20.4; const MACHINE = 19.55; // machine shaft height
  const LEVELS = [2.2, 7.0, 11.8]; const CAR = LEVELS[1];
  const concrete = std('#d3d5d7', { roughness: 0.9 });
  const steel = std('#aab2ba', { metalness: 0.6, roughness: 0.35 });
  const ss = std('#d5dade', { metalness: 0.5, roughness: 0.3 });
  const dark = std('#2f363d', { roughness: 0.5 });
  const yellow = std('#f5c518', { roughness: 0.42 });
  const red = std('#d0342c', { roughness: 0.4 });
  const glass = std('#cfe0f2', { transparent: true, opacity: 0.12, roughness: 0.05 });

  // ── shaft (front right corner cut away): back and left walls, posts, pit floor, roof beams ──
  put(boxMesh(7.4, TOP, 0.25, concrete), CX, TOP / 2, -2.75);
  put(boxMesh(0.25, TOP, 5.4, concrete), CX - 3.6, TOP / 2, -0.1);
  put(boxMesh(7.6, 0.24, 6, std('#b9bcbf', { roughness: 0.9 })), CX, 0.12, 0);
  [[3.55, -2.6], [-3.55, 2.6]].forEach(([dx, dz]) => put(boxMesh(0.24, TOP, 0.24, steel), CX + dx, TOP / 2, dz));
  put(boxMesh(7.4, 0.28, 0.24, steel), CX, TOP, -2.6);
  put(boxMesh(0.24, 0.28, 5.2, steel), CX - 3.55, TOP, 0);

  // ── landings: slab, door frame, glass doors, call panel, floor sign ──
  const contactMat = std('#f5c518', { roughness: 0.42 });
  const OPEN = 1.62; const landing = []; // [left, right] doors per floor, drawn closed
  LEVELS.forEach((y, i) => {
    put(boxMesh(6.3, 0.26, 1.2, concrete), CX - 0.55, y - 0.13, 3.15);
    put(boxMesh(5.9, 0.3, 0.2, steel), CX - 0.65, y + 3.95, 2.62);
    [-1.75, 1.75].forEach((dx) => put(boxMesh(0.2, 3.8, 0.24, ss), CX + dx, y + 1.9, 2.62));
    const leaves = [-1, 1].map((s) => {
      const p = put(boxMesh(1.62, 3.6, 0.06, glass), CX + s * 0.82, y + 1.84, 2.48); p.castShadow = false;
      return [p, put(boxMesh(0.07, 3.6, 0.1, ss), CX + s * 0.04, y + 1.84, 2.48)];
    });
    // Schmersal door contact: the switch stays on the header, the bridge rides on the door
    const c = put(boxMesh(0.62, 0.32, 0.26, contactMat), CX - 0.05, y + 3.95, 2.86);
    const b = put(boxMesh(0.3, 0.16, 0.2, dark), CX + 0.48, y + 3.95, 2.84);
    tag(c, 'el-door', []); tag(b, 'el-door', []);
    leaves[1].push(b);
    landing.push(leaves.map((m) => mover(THREE, scene, m)));
    // call station and floor sign
    put(boxMesh(0.36, 0.9, 0.08, dark), CX + 2.1, y + 1.9, 2.72);
    put(cyl(0.09, 0.05, std('#e8f1ff', { emissive: '#5aa2ff', emissiveIntensity: 0.9 })), CX + 2.1, y + 1.75, 2.78);
    const fc = document.createElement('canvas'); fc.width = fc.height = 64;
    const q = fc.getContext('2d'); q.fillStyle = '#16191c'; q.fillRect(0, 0, 64, 64);
    q.fillStyle = '#ffb020'; q.font = 'bold 48px sans-serif'; q.textAlign = 'center'; q.fillText(['G', '1', '2'][i], 32, 50);
    const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), std('#ffffff', { map: ft, emissiveMap: ft, emissive: '#ffffff', emissiveIntensity: 0.6 }));
    sign.position.set(CX + 2.1, y + 2.13, 2.765); scene.add(sign);
  });
  A['el-door'] = V(CX - 0.05, LEVELS[2] + 3.95, 3.02);

  // ── guide rails, counterweight on its own rails ──
  [-2.55, 2.55].forEach((dx) => { put(boxMesh(0.12, 17.8, 0.34, steel), CX + dx, 9.2, 0.3); put(boxMesh(0.3, 17.8, 0.06, steel), CX + dx * 1.04, 9.2, 0.1); });
  [-1.75, 1.75].forEach((dx) => put(boxMesh(0.1, TOP - 0.6, 0.2, steel), CX + dx, TOP / 2, -2.1));
  const cwt = [13.1, 8.7].map((y) => put(boxMesh(3.3, 0.24, 0.5, dark), CX, y, -2.05));
  const weight = std('#6b747d', { metalness: 0.4, roughness: 0.5 });
  for (let k = 0; k < 9; k++) cwt.push(put(boxMesh(3.0, 0.42, 0.42, weight), CX, 9.1 + k * 0.45, -2.05));
  const balance = mover(THREE, scene, cwt);

  // ── car: sling, floor, glass walls, lit ceiling, door, operating panel ──
  const cz = 0.35; const cw = 4.4; const cd = 3.5; const ch = 3.9;
  const before = new Set(scene.children); // everything added from here to the position sensors rides on the car
  put(boxMesh(cw + 0.1, 0.26, cd, dark), CX, CAR - 0.13, cz);
  put(boxMesh(cw - 0.1, 0.04, cd - 0.1, std('#8a6b4a', { roughness: 0.6 })), CX, CAR + 0.02, cz);
  put(boxMesh(cw + 0.1, 0.2, cd, ss), CX, CAR + ch, cz);
  put(boxMesh(cw - 0.8, 0.05, cd - 0.9, std('#ffffff', { emissive: '#fff6e6', emissiveIntensity: 1.1 })), CX, CAR + ch - 0.12, cz);
  const carDoors = [];
  const lamp = new THREE.PointLight('#fff4e0', 9, 9, 1.6); lamp.position.set(CX, CAR + ch - 0.7, cz); scene.add(lamp);
  put(boxMesh(cw, ch, 0.08, std('#e3e0da', { roughness: 0.45 })), CX, CAR + ch / 2, cz - cd / 2 + 0.05);
  [-1, 1].forEach((s) => {
    const w = put(boxMesh(0.05, ch, cd, glass), CX + s * cw / 2, CAR + ch / 2, cz); w.castShadow = false;
    [-cd / 2 + 0.06, cd / 2 - 0.06].forEach((dz) => put(boxMesh(0.12, ch, 0.12, ss), CX + s * cw / 2, CAR + ch / 2, cz + dz));
    const fixed = put(boxMesh(1.1, 3.6, 0.04, glass), CX + s * 1.64, CAR + 1.84, cz + cd / 2 - 0.08); fixed.castShadow = false;
    const p = put(boxMesh(1.1, 3.6, 0.05, glass), CX + s * 1.62, CAR + 1.84, cz + cd / 2); p.castShadow = false;
    carDoors.push(mover(THREE, scene, [p, put(boxMesh(0.06, 3.6, 0.08, ss), CX + s * 1.08, CAR + 1.84, cz + cd / 2)]));
  });
  const rail = put(rod(0.05, cw - 0.6, ss), CX, CAR + 1.35, cz - cd / 2 + 0.25); rail.rotation.z = Math.PI / 2;
  put(boxMesh(0.5, 1.7, 0.08, ss), CX + 1.5, CAR + 2.0, cz - cd / 2 + 0.13);
  for (let k = 0; k < 3; k++) put(cyl(0.08, 0.05, std('#e8f1ff', { emissive: '#5aa2ff', emissiveIntensity: 0.9 })), CX + 1.5, CAR + 1.6 + k * 0.3, cz - cd / 2 + 0.2);

  // Schmersal ToF camera high on the car's rear wall
  const tofMat = std('#23282e', { roughness: 0.35 });
  const tof = put(boxMesh(0.8, 0.3, 0.42, tofMat), CX - 0.9, CAR + 2.95, cz - 1.45);
  tag(tof, 'el-tof', []);
  put(cyl(0.1, 0.06, std('#1e5faa', { roughness: 0.1, metalness: 0.4 })), CX - 1.08, CAR + 2.95, cz - 1.22);
  put(cyl(0.07, 0.06, std('#d0342c', { emissive: '#d0342c', emissiveIntensity: 0.5 })), CX - 0.72, CAR + 2.95, cz - 1.22);
  A['el-tof'] = V(CX - 0.9, CAR + 2.95, cz - 1.1);

  // ── car roof: sling beam, handrail, Schmersal TOCI on a stand ──
  const RT = CAR + ch + 0.1;
  put(boxMesh(5.0, 0.32, 0.4, dark), CX, RT + 0.2, 0.1);
  [-2.1, 2.1].forEach((dx) => put(boxMesh(0.07, 0.9, 0.07, yellow), CX + dx, RT + 0.45, cz - cd / 2 + 0.1));
  put(boxMesh(4.27, 0.07, 0.07, yellow), CX, RT + 0.9, cz - cd / 2 + 0.1);
  put(boxMesh(0.1, 0.7, 0.1, dark), CX + 0.4, RT + 0.35, cz + 1.0);
  const toci = put(boxMesh(1.3, 0.72, 0.46, yellow), CX + 0.4, RT + 0.95, cz + 1.0);
  tag(toci, 'el-toci', []);
  tag(put(cyl(0.19, 0.18, red), CX, RT + 0.98, cz + 1.3), 'el-toci', []);
  [[0.45, '#1f9d4d'], [0.73, '#23282e']].forEach(([dx, c]) => tag(put(cyl(0.1, 0.1, std(c, { roughness: 0.4 })), CX + dx, RT + 1.08, cz + 1.27), 'el-toci', []));
  tag(put(cyl(0.12, 0.08, dark), CX + 0.59, RT + 0.8, cz + 1.26), 'el-toci', []);
  A['el-toci'] = V(CX + 0.4, RT + 0.95, cz + 1.42);

  // ── position sensing on the car's open side ──
  const sideX = CX + cw / 2;
  const nickel = std('#c9ced4', { metalness: 0.7, roughness: 0.28 });
  [2.2, 2.75].forEach((dy, k) => {
    put(boxMesh(0.1, 0.34, 0.5, dark), sideX + 0.12, CAR + dy, 1.25);
    const s = put(rod(0.11, 0.62, nickel), sideX + 0.36, CAR + dy, 1.35); s.rotation.z = Math.PI / 2;
    const tip = put(rod(0.112, 0.12, std('#1e5faa')), sideX + 0.7, CAR + dy, 1.35); tip.rotation.z = Math.PI / 2;
    tag(s, 'el-inductive', []); tag(tip, 'el-inductive', []);
    if (k === 0) A['el-inductive'] = V(sideX + 0.4, CAR + 2.48, 1.55);
  });
  const reedMat = std('#2b3038', { roughness: 0.45 });
  [0.75, 1.2].forEach((dy) => { const r = put(boxMesh(0.3, 0.28, 0.72, reedMat), sideX + 0.22, CAR + dy, 0.95); tag(r, 'el-reed', []); tag(put(boxMesh(0.31, 0.06, 0.2, yellow), sideX + 0.22, CAR + dy, 1.12), 'el-reed', []); });
  A['el-reed'] = V(sideX + 0.4, CAR + 0.98, 1.35);
  const car = mover(THREE, scene, scene.children.filter((o) => !before.has(o) && !carDoors.includes(o)));
  ['el-tof', 'el-toci', 'el-inductive', 'el-reed'].forEach((id) => { A[id] = { obj: car, off: A[id] }; });
  LEVELS.forEach((y) => { // floor vanes, each on a bracket from the guide rail
    put(boxMesh(0.06, 0.95, 0.45, nickel), CX + 3.2, y + 2.48, 1.35);
    put(boxMesh(0.06, 0.12, 1.0, steel), CX + 3.24, y + 2.06, 0.7); put(boxMesh(0.62, 0.12, 0.06, steel), CX + 2.94, y + 2.06, 0.2);
  });
  LEVELS.forEach((y) => put(rod(0.12, 0.14, red), CX + 2.72, y + 1.0, 0.62)); // magnets

  // ── Schmersal final limit switches at both ends of the shaft ──
  const limit = (y, s) => {
    const m = put(boxMesh(0.42, 0.8, 0.42, yellow), CX + 2.95, y, 0.75); tag(m, 'el-limit', []);
    tag(put(boxMesh(0.42, 0.22, 0.42, dark), CX + 2.95, y + s * 0.5, 0.75), 'el-limit', []);
    const l = put(boxMesh(0.09, 0.62, 0.09, nickel), CX + 2.74, y + s * 0.66, 1.02); l.rotation.z = s * 0.7; tag(l, 'el-limit', []);
    tag(put(cyl(0.14, 0.1, dark), CX + 2.52, y + s * 0.88, 1.0), 'el-limit', []);
    put(boxMesh(0.5, 0.16, 0.1, steel), CX + 2.8, y, 0.48);
  };
  limit(18.1, -1); limit(1.7, 1);
  A['el-limit'] = V(CX + 2.95, 18.1, 1.0);

  // ── pit: buffers, emergency stop ──
  [[CX, 0.35, 1.5], [CX, -2.05, 2.6]].forEach(([bx, bz, bh]) => {
    put(rod(0.28, bh, steel), bx, 0.24 + bh / 2, bz);
    for (let k = 0; k < Math.round(bh / 0.22); k++) put(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 28), dark), bx, 0.4 + k * 0.22, bz).rotation.x = Math.PI / 2;
    put(rod(0.5, 0.1, dark), bx, 0.3 + bh, bz);
  });
  put(boxMesh(0.12, 1.1, 0.12, dark), CX + 3.0, 0.75, 1.5);
  const es = put(boxMesh(0.62, 0.62, 0.3, yellow), CX + 3.0, 1.12, 1.62); tag(es, 'el-estop', []);
  tag(put(cyl(0.2, 0.2, red), CX + 3.0, 1.12, 1.86), 'el-estop', []);
  A['el-estop'] = V(CX + 3.0, 1.12, 2.0);

  // ── gearless machine on beams at the top, ropes over the sheave ──
  [-0.1, -1.55].forEach((bz) => put(boxMesh(7.0, 0.3, 0.26, dark), CX, MACHINE - 1.15, bz));
  const motor = std('#1e5faa', { roughness: 0.4 });
  const along = (m, x, y, z) => { put(m, x, y, z).rotation.z = Math.PI / 2; };
  along(rod(0.95, 1.7, motor, 40), CX + 1.55, MACHINE, -0.85);
  for (let k = 0; k < 6; k++) along(rod(1.02, 0.08, motor, 40), CX + 0.95 + k * 0.25, MACHINE, -0.85);
  const wheel = [put(rod(0.95, 0.6, steel, 40), CX, MACHINE, -0.85)]; wheel[0].rotation.z = Math.PI / 2;
  for (let k = 0; k < 10; k++) { // marks on the rim, so its turning can be seen
    const a = (k * Math.PI) / 5; const m = put(boxMesh(0.61, 0.05, 0.09, dark), CX, MACHINE + Math.cos(a) * 0.94, -0.85 + Math.sin(a) * 0.94); m.rotation.x = a; wheel.push(m);
  }
  const sheave = mover(THREE, scene, wheel, [CX, MACHINE, -0.85]);
  along(rod(0.22, 3.4, steel), CX + 0.4, MACHINE, -0.85);
  put(boxMesh(0.4, 1.1, 1.3, dark), CX - 0.95, MACHINE - 0.45, -0.85);
  put(boxMesh(1.96, 0.4, 1.4, dark), CX + 1.55, MACHINE - 0.85, -0.85);
  const rope = std('#5b6470', { metalness: 0.5, roughness: 0.45 });
  // two rope falls hang from the sheave and are stretched to reach the car and the counterweight
  const falls = [[RT + 0.36, 0.12], [13.2, -1.82]].map(([y0, z]) => ({ len: MACHINE - y0,
    g: mover(THREE, scene, [-0.18, -0.06, 0.06, 0.18].map((dx) => put(rod(0.03, MACHINE - y0, rope, 8), CX + dx, (MACHINE + y0) / 2, z)), [CX, MACHINE, z]) }));
  // travelling cable from the car floor to the shaft wall
  // (fixed length: down from the car, round a bend, up to a clip on the wall)
  const SEG = 32; const BEND = 0.9; const CLIP = 9;
  const cableGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0, 1, 0)]), SEG, 0.08, 8, false);
  const hang = (carY) => {
    const yb = (carY + CLIP + Math.PI * BEND - 11.2) / 2; const { position: p, normal: n } = cableGeo.attributes;
    for (let i = 0; i <= SEG; i++) {
      const a = i === 0 ? 0 : i === SEG ? Math.PI : ((i - 1) / (SEG - 2)) * Math.PI; // angle round the bend
      const ex = Math.cos(a); const ey = -Math.sin(a);
      const x = CX - 2.4 + ex * BEND; const y = i === 0 ? carY : i === SEG ? CLIP : yb + ey * BEND;
      for (let j = 0; j <= 8; j++) {
        const b = (j / 8) * Math.PI * 2; const k = i * 9 + j; const r = Math.cos(b); const z = -Math.sin(b);
        n.setXYZ(k, ex * r, ey * r, z); p.setXYZ(k, x + ex * r * 0.08, y + ey * r * 0.08, 0.58 + z * 0.08);
      }
    }
    p.needsUpdate = n.needsUpdate = true;
  };
  hang(CAR - 0.2);
  const cableMesh = add(new THREE.Mesh(cableGeo, std('#1d2024', { roughness: 0.6 }))); cableMesh.frustumCulled = false;
  const cable = mover(THREE, scene, [cableMesh]);
  put(boxMesh(0.2, 0.3, 0.4, dark), CX - 3.36, CLIP, 0.58);

  // ── control cabinet ──
  const cab = openCabinet(THREE, h, {
    x: 4.4, z: 1.2, w: 4.7, ht: 9.1, d: 1.8, prefix: 'el', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'liftctl', r: [8, 10, 170, 104], id: 'el-control' },
      ...[0, 1, 2].map((i) => ({ t: 'srb', r: [192 + i * 32, 18, 28, 84], id: 'el-control' })),
      { t: 'vfd', r: [8, 140, 92, 176], id: 'el-vfd' },
      { t: 'mccb', r: [118, 140, 56, 82], id: 'el-switchgear' },
      ...[0, 1, 2].map((i) => ({ t: 'contactor', r: [184 + i * 37, 140, 34, 46], id: 'el-switchgear' })),
      ...[0, 1, 2].map((i) => ({ t: 'olr', r: [184 + i * 37, 188, 34, 26], id: 'el-switchgear' })),
      ...Array.from({ length: 10 }, (_, i) => ({ t: 'mcb', r: [118 + i * 17.4, 254, 16, 54], id: 'el-switchgear' })),
    ],
  });
  // conduit from the cabinet to the shaft
  const run = new THREE.CatmullRomCurve3([V(2.2, 0.12, 0), V(1.0, 0.12, 0), V(CX + 3.8, 0.12, 0)]);
  add(new THREE.Mesh(new THREE.TubeGeometry(run, 20, 0.12, 10, false), std('#8b939d', { metalness: 0.5, roughness: 0.4 })));

  // the ride: first floor, up to the second, down to the ground, back to the first.
  // The counterweight always travels the opposite way.
  const [G, , TWO] = LEVELS.map((y) => y - CAR);
  const ride = timeline({ y: 0, d0: 0, d1: 1, d2: 0 }, [
    [1.4, {}], [0.9, { d1: 0 }], [0.2, {}], [2.6, { y: TWO }], [0.2, {}], [0.9, { d2: 1 }],
    [1.3, {}], [0.9, { d2: 0 }], [0.2, {}], [4.0, { y: G }], [0.2, {}], [0.9, { d0: 1 }],
    [1.3, {}], [0.9, { d0: 0 }], [0.2, {}], [2.6, { y: 0 }], [0.2, {}], [0.9, { d1: 1 }], [0.4, {}],
  ]);
  const apply = (s) => {
    car.position.y = s.y; balance.position.y = -s.y;
    landing.forEach(([l, r], i) => { const o = s[`d${i}`] * OPEN; l.position.x = -o; r.position.x = o; });
    const shut = (1 - Math.max(s.d0, s.d1, s.d2)) * 1.07;
    carDoors.forEach((g, i) => { g.position.set(i ? -shut : shut, s.y, 0); });
    falls.forEach(({ g, len }, i) => { g.scale.y = (len + (i ? s.y : -s.y)) / len; });
    sheave.rotation.x = -s.y / 0.95;
    hang(CAR - 0.2 + s.y);
  };
  apply(ride.state(0));
  const motion = { ...ride, apply, movers: [car, balance, ...landing.flat(), ...carDoors, ...falls.map((f) => f.g), sheave, cable] };
  return { ...A, ...cab.A, motion };
}
