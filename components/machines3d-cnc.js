// CNC turning centre for the Machine Builders page. Same conventions as machines3d.js:
// roughly 1 unit = 0.25 m, floor at y = 0, operator side +z.
import { openCabinet } from './machines3d';
import { kit, row } from './machines3d-more';
import { timeline, mover, many } from './machine-motion';

export function buildCnc(THREE, h) {
  const { std, tag, V, put, cyl, box, boxMesh, rod, tube, canvas, M, lit, estop, twoHand, tower, scene } = kit(THREE, h);
  const A = {};
  const skin = std('#e6e9ec', { roughness: 0.4 });
  const inner = std('#c3c9cf', { roughness: 0.5, metalness: 0.15 });
  const cast = std('#7f8a95', { roughness: 0.55 });
  const dark = M.dark;
  const L = -11; const R = 2; const CX = (L + R) / 2; const W = R - L;
  const WL = -8.5; const WR = -1.1; const WC = (WL + WR) / 2; // working area, seen through the door
  const ROOF = 9.4; const FZ = 2.9;

  // ── covers: hollow, so the working area can be seen ──
  box(W + 0.1, 0.35, 5.9, M.black, CX, 0.18, 0);
  box(W, 2.5, 5.8, skin, CX, 1.6, 0);
  box(W + 0.04, 0.3, 5.84, M.blue, CX, 2.75, 0);
  box(W, 6.4, 0.16, inner, CX, 6.1, -2.8);
  box(W, 0.35, 5.8, skin, CX, ROOF, 0);
  box(W + 0.04, 0.16, 5.84, M.blue, CX, ROOF - 0.26, 0);
  box(0.16, 6.4, 5.8, skin, L + 0.08, 6.1, 0);
  box(0.16, 6.4, 5.5, inner, WL, 6.1, -0.05); // wall the spindle comes through
  box(R - WR, 6.4, 5.8, skin, (R + WR) / 2, 6.1, 0); // console side
  box(WR - WL, 0.5, 0.2, skin, WC, 8.9, FZ - 0.1);
  box(WR - WL - 0.4, 0.1, 0.25, std('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.5 }), WC, 9.05, 1.9).castShadow = false; // work light
  const lamp = new THREE.PointLight('#f4f8ff', 26, 13, 1.5); lamp.position.set(WC, 8.2, 2.0); scene.add(lamp);
  box(WR - WL, 0.12, 5.4, M.steel, WC, 2.98, 0); // chip pan
  tower(R - 0.7, ROOF + 0.15, -1.2);

  // sliding door with a large window
  const DZ = FZ + 0.16; const dw = WR - WL + 0.5;
  box(dw, 0.55, 0.2, M.blue, WC, 3.3, DZ); box(dw, 0.4, 0.2, M.blue, WC, 8.6, DZ);
  [WL - 0.05, WR + 0.05].forEach((x) => box(0.4, 5.6, 0.2, M.blue, x, 5.95, DZ));
  const pane = box(dw - 0.6, 5.0, 0.04, M.clear, WC, 5.98, DZ); pane.castShadow = false;
  rod(0.09, 2.0, M.bright, WR + 0.05, 5.9, DZ + 0.36); [5.0, 6.8].forEach((y) => box(0.12, 0.12, 0.3, M.bright, WR + 0.05, y, DZ + 0.2));
  box(dw + 2.2, 0.12, 0.16, M.steel, WC - 0.9, 8.95, DZ - 0.02); box(dw + 2.2, 0.12, 0.16, M.steel, WC - 0.9, 2.95, DZ - 0.02);
  // Schmersal solenoid interlock where the door closes
  const lx = WR + 0.62;
  tag(box(0.42, 1.5, 0.42, M.yellow, lx, 7.6, FZ + 0.24), 'cn-lock', []); tag(box(0.44, 0.4, 0.44, dark, lx, 7.95, FZ + 0.24), 'cn-lock', []);
  tag(box(0.5, 0.26, 0.24, M.bright, lx - 0.42, 7.95, FZ + 0.34), 'cn-lock', []);
  tag(put(cyl(0.07, 0.04, lit('#22c55e')), lx, 7.3, FZ + 0.47), 'cn-lock', []);
  A['cn-lock'] = V(lx, 7.6, FZ + 0.5);

  // ── headstock, behind a clear cover: spindle, belt and motor ──
  const AY = 5.1; const AZ = 0.4; const HL = L + 0.2;
  [3.05, 9.0].forEach((y) => box(WL - L, 0.2, 0.2, skin, (L + WL) / 2, y, FZ - 0.1)); box(0.2, 6.2, 0.2, skin, L + 0.1, 6.1, FZ - 0.1);
  const cover = box(WL - L - 0.2, 5.8, 0.04, M.clear, (L + WL) / 2, 6.05, FZ - 0.08); cover.castShadow = false;
  box(1.3, 2.2, 2.3, cast, -9.25, AY, AZ); box(1.3, 1.2, 2.8, cast, -9.25, 3.6, AZ - 0.8);
  const MY = 7.5; const MZ = 1.5; // forward, clear of the door frame
  const PX = HL + 0.45;
  [0, 1, 2, 3, 4, 5].forEach((i) => tag(rod(0.82, 0.07, M.blue, -9.9 + i * 0.2, MY, MZ, 'x', 36), 'cn-spindle', [])); tag(rod(0.74, 1.35, M.blue, -9.35, MY, MZ, 'x', 36), 'cn-spindle', []);
  box(1.3, 0.2, 1.7, dark, -9.35, MY - 0.86, MZ); tag(box(0.6, 0.4, 0.5, dark, -9.35, MY + 0.85, MZ + 0.3), 'cn-spindle', []);
  const pulley = (y, z, r) => mover(THREE, scene, [rod(r, 0.5, M.steel, PX, y, z, 'x', 40), ...row(4, (i) => rod(r * 0.2, 0.54, M.black, PX, y + Math.sin(i * Math.PI / 2) * r * 0.58, z + Math.cos(i * Math.PI / 2) * r * 0.58, 'x', 14))], [PX, y, z]);
  const pBig = pulley(AY, AZ, 0.85); const pSmall = pulley(MY, MZ, 0.5);
  [[0.85, 0.5], [-0.85, -0.5]].forEach(([a, b]) => tube([V(PX, AY, AZ + a), V(PX, (AY + MY) / 2, (AZ + a + MZ + b) / 2), V(PX, MY, MZ + b)], 0.07, M.black, 12));

  // ── chuck with three jaws, holding the bar ──
  const bar = std('#cfd6dc', { metalness: 0.75, roughness: 0.3 }); const fresh = std('#eef2f5', { metalness: 0.8, roughness: 0.16 });
  const JAW = -6.95; const CUT = -6.4; const END = -4.2; const S1 = -5.6; const S2 = -4.9;
  const jaws = row(3, (i) => { const a = (i * Math.PI * 2) / 3; return [[0.72, 0.62, 0.5, -7.35], [0.98, 0.5, 0.56, -7.55]].map(([r, len, w, x]) => { const j = box(x > -7.4 ? 0.8 : 0.4, len, w, M.steel, x, AY + Math.cos(a) * r, AZ + Math.sin(a) * r); j.rotation.x = a; return j; }); }).flat();
  const chuck = mover(THREE, scene, [
    rod(0.75, 0.5, M.steel, -8.3, AY, AZ, 'x', 40), rod(1.32, 0.75, std('#5d6670', { metalness: 0.55, roughness: 0.32 }), -8.0, AY, AZ, 'x', 56), rod(1.24, 0.06, M.bright, -7.6, AY, AZ, 'x', 56),
    ...row(3, (i) => { const a = (i * Math.PI * 2) / 3 + Math.PI / 3; return rod(0.12, 0.05, M.black, -7.56, AY + Math.cos(a) * 0.9, AZ + Math.sin(a) * 0.9, 'x', 16); }),
    ...jaws,
  ], [-8, AY, AZ]);
  rod(0.5, CUT + 7.6, bar, (CUT - 7.6) / 2, AY, AZ, 'x', 40);
  // the workpiece: the finished shape inside, raw bar around it that gets shorter as the tool cuts
  const seg = (x0, x1, r, m) => rod(r, x1 - x0, m, (x0 + x1) / 2, AY, AZ, 'x', 40);
  const part = mover(THREE, scene, [seg(CUT, S1, 0.498, bar), seg(S1, S2, 0.36, fresh), seg(S2, END - 0.02, 0.24, fresh)]);
  const raw1 = mover(THREE, scene, [seg(S1, END, 0.5, bar)], [S1, 0, 0]);
  const raw2 = mover(THREE, scene, [seg(S2, END - 0.01, 0.36, fresh)], [S2, 0, 0]);
  [part, raw1, raw2].forEach((g) => g.traverse((o) => { if (o.isMesh) o.userData.noGround = true; }));

  // ── slant bed: u runs up and back along the bed, v stands off it ──
  const T = Math.PI / 6; const at = (u, v) => [AY + Math.sin(T) * u + Math.cos(T) * v, AZ - Math.cos(T) * u + Math.sin(T) * v];
  const tilt = (m, x, u, v) => { const [y, z] = at(u, v); put(m, x, y, z); m.rotation.x = T; return m; };
  const BED = -1.75;
  tilt(boxMesh(WR - WL - 0.3, 0.4, 3.9, cast), WC, 1.3, BED - 0.45);
  [0.1, 2.6].forEach((u) => tilt(boxMesh(WR - WL - 0.5, 0.2, 0.24, M.bright), WC, u, BED - 0.16));
  const screwAt = at(1.35, BED - 0.12); rod(0.12, WR - WL - 1.6, M.bright, WC + 0.1, screwAt[0], screwAt[1], 'x', 20);
  // Z-axis servo motor at the end of the ball screw (in front of the bed, so it can be seen)
  const [sy, sz] = at(-0.55, BED + 0.1);
  tag(tilt(boxMesh(1.1, 0.72, 0.72, M.motor), -2.35, -0.55, BED + 0.1), 'cn-servo', []); tag(tilt(boxMesh(0.16, 0.86, 0.86, M.bright), -2.98, -0.55, BED + 0.1), 'cn-servo', []);
  tag(tilt(boxMesh(0.4, 0.74, 0.74, M.black), -1.6, -0.55, BED + 0.1), 'cn-servo', []); rod(0.14, 0.7, M.bright, -3.35, sy, sz, 'x', 18);
  A['cn-servo'] = V(-2.3, sy + 0.1, sz + 0.5);
  // saddle travels along the bar; the cross slide carries the turret
  const REACH = 1.62; // turret centre to tool tip
  const saddle = mover(THREE, scene, [tilt(boxMesh(1.9, 0.34, 3.3, M.steel), 1.25, 1.35, BED + 0.1)]);
  const [ty, tz] = at(REACH, 0);
  const body = [
    tilt(boxMesh(1.7, 0.4, 2.0, cast), 1.3, REACH, BED + 0.5), tilt(boxMesh(1.3, 1.7, 1.5, M.white), 1.2, REACH, -0.35), tilt(boxMesh(1.32, 0.2, 1.52, M.blue), 1.2, REACH, 0.3),
    rod(0.6, 0.3, M.steel, 0.45, ty, tz, 'x', 36),
  ];
  const slide = mover(THREE, scene, body);
  // eight stations: turning tools and parting blades in turn. Tool 0 points at the bar.
  const gold = std('#e0a92e', { metalness: 0.6, roughness: 0.3 });
  const tools = row(8, (i) => {
    const a = i * Math.PI / 4; const dir = [-Math.sin(T) * Math.cos(a) + Math.cos(T) * Math.sin(a), Math.cos(T) * Math.cos(a) + Math.sin(T) * Math.sin(a)];
    const arm = (w, len, d, m, r, x = 0) => { const o = put(boxMesh(w, len, d, m), x, ty + dir[0] * r, tz + dir[1] * r); o.rotation.x = Math.atan2(dir[1], dir[0]); return o; };
    return i % 2 ? [arm(0.42, 0.34, 0.46, dark, 1.08), arm(0.09, 0.72, 0.22, M.bright, 1.26), arm(0.12, 0.1, 0.2, gold, 1.57)]
      : [arm(0.46, 0.4, 0.5, dark, 1.08), arm(0.24, 0.42, 0.26, M.steel, 1.36, 0.08), arm(0.16, 0.14, 0.2, gold, 1.55, 0.05)];
  }).flat();
  const turret = mover(THREE, scene, [
    rod(1.0, 0.56, std('#5d6670', { metalness: 0.55, roughness: 0.32 }), 0, ty, tz, 'x', 8), rod(0.5, 0.62, M.bright, 0, ty, tz, 'x', 36), rod(0.18, 0.7, M.black, 0, ty, tz, 'x', 20), ...tools,
  ], [0, ty, tz]);
  // coolant from the turret to the cut
  const water = std('#8fd0ff', { transparent: true, opacity: 0.55, roughness: 0.1, emissive: '#5ab4f5', emissiveIntensity: 0.35 });
  const jet = (dx) => { const p = [at(0.95, 0.5), at(0.45, 0.42), at(0.02, 0.05)]; return tube([V(0.3 + dx, ...p[0]), V(0.18 + dx / 2, ...p[1]), V(dx / 4, ...p[2])], 0.035, water, 14); };
  const coolant = mover(THREE, scene, [jet(-0.14), jet(0.14)]);
  coolant.traverse((o) => { if (o.isMesh) o.castShadow = false; });

  // Schmersal position switches at the ends of the bed, inductive switch at the chuck
  [WL + 0.75, WR - 0.65].forEach((x, k) => {
    tag(box(0.42, 0.72, 0.42, M.yellow, x, 3.55, 2.0), 'cn-limit', []); tag(box(0.42, 0.2, 0.42, dark, x, 3.98, 2.0), 'cn-limit', []);
    const l = box(0.08, 0.5, 0.08, M.bright, x + (k ? -0.18 : 0.18), 4.25, 2.1); l.rotation.z = k ? 0.5 : -0.5; tag(l, 'cn-limit', []);
  });
  A['cn-limit'] = V(WL + 0.75, 3.55, 2.3);
  box(0.9, 0.16, 0.4, dark, -8.0, 6.95, AZ + 0.9); box(0.16, 0.7, 0.4, dark, -7.6, 6.75, AZ + 0.9);
  tag(rod(0.15, 0.95, M.bright, -7.95, 6.6, AZ + 0.9, 'x'), 'cn-prox', []); tag(rod(0.155, 0.16, M.blue, -7.42, 6.6, AZ + 0.9, 'x'), 'cn-prox', []);
  A['cn-prox'] = V(-7.8, 6.65, AZ + 1.15);

  // ── operator console: screen, keys, emergency stop, handwheel ──
  const ox = 0.95; const OZ = FZ + 0.25;
  tag(box(1.85, 3.5, 0.5, M.motor, ox, 6.2, OZ), 'cn-hmi', []);
  const scr = canvas(512, 400, (q) => {
    q.fillStyle = '#0d1b2e'; q.fillRect(0, 0, 512, 400); q.fillStyle = '#1e5faa'; q.fillRect(0, 0, 512, 54);
    q.fillStyle = '#ffffff'; q.font = 'bold 30px sans-serif'; q.fillText('AUTO', 18, 38); q.textAlign = 'right'; q.fillText('SHAFT 24', 494, 38);
    [['X', '48.000'], ['Z', '-35.250']].forEach(([k, v], i) => { q.textAlign = 'left'; q.fillStyle = '#7fb6f0'; q.font = 'bold 62px monospace'; q.fillText(k, 24, 134 + i * 82); q.textAlign = 'right'; q.fillStyle = '#ffffff'; q.fillText(v, 494, 134 + i * 82); });
    q.font = 'bold 32px monospace'; q.textAlign = 'left'; q.fillStyle = '#4ade80'; q.fillText('S 2400 rpm', 24, 286); q.fillText('F 0.20', 330, 286);
    q.fillStyle = '#24405f'; row(5, (i) => q.fillRect(16 + i * 98, 326, 88, 54));
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.25), std('#ffffff', { map: scr, emissiveMap: scr, emissive: '#ffffff', emissiveIntensity: 0.4, roughness: 0.25 }));
  face.position.set(ox, 7.1, OZ + 0.262); scene.add(face);
  const keyT = canvas(256, 192, (q) => { q.fillStyle = '#2b323a'; q.fillRect(0, 0, 256, 192); row(24, (i) => { q.fillStyle = i === 23 ? '#1f9d4d' : i === 17 ? '#c5342c' : i % 6 > 3 ? '#6d7883' : '#dfe4e8'; q.fillRect(8 + (i % 6) * 41, 8 + Math.floor(i / 6) * 46, 34, 38); }); });
  const keys = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.05), std('#ffffff', { map: keyT, roughness: 0.5 })); keys.position.set(ox, 5.82, OZ + 0.262); scene.add(keys);
  A['cn-hmi'] = V(ox - 0.35, 5.95, OZ + 0.35);
  A['cn-estop'] = estop(ox - 0.5, 4.85, OZ + 0.2, 'cn-estop', 0.95); A['cn-estop'].y -= 0.42; // marker below, so the red button shows
  tag(box(0.62, 1.15, 0.34, M.yellow, ox + 0.6, 4.1, OZ + 0.2), 'cn-enable', []); tag(put(cyl(0.24, 0.12, M.black), ox + 0.6, 4.3, OZ + 0.42), 'cn-enable', []); tag(put(cyl(0.05, 0.16, M.bright), ox + 0.72, 4.42, OZ + 0.5), 'cn-enable', []);
  tag(box(0.12, 0.7, 0.3, M.black, ox + 0.96, 4.1, OZ + 0.2), 'cn-enable', []);
  tube([V(ox + 0.6, 3.55, OZ + 0.2), V(ox + 0.5, 2.7, OZ + 0.35), V(ox + 0.1, 2.5, OZ + 0.3), V(ox, 3.4, OZ + 0.05)], 0.05, M.black, 24);
  A['cn-enable'] = V(ox + 0.6, 4.0, OZ + 0.5);

  // Schmersal foot switch: opens and closes the chuck
  const fx = -3.2; const fz = 5.6;
  tag(box(1.3, 0.16, 1.7, dark, fx, 0.08, fz), 'cn-foot', []); tag(box(1.3, 0.14, 1.4, M.yellow, fx, 0.98, fz - 0.2), 'cn-foot', []);
  [-1, 1].forEach((s) => tag(box(0.12, 0.9, 1.5, M.yellow, fx + s * 0.6, 0.55, fz - 0.1), 'cn-foot', []));
  const pd = box(0.95, 0.14, 1.2, M.black, fx, 0.42, fz + 0.05); pd.rotation.x = 0.22; tag(pd, 'cn-foot', []);
  tube([V(fx, 0.12, fz - 0.8), V(fx + 0.2, 0.07, fz - 1.7), V(fx, 0.07, FZ)], 0.07, M.black);
  A['cn-foot'] = V(fx, 0.7, fz + 0.75);
  // Schmersal two-hand control: both hands outside while the door closes
  const hx = 0.6; const hz = 6.5; const hy = 2.6;
  twoHand(hx, hz, hy, 'cn-twohand', 'cn-estop');
  tube([V(hx, 0.12, hz - 0.7), V(hx + 0.2, 0.07, hz - 1.8), V(hx, 0.07, FZ)], 0.07, M.black);
  A['cn-twohand'] = V(hx - 0.75, hy + 0.05, hz + 0.6);
  // finished parts, out on the tray in front
  box(2.6, 0.12, 1.4, M.steel, -7.0, 1.5, FZ + 0.7); [[-7.0, FZ + 1.38, 2.6, 0.1], [-8.28, FZ + 0.7, 0.1, 1.4], [-5.72, FZ + 0.7, 0.1, 1.4]].forEach(([x, z, w, d]) => box(w, 0.4, d, M.steel, x, 1.7, z)); box(2.3, 1.0, 0.06, M.black, -7.0, 2.1, FZ + 0.01);
  [[-7.55, 0.3], [-6.45, 0.3], [-7.05, 0.85]].forEach(([x, dz]) => [[0.3, -0.36, 0.2], [0.28, -0.07, 0.145], [0.28, 0.21, 0.1]].forEach(([len, off, r]) => rod(r, len, fresh, x + off, 1.56 + r, FZ + dz, 'x', 24)));

  // ── chip conveyor and bin ──
  const cx0 = R - 0.1; const cx1 = 4.7; const ang = Math.atan2(3.2, cx1 - cx0); const clen = Math.hypot(3.2, cx1 - cx0);
  const chute = box(clen, 0.8, 1.7, cast, (cx0 + cx1) / 2, 2.75, -1.2); chute.rotation.z = ang;
  const strip = box(clen, 0.1, 1.74, M.blue, (cx0 + cx1) / 2 - 0.3, 3.0, -1.2); strip.rotation.z = ang;
  box(1.1, 1.2, 1.9, cast, 5.0, 4.4, -1.2); box(0.16, 3.8, 0.16, dark, 4.55, 1.9, -0.4); box(0.16, 3.8, 0.16, dark, 4.55, 1.9, -2.0);
  rod(0.34, 0.8, M.blue, 5.0, 4.5, 0.15, 'z', 28);
  box(2.0, 0.12, 2.3, M.blue, 5.4, 0.3, -1.2); [[5.4, -0.05, 2.0, 0.1], [5.4, -2.35, 2.0, 0.1], [4.4, -1.2, 0.1, 2.3], [6.4, -1.2, 0.1, 2.3]].forEach(([x, z, w, d]) => box(w, 1.5, d, M.blue, x, 1.0, z));
  const chipM = std('#dfe5ea', { metalness: 0.7, roughness: 0.3 }); const curl = new THREE.TorusGeometry(0.13, 0.035, 5, 10, 4.6);
  const chips = many(THREE, scene, curl, chipM, 74); const N = 14;
  row(60, (i) => { const a = i * 2.4; const r = Math.sqrt(i / 60) * 0.85; return chips.set(N + i, 5.4 + Math.cos(a) * r, 1.62 - r * 0.42 + (i % 3) * 0.06, -1.2 + Math.sin(a) * r * 1.1, 1, a * 1.7); });
  let clock = 0;
  const fall = (dt) => { clock += dt; for (let i = 0; i < N; i++) { const t = (clock * 0.8 + i / N) % 1; chips.set(i, 5.35 + Math.sin(i * 9.1) * 0.25 + t * 0.1, 3.8 - 2.3 * t * t, -1.2 + Math.sin(i * 5.3) * 0.6, 1, i + t * 5); } };
  fall(0);

  const cab = openCabinet(THREE, h, {
    x: 9.6, z: 1.4, w: 4.8, ht: 9.0, d: 1.8, prefix: 'cn', doorSide: 'R', scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 66], id: 'cn-plc' }, { t: 'mccb', r: [200, 8, 60, 78], id: 'cn-switchgear' },
      ...row(2, (i) => ({ t: 'servoamp', r: [8 + i * 40, 108, 36, 150], id: 'cn-amp' })),
      { t: 'vfd', r: [96, 108, 80, 150], id: 'cn-spindle' },
      ...row(4, (i) => ({ t: 'srb', r: [194 + i * 23, 108, 21, 66], id: 'cn-safe' })),
      ...row(5, (i) => ({ t: 'mcb', r: [194 + i * 18, 204, 16, 52], id: 'cn-switchgear' })),
      ...row(4, (i) => ({ t: 'contactor', r: [8 + i * 45, 282, 40, 52], id: 'cn-switchgear' })), ...row(4, (i) => ({ t: 'olr', r: [8 + i * 45, 338, 40, 28], id: 'cn-switchgear' })),
      { t: 'dinmeter', r: [206, 284, 66, 74], id: 'cn-meter' },
    ],
  });
  tube([V(7.2, 0.12, 0.6), V(5, 0.12, 0.9), V(R, 0.12, 0.6)], 0.12, M.steel, 10);

  // One part: turn two diameters, index the turret, part it off, feed the bar, start the next.
  // z and r are the tool tip, along and out from the bar; cut1 and cut2 are where raw bar still begins.
  // Tools repeat every second station, so a = 2 looks the same as a = 0.
  const run = timeline({ z: S2, r: 0.36, a: 0, cut1: S2, cut2: END, drop: 0, feed: 1, cool: 1 }, [
    [1.7, { z: S1, cut1: S1 }], [0.3, { r: 0.66 }], [0.7, { z: END + 0.2 }], [0.3, { r: 0.24 }],
    [1.9, { z: S2, cut2: S2 }], [0.3, { r: 0.66, cool: 0 }], [0.7, { r: 1.35, z: -3.7 }], [0.6, { a: 1 }],
    [0.9, { z: CUT }], [0.4, { r: 0.55, cool: 1 }], [1.6, { r: 0 }], [0.5, { drop: 1 }],
    [0.001, { drop: 0, feed: 0, cut1: END, cut2: END }], [0.4, { r: 0.9, cool: 0 }], [0.7, { r: 1.35, z: -3.7 }],
    [0.6, { a: 2 }], [0.9, { feed: 1 }], [0.6, { r: 0.36, z: END + 0.2 }], [0.2, { cool: 1 }], [1.5, { z: S2, cut1: S2 }], [0.001, { a: 0 }],
  ]);
  const LEN = END - CUT;
  const apply = (s, dt) => {
    const y = -3.6 * s.drop; const back = -LEN * (1 - s.feed);
    part.position.set(back, y, 0);
    [[raw1, S1, s.cut1], [raw2, S2, s.cut2]].forEach(([g, x, c]) => { const k = (c - x) / (END - x); g.visible = k > 0.004; g.scale.x = Math.max(0.004, k); g.position.set(x + back, y, 0); });
    const du = Math.sin(T) * s.r; const dz = -Math.cos(T) * s.r;
    saddle.position.x = s.z;
    slide.position.set(s.z, du, dz); turret.position.set(s.z, ty + du, tz + dz); turret.rotation.x = s.a * Math.PI / 4;
    coolant.position.set(s.z, du, dz); coolant.visible = s.cool > 0.5;
    chuck.rotation.x += dt * 8; pBig.rotation.x += dt * 8; pSmall.rotation.x += dt * 13.6;
    if (dt) fall(dt);
  };
  apply(run.state(0), 0);
  return { ...A, ...cab.A, motion: { ...run, apply, movers: [part, raw1, raw2, saddle, slide, turret, coolant, chuck, pBig, pSmall, chips.group] } };
}
