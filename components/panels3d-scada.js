// SCADA station for the Panel Builders page: three nVent Hoffman floor-standing enclosures
// after the real products. Left to right: double-door cabinet (MCD), industrial computer
// enclosure (MCM) and one-piece desk console (MPG). 1 unit = 0.25 m, floor at y = 0, operator side +z.
import { openCabinet, enclosureDoor } from './machines3d';
import { kit, row } from './machines3d-more';

const GREY = '#d6dad8'; // RAL 7035 light grey
const BAND = '#4d5358'; // RAL 7015 slate grey

// the running plant picture on the monitor; p goes 0 → 1 once per cycle and joins up
function plantScreen(THREE) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 600; const q = c.getContext('2d');
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  let last = -1; const TAU = Math.PI * 2;
  const text = (s, x, y, f, col, al = 'left') => { q.font = f; q.fillStyle = col; q.textAlign = al; q.fillText(s, x, y); };
  const pipe = (pts, on, p) => {
    q.lineJoin = 'round'; q.setLineDash([]); q.strokeStyle = '#2c4a68'; q.lineWidth = 16; q.beginPath(); pts.forEach(([x, y], i) => q[i ? 'lineTo' : 'moveTo'](x, y)); q.stroke();
    if (!on) return; q.strokeStyle = '#5cc8ff'; q.lineWidth = 6; q.setLineDash([16, 14]); q.lineDashOffset = -p * 30 * 24; q.stroke(); q.setLineDash([]);
  };
  const pump = (x, y, on, name, p) => {
    q.fillStyle = on ? '#22a052' : '#5b6b7c'; q.beginPath(); q.arc(x, y, 34, 0, TAU); q.fill();
    q.save(); q.translate(x, y); q.rotate(on ? p * TAU * 8 : 0.4); q.fillStyle = '#ffffff'; row(3, (i) => { q.rotate(TAU / 3); q.beginPath(); q.ellipse(0, -14, 7, 14, 0, 0, TAU); q.fill(); }); q.restore();
    text(name, x, y + 66, '600 24px sans-serif', '#c9d6e4', 'center');
  };
  const tank = (x, y, w, h, k, name) => {
    q.fillStyle = '#12283f'; q.beginPath(); q.roundRect(x, y, w, h, 14); q.fill();
    q.save(); q.clip(); q.fillStyle = '#2f8fe0'; q.fillRect(x, y + h * (1 - k), w, h * k); q.restore();
    q.strokeStyle = '#9fb3c8'; q.lineWidth = 5; q.stroke();
    text(`${Math.round(k * 100)} %`, x + w / 2, y + h / 2 + 12, '700 38px sans-serif', '#ffffff', 'center'); text(name, x + w / 2, y - 16, '600 24px sans-serif', '#c9d6e4', 'center');
  };
  return { map, show: (p) => {
    const f = Math.round(p * 180); if (f === last) return; last = f; // about ten pictures a second
    const wave = (a, o = 0) => Math.sin((p + o) * TAU) * a;
    q.fillStyle = '#0c1f33'; q.fillRect(0, 0, 1024, 600); q.fillStyle = '#1a5fb4'; q.fillRect(0, 0, 1024, 64);
    text('Plant overview', 28, 44, '700 32px sans-serif', '#ffffff'); q.fillStyle = '#4ade80'; q.beginPath(); q.arc(826, 32, 10, 0, TAU); q.fill(); text('All normal', 850, 42, '600 26px sans-serif', '#ffffff');
    const two = p > 0.3 && p < 0.72; // the second pump helps while demand is high
    pipe([[180, 330], [180, 390], [300, 390]], true, p); pipe([[300, 390], [440, 390], [440, 210], [520, 210]], true, p); pipe([[240, 300], [300, 260], [440, 260]], two, p);
    pipe([[640, 330], [640, 390], [700, 390]], true, p);
    tank(110, 130, 140, 200, 0.68 + wave(0.1, 0.5), 'Raw water'); tank(520, 130, 150, 200, 0.62 + wave(0.14), 'Storage');
    pump(300, 390, true, 'Pump 1', p); pump(330, 252, two, 'Pump 2', p);
    [['Flow', `${(86 + wave(9, 0.2)).toFixed(0)} m³/h`], ['Pressure', `${(4.2 + wave(0.3, 0.1)).toFixed(1)} bar`], ['Power', `${(two ? 118 : 74) + Math.round(wave(4))} kW`]].forEach(([k, v], i) => { q.fillStyle = '#12283f'; q.beginPath(); q.roundRect(752, 92 + i * 118, 244, 102, 12); q.fill(); text(k, 772, 128 + i * 118, '500 24px sans-serif', '#9fb3c8'); text(v, 772, 172 + i * 118, '700 38px sans-serif', '#ffffff'); });
    q.fillStyle = '#12283f'; q.fillRect(28, 482, 968, 96); // trend
    [['#5cc8ff', 26, 0], ['#4ade80', 14, 0.35]].forEach(([col, a, o]) => { q.strokeStyle = col; q.lineWidth = 5; q.beginPath(); for (let x = 0; x <= 968; x += 11) { const y = 530 + Math.sin((x / 484 + p * 2 + o) * TAU) * a; q[x ? 'lineTo' : 'moveTo'](28 + x, y); } q.stroke(); });
    map.needsUpdate = true;
  } };
}

export function buildScada(THREE, h) {
  const { std, tag, V, put, cyl, box, boxMesh, rod, tube, canvas, M, lit, scene, studio } = kit(THREE, h);
  const A = {};
  const skin = std(GREY, { roughness: 0.55 }); const band = std(BAND, { roughness: 0.6 });
  const holes = canvas(64, 512, (q) => { q.fillStyle = '#dfe3e1'; q.fillRect(0, 0, 64, 512); q.fillStyle = '#5a6168'; row(16, (i) => { q.fillRect(14, 8 + i * 32, 12, 14); q.beginPath(); q.arc(44, 15 + i * 32, 6, 0, 7); q.fill(); }); });
  holes.wrapT = THREE.RepeatWrapping; holes.repeat.set(1, 3); const holed = std('#ffffff', { map: holes, roughness: 0.5 });
  const handle = (x, y, z, id) => { tag(box(0.17, 0.95, 0.09, M.black, x, y, z + 0.04), id, []); tag(box(0.13, 0.62, 0.12, M.dark, x, y - 0.08, z + 0.12), id, []); tag(put(cyl(0.045, 0.06, M.bright), x, y + 0.34, z + 0.1), id, []); };

  // ── double-door cabinet, both doors open ──
  const cx = -6; const W = 4.8; const HT = 8; const D = 2; const y0 = 0.4; const zf = D / 2;
  const cab = openCabinet(THREE, h, {
    x: cx, z: 0, w: W, ht: HT, d: D, y0, color: GREY, prefix: 'd', doorSide: 'L', noDoor: true, noFan: true, scaleZ: 0.7,
    parts: [
      { t: 'iqr', r: [8, 10, 173, 66], id: 'd-plc' }, { t: 'mccb', r: [206, 8, 54, 72], id: 'd-power' },
      { t: 'rio', r: [8, 108, 150, 50], id: 'd-io' }, ...row(6, (i) => ({ t: 'mcb', r: [178 + i * 18, 106, 16, 54], id: 'd-power' })),
      { t: 'rio', r: [8, 192, 150, 50], id: 'd-io' }, ...row(6, (i) => ({ t: 'glassrelay', r: [178 + i * 18, 190, 15, 54], id: 'd-acc' })),
    ],
  });
  Object.assign(A, cab.A);
  // frame profiles with their 25 mm hole pattern, and the lip around the opening
  [-1, 1].forEach((s) => tag(box(0.2, HT - 0.1, 0.12, holed, cx + s * (W / 2 - 0.14), y0 + HT / 2, zf - 0.08), 'd-encl', []));
  [0.12, HT - 0.12].forEach((y) => tag(box(W - 0.1, 0.16, 0.12, skin, cx, y0 + y, zf - 0.08), 'd-encl', []));
  [-1, 1].forEach((s) => [-0.6, 0.6].forEach((z) => rod(0.07, 0.12, M.bright, cx + s * (W / 2 - 0.2), y0 + HT + 0.05, z)));
  const DW = W / 2 - 0.02; const door = (side, open) => enclosureDoor(THREE, h, { x: cx + (side === 'R' ? 1 : -1) * W / 2, y: y0 + HT / 2, z: zf + 0.05, w: DW, ht: HT - 0.08, side, open, skin, id: 'd-encl' });
  door('L', 1.75); const wide = door('R', 2.75); // left door steep, right door folded well back
  A['d-encl'] = wide.at;
  // filter fan low on the right door, seen from inside
  const fan = (m, x, y, z) => { wide.on(m, x, y, z); tag(m, 'd-fan', []); return m; };
  fan(boxMesh(1.15, 1.15, 0.3, std('#e3e7eb', { roughness: 0.45 })), DW / 2, -2.6, -0.2); fan(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 40), M.steel), DW / 2, -2.6, -0.37); fan(cyl(0.17, 0.08, M.dark), DW / 2, -2.6, -0.38);
  row(5, (i) => { fan(boxMesh(0.14, 0.27, 0.03, M.dark), DW / 2 + Math.sin(i * 1.2566) * 0.27, -2.6 + Math.cos(i * 1.2566) * 0.27, -0.37).rotation.z = i * 1.2566; });
  A['d-fan'] = wide.local(DW / 2, -2.6, -0.5);

  // ── industrial computer enclosure: monitor behind glass, keyboard flap, lower door ──
  const mx = 1.0; const mw = 2.5; const md = 2.4; const mf = md / 2; const mt = 7.6;
  tag(box(mw - 0.04, 0.4, md - 0.1, std('#2b3035', { roughness: 0.7 }), mx, 0.2, 0), 'd-mcm', []);
  const T7 = (m, w, hh, d, x, y, z) => tag(box(w, hh, d, m, x, y, z), 'd-mcm', []);
  [-1, 1].forEach((s) => T7(skin, 0.07, mt - 0.4, md, mx + s * (mw / 2 - 0.035), (mt + 0.4) / 2, 0)); T7(skin, mw, 0.07, md, mx, mt, 0); T7(skin, mw - 0.1, mt - 0.4, 0.07, mx, (mt + 0.4) / 2, -mf + 0.04);
  [-1, 1].forEach((s) => [-0.9, 0.9].forEach((z) => rod(0.06, 0.1, M.bright, mx + s * 1.05, mt + 0.08, z)));
  // lower door and dark keyboard band
  T7(skin, mw - 0.03, 3.05, 0.1, mx, 1.96, mf + 0.03); handle(mx - mw / 2 + 0.22, 2.35, mf + 0.08, 'd-mcm');
  T7(band, 0.16, 0.98, 0.12, mx - mw / 2 + 0.09, 4.0, mf + 0.03); T7(band, 0.16, 0.98, 0.12, mx + mw / 2 - 0.09, 4.0, mf + 0.03); T7(band, mw - 0.3, 0.12, 0.12, mx, 4.43, mf + 0.03); T7(M.black, mw - 0.3, 0.9, 0.05, mx, 3.98, mf - 0.7); T7(band, mw - 0.3, 0.06, 0.75, mx, 3.55, mf - 0.33);
  // the flap opened down, keyboard and mouse on it
  const flap = new THREE.Group(); flap.position.set(mx, 3.6, mf + 0.06); flap.rotation.x = 0.2; scene.add(flap);
  const onFlap = (m, x, y, z, id) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; flap.add(m); tag(m, id, []); return m; };
  onFlap(boxMesh(mw - 0.36, 0.07, 1.0, skin), 0, 0, 0.48, 'd-mcm'); onFlap(boxMesh(0.95, 0.05, 0.72, band), mw / 2 + 0.18, 0.0, 0.5, 'd-mcm');
  const keyT = canvas(512, 200, (q) => { q.fillStyle = '#2f353b'; q.fillRect(0, 0, 512, 200); q.fillStyle = '#e9ecef'; row(4, (r) => row(15, (i) => q.fillRect(10 + i * 33, 10 + r * 37, 28, 31))); [[10, 92], [108, 226], [340, 60], [406, 92]].forEach(([x, w]) => q.fillRect(x, 158, w, 31)); });
  onFlap(boxMesh(1.85, 0.08, 0.68, M.dark), -0.08, 0.075, 0.46, 'd-mcm'); const kt = onFlap(new THREE.Mesh(new THREE.PlaneGeometry(1.78, 0.62), std('#ffffff', { map: keyT, roughness: 0.6 })), -0.08, 0.122, 0.46, 'd-mcm'); kt.rotation.x = -Math.PI / 2; kt.castShadow = false;
  const mouse = onFlap(new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), M.white), mw / 2 + 0.24, 0.06, 0.48, 'd-mcm'); mouse.scale.set(0.8, 0.55, 1.25);
  A['d-mcm'] = V(mx + 0.35, 1.9, mf + 0.12);
  // glazed top door, monitor standing just behind the glass
  const ty = 6.04; const th = 2.98; const zd = mf + 0.03;
  [[mw - 0.03, 0.3, 0, th / 2 - 0.15], [mw - 0.03, 0.3, 0, -th / 2 + 0.15], [0.3, th, mw / 2 - 0.165, 0], [0.3, th, -mw / 2 + 0.165, 0]].forEach(([w, hh, x, y]) => T7(skin, w, hh, 0.1, mx + x, ty + y, zd));
  const win = box(mw - 0.6, th - 0.56, 0.03, M.clear, mx, ty, zd); win.castShadow = false;
  [1, -1].forEach((k) => tag(put(cyl(0.06, 0.05, M.black), mx - mw / 2 + 0.15, ty + k * 0.9, zd + 0.06), 'd-mcm', []));
  tag(box(1.86, 1.5, 0.14, M.black, mx, ty + 0.12, mf - 0.26), 'd-scada', []); tag(box(0.3, 0.6, 0.12, M.black, mx, ty - 0.85, mf - 0.36), 'd-scada', []); tag(box(0.9, 0.05, 0.5, M.black, mx, ty - 1.15, mf - 0.36), 'd-scada', []);
  const view = plantScreen(THREE);
  const mon = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 1.03 * 1.36), std('#ffffff', { map: view.map, emissiveMap: view.map, emissive: '#ffffff', emissiveIntensity: 0.6, roughness: 0.3 })); mon.position.set(mx, ty + 0.12, mf - 0.185); scene.add(mon); tag(mon, 'd-scada', []);
  A['d-scada'] = V(mx, ty - 0.93, mf + 0.1);

  // ── one-piece console: sloped desk, double doors ──
  const px = 5.9; const pw = 4.8;
  const side = new THREE.Shape(); [[0.02, 0.17], [1.42, 0.17], [1.42, 2.76], [1.92, 3.16], [1.98, 3.42], [0, 3.86]].forEach(([z, y], i) => side[i ? 'lineTo' : 'moveTo'](z, y));
  const Z0 = -0.9; // back of the console
  const body = put(new THREE.Mesh(new THREE.ExtrudeGeometry(side, { depth: pw - 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), skin), px + pw / 2 - 0.02, 0, Z0); tag(body, 'd-console', []);
  body.rotation.y = -Math.PI / 2;
  tag(box(pw - 0.1, 0.18, 1.3, skin, px, 0.09, Z0 + 0.7), 'd-console', []);
  [-1, 1].forEach((s) => tag(box(pw / 2 - 0.05, 2.42, 0.07, skin, px + s * (pw / 4), 1.5, Z0 + 1.49), 'd-console', []));
  const cam = (x, y, z) => { tag(put(cyl(0.075, 0.03, M.bright, 20), x, y, z), 'd-console', []); tag(put(cyl(0.04, 0.035, M.black, 16), x, y, z + 0.005), 'd-console', []); };
  [2.45, 0.55].forEach((y) => cam(px + 0.2, y, Z0 + 1.54)); 
  // sloped lid: u across, v from the front edge up towards the back
  const TH = Math.atan2(0.44, 1.98); const C = Math.cos(TH); const Sn = Math.sin(TH);
  const desk = new THREE.Group(); desk.position.set(px, 3.44, Z0 + 1.99); desk.rotation.x = TH; scene.add(desk);
  const onDesk = (m, u, v, up, id) => { m.position.set(u, up, -v); m.castShadow = m.receiveShadow = true; desk.add(m); tag(m, id, []); return m; };
  const LID = 0.12; const desktop = (u, v, up = 0) => V(px + u, 3.44 + (LID + up) * C + v * Sn, Z0 + 1.99 - v * C + (LID + up) * Sn);
  onDesk(boxMesh(pw + 0.02, 0.1, 2.05, skin), 0, 1.0, 0.07, 'd-console'); onDesk(boxMesh(pw + 0.02, 0.16, 0.05, skin), 0, -0.02, 0.0, 'd-console'); [-1.1, 1.1].forEach((u) => onDesk(boxMesh(0.26, 0.1, 0.06, M.black), u, -0.035, 0.0, 'd-console'));
  A['d-console'] = V(px - 1.2, 1.5, Z0 + 1.6);
  // Mitsubishi GOT set into the desk
  onDesk(boxMesh(1.75, 0.09, 1.3, M.motor), -1.25, 0.98, LID + 0.045, 'd-hmi');
  const got = onDesk(new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.08), (() => { const t = studio.screenTexture('Pump house', ['4.2 bar', '86 m³/h', 'Auto']); return std('#ffffff', { map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.45, roughness: 0.25 }); })()), -1.25, 0.98, LID + 0.095, 'd-hmi'); got.rotation.x = -Math.PI / 2; got.castShadow = false;
  A['d-hmi'] = desktop(-2.0, 0.42, 0.12);
  // lamps, push buttons, selectors (ABB) and the emergency stop (Schmersal)
  const cylU = (r, len, m, seg = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m);
  const knob = (u, v, m, r = 0.115, len = 0.13) => { onDesk(cylU(r + 0.035, 0.05, M.bright), u, v, LID + 0.025, 'd-pilot'); onDesk(cylU(r, len, m), u, v, LID + len / 2 + 0.03, 'd-pilot'); };
  ['#22c55e', '#22c55e', '#f59e0b', '#ef4444'].forEach((c, i) => knob(0.15 + i * 0.44, 1.5, i < 2 ? lit(c, 0.9) : std(c, { roughness: 0.35 })));
  row(4, (i) => knob(0.15 + i * 0.44, 1.05, i % 2 ? M.red : M.green, 0.115, 0.1));
  row(4, (i) => { const u = 0.15 + i * 0.44; knob(u, 0.6, M.black, 0.115, 0.07); const b = onDesk(boxMesh(0.07, 0.1, 0.24, M.dark), u, 0.6, LID + 0.13, 'd-pilot'); b.rotation.y = 0.6; });
  const plateT = canvas(512, 128, (q) => { q.fillStyle = '#eef0f1'; q.fillRect(0, 0, 512, 128); q.fillStyle = '#23282e'; q.font = '600 38px sans-serif'; q.textAlign = 'center'; ['P1', 'P2', 'P3', 'P4'].forEach((s, i) => q.fillText(s, 64 + i * 128, 78)); });
  const strip = onDesk(new THREE.Mesh(new THREE.PlaneGeometry(1.76, 0.24), std('#ffffff', { map: plateT, roughness: 0.6 })), 0.81, 1.78, LID + 0.006); strip.rotation.x = -Math.PI / 2; strip.castShadow = false;
  A['d-pilot'] = desktop(0.81, 0.32, 0.05);
  onDesk(cylU(0.29, 0.03, M.yellow, 40), 2.02, 0.95, LID + 0.015, 'd-estop'); onDesk(cylU(0.13, 0.2, M.dark), 2.02, 0.95, LID + 0.1, 'd-estop'); onDesk(cylU(0.22, 0.13, M.red, 36), 2.02, 0.95, LID + 0.24, 'd-estop');
  A['d-estop'] = desktop(2.02, 0.5, 0.05);

  // network cables between the three, low along the back
  const net = std('#1e6fd0', { roughness: 0.5 });
  tube([V(cx + 1.6, 0.05, -0.6), V(-2.6, 0.05, -0.7), V(-0.6, 0.05, -0.5), V(mx, 0.05, -0.4)], 0.05, net); tube([V(mx + 1.0, 0.05, -0.4), V(2.9, 0.05, -0.6), V(px - 2.0, 0.05, -0.3)], 0.05, net);

  view.show(0);
  return { ...A, motion: { period: 18, movers: [], lightOnly: true, state: (t) => ({ p: t / 18 }), apply: (s) => view.show(s.p) } };
}
