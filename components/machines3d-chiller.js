// Air-cooled V-type chiller for the Machine Builders page: V-shaped condenser coils with two
// rows of fans on top, compressors and evaporator in the frame below, control panel at the end.
// Same conventions as machines3d.js: 1 unit = 0.25 m, floor at y = 0, front +z.
import { openCabinet, hmiOnArm } from './machines3d';
import { kit, row } from './machines3d-more';
import { mover } from './machine-motion';

export function buildChiller(THREE, h) {
  const { std, add, tag, V, put, cyl, box, rod, tube, canvas, M, estop, scene } = kit(THREE, h);
  const A = {};
  const tag3 = (m) => { tag(m, 'ch-fan', []); return m; };
  const skin = std('#e6e9ec', { roughness: 0.42 });
  const cast = std('#54687d', { roughness: 0.45, metalness: 0.2 });
  const foam = std('#24282d', { roughness: 0.88 });
  const copper = std('#c47a4a', { metalness: 0.65, roughness: 0.32 });

  // ── frame ──
  const N = 4; const P = 4.4; const R = 4.6; const L = R - N * P; const CX = (L + R) / 2; const W = R - L; const D = 6.6; const F = D / 2;
  const MID = 5.0; const TOP = 10.3;
  [-1, 1].forEach((s) => box(W + 0.3, 0.55, 0.4, M.blue, CX, 0.42, s * F)); row(6, (i) => box(0.3, 0.45, D, M.blue, L + 0.2 + i * (W - 0.4) / 5, 0.44, 0));
  box(W, 0.08, D, M.steel, CX, 0.72, 0);
  row(3, (i) => L + i * W / 2).forEach((x) => [-1, 1].forEach((s) => box(0.32, MID - 0.6, 0.32, skin, x, MID / 2 + 0.3, s * F)));
  [-1, 1].forEach((s) => box(W + 0.32, 0.36, 0.36, skin, CX, MID, s * F)); row(N + 1, (i) => box(0.24, 0.3, D, skin, L + i * P, MID, 0));
  box(W - 0.3, 0.08, D - 0.3, M.steel, CX, MID + 0.12, 0);

  // ── condenser: four V modules. The coils meet low in the middle and open out towards the fans ──
  const fins = canvas(256, 64, (q) => { q.fillStyle = '#a9b1b9'; q.fillRect(0, 0, 256, 64); q.fillStyle = '#7b858f'; for (let i = 0; i < 64; i++) q.fillRect(i * 4, 0, 1.5, 64); });
  fins.wrapS = THREE.RepeatWrapping; fins.repeat.x = 3;
  const finM = std('#ffffff', { map: fins, metalness: 0.35, roughness: 0.45 });
  const y0 = MID + 0.3; const y1 = TOP - 0.15; const in0 = 0.3; const in1 = 1.92; const lean = Math.atan2(in1 - in0, y1 - y0); const len = Math.hypot(in1 - in0, y1 - y0);
  const bend = new THREE.TorusGeometry(0.13, 0.05, 6, 12, Math.PI); bend.rotateZ(-Math.PI / 2); bend.rotateY(-Math.PI / 2);
  row(N, (i) => {
    const mx = L + P / 2 + i * P;
    [-1, 1].forEach((s) => {
      const x = mx + s * (in0 + in1) / 2; const y = (y0 + y1) / 2;
      box(0.42, len, D - 0.5, finM, x, y, 0).rotation.z = -s * lean;
      [-1, 1].forEach((k) => { const e = box(0.5, len, 0.08, M.steel, x, y, k * (F - 0.2)); e.rotation.z = -s * lean; });
      row(8, (n) => { const t = (n + 0.5) / 8; put(new THREE.Mesh(bend, copper), mx + s * (in0 + (in1 - in0) * t), y0 + (y1 - y0) * t, F - 0.16); }); // tube ends at the coil edge
    });
    // sheet closing each V at the front and back
    const sh = new THREE.Shape(); const g = 0.27; sh.moveTo(mx - in0 + g, y0); sh.lineTo(mx + in0 - g, y0); sh.lineTo(mx + in1 - g, y1); sh.lineTo(mx - in1 + g, y1);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false });
    [F - 0.24, -F + 0.18].forEach((z) => put(new THREE.Mesh(geo, skin), 0, 0, z));
  });
  [L, R].forEach((x) => [-1, 1].forEach((s) => box(0.26, TOP - MID, 0.26, skin, x, (TOP + MID) / 2, s * F)));
  box(W + 0.4, 0.42, D + 0.4, skin, CX, TOP + 0.05, 0); box(W + 0.44, 0.12, D + 0.44, M.blue, CX, TOP - 0.1, 0);

  // Hicool AC axial fans, after the product photo: five broad curved blades, round wire guard
  const blade = new THREE.PlaneGeometry(1, 1, 10, 8);
  const bp = blade.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const t = bp.getX(i) + 0.5; const u = bp.getY(i) + 0.5; const r = 0.42 + t * 1.12;
    const a = 0.55 * t * t + (u - 0.5) * (0.78 + 0.2 * Math.sin(t * Math.PI));
    bp.setXYZ(i, Math.cos(a) * r, (u - 0.5) * (0.5 - 0.18 * t), -Math.sin(a) * r);
  }
  blade.computeVertexNormals();
  const bladeM = std('#23272c', { metalness: 0.35, roughness: 0.38, side: THREE.DoubleSide });
  const wire = std('#15181b', { metalness: 0.3, roughness: 0.45 });
  const K = 0.78; // fan size here
  const deck = std('#8f98a1', { roughness: 0.7 });
  const fans = row(N * 2, (n) => {
    const x = L + P / 2 + (n % N) * P; const z = (n < N ? 1 : -1) * 1.62; const y = TOP + 0.24;
    rod(1.84 * K, 0.42, skin, x, y + 0.2, z, 'y', 48); rod(1.68 * K, 0.02, deck, x, y + 0.42, z, 'y', 48);
    const bl = row(5, (k) => { const m = put(new THREE.Mesh(blade, bladeM), x, y + 0.6, z); m.scale.setScalar(K); m.rotation.y = k * Math.PI * 0.4; return m; });
    const spin = mover(THREE, scene, [...bl, rod(0.46 * K, 0.26, wire, x, y + 0.62, z, 'y', 32), rod(0.3 * K, 0.02, M.steel, x, y + 0.76, z, 'y', 8)], [x, 0, z]);
    const ring = (r, w, yy) => { const g = put(new THREE.Mesh(new THREE.TorusGeometry(r * K, w, 5, 48), wire), x, yy, z); g.rotation.x = Math.PI / 2; };
    ring(1.68, 0.045, y + 0.5); ring(1.68, 0.045, y + 0.84); row(7, (k) => ring(0.62 + k * 0.155, 0.01, y + 0.87));
    row(4, (k) => { // guard arms, ending in the mounting loops
      const an = Math.PI / 4 + k * Math.PI / 2; const c = Math.cos(an) * K; const sn = Math.sin(an) * K;
      const arm = box(1.4 * K, 0.03, 0.03, wire, x + c * 1.05, y + 0.87, z + sn * 1.05); arm.rotation.y = -an;
      box(0.045, 0.4, 0.045, wire, x + c * 1.7, y + 0.67, z + sn * 1.7);
      const lp = put(new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 5, 16), wire), x + c * 1.84, y + 0.46, z + sn * 1.84); lp.rotation.x = Math.PI / 2;
    });
    return spin;
  });
  fans.forEach((f) => f.traverse((o) => { if (o.isMesh) tag3(o); }));
  A['ch-fan'] = V(L + P * 1.5, TOP + 1.15, 1.9);

  // ── evaporator: a long insulated shell, with steel straps and bolted heads ──
  const ez = 1.75; const ey = 2.25; const x0 = L + 1.0; const x1 = -5.2; const EC = (x0 + x1) / 2;
  rod(1.0, x1 - x0, foam, EC, ey, ez, 'x', 48); row(4, (i) => rod(1.02, 0.1, M.steel, x0 + 0.9 + i * (x1 - x0 - 1.8) / 3, ey, ez, 'x', 48));
  [[x0, -1], [x1, 1]].forEach(([x, s]) => { rod(1.2, 0.16, cast, x, ey, ez, 'x', 48); rod(1.2, 0.16, cast, x + s * 0.18, ey, ez, 'x', 48); rod(0.92, 0.3, cast, x + s * 0.4, ey, ez, 'x', 48); row(10, (i) => rod(0.06, 0.5, M.bright, x + s * 0.09, ey + Math.cos(i * Math.PI / 5) * 1.09, ez + Math.sin(i * Math.PI / 5) * 1.09, 'x', 6)); });
  [x0 + 1.3, x1 - 1.3].forEach((x) => box(0.36, 0.7, 1.7, M.dark, x, 1.05, ez));

  // ── two compressors, side by side ──
  const kz = 1.75; const ky = 2.1; const c1 = -2.9; const c2 = 0.75;
  [c1, c2].forEach((kx) => {
    rod(0.86, 1.7, cast, kx + 0.55, ky, kz, 'x', 48); rod(0.96, 0.18, cast, kx - 0.32, ky, kz, 'x', 48); rod(0.72, 0.26, cast, kx + 1.48, ky, kz, 'x', 48); row(4, (i) => rod(0.9, 0.06, cast, kx + i * 0.36, ky, kz, 'x', 48));
    box(1.1, 1.5, 1.55, cast, kx - 0.9, ky - 0.04, kz); [-1, 1].forEach((s) => { box(0.95, 0.72, 0.7, cast, kx - 0.9, ky + 0.88, kz + s * 0.45).rotation.x = s * 0.5; box(1.0, 0.12, 0.74, M.dark, kx - 0.9, ky + 1.22, kz + s * 0.64).rotation.x = s * 0.5; });
    tag(box(0.85, 0.55, 0.8, M.dark, kx + 0.7, ky + 1.02, kz), 'ch-comp', []); tag(box(0.6, 0.36, 0.02, M.white, kx + 0.7, ky + 1.02, kz + 0.41), 'ch-comp', []);
    [-1.0, 1.1].forEach((dx) => box(0.4, 0.55, 1.5, M.dark, kx + dx, 1.0, kz));
    tube([V(kx - 0.9, ky + 1.1, kz - 0.1), V(kx - 0.9, 3.9, kz - 0.1), V(kx - 0.9, 4.3, kz - 0.8), V(kx - 0.9, MID, -0.6)], 0.13, copper); // to the condenser
  });
  tube([V(x1 - 0.7, ey + 0.95, ez), V(x1 - 0.6, 3.9, ez), V(x1 + 0.2, 4.15, ez - 0.3), V(c1 - 1.6, 3.7, kz - 0.4), V(c1 - 1.45, ky, kz - 0.4)], 0.24, foam); // insulated suction line
  tube([V(c1 - 1.0, 4.05, kz - 0.7), V(c2 - 2.6, 4.05, kz - 0.7), V(c2 - 1.7, 3.6, kz - 0.5), V(c2 - 1.5, ky, kz - 0.4)], 0.2, foam);
  tube([V(L + 3.4, MID, 0.4), V(L + 3.4, 4.2, 0.9), V(L + 3.4, 3.7, ez), V(L + 3.4, ey + 0.9, ez)], 0.1, copper); rod(0.24, 0.8, M.blue, L + 3.4, 3.9, ez - 0.22); // liquid line and filter
  [[-1.9, 0.62], [1.9, 0.62]].forEach(([x, r]) => { rod(r, 2.5, skin, x, 2.1, -1.4, 'y', 40); rod(r * 0.8, 0.3, skin, x, 3.45, -1.4, 'y', 40); }); // oil separators at the back

  // ── water side: pump beside the frame, flanged connections ──
  const wr = 0.3; const steelP = std('#c3cad0', { metalness: 0.55, roughness: 0.34 });
  const flange = (x, y, z) => { // open pipe end facing the front, ready to be connected
    rod(wr * 1.85, 0.14, M.bright, x, y, z, 'z', 36); put(cyl(wr * 0.86, 0.02, M.black), x, y, z + 0.075);
    row(6, (i) => rod(0.05, 0.08, M.dark, x + Math.cos(i * Math.PI / 3) * wr * 1.42, y + Math.sin(i * Math.PI / 3) * wr * 1.42, z + 0.1, 'z', 6));
  };
  const px = L - 2.6; const pz = 2.3; const py = 1.5;
  box(3.2, 0.5, 1.6, M.dark, px + 0.3, 0.25, pz); rod(0.8, 0.55, M.blue, px + 1.2, py, pz, 'x', 40); rod(0.32, 0.5, M.steel, px + 0.75, py, pz, 'x'); box(0.8, 0.6, 0.6, M.blue, px + 1.2, 0.75, pz);
  rod(0.62, 1.5, M.motor, px - 0.2, py, pz, 'x', 36); row(6, (i) => rod(0.67, 0.06, M.motor, px - 0.75 + i * 0.22, py, pz, 'x', 36)); box(1.0, 0.5, 0.7, M.motor, px - 0.2, 0.75, pz);
  tag(box(0.6, 0.4, 0.6, M.dark, px - 0.2, py + 0.72, pz), 'ch-pump', []); A['ch-pump'] = V(px - 0.2, py + 0.2, pz + 0.68);
  tube([V(px + 1.2, py + 0.7, pz), V(px + 1.2, 3.2, pz), V(px + 1.35, 3.55, pz - 0.1), V(px + 1.75, 3.6, ez + 0.1), V(L + 0.05, 3.3, ez), V(L + 0.15, 2.7, ez), V(L + 0.3, ey, ez), V(L + 0.7, ey, ez)], wr, steelP);
  tube([V(px + 1.2, py, pz + 0.25), V(px + 1.2, py, pz + 1.7)], wr, steelP, 6); flange(px + 1.2, py, pz + 1.75);
  tube([V(x1 - 0.9, ey - 0.3, ez + 0.6), V(x1 - 0.9, ey - 0.35, ez + 1.4), V(x1 - 0.9, ey - 0.35, F + 0.9)], wr, steelP, 10); flange(x1 - 0.9, ey - 0.35, F + 0.95);
  // temperature sensor in the outgoing water, pressure gauges in a row on the frame
  const sx = x1 - 0.9; tag(rod(0.09, 0.5, M.bright, sx, ey + 0.1, F + 0.4), 'ch-sense', []); tag(rod(0.25, 0.4, M.blue, sx, ey + 0.5, F + 0.4), 'ch-sense', []); A['ch-sense'] = V(sx, ey + 0.55, F + 0.68);
  [[-1.35, -0.75, M.red], [-0.35, 0.75, M.blue]].forEach(([x, a, m]) => { tag(put(cyl(0.38, 0.18, M.dark), x, MID, F + 0.27), 'ch-sense', []); tag(put(cyl(0.32, 0.02, M.white), x, MID, F + 0.37), 'ch-sense', []); box(0.05, 0.28, 0.02, m, x - Math.sin(a) * 0.09, MID + 0.07, F + 0.39).rotation.z = a; });

  // operator screen and emergency stop on a small box on the frame
  const bx = R - 1.05; box(2.2, 3.3, 0.8, skin, bx, 2.85, F + 0.1); box(2.24, 0.12, 0.84, M.blue, bx, 4.52, F + 0.1);
  A['ch-hmi'] = hmiOnArm(THREE, h, bx, 3.65, F + 0.6, 'ch-hmi', 'Chiller', ['7.0 \u00b0C out', '12.1 \u00b0C in', 'Fans 62 %']);
  A['ch-estop'] = estop(bx, 2.1, F + 0.64, 'ch-estop', 0.95);
  A['ch-comp'] = V(c1 + 0.7, ky + 1.05, kz + 0.45);

  const cab = openCabinet(THREE, h, {
    x: 7.4, z: 1.9, w: 4.8, ht: 9.0, d: 1.8, prefix: 'ch', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 66], id: 'ch-plc' }, { t: 'mccb', r: [200, 8, 60, 78], id: 'ch-switchgear' },
      { t: 'vfd', r: [8, 108, 84, 158], id: 'ch-vfd' }, { t: 'vfd', r: [102, 108, 70, 132], id: 'ch-fanvfd' },
      ...row(5, (i) => ({ t: 'mcb', r: [190 + i * 18, 108, 16, 52], id: 'ch-switchgear' })), { t: 'dinmeter', r: [200, 186, 66, 74], id: 'ch-meter' },
      ...row(4, (i) => ({ t: 'contactor', r: [8 + i * 45, 290, 40, 52], id: 'ch-switchgear' })), ...row(4, (i) => ({ t: 'olr', r: [8 + i * 45, 346, 40, 28], id: 'ch-switchgear' })),
    ],
  });

  const apply = (s, dt) => { fans.forEach((f, i) => { f.rotation.y -= dt * (6 + (i % 3) * 0.4); }); };
  return { ...A, ...cab.A, motion: { period: 12, lightOnly: true, state: () => ({ run: 1 }), apply, movers: fans } };
}
