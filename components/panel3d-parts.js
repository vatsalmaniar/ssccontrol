// 3D models of the panel components, each built to look like the real product
// photo (proportions, stepped bodies, terminal blocks, screws, buttons, dials,
// colours). Fine print (LED digits, key labels, terminal faces) is drawn on small
// canvas textures. Every model is built at the component's place on the plate:
// rect = [x, y, w, h] in the 2D drawing's units; z = 0 is the mounting plate.

export function makeParts(THREE, { S, X, Y, plateZ }) {
  // materials are cached per part (so highlighting one part tints only that part)
  const mats = new Map();
  let cur = 'x';
  const mat = (key, o) => {
    const k = `${cur}:${key}`;
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05, ...o }));
    return mats.get(k);
  };
  // shared materials (cloned per part so highlighting one part doesn't light all)
  const M = {
    abbGrey: { color: '#7c8086', roughness: 0.6 },
    abbLight: { color: '#b7bbc0', roughness: 0.6 },
    abbDark: { color: '#55595f', roughness: 0.55 },
    abbRed: { color: '#e30613', roughness: 0.45 },
    white: { color: '#f3f4f5', roughness: 0.5 },
    offWhite: { color: '#e6e8ea', roughness: 0.55 },
    black: { color: '#202327', roughness: 0.5 },
    slate: { color: '#48525b', roughness: 0.5 },
    slateDark: { color: '#2f363d', roughness: 0.45 },
    mitRed: { color: '#c8202a', roughness: 0.45 },
    screw: { color: '#c9cdd2', metalness: 0.85, roughness: 0.3 },
    screwDark: { color: '#3a3f45', metalness: 0.4, roughness: 0.5 },
    silver: { color: '#d4d8dc', metalness: 0.65, roughness: 0.32 },
    green: { color: '#2f9e50', roughness: 0.5 },
    orange: { color: '#f0821e', roughness: 0.5 },
    tgrey: { color: '#9fa5ab', roughness: 0.6 },
    earth: { color: '#8cc152', roughness: 0.55 },
    yellow: { color: '#f5c518', roughness: 0.45 },
    blue: { color: '#2f6fd6', roughness: 0.4 },
    relayBase: { color: '#c7ccd2', roughness: 0.6 },
    glass: { color: '#d8e8f7', roughness: 0.1, metalness: 0, transparent: true, opacity: 0.42 },
    copper: { color: '#c47a3c', metalness: 0.6, roughness: 0.4 },
    copperBright: { color: '#d68a4a', metalness: 0.7, roughness: 0.32 },
    core: { color: '#5c636b', metalness: 0.35, roughness: 0.55 },
    capCan: { color: '#cfd4d9', metalness: 0.75, roughness: 0.28 },
    capTop: { color: '#2b3036', roughness: 0.5 },
    beige: { color: '#e6dfcf', roughness: 0.6 },
  };

  // canvas texture helper
  const tex = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const T = {
    vfdPanel: tex(256, 320, (g, w, h) => {
      g.fillStyle = '#262c32'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1a0606'; g.fillRect(28, 26, 200, 64);
      g.fillStyle = '#ff2b2b'; g.font = 'bold 54px monospace'; g.textAlign = 'center'; g.fillText('60.00', 128, 76);
      g.font = 'bold 18px sans-serif'; g.fillStyle = '#e8eaed';
      [['MODE', 50, 128], ['SET', 128, 128], ['ESC', 206, 128]].forEach(([t, x, y]) => { g.fillStyle = '#3c444c'; g.fillRect(x - 34, y - 20, 68, 30); g.fillStyle = '#e8eaed'; g.fillText(t, x, y); });
      [['PU', 46, 290], ['FWD', 128, 290], ['REV', 210, 290]].forEach(([t, x, y]) => { g.fillStyle = '#3c444c'; g.fillRect(x - 34, y - 22, 68, 30); g.fillStyle = '#e8eaed'; g.fillText(t, x, y - 2); });
      g.fillStyle = '#22c55e'; g.beginPath(); g.arc(30, 160, 5, 0, 7); g.fill();
    }),
    vfdLabel: tex(256, 200, (g, w, h) => {
      g.fillStyle = '#3f4850'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#c3c8ce'; g.fillRect(24, 40, 208, 120);
      g.fillStyle = '#6b737b';
      for (let i = 0; i < 9; i++) g.fillRect(36, 54 + i * 11, 120 + (i % 3) * 30, 4);
      g.fillStyle = '#c8202a'; g.fillRect(24, 14, 34, 12);
      g.fillStyle = '#e8eaed'; g.font = 'bold 22px sans-serif'; g.fillText('A800', 168, 32);
    }),
    ioFace: tex(64, 256, (g, w, h) => {
      g.fillStyle = '#e4e6e9'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1d2024';
      for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(20, 18 + i * 24, 6, 0, 7); g.fill(); g.beginPath(); g.arc(44, 18 + i * 24, 6, 0, 7); g.fill(); }
    }),
    rioFace: tex(64, 256, (g, w, h) => {
      g.fillStyle = '#2e3338'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { g.fillStyle = '#ff8a1c'; g.fillRect(12, 40 + i * 20, 14, 9); }
      g.fillStyle = '#16191c'; g.fillRect(34, 30, 22, 200);
    }),
    perf: tex(128, 192, (g, w, h) => {
      g.fillStyle = '#d4d8dc'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#5d656e';
      for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) { g.beginPath(); g.arc(10 + c * 13 + (r % 2) * 6, 10 + r * 13, 3.6, 0, 7); g.fill(); }
    }),
    abbAux: tex(128, 64, (g, w, h) => {
      g.fillStyle = '#55595f'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#e30613'; g.fillRect(8, 6, 26, 12);
      g.fillStyle = '#ffffff'; g.font = 'bold 11px sans-serif'; g.fillText('ABB', 9, 16);
      for (let i = 0; i < 4; i++) { g.fillStyle = '#f2f3f4'; g.fillRect(10 + i * 29, 28, 22, 28); }
    }),
    olrFace: tex(128, 96, (g, w, h) => {
      g.fillStyle = '#4b4f55'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#f2f3f4'; g.fillRect(10, 10, 70, 24);
      g.fillStyle = '#e30613'; g.fillRect(10, 40, 22, 12);
      g.fillStyle = '#ffffff'; g.font = 'bold 12px sans-serif'; g.fillText('TF42', 86, 26);
    }),
    srbFace: tex(64, 160, (g, w, h) => {
      g.fillStyle = '#f5c518'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1d2024'; g.font = 'bold 9px sans-serif';
      ['S11 S12', 'S21 S22', '', 'RUN', 'In 1', 'In 2', 'Out', 'ERR'].forEach((t, i) => g.fillText(t, 6, 18 + i * 16));
      g.fillStyle = '#22c55e'; [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.arc(52, 64 + i * 16, 4, 0, 7); g.fill(); });
    }),
    sockFace: tex(64, 64, (g) => {
      g.fillStyle = '#eceef0'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#2a2e33'; [[22, 24], [42, 24]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); });
      g.beginPath(); g.arc(32, 42, 5, 0, 7); g.fill();
    }),
  };

  // a group placed at a 2D rect's centre on the plate
  const at = (rect) => {
    const [x, y, w, h] = rect;
    const g = new THREE.Group();
    g.position.set(X(x + w / 2), Y(y + h / 2), plateZ);
    return { g, W: w * S, H: h * S };
  };
  const box = (g, w, h, d, m, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z + d / 2);
    mesh.castShadow = true; mesh.receiveShadow = true;
    g.add(mesh); return mesh;
  };
  // flat label on a face (z = front of whatever it sits on)
  const label = (g, w, h, map, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.5 }));
    mesh.position.set(x, y, z + 0.004); g.add(mesh); return mesh;
  };
  const screw = (g, x, y, z, r = 0.07, m = mat('screw', M.screw)) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.06, 14), m);
    c.rotation.x = Math.PI / 2; c.position.set(x, y, z + 0.03); g.add(c);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(r * 1.6, r * 0.3, 0.02), mat('screwDark', M.screwDark));
    slot.position.set(x, y, z + 0.065); g.add(slot);
  };
  const disc = (g, r, len, m, x, y, z) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 22), m);
    c.rotation.x = Math.PI / 2; c.position.set(x, y, z + len / 2); c.castShadow = true; g.add(c); return c;
  };

  // per-part material instances, so a highlight only tints that part
  const own = (key) => mat(key, M[key]);

  const builders = {
    // ABB AF contactor: mid-grey body, lighter terminal blocks with screws, dark raised face
    contactor(rect) {
      const { g, W, H } = at(rect);
      const d = 0.95;
      box(g, W, H * 0.92, d, own('abbGrey'), 0, 0, 0);
      [1, -1].forEach((s) => {
        box(g, W * 0.94, H * 0.24, 0.22, own('abbLight'), 0, s * H * 0.33, d);
        for (let i = 0; i < 4; i++) screw(g, -W * 0.33 + i * W * 0.22, s * H * 0.33, d + 0.22, 0.065);
      });
      const face = box(g, W * 0.84, H * 0.32, 0.14, own('abbDark'), 0, 0, d);
      label(g, W * 0.82, H * 0.3, T.abbAux, 0, 0, d + 0.14);
      return { g, top: d + 0.36, face };
    },
    // ABB TF overload relay: dark grey, label window, red stop, blue dial, screw terminals
    olr(rect) {
      const { g, W, H } = at(rect);
      const d = 0.85;
      box(g, W, H, d, own('abbDark'), 0, 0, 0);
      label(g, W * 0.92, H * 0.6, T.olrFace, 0, H * 0.14, d);
      disc(g, W * 0.12, 0.12, own('blue'), W * 0.3, H * 0.02, d);
      for (let i = 0; i < 3; i++) screw(g, -W * 0.3 + i * W * 0.3, -H * 0.32, d, 0.06);
      return { g, top: d + 0.12 };
    },
    // ABB S200 MCB: white, red top band, black toggle, green window, screws top/bottom
    mcb(rect) {
      const { g, W, H } = at(rect);
      const d = 0.85;
      box(g, W * 0.96, H, d, own('white'), 0, 0, 0);
      box(g, W * 0.96, H * 0.1, 0.02, own('abbRed'), 0, H * 0.24, d);
      box(g, W * 0.4, H * 0.22, 0.28, own('black'), 0, -H * 0.02, d);
      box(g, W * 0.3, H * 0.05, 0.02, own('green'), 0, -H * 0.22, d);
      screw(g, 0, H * 0.4, d, W * 0.2); screw(g, 0, -H * 0.4, d, W * 0.2);
      return { g, top: d + 0.28 };
    },
    // ABB Tmax XT MCCB: black body, red trip-unit band, grey toggle, terminal shields
    mccb(rect) {
      const { g, W, H } = at(rect);
      const d = 1.45;
      box(g, W, H, d, own('black'), 0, 0, 0);
      box(g, W * 0.92, H * 0.18, 0.12, own('slateDark'), 0, H * 0.38, d);
      box(g, W * 0.92, H * 0.18, 0.12, own('slateDark'), 0, -H * 0.38, d);
      box(g, W * 0.7, H * 0.24, 0.06, own('abbRed'), 0, H * 0.06, d);
      box(g, W * 0.24, H * 0.26, 0.34, own('offWhite'), 0, H * 0.04, d);
      for (let i = 0; i < 3; i++) { screw(g, -W * 0.3 + i * W * 0.3, H * 0.38, d + 0.12, 0.08); screw(g, -W * 0.3 + i * W * 0.3, -H * 0.38, d + 0.12, 0.08); }
      return { g, top: d + 0.34 };
    },
    // Mitsubishi FR-A800: slate body, recessed operation panel, dial, label cover, side fins
    vfd(rect) {
      const { g, W, H } = at(rect);
      const d = 2.2;
      box(g, W * 0.9, H, d, own('slate'), -W * 0.05, 0, 0);
      for (let i = 0; i < 9; i++) box(g, W * 0.1, H * 0.07, d * 0.9, own('slateDark'), W * 0.45, H * 0.4 - i * H * 0.1, 0);
      box(g, W * 0.7, H * 0.38, 0.04, own('slateDark'), -W * 0.05, H * 0.24, d);
      label(g, W * 0.66, H * 0.36, T.vfdPanel, -W * 0.05, H * 0.24, d + 0.04);
      disc(g, W * 0.12, 0.16, own('black'), -W * 0.05, H * 0.2, d + 0.04);
      box(g, W * 0.82, H * 0.46, 0.08, own('slate'), -W * 0.05, -H * 0.22, d);
      label(g, W * 0.78, H * 0.4, T.vfdLabel, -W * 0.05, -H * 0.22, d + 0.08);
      return { g, top: d + 0.2 };
    },
    // Mitsubishi iQ-R rack: base, red power supply, CPU, I/O modules with screw-terminal fronts
    iqr(rect) {
      const { g, W, H } = at(rect);
      box(g, W, H, 0.25, own('black'), 0, 0, 0);
      const mw = 13 * S; const x0 = -W / 2;
      box(g, 22 * S, H * 0.9, 1.15, own('mitRed'), x0 + 14 * S, 0, 0.25);
      box(g, 22 * S, H * 0.18, 0.02, own('black'), x0 + 14 * S, H * 0.34, 1.4);
      box(g, 24 * S, H * 0.9, 1.15, own('slateDark'), x0 + 39 * S, 0, 0.25);
      box(g, 18 * S, H * 0.13, 0.02, mat('lcd', { color: '#7fb2e5', emissive: '#2f6aa6', emissiveIntensity: 0.4 }), x0 + 39 * S, H * 0.28, 1.4);
      for (let i = 0; i < 9; i++) {
        const cx = x0 + 59 * S + i * mw;
        box(g, mw * 0.94, H * 0.9, 1.15, own('slateDark'), cx, 0, 0.25);
        label(g, mw * 0.7, H * 0.58, T.ioFace, cx, -H * 0.1, 1.4);
        box(g, mw * 0.5, H * 0.08, 0.02, mat('ledg', { color: '#22c55e', emissive: '#16a34a', emissiveIntensity: 0.8 }), cx, H * 0.34, 1.4);
      }
      return { g, top: 1.42 };
    },
    // Mitsubishi remote I/O station: coupler + slim modules with orange LED columns
    rio(rect) {
      const { g, W, H } = at(rect);
      const n = 8; const cw = 26 * S; const mw = (W - cw) / n;
      box(g, cw * 0.95, H, 1.1, own('slateDark'), -W / 2 + cw / 2, 0, 0);
      box(g, cw * 0.7, H * 0.14, 0.02, mat('lcd', {}), -W / 2 + cw / 2, H * 0.3, 1.1);
      for (let i = 0; i < n; i++) {
        const cx = -W / 2 + cw + mw * (i + 0.5);
        box(g, mw * 0.92, H, 1.1, own('slateDark'), cx, 0, 0);
        label(g, mw * 0.8, H * 0.86, T.rioFace, cx, 0, 1.1);
      }
      return { g, top: 1.12 };
    },
    // Connectwell SMPS: perforated silver case, green terminal blocks, orange DIN clip
    smps(rect) {
      const { g, W, H } = at(rect);
      const d = 1.25;
      box(g, W, H * 0.86, d, own('silver'), 0, 0, 0);
      label(g, W * 0.9, H * 0.48, T.perf, 0, -H * 0.08, d);
      [1, -1].forEach((s) => {
        box(g, W * 0.8, H * 0.12, 0.3, own('green'), 0, s * H * 0.43, d * 0.55);
        for (let i = 0; i < 3; i++) screw(g, -W * 0.26 + i * W * 0.26, s * H * 0.43, d * 0.55 + 0.3, 0.05);
      });
      box(g, W * 0.3, H * 0.05, 0.3, own('orange'), 0, -H * 0.5, 0);
      return { g, top: d };
    },
    // Connectwell terminal row: grey stepped slices with screw holes and markers
    terms(rect) {
      const { g, W, H } = at(rect);
      const n = 19; const sw = W / n;
      for (let i = 0; i < n; i++) {
        const key = i % 8 === 7 ? 'earth' : i % 4 === 1 ? 'orange' : 'tgrey';
        const cx = -W / 2 + sw * (i + 0.5);
        box(g, sw * 0.92, H, 0.42, own(key), cx, 0, 0);
        box(g, sw * 0.92, H * 0.36, 0.14, own(key), cx, 0, 0.42);
        [0.33, -0.33].forEach((t) => {
          const hole = new THREE.Mesh(new THREE.CylinderGeometry(sw * 0.22, sw * 0.22, 0.04, 12), own('screwDark'));
          hole.rotation.x = Math.PI / 2; hole.position.set(cx, t * H, 0.44); g.add(hole);
        });
        box(g, sw * 0.6, H * 0.12, 0.02, own('white'), cx, 0, 0.56);
      }
      return { g, top: 0.58 };
    },
    // Connectwell relay card: grey base, black relay cubes, screw strips, orange feet
    relaycard(rect) {
      const { g, W, H } = at(rect);
      box(g, W, H, 0.32, own('relayBase'), 0, 0, 0);
      const n = 6;
      for (let i = 0; i < n; i++) {
        const cx = -W * 0.4 + i * (W * 0.8 / (n - 1));
        box(g, W * 0.11, H * 0.42, 0.55, own('black'), cx, H * 0.02, 0.32);
        screw(g, cx, H * 0.38, 0.32, 0.055); screw(g, cx, -H * 0.38, 0.32, 0.055);
      }
      box(g, W * 0.14, H * 0.06, 0.2, own('orange'), -W * 0.3, -H * 0.5, 0);
      box(g, W * 0.14, H * 0.06, 0.2, own('orange'), W * 0.3, -H * 0.5, 0);
      return { g, top: 0.87 };
    },
    // plug-in glass relay: grey socket, clear cover, copper coil inside
    glassrelay(rect) {
      const { g, W, H } = at(rect);
      box(g, W * 0.96, H * 0.44, 0.45, own('tgrey'), 0, -H * 0.28, 0);
      box(g, W * 0.4, H * 0.22, 0.4, own('copper'), 0, H * 0.18, 0.45);
      box(g, W * 0.86, H * 0.56, 0.62, own('glass'), 0, H * 0.18, 0.45);
      return { g, top: 1.07 };
    },
    // elevator controller: grey housing, status display, LED rows, plug-in connectors
    liftctl(rect) {
      const { g, W, H } = at(rect);
      const d = 1.1;
      box(g, W, H, d, own('offWhite'), 0, 0, 0);
      box(g, W * 0.94, H * 0.62, 0.05, own('slateDark'), 0, 0, d);
      const face = tex(384, 256, (q) => {
        q.fillStyle = '#2f363d'; q.fillRect(0, 0, 384, 256);
        q.fillStyle = '#f5c518'; q.fillRect(0, 0, 384, 40);
        q.fillStyle = '#1d2024'; q.font = 'bold 25px sans-serif'; q.fillText('SCHMERSAL', 14, 30);
        q.fillStyle = '#0d2a48'; q.fillRect(16, 58, 190, 118);
        q.fillStyle = '#9fe2b5'; q.font = 'bold 28px monospace'; q.fillText('NORMAL', 32, 98); q.fillText('NO FAULT', 32, 134); q.font = 'bold 18px monospace'; q.fillText('SAFETY CHAIN', 32, 164);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { q.fillStyle = (r + c) % 4 === 3 ? '#4a525c' : '#22c55e'; q.beginPath(); q.arc(232 + c * 24, 72 + r * 28, 7, 0, 7); q.fill(); }
        for (let c = 0; c < 4; c++) { q.fillStyle = '#4a525c'; q.fillRect(16 + c * 48, 194, 40, 40); }
      });
      label(g, W * 0.9, H * 0.58, face, 0, 0, d + 0.05);
      [1, -1].forEach((s) => { for (let i = 0; i < 7; i++) box(g, W * 0.115, H * 0.12, 0.22, own('green'), -W * 0.4 + i * W * 0.133, s * H * 0.41, d); });
      return { g, top: d + 0.22 };
    },
    // Schmersal SRB safety relay: black body, yellow front, grey screw terminals
    srb(rect) {
      const { g, W, H } = at(rect);
      const d = 1.25;
      box(g, W, H, d, own('black'), 0, 0, 0);
      box(g, W * 0.78, H * 0.62, 0.06, own('yellow'), W * 0.08, -H * 0.02, d);
      label(g, W * 0.74, H * 0.58, T.srbFace, W * 0.08, -H * 0.02, d + 0.06);
      [1, -1].forEach((s) => {
        box(g, W * 0.9, H * 0.15, 0.12, own('relayBase'), 0, s * H * 0.41, d);
        screw(g, -W * 0.2, s * H * 0.41, d + 0.12, 0.06); screw(g, W * 0.2, s * H * 0.41, d + 0.12, 0.06);
      });
      return { g, top: d + 0.12 };
    },
    // 3-phase line / detuned reactor: laminated iron core frame, three copper coils
    reactor(rect) {
      const { g, W, H } = at(rect);
      const d = 1.6;
      box(g, W, H * 0.12, d * 0.8, own('core'), 0, H * 0.44, 0);
      box(g, W, H * 0.12, d * 0.8, own('core'), 0, -H * 0.44, 0);
      for (let i = 0; i < 3; i++) {
        const cx = -W * 0.32 + i * W * 0.32;
        const coil = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.14, W * 0.14, H * 0.74, 24), own('copperBright'));
        coil.position.set(cx, 0, d * 0.5); coil.castShadow = true; g.add(coil);
        for (let k = 0; k < 5; k++) {
          const band = new THREE.Mesh(new THREE.TorusGeometry(W * 0.142, 0.012, 6, 24), own('copper'));
          band.rotation.x = Math.PI / 2; band.position.set(cx, -H * 0.3 + k * H * 0.15, d * 0.5); g.add(band);
        }
        screw(g, cx, H * 0.44, d * 0.8, 0.07);
      }
      return { g, top: d * 0.5 + W * 0.14 };
    },
    // power capacitor: silver aluminium can, dark top cap with terminals
    capacitor(rect) {
      const { g, W, H } = at(rect);
      const r = W * 0.42;
      const can = new THREE.Mesh(new THREE.CylinderGeometry(r, r, H * 0.8, 32), own('capCan'));
      can.position.set(0, -H * 0.06, r + 0.05); can.castShadow = true; g.add(can);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.96, r * 0.96, H * 0.12, 32), own('capTop'));
      cap.position.set(0, H * 0.4, r + 0.05); g.add(cap);
      for (let i = 0; i < 3; i++) {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.12, r * 0.12, H * 0.08, 10), own('screw'));
        t.position.set(-r * 0.45 + i * r * 0.45, H * 0.5, r + 0.05); g.add(t);
      }
      box(g, W * 0.7, H * 0.12, 0.2, own('screwDark'), 0, -H * 0.46, 0);
      return { g, top: r * 2 + 0.05 };
    },
    // EMI / line filter: beige box with label and terminal blocks
    filter(rect) {
      const { g, W, H } = at(rect);
      const d = 1.2;
      box(g, W, H * 0.8, d, own('beige'), 0, 0, 0);
      box(g, W * 0.8, H * 0.32, 0.02, own('offWhite'), 0, 0, d);
      [1, -1].forEach((s) => {
        box(g, W * 0.84, H * 0.12, 0.3, own('tgrey'), 0, s * H * 0.44, d * 0.5);
        for (let i = 0; i < 3; i++) screw(g, -W * 0.28 + i * W * 0.28, s * H * 0.44, d * 0.5 + 0.3, 0.06);
      });
      return { g, top: d };
    },
    // copper busbar: three phase bars on insulators
    busbar(rect) {
      const { g, W, H } = at(rect);
      for (let i = 0; i < 3; i++) {
        const y = H * 0.3 - i * H * 0.3;
        box(g, W, H * 0.16, 0.14, own('copperBright'), 0, y, 0.7);
        [-0.42, 0, 0.42].forEach((t) => box(g, W * 0.06, H * 0.16, 0.7, own('black'), t * W, y, 0));
      }
      return { g, top: 0.84 };
    },
    // Unison SSR on an aluminium heatsink (barrel heater control)
    ssr(rect) {
      const { g, W, H } = at(rect);
      box(g, W, H, 0.2, own('silver'), 0, 0, 0);
      for (let i = 0; i < 6; i++) box(g, W * 0.1, H * 0.96, 0.7, own('silver'), -W * 0.42 + i * W * 0.168, 0, 0.2);
      box(g, W * 0.86, H * 0.42, 0.42, own('black'), 0, H * 0.08, 0.9);
      screw(g, -W * 0.25, H * 0.08, 1.32, 0.06); screw(g, W * 0.25, H * 0.08, 1.32, 0.06);
      box(g, W * 0.4, H * 0.06, 0.02, mat('ledr', { color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 0.9 }), 0, -H * 0.08, 1.32);
      return { g, top: 1.34 };
    },
    // earth leakage relay: grey DIN module, small LCD, setting knobs, test/reset buttons
    elr(rect) {
      const { g, W, H } = at(rect);
      const d = 0.95;
      box(g, W, H, d, own('offWhite'), 0, 0, 0);
      box(g, W * 0.7, H * 0.18, 0.03, mat('elrlcd', { color: '#9fe2b5', emissive: '#3c8f5a', emissiveIntensity: 0.35 }), 0, H * 0.22, d);
      disc(g, W * 0.12, 0.1, own('slateDark'), -W * 0.2, -H * 0.06, d);
      disc(g, W * 0.12, 0.1, own('slateDark'), W * 0.2, -H * 0.06, d);
      box(g, W * 0.2, H * 0.08, 0.08, own('abbRed'), -W * 0.18, -H * 0.3, d);
      box(g, W * 0.2, H * 0.08, 0.08, own('green'), W * 0.18, -H * 0.3, d);
      screw(g, -W * 0.25, H * 0.42, d, 0.06); screw(g, W * 0.25, H * 0.42, d, 0.06);
      return { g, top: d + 0.1 };
    },
    // DIN-rail energy meter: light grey body, green LCD, sealed terminal covers
    dinmeter(rect) {
      const { g, W, H } = at(rect);
      const d = 0.9;
      box(g, W, H, d, own('offWhite'), 0, 0, 0);
      box(g, W * 0.92, H * 0.2, 0.12, own('tgrey'), 0, H * 0.4, d);
      box(g, W * 0.92, H * 0.2, 0.12, own('tgrey'), 0, -H * 0.4, d);
      box(g, W * 0.76, H * 0.24, 0.03, mat('mlcd', { color: '#c8f0d4', emissive: '#3c8f5a', emissiveIntensity: 0.3 }), 0, H * 0.08, d);
      box(g, W * 0.12, H * 0.06, 0.03, mat('mled', { color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 1 }), -W * 0.3, -H * 0.16, d);
      return { g, top: d + 0.12 };
    },
    // Mitsubishi MR-J5 servo amplifier: slim black body, display window, connectors
    servoamp(rect) {
      const { g, W, H } = at(rect);
      const d = 1.6;
      box(g, W, H, d, own('slateDark'), 0, 0, 0);
      box(g, W * 0.6, H * 0.08, 0.03, mat('sadisp', { color: '#2a0d0d' }), 0, H * 0.36, d);
      box(g, W * 0.4, H * 0.04, 0.04, mat('saled', { color: '#ff3b30', emissive: '#ff3b30', emissiveIntensity: 1 }), 0, H * 0.36, d + 0.02);
      for (let i = 0; i < 3; i++) box(g, W * 0.7, H * 0.08, 0.12, own('black'), 0, H * 0.12 - i * H * 0.14, d);
      box(g, W * 0.9, H * 0.04, 0.02, own('mitRed'), 0, -H * 0.36, d);
      return { g, top: d + 0.12 };
    },
    // Unison thyristor power controller: finned heatsink, dark cover, load bars, status display
    thyristor(rect) {
      const { g, W, H } = at(rect);
      box(g, W, H, 0.24, own('silver'), 0, 0, 0);
      for (let i = 0; i < 9; i++) box(g, W * 0.05, H * 0.98, 0.95, own('silver'), -W * 0.46 + i * W * 0.115, 0, 0.24);
      box(g, W * 0.96, H * 0.66, 0.7, own('slateDark'), 0, H * 0.02, 1.19);
      const face = tex(192, 256, (q) => {
        q.fillStyle = '#2b323a'; q.fillRect(0, 0, 192, 256);
        q.fillStyle = '#1b4f9a'; q.fillRect(0, 0, 192, 42);
        q.fillStyle = '#ffffff'; q.font = 'bold 26px sans-serif'; q.textAlign = 'center'; q.fillText('UNISON', 96, 30);
        q.fillStyle = '#1a0606'; q.fillRect(26, 60, 140, 56);
        q.fillStyle = '#ff5a3c'; q.font = 'bold 44px monospace'; q.fillText('72%', 96, 103);
        ['#22c55e', '#f59e0b', '#ef4444'].forEach((c, i) => { q.fillStyle = c; q.beginPath(); q.arc(48 + i * 48, 146, 8, 0, 7); q.fill(); });
        q.fillStyle = '#4a525c'; for (let i = 0; i < 3; i++) q.fillRect(28 + i * 48, 176, 40, 26);
        q.fillStyle = '#c3c8ce'; q.fillRect(28, 218, 136, 8); q.fillRect(28, 232, 100, 8);
      });
      label(g, W * 0.9, H * 0.6, face, 0, H * 0.02, 1.89);
      [1, -1].forEach((s) => {
        box(g, W * 0.9, H * 0.1, 0.5, own('black'), 0, s * H * 0.42, 1.0);
        for (let i = 0; i < 3; i++) { box(g, W * 0.18, H * 0.075, 0.1, own('copperBright'), -W * 0.29 + i * W * 0.29, s * H * 0.42, 1.5); screw(g, -W * 0.29 + i * W * 0.29, s * H * 0.42, 1.6, 0.07); }
      });
      return { g, top: 1.92 };
    },
    // ABB soft starter: light grey body, dark cover, keypad with display, terminals top and bottom
    softstarter(rect) {
      const { g, W, H } = at(rect);
      const d = 1.7;
      box(g, W, H, d, own('abbLight'), 0, 0, 0);
      box(g, W * 0.96, H * 0.58, 0.14, own('abbDark'), 0, 0, d);
      const face = tex(192, 192, (q) => {
        q.fillStyle = '#55595f'; q.fillRect(0, 0, 192, 192);
        q.fillStyle = '#e30613'; q.fillRect(12, 12, 54, 24); q.fillStyle = '#ffffff'; q.font = 'bold 20px sans-serif'; q.fillText('ABB', 19, 31);
        q.fillStyle = '#c9e7ff'; q.fillRect(24, 50, 144, 48); q.fillStyle = '#123258'; q.font = 'bold 28px monospace'; q.fillText('RUN 86A', 34, 84);
        q.fillStyle = '#2b2f35'; [[40, 116], [84, 116], [128, 116], [84, 150]].forEach(([x, y]) => q.fillRect(x, y, 32, 24));
        q.fillStyle = '#22c55e'; q.beginPath(); q.arc(156, 25, 7, 0, 7); q.fill();
      });
      label(g, W * 0.86, H * 0.52, face, 0, 0, d + 0.14);
      [1, -1].forEach((s) => {
        box(g, W * 0.94, H * 0.13, 0.16, own('abbGrey'), 0, s * H * 0.41, d);
        for (let i = 0; i < 3; i++) screw(g, -W * 0.3 + i * W * 0.3, s * H * 0.41, d + 0.16, 0.09);
      });
      return { g, top: d + 0.16 };
    },
    // air circuit breaker: deep dark frame, trip unit, ON / OFF, flags, charging handle
    acb(rect) {
      const { g, W, H } = at(rect);
      const d = 1.8;
      box(g, W, H, d, own('abbDark'), 0, 0, 0);
      box(g, W * 0.92, H * 0.66, 0.16, own('abbLight'), 0, -H * 0.04, d);
      const trip = tex(256, 128, (q) => {
        q.fillStyle = '#20252b'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#7fb2e5'; q.fillRect(18, 22, 130, 78);
        q.fillStyle = '#0d2a48'; q.font = 'bold 32px monospace'; q.fillText('1600A', 30, 72);
        q.fillStyle = '#e30613'; q.fillRect(176, 22, 62, 30); q.fillStyle = '#ffffff'; q.font = 'bold 22px sans-serif'; q.fillText('ABB', 184, 45);
        q.fillStyle = '#22c55e'; q.beginPath(); q.arc(196, 82, 8, 0, 7); q.fill(); q.fillStyle = '#5b636c'; q.beginPath(); q.arc(222, 82, 8, 0, 7); q.fill();
      });
      label(g, W * 0.8, H * 0.24, trip, 0, H * 0.14, d + 0.16);
      disc(g, W * 0.075, 0.12, own('green'), -W * 0.26, -H * 0.1, d + 0.16);
      disc(g, W * 0.075, 0.12, own('abbRed'), -W * 0.06, -H * 0.1, d + 0.16);
      box(g, W * 0.2, H * 0.06, 0.04, own('yellow'), W * 0.24, -H * 0.07, d + 0.16);
      box(g, W * 0.2, H * 0.06, 0.04, own('white'), W * 0.24, -H * 0.15, d + 0.16);
      box(g, W * 0.16, H * 0.2, 0.3, own('black'), 0, -H * 0.27, d + 0.16);
      for (let i = 0; i < 3; i++) { box(g, W * 0.2, H * 0.1, 0.18, own('copperBright'), -W * 0.3 + i * W * 0.3, H * 0.42, d); box(g, W * 0.2, H * 0.1, 0.18, own('copperBright'), -W * 0.3 + i * W * 0.3, -H * 0.43, d); }
      return { g, top: d + 0.46 };
    },
    // ABB automatic transfer switch: two pole sets, source marks, drive with handle
    atsw(rect) {
      const { g, W, H } = at(rect);
      const d = 1.6;
      box(g, W, H, d, own('abbGrey'), 0, 0, 0);
      [1, -1].forEach((s) => { box(g, W * 0.96, H * 0.17, 0.16, own('abbLight'), 0, s * H * 0.4, d); for (let i = 0; i < 4; i++) { box(g, W * 0.13, H * 0.13, 0.1, own('copperBright'), -W * 0.36 + i * W * 0.24, s * H * 0.41, d + 0.16); screw(g, -W * 0.36 + i * W * 0.24, s * H * 0.41, d + 0.26, 0.09); } });
      box(g, W * 0.94, H * 0.5, 0.22, own('slateDark'), 0, 0, d);
      const face = tex(384, 160, (q) => {
        q.fillStyle = '#2f363d'; q.fillRect(0, 0, 384, 160);
        q.fillStyle = '#e30613'; q.fillRect(14, 12, 58, 26); q.fillStyle = '#ffffff'; q.font = 'bold 21px sans-serif'; q.fillText('ABB', 22, 33);
        q.font = 'bold 22px sans-serif'; q.fillText('I  MAINS', 20, 78); q.fillText('II  DG', 20, 118);
        q.fillStyle = '#22c55e'; q.beginPath(); q.arc(150, 71, 9, 0, 7); q.fill(); q.fillStyle = '#5b636c'; q.beginPath(); q.arc(150, 111, 9, 0, 7); q.fill();
      });
      label(g, W * 0.9, H * 0.44, face, 0, 0, d + 0.22);
      disc(g, W * 0.13, 0.16, own('black'), W * 0.24, 0, d + 0.22);
      const hd = box(g, W * 0.07, H * 0.32, 0.22, own('abbRed'), W * 0.24, 0, d + 0.38); hd.rotation.z = 0.75;
      return { g, top: d + 0.6 };
    },
    // Schmersal safety controller: yellow-striped base unit, LED field, expansion slices
    safetyplc(rect) {
      const { g, W, H } = at(rect);
      const d = 1.25; const cw = W * 0.42;
      box(g, cw * 0.98, H, d, own('black'), -W / 2 + cw / 2, 0, 0);
      const face = tex(256, 256, (q) => {
        q.fillStyle = '#23282e'; q.fillRect(0, 0, 256, 256); q.fillStyle = '#f5c518'; q.fillRect(0, 0, 256, 54);
        q.fillStyle = '#1d2024'; q.font = 'bold 27px sans-serif'; q.fillText('SCHMERSAL', 34, 37);
        q.fillStyle = '#ffffff'; q.font = 'bold 22px sans-serif'; q.fillText('SAFETY PLC', 24, 92);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { q.fillStyle = (r * 3 + c) % 7 === 5 ? '#f59e0b' : '#22c55e'; q.beginPath(); q.arc(34 + c * 27, 124 + r * 24, 6, 0, 7); q.fill(); }
        q.fillStyle = '#5b9bd5'; q.fillRect(24, 218, 80, 24); q.fillRect(116, 218, 80, 24);
      });
      label(g, cw * 0.9, H * 0.66, face, -W / 2 + cw / 2, 0, d);
      const n = 5; const mw = (W - cw) / n;
      for (let i = 0; i < n; i++) {
        const cx = -W / 2 + cw + mw * (i + 0.5);
        box(g, mw * 0.92, H, d, own('black'), cx, 0, 0);
        box(g, mw * 0.72, H * 0.6, 0.05, own('yellow'), cx, 0, d);
        for (let k = 0; k < 4; k++) box(g, mw * 0.2, H * 0.05, 0.03, mat('spled', { color: '#22c55e', emissive: '#16a34a', emissiveIntensity: 0.9 }), cx, H * 0.2 - k * H * 0.12, d + 0.05);
      }
      [1, -1].forEach((s) => { for (let i = 0; i < 7; i++) box(g, W * 0.12, H * 0.12, 0.16, own('relayBase'), -W * 0.42 + i * W * 0.14, s * H * 0.42, d); });
      return { g, top: d + 0.16 };
    },
    // Connectwell DIN plug socket
    socket(rect) {
      const { g, W, H } = at(rect);
      box(g, W, H, 0.85, own('white'), 0, 0, 0);
      label(g, W * 0.72, W * 0.72, T.sockFace, 0, H * 0.08, 0.85);
      box(g, W * 0.3, H * 0.06, 0.2, own('orange'), 0, -H * 0.5, 0);
      return { g, top: 0.86 };
    },
  };

  return { build: (type, rect, partKey = 'x') => { cur = partKey; return builders[type](rect); } };
}
