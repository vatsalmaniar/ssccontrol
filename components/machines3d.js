// 3D machines for the Machine Builders page. Each builder adds a simplified,
// real-proportioned machine to the scene, tags the meshes of every callout part
// (so hover/tap highlights them) and returns a 3D anchor point per callout.
// Units: roughly 1 unit = 0.25 m; floor at y = 0; the operator side faces +z.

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
  at(boxMesh(0.7, 3.8, 3.6, steel), -4.6, 4.7, 0);
  at(boxMesh(0.8, 4.2, 4.0, dark), -1.2, 4.7, 0);
  [[1.5, 1.5], [1.5, -1.5], [-1.5, 1.5], [-1.5, -1.5]].forEach(([dy, dz]) => {
    const bar = at(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7.4, 20), chrome), -4.9, 4.7 + dy, dz);
    bar.rotation.z = Math.PI / 2;
  });
  for (let i = 0; i < 2; i++) at(boxMesh(3.3, 0.35, 0.5, dark), -6.6, 4.1 + i * 1.2, 0); // toggle links
  at(boxMesh(1.1, 2.6, 2.6, std('#7f8b97', { metalness: 0.55, roughness: 0.4 })), -3.6, 4.7, 0); // mould halves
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
  // door, hinged at the right edge, swung open
  const doorG = new THREE.Group(); doorG.position.set(7.4, 1.33, 2.0);
  const door = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.05, 0.08), body);
  door.position.set(-1.5, 0, 0); door.castShadow = true; doorG.add(door);
  doorG.rotation.y = -1.9; scene.add(doorG);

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
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.05), std('#1e5faa', { roughness: 0.25, emissive: '#0d3b78', emissiveIntensity: 0.45 }));
  scr.position.set(0.3, 7.95, 2.985); scene.add(scr);
  tag(hmi, 'm-hmi', [hmiMat]);
  A['m-hmi'] = V(0.3, 7.95, 3.05);

  // ── sensors: Novotechnik linear transducer on the clamp + Schmersal proximity switches ──
  const rodMat = std('#d8dde2', { metalness: 0.8, roughness: 0.25 });
  const rod = at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.2, 12), rodMat), -6.6, 2.9, 2.08);
  rod.rotation.z = Math.PI / 2;
  const slider = at(boxMesh(0.36, 0.28, 0.28, std('#2f363d')), -4.8, 2.9, 2.1);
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
  const matT = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#26282b'; q.fillRect(0, 0, 128, 128); q.fillStyle = '#f5c518'; for (let k = -128; k < 256; k += 32) { q.beginPath(); q.moveTo(k, 0); q.lineTo(k + 16, 0); q.lineTo(k + 16 - 128, 128); q.lineTo(k - 128, 128); q.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.1); return t; })();
  const matMat = std('#2b2d30', { roughness: 0.9 });
  const mat = at(boxMesh(6.4, 0.08, 2.2, matMat), -4.9, 0.04, 3.45);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.1, 0.18), std('#ffffff', { map: matT, roughness: 0.8 }));
  edge.position.set(-4.9, 0.05, 4.6); scene.add(edge);
  tag(mat, 'm-mat', [matMat]);
  A['m-mat'] = V(-4.9, 0.1, 3.6);

  // ── Schmersal safety area scanner on a floor stand, covering the end zone ──
  const scMat = std('#f5c518', { roughness: 0.4 });
  at(boxMesh(0.14, 0.7, 0.14, dark), -10.9, 0.35, 2.6);
  const scan = at(boxMesh(0.6, 0.5, 0.55, scMat), -10.9, 0.95, 2.6);
  at(boxMesh(0.48, 0.18, 0.04, std('#16191c', { roughness: 0.2 })), -10.9, 0.92, 2.89);
  tag(scan, 'm-scanner', [scMat]);
  A['m-scanner'] = V(-10.9, 0.95, 2.95);

  return A;
}

// ── shared: a freestanding enclosure, door open, components on the plate ─────
// Every cabinet also gets the common panel accessories (Connectwell SMPS, relays
// and terminals, Hummel glands, Hicool filter fan) tagged as `${prefix}-acc`.
function openCabinet(THREE, h, o) {
  const { std, add, boxMesh, scene, tag, makeParts } = h;
  const { x, z, w, ht, d = 1.6, color = '#d8d9d4', metal = false, plateW = 300, parts, prefix, doorSide = 'R', y0 = 0.25, scaleZ = 0.45 } = o;
  const V = (a, b, c) => new THREE.Vector3(a, b, c);
  const shell = std(color, metal ? { metalness: 0.75, roughness: 0.28 } : { roughness: 0.5 });
  const put = (m, px, py, pz) => { m.position.set(px, py, pz); add(m); return m; };
  put(boxMesh(w + 0.1, y0, d + 0.1, std('#1d242c', { roughness: 0.8 })), x, y0 / 2, z);
  put(boxMesh(w, ht, 0.06, shell), x, y0 + ht / 2, z - d / 2 + 0.03);
  put(boxMesh(0.06, ht, d, shell), x - w / 2 + 0.03, y0 + ht / 2, z);
  put(boxMesh(0.06, ht, d, shell), x + w / 2 - 0.03, y0 + ht / 2, z);
  put(boxMesh(w, 0.06, d, shell), x, y0 + ht - 0.03, z);
  put(boxMesh(w, 0.06, d, shell), x, y0 + 0.03, z);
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
  // Hummel glands + cables under the cabinet, Hicool filter fan on the side
  const glandMat = std('#9aa5b2', { metalness: 0.45, roughness: 0.35 });
  for (let i = 0; i < 4; i++) {
    const gx = x - w * 0.3 + i * w * 0.2;
    const gl = put(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.16, 6), glandMat), gx, y0 + 0.02, z);
    tag(gl, acc, []);
    const c = put(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, y0 + 0.4, 8), std('#1d2024', { roughness: 0.6 })), gx, 0, z);
    c.castShadow = false;
  }
  const fanMat = std('#e3e7eb', { metalness: 0.25, roughness: 0.4 });
  const sideX = doorSide === 'R' ? x - w / 2 - 0.05 : x + w / 2 + 0.05;
  const fan = put(boxMesh(0.12, 1.1, 1.1, fanMat), sideX, y0 + ht * 0.3, z);
  for (let k = 0; k < 4; k++) put(boxMesh(0.04, 0.08, 0.9, std('#8f9aa8')), sideX + (doorSide === 'R' ? -0.06 : 0.06), y0 + ht * 0.3 - 0.36 + k * 0.24, z);
  tag(fan, acc, [fanMat]);
  // door, hinged on one side, swung open
  const doorG = new THREE.Group();
  const hx = doorSide === 'R' ? x + w / 2 : x - w / 2;
  doorG.position.set(hx, y0 + ht / 2, z + d / 2);
  const door = new THREE.Mesh(new THREE.BoxGeometry(w, ht, 0.06), shell);
  door.position.set(doorSide === 'R' ? -w / 2 : w / 2, 0, 0); door.castShadow = true; doorG.add(door);
  doorG.rotation.y = doorSide === 'R' ? -1.95 : 1.95;
  scene.add(doorG);
  // anchors: centre of each callout's components, on their front face
  const A = {};
  Object.entries(rects).forEach(([id, rs]) => {
    const x0 = Math.min(...rs.map((r) => r[0])), x1 = Math.max(...rs.map((r) => r[0] + r[2]));
    const yA = Math.min(...rs.map((r) => r[1])), yB = Math.max(...rs.map((r) => r[1] + r[3]));
    A[id] = V(X((x0 + x1) / 2), Y((yA + yB) / 2), plateZ + tops[id] + 0.03);
  });
  return { A, plateH, S };
}

// a GOT HMI on a short swing arm, facing the operator (+z)
function hmiOnArm(THREE, h, x, y, z, id) {
  const { std, add, boxMesh, scene, tag } = h;
  const arm = std('#bfc4c9', { metalness: 0.5, roughness: 0.35 });
  const put = (m, px, py, pz) => { m.position.set(px, py, pz); add(m); return m; };
  put(boxMesh(0.14, y - 2.4, 0.14, arm), x, 2.4 + (y - 2.4) / 2, z - 0.6);
  put(boxMesh(0.14, 0.14, 0.7, arm), x, y, z - 0.3);
  const m = std('#262c34', { roughness: 0.45 });
  const body = put(boxMesh(1.7, 1.2, 0.15, m), x, y, z);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.92), std('#1e5faa', { roughness: 0.25, emissive: '#0d3b78', emissiveIntensity: 0.45 }));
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
  const { std, add, boxMesh, cyl, tag } = h;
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
  for (let k = 0; k < 4; k++) put(boxMesh(0.12, 1.6, 1.62, std('#9aa3ad', { metalness: 0.6 })), 2.2 + k * 1.9, 2.4, 0);
  put(boxMesh(6.4, 0.06, 1.4, std('#cfe0f2', { transparent: true, opacity: 0.3, roughness: 0.05 })), 5.0, 3.22, 0);
  const pipe = put(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 12.2, 20), std('#1d2024', { roughness: 0.5 })), 6.6, 3.0, 0);
  pipe.rotation.z = Math.PI / 2;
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
  A['e-hmi'] = hmiOnArm(THREE, h, -2.8, 5.4, 1.9, 'e-hmi');
  // electrical cabinet at the extruder end
  const cab = openCabinet(THREE, h, {
    x: -14.4, z: 0.4, w: 3.6, ht: 6.4, prefix: 'e', doorSide: 'R',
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
  return A;
}

// ── Pharma line: filling → labelling → packaging with a robot; SS cabinet ───
export function buildPharma(THREE, h) {
  const { std, add, boxMesh, cyl, tag } = h;
  const A = {};
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ss = std('#cfd5da', { metalness: 0.75, roughness: 0.28 });
  const pc = std('#cfe0f2', { transparent: true, opacity: 0.22, roughness: 0.05 });
  // conveyor + bottles
  put(boxMesh(22, 0.3, 1.2, ss), 0, 2.6, 0);
  put(boxMesh(22, 0.06, 0.9, std('#2b2f35', { roughness: 0.6 })), 0, 2.78, 0);
  for (let i = -10; i <= 10; i += 2.5) put(boxMesh(0.1, 2.5, 0.1, ss), i, 1.25, 0.45);
  const bottle = std('#f1f4f7', { roughness: 0.2, metalness: 0.05 });
  for (let bx = -10.4; bx <= 10.4; bx += 0.7) { put(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 14), bottle), bx, 3.1, 0); put(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), std('#1e5faa')), bx, 3.44, 0); }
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
  for (let k = 0; k < 4; k++) put(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 10), ss), -8.2 + k * 0.8, 4.3, 0);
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
  const rb = std('#eef0f1', { roughness: 0.35 });
  const rj = std('#3a4048', { roughness: 0.45 });
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.5, 24), rj), 4.4, 2.95, -0.95);
  const base = put(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.8, 24), rb), 4.4, 3.6, -0.95);
  const up = put(boxMesh(0.45, 2.2, 0.45, rb), 4.4, 5.0, -0.95); up.rotation.z = -0.35;
  put(cyl(0.32, 0.5, rj), 4.8, 6.0, -0.95);
  const fore = put(boxMesh(1.9, 0.38, 0.38, rb), 5.6, 6.1, -0.6); fore.rotation.set(0, -0.6, -0.25);
  const wrist = put(boxMesh(0.24, 0.6, 0.24, rj), 6.3, 5.75, -0.1);
  [base, up, fore, wrist].forEach((m, i) => tag(m, 'p-robot', i === 0 ? [rb] : []));
  // vision camera on the robot wrist + photo sensors on the conveyor (Sensopart)
  const camMat = std('#2b3038', { roughness: 0.4 });
  const cam = put(boxMesh(0.42, 0.3, 0.3, camMat), 6.62, 5.95, 0.12);
  const lens = put(cyl(0.09, 0.08, std('#0d2a48', { roughness: 0.1, metalness: 0.5 })), 6.62, 5.95, 0.3);
  const peMat = std('#f2f3f4', { roughness: 0.4 });
  const pe1 = put(boxMesh(0.2, 0.3, 0.16, peMat), 3.6, 3.15, 0.72);
  const pe2 = put(boxMesh(0.2, 0.3, 0.16, peMat), 3.6, 3.15, -0.72);
  [cam, lens].forEach((m, i) => tag(m, 'p-vision', i === 0 ? [camMat] : []));
  [pe1, pe2].forEach((m, i) => tag(m, 'p-vision', i === 0 ? [peMat] : []));
  A['p-vision'] = V(6.62, 5.95, 0.45);
  A['p-robot'] = V(5.4, 6.1, -0.4);
  A['p-hmi'] = hmiOnArm(THREE, h, -4.0, 5.6, 1.9, 'p-hmi');
  // nVent Hoffman stainless-steel cabinet
  const cab = openCabinet(THREE, h, {
    x: 13.6, z: 0.3, w: 3.4, ht: 6.2, prefix: 'p', doorSide: 'L', color: '#cfd5da', metal: true,
    parts: [
      { t: 'iqr', r: [8, 8, 173, 60], id: 'p-plc' },
      ...[0, 1, 2, 3].map((i) => ({ t: 'servoamp', r: [8 + i * 30, 86, 26, 130], id: 'p-servo' })),
      ...[0, 1, 2].map((i) => ({ t: 'contactor', r: [140 + i * 34, 86, 30, 36], id: 'p-switchgear' })),
      ...Array.from({ length: 8 }, (_, i) => ({ t: 'mcb', r: [140 + i * 15, 140, 14, 40], id: 'p-switchgear' })),
    ],
  });
  Object.assign(A, cab.A);
  A['p-cabinet'] = V(13.6, 6.4, 1.2);
  return A;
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
  A['r-loadcell'] = V(6.6, 10.0, 0.75);
  // cement silo + screw conveyor
  put(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 7.0, 28), std('#dfe3e7', { metalness: 0.3 })), 11.0, 10.5, -0.6);
  put(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 0.3, 2.2, 28), std('#dfe3e7', { metalness: 0.3 })), 11.0, 5.9, -0.6);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => put(boxMesh(0.16, 5.4, 0.16, steel), 11.0 + sx * 1.0, 2.7, -0.6 + sz * 1.0));
  const screw = put(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 6.0, 12), steel), 8.8, 8.2, -0.3); screw.rotation.z = 1.05;
  // SCADA desk + panel
  put(boxMesh(2.0, 0.1, 1.0, std('#cfd3d7')), 1.4, 2.2, 4.4);
  put(boxMesh(0.1, 2.1, 0.8, steel), 0.5, 1.1, 4.4); put(boxMesh(0.1, 2.1, 0.8, steel), 2.3, 1.1, 4.4);
  const monMat = std('#262c34', { roughness: 0.45 });
  const mon = put(boxMesh(1.6, 1.0, 0.1, monMat), 1.4, 2.95, 4.25);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.84), std('#1e5faa', { roughness: 0.25, emissive: '#0d3b78', emissiveIntensity: 0.45 }));
  scr.position.set(1.4, 2.95, 4.31); h.scene.add(scr);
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
  return A;
}

// ── AC fast charger (EV): pedestal with head unit; cabinet open ────────────
export function buildEv(THREE, h) {
  const { std, add, boxMesh, scene, tag } = h;
  const put = (m, x, y, z) => { m.position.set(x, y, z); add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const white = std('#eef0f1', { roughness: 0.4 });
  // parking bay marking
  const bay = new THREE.Mesh(new THREE.PlaneGeometry(6, 9), std('#3fa66b', { roughness: 0.9 }));
  bay.rotation.x = -Math.PI / 2; bay.position.set(0, 0.005, 5.6); scene.add(bay);
  const cab = openCabinet(THREE, h, {
    x: 0, z: 0, w: 4.4, ht: 8.4, d: 1.8, prefix: 'ev', doorSide: 'R', color: '#eef0f1',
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
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.9), std('#0d2a48', { emissive: '#1e5faa', emissiveIntensity: 0.5, roughness: 0.2 }));
  disp.position.set(0, 9.4, 0.96); scene.add(disp);
  put(boxMesh(4.4, 0.08, 0.02, std('#22c55e', { emissive: '#22c55e', emissiveIntensity: 1.2 })), 0, 8.75, 0.96);
  tag(head, 'ev-encl', [white]);
  A['ev-encl'] = V(0, 9.9, 0.96);
  [-1, 1].forEach((s) => {
    const hx = s * 2.45;
    put(boxMesh(0.3, 0.7, 0.5, std('#2f363d')), hx, 6.6, 0.3);
    const curve = new THREE.CatmullRomCurve3([V(hx, 6.4, 0.3), V(hx + s * 0.5, 3.6, 0.9), V(hx + s * 0.2, 1.4, 1.4), V(hx - s * 0.1, 0.4, 2.0), V(hx - s * 0.2, 0.4, 2.8)]);
    put(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.09, 8, false), std('#1d2024', { roughness: 0.6 })), 0, 0, 0);
  });
  return A;
}
