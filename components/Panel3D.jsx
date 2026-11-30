'use client';

import { useEffect, useRef, useState } from 'react';
import { makeParts } from './panel3d-parts';
import { OPEN_SPECS } from './panel-specs';
import { buildImm, buildExtrusion, buildPharma, buildRmc, buildEv } from './machines3d';

const MACHINE_BUILDERS = { imm: buildImm, extrusion: buildExtrusion, pharma: buildPharma, rmc: buildRmc, ev: buildEv };

// Real-time 3D panels (three.js; loaded only on this page, only when the panel
// scrolls into view). kind="control": an open double-door PLC panel. kind="power":
// a closed MCC lineup. The FRONT of every part uses the approved 2D artwork,
// rendered into a texture atlas from a hidden layer of the 2D drawing, so 3D and
// 2D always match. Soft studio light + soft shadows give the rendered look.
// Callout leader lines and hotspots follow the parts on screen. If WebGL is not
// available the 2D drawing simply stays.

const S = 0.04; // 2D drawing units -> 3D units
const X = (x) => (x - 600) * S;

const MODELS = {
  control: { atlas: { x: 410, y: 50, w: 380, h: 510 }, floorY: 622, target: [0, 11.6, 0], azimuth: 0, visH: 31, turn: 0.42 },
  power: { atlas: { x: 376, y: 54, w: 448, h: 536 }, floorY: 604, target: [0, 10.8, 0], azimuth: 0.36, visH: 27.5, turn: 0.5 },
  vfd: { atlas: null, floorY: 622, target: [0, 11.6, 0], azimuth: 0, visH: 31, turn: 0.42 },
  apfc: { atlas: null, floorY: 622, target: [0, 11.6, 0], azimuth: 0, visH: 31, turn: 0.42 },
  extrusion: { atlas: null, floorY: 622, target: [-1.6, 3.2, 0.4], azimuth: 0.4, polar: 0.24, visH: 11, fitW: 35, narrowW: 30, turn: 0.6, focus: true },
  pharma: { atlas: null, floorY: 622, target: [1.6, 3.8, 0.3], azimuth: 0.38, polar: 0.24, visH: 11, fitW: 34, narrowW: 30, turn: 0.6, focus: true },
  rmc: { atlas: null, floorY: 622, target: [0.6, 6.4, 0.8], azimuth: 0.5, polar: 0.2, visH: 18, fitW: 40, narrowW: 30, turn: 0.6, focus: true },
  ev: { atlas: null, floorY: 622, target: [0, 5.0, 0.8], azimuth: 0.42, polar: 0.18, visH: 13, fitW: 16, narrowW: 14, turn: 0.6, focus: true },
  imm: { atlas: null, floorY: 622, target: [-0.6, 3.6, 0.4], azimuth: 0.42, polar: 0.26, visH: 14, fitW: 40, narrowW: 27, turn: 0.6, focus: true },
};

// ── control panel layout (2D rects: x, y, w, h), depth off the plate, side colour, part ──
const PLATE_Z = -2.0;
const CONTROL_BOXES = [
  ...[[474, 100, 116, 12], [468, 112, 13, 168], [484, 168, 106, 11], [484, 222, 106, 11], [422, 282, 168, 12],
    [500, 296, 11, 140], [422, 440, 168, 12], [612, 128, 170, 12], [612, 196, 170, 12],
    ...[0, 1, 2, 3].map((r) => [612, 240 + r * 52, 170, 10]), [612, 462, 170, 10]].map((r) => ({ r, d: 0.62, c: '#8a8ebd' })),
];
// components, modelled after the real products (components/panel3d-parts.js)
const CONTROL_PARTS = [
  { t: 'mccb', r: [424, 134, 40, 66], id: 'c-mccb' },
  { t: 'smps', r: [486, 113, 30, 50], id: 'c-supply' },
  { t: 'smps', r: [518, 113, 30, 50], id: 'c-supply' },
  ...Array.from({ length: 8 }, (_, i) => ({ t: 'mcb', r: [488 + i * 12.6, 181, 12, 36], id: 'c-mcb' })),
  { t: 'relaycard', r: [486, 236, 52, 34], id: 'c-relays' },
  { t: 'relaycard', r: [538, 236, 52, 34], id: 'c-relays' },
  { t: 'vfd', r: [432, 300, 60, 130], id: 'c-drives' },
  { t: 'vfd', r: [518, 300, 60, 130], id: 'c-drives' },
  ...Array.from({ length: 5 }, (_, i) => ({ t: 'contactor', r: [432 + i * 31, 458, 27, 34], id: 'c-contactors' })),
  ...Array.from({ length: 5 }, (_, i) => ({ t: 'olr', r: [432 + i * 31, 494, 27, 20], id: 'c-contactors' })),
  { t: 'iqr', r: [612, 58, 173, 66], id: 'c-plc' },
  ...Array.from({ length: 3 }, (_, i) => ({ t: 'srb', r: [616 + i * 19, 144, 17, 46], id: 'c-safety' })),
  ...Array.from({ length: 5 }, (_, i) => ({ t: 'glassrelay', r: [684 + i * 11.4, 146, 10.4, 42], id: 'c-relays' })),
  { t: 'smps', r: [746, 144, 26, 46], id: 'c-supply' },
  ...Array.from({ length: 4 }, (_, r) => ({ t: 'terms', r: [615, 214 + r * 52, 163, 24], id: 'c-terms' })),
  { t: 'rio', r: [618, 412, 132, 44], id: 'c-plc' },
  { t: 'socket', r: [618, 478, 28, 38], id: 'c-socket' },
  { t: 'socket', r: [648, 478, 28, 38], id: 'c-socket' },
  { t: 'mcb', r: [680, 480, 12, 36], id: 'c-socket' },
];

// ── MCC lineup layout ──
const FRONT_Z = 2.6;
const SECTIONS = [[380, 500], [500, 540], [540, 660], [660, 700], [700, 820]];
const MCC_MODULES = [
  ...[[384, 112], [504, 32], [544, 112], [664, 32], [704, 112]].map(([x, w]) => ({ r: [x, 70, w, 46], id: 'p-encl' })),
  { r: [384, 120, 112, 462], id: 'p-door' },
  { r: [400, 190, 80, 112], id: 'p-acb', d: 0.2 },
  { r: [504, 120, 32, 462], id: 'p-terms' },
  { r: [664, 120, 32, 462], id: 'p-terms' },
  { r: [542, 121, 116, 72], id: 'p-mccb' },
  { r: [542, 197, 116, 72] },
  { r: [542, 273, 116, 72], id: 'p-starters' },
  { r: [542, 349, 116, 72] },
  { r: [542, 425, 116, 72] },
  { r: [542, 501, 116, 80], id: 'p-mcb' },
  { r: [704, 120, 112, 108], id: 'p-ats' },
  { r: [704, 232, 112, 210], id: 'p-drives' },
  { r: [704, 446, 112, 136], id: 'p-heat' },
];
const FEEDER_LIT = ['g', 'g', 'g', 'a', 'r', 'g'];

// Serialise a hidden 2D layer to a canvas, inlining computed styles
// (CSS classes don't survive inside an <img>).
async function atlasCanvas(svgEl, a, scale = 4) {
  const clone = svgEl.cloneNode(true);
  const src = svgEl.querySelectorAll('*');
  const dst = clone.querySelectorAll('*');
  const props = ['fill', 'stroke', 'stroke-width', 'opacity', 'fill-opacity', 'stroke-linecap', 'stroke-linejoin', 'font-family', 'font-size', 'font-weight', 'letter-spacing', 'display'];
  src.forEach((el, i) => {
    const cs = getComputedStyle(el);
    props.forEach((p) => { const v = cs.getPropertyValue(p); if (v && v !== 'normal') dst[i].setAttribute(p, v); });
    dst[i].removeAttribute('class');
  });
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(a.w * scale));
  clone.setAttribute('height', String(a.h * scale));
  clone.removeAttribute('style');
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
  await img.decode();
  const c = document.createElement('canvas');
  c.width = a.w * scale; c.height = a.h * scale;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c;
}

function perfTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#f4f5f3'; g.fillRect(0, 0, 32, 256);
  g.fillStyle = '#a9ada8';
  for (let i = 0; i < 24; i++) { g.fillRect(9, 6 + i * 10.4, 5, 6); g.fillRect(18, 6 + i * 10.4, 5, 6); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 4);
  return t;
}

export default function Panel3D({ kind = 'control', layout, active, onActive, focus, narrow, atlasRef, onReady, onFail }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const activeRef = useRef(active);
  const onActiveRef = useRef(onActive);
  const layoutRef = useRef(layout);
  const narrowRef = useRef(narrow);
  const highlightRef = useRef(() => {});
  const focusRef = useRef(() => {});
  const resetRef = useRef(() => {});
  const [zoomed, setZoomed] = useState(false);
  activeRef.current = active;
  onActiveRef.current = onActive;
  layoutRef.current = layout;
  narrowRef.current = narrow;

  useEffect(() => { highlightRef.current(active); }, [active]);
  useEffect(() => { if (focus) focusRef.current(focus.id); }, [focus]);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let cleanup = () => {};
    const M = MODELS[kind];
    const Y = (y) => (M.floorY - y) * S;

    (async () => {
      let THREE, OrbitControls, RoomEnvironment;
      try {
        THREE = await import('three');
        ({ OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js'));
        ({ RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js'));
      } catch { onFail?.(); return; }
      if (disposed) return;

      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch { onFail?.(); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrowRef.current ? 1.5 : 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      // neutral tone mapping keeps product colours true (ACES washes reds out)
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 0.92;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.32; // reflections only; the key light does the shaping
      const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 400);

      scene.add(new THREE.HemisphereLight('#ffffff', '#b9bdc4', 0.42));
      const key = new THREE.DirectionalLight('#fffaf2', 2.6);
      key.position.set(-6, 30, 44); // mostly frontal: no door-shadow patches inside
      key.castShadow = true;
      key.shadow.mapSize.set(narrowRef.current ? 1024 : 2048, narrowRef.current ? 1024 : 2048);
      Object.assign(key.shadow.camera, { left: -22, right: 22, top: 28, bottom: -6, near: 1, far: 100 });
      key.shadow.bias = -0.0006;
      key.shadow.normalBias = 0.02;
      scene.add(key);

      const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.05, ...o });
      const add = (mesh, { cast = true, receive = true } = {}, parent = scene) => { mesh.castShadow = cast; mesh.receiveShadow = receive; parent.add(mesh); return mesh; };
      const boxMesh = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      const cyl = (r, len, mat, seg = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat); m.rotation.x = Math.PI / 2; return m; };

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 90), new THREE.ShadowMaterial({ opacity: 0.22 }));
      floor.rotation.x = -Math.PI / 2;
      add(floor, { cast: false });

      // texture atlas from the hidden 2D layer
      const A = M.atlas || { x: 410, y: 50, w: 380, h: 510 };
      let atlasTex = null;
      if (M.atlas) {
        const atlas = await atlasCanvas(atlasRef.current, A);
        if (disposed) return;
        atlasTex = new THREE.CanvasTexture(atlas);
        atlasTex.colorSpace = THREE.SRGBColorSpace;
        atlasTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      }

      // a box whose FRONT face (+z) samples its region of the atlas
      const texturedBox = ([x, y, w, h], d, sideColor, z0) => {
        const geo = new THREE.BoxGeometry(w * S, h * S, d);
        const uv = geo.attributes.uv;
        const u0 = (x - A.x) / A.w, u1 = (x + w - A.x) / A.w;
        const v1 = 1 - (y - A.y) / A.h, v0 = 1 - (y + h - A.y) / A.h;
        for (let k = 16; k < 20; k++) uv.setXY(k, u0 + uv.getX(k) * (u1 - u0), v0 + uv.getY(k) * (v1 - v0));
        uv.needsUpdate = true;
        const side = std(sideColor, { roughness: 0.55 });
        const front = std('#ffffff', { map: atlasTex, roughness: 0.48, metalness: 0.06 });
        const m = add(new THREE.Mesh(geo, [side, side, side, side, front, side]));
        m.position.set(X(x + w / 2), Y(y + h / 2), z0 + d / 2);
        return { mesh: m, mats: [side, front] };
      };

      const pickables = [];
      const byPart = {};
      const tag = (mesh, id, mats) => { if (!id) return; mesh.userData.part = id; pickables.push(mesh); (byPart[id] ||= []).push(...mats); };
      const anchors = {};
      let keepGlow = null;

      if (MACHINE_BUILDERS[kind]) {
        const addMats = (id, mats) => { (byPart[id] ||= []).push(...mats); };
        const pts = MACHINE_BUILDERS[kind](THREE, { std, add, boxMesh, cyl, scene, tag, addMats, makeParts });
        layoutRef.current.forEach((p) => { if (pts[p.id]) anchors[p.id] = { pos: pts[p.id] }; });
      } else if (kind !== 'power') {
        const spec = OPEN_SPECS[kind];
        const partTop = {};
        // cabinet
        const ralInner = std('#b9bbb6'); // inside walls read darker: depth
        add(boxMesh(16.6, 0.72, 5.2, std('#1d242c', { roughness: 0.8 }))).position.set(0, 0.36, 0);
        add(boxMesh(16.16, 22.72, 0.12, ralInner)).position.set(0, Y(320), -2.42);
        add(boxMesh(0.14, 22.72, 4.84, ralInner)).position.set(-8.01, Y(320), 0);
        add(boxMesh(0.14, 22.72, 4.84, ralInner)).position.set(8.01, Y(320), 0);
        add(boxMesh(16.16, 0.16, 4.84, ralInner)).position.set(0, Y(36), 0);
        add(boxMesh(16.0, 0.14, 4.7, std('#bcc2c9', { metalness: 0.25 }))).position.set(0, 1.02, 0);
        const glandMat = std('#9aa5b2', { metalness: 0.4, roughness: 0.4 });
        [452, 506, 560, 640, 694, 748].forEach((x) => {
          add(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.3, 6), glandMat)).position.set(X(x), 1.24, 0.6);
          add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.0, 12), std('#22272d', { roughness: 0.7 }))).position.set(X(x), 0.6, 0.6);
        });
        const frameMat = std('#eef0ed', { roughness: 0.45 });
        add(boxMesh(16.16, 0.42, 0.3, frameMat)).position.set(0, Y(40), 2.3);
        add(boxMesh(0.32, 22.4, 0.3, frameMat)).position.set(-7.95, Y(320), 2.3);
        add(boxMesh(0.32, 22.4, 0.3, frameMat)).position.set(7.95, Y(320), 2.3);
        add(boxMesh(0.64, 22.4, 0.44, std('#f3f4f2', { map: perfTexture(THREE), roughness: 0.45 }))).position.set(0, Y(320), 2.22);

        if (kind === 'control') {
        // mounting plates: the whole 2D plate layer (rails, wiring) as a texture
        const plate = add(new THREE.Mesh(new THREE.PlaneGeometry(A.w * S, A.h * S), std('#ffffff', { map: atlasTex, roughness: 0.5, metalness: 0.15 })), { cast: false });
        plate.position.set(X(A.x + A.w / 2), Y(A.y + A.h / 2), PLATE_Z);
        CONTROL_BOXES.forEach(({ r, d, c, id }) => { const { mesh, mats } = texturedBox(r, d, c, PLATE_Z + 0.002); tag(mesh, id, mats); });
        // components: 3D models after the real product photos
        const lib = makeParts(THREE, { S, X, Y, plateZ: PLATE_Z + 0.002 });
        CONTROL_PARTS.forEach(({ t, r, id }) => {
          const { g, top } = lib.build(t, r, id);
          scene.add(g);
          partTop[id] = Math.max(partTop[id] || 0, top);
          const mset = new Set();
          g.traverse((o) => { if (o.isMesh) { o.userData.part = id; pickables.push(o); if (o.material && !o.material.map && !o.material.transparent) mset.add(o.material); } });
          (byPart[id] ||= []).push(...mset);
        });

        // incoming black supply cables, landing on the MCCB
        const cableMat = std('#16191d', { roughness: 0.55 });
        [432, 444, 456].forEach((x, i) => {
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(X(x - 2), Y(40), PLATE_Z + 0.6),
            new THREE.Vector3(X(x - 4 + i * 2), Y(80), PLATE_Z + 1.2),
            new THREE.Vector3(X(x), Y(120), PLATE_Z + 1.3),
            new THREE.Vector3(X(x), Y(136), PLATE_Z + 1.2),
          ]);
          add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.1, 8, false), cableMat));
        });

        // Schmersal door limit switch on the right frame upright
        const swMat = std('#f2c230', { roughness: 0.45 });
        const sw = add(boxMesh(0.42, 1.0, 0.46, swMat));
        sw.position.set(7.72, Y(297), 2.08);
        add(boxMesh(0.42, 0.28, 0.46, std('#2b2f35'))).position.set(7.72, Y(279), 2.08);
        const lever = add(boxMesh(0.07, 0.5, 0.07, std('#2b2f35')));
        lever.rotation.z = 0.7; lever.position.set(7.56, Y(272), 2.34);
        add(cyl(0.11, 0.08, std('#5b6470'))).position.set(7.4, Y(266), 2.36);
        tag(sw, 'c-doorsw', [swMat]);
        anchors['c-doorsw'] = { obj: sw, off: new THREE.Vector3(0, 0, 0.3) };

        } else {
        // galvanised mounting plates, slotted lavender ducts, DIN rails
        const plateMat = std('#dfe3e7', { metalness: 0.3, roughness: 0.42 });
        [[410, 596], [604, 790]].forEach(([x0, x1]) => {
          const pl = add(new THREE.Mesh(new THREE.PlaneGeometry((x1 - x0) * S, 510 * S), plateMat), { cast: false });
          pl.position.set(X((x0 + x1) / 2), Y(305), PLATE_Z);
        });
        const slotCanvas = document.createElement('canvas');
        slotCanvas.width = 64; slotCanvas.height = 32;
        const sg = slotCanvas.getContext('2d');
        sg.fillStyle = '#9a9dc8'; sg.fillRect(0, 0, 64, 32);
        sg.fillStyle = '#7d80b0'; for (let k = 0; k < 4; k++) sg.fillRect(6 + k * 16, 4, 5, 24);
        spec.ducts.forEach(([x, y, w, h]) => {
          const t = new THREE.CanvasTexture(slotCanvas);
          t.colorSpace = THREE.SRGBColorSpace;
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          const horiz = w >= h;
          t.repeat.set(horiz ? w / 16 : 1, horiz ? 1 : h / 16);
          if (!horiz) t.rotation = Math.PI / 2;
          const m = add(boxMesh(w * S, h * S, 0.62, std('#ffffff', { map: t, roughness: 0.6 })));
          m.position.set(X(x + w / 2), Y(y + h / 2), PLATE_Z + 0.31);
        });
        const railMat = std('#d4d8dc', { metalness: 0.7, roughness: 0.3 });
        spec.rails.forEach(([x, y, w, h]) => { add(boxMesh(w * S, h * S, 0.1, railMat)).position.set(X(x + w / 2), Y(y + h / 2), PLATE_Z + 0.05); });
        const lib = makeParts(THREE, { S, X, Y, plateZ: PLATE_Z + 0.002 });
        spec.parts.forEach(({ t, r, id }) => {
          const { g, top } = lib.build(t, r, id || t);
          scene.add(g);
          if (!id) return;
          partTop[id] = Math.max(partTop[id] || 0, top);
          const mset = new Set();
          g.traverse((o) => { if (o.isMesh) { o.userData.part = id; pickables.push(o); if (o.material && !o.material.map && !o.material.transparent) mset.add(o.material); } });
          (byPart[id] ||= []).push(...mset);
        });
        // incoming supply cables, landing on the incomer MCCB
        const inc = spec.parts.find((q) => q.t === 'mccb').r;
        const cableMat = std('#16191d', { roughness: 0.55 });
        spec.cables.forEach((x, i) => {
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(X(x - 2), Y(40), PLATE_Z + 0.6),
            new THREE.Vector3(X(x - 4 + i * 2), Y(inc[1] - 30), PLATE_Z + 1.2),
            new THREE.Vector3(X(x), Y(inc[1] - 6), PLATE_Z + 1.4),
            new THREE.Vector3(X(x), Y(inc[1] + 2), PLATE_Z + 1.3),
          ]);
          add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.1, 8, false), cableMat));
        });
        }

        // doors, hinged open, with gasket, hinges and door-mounted parts
        const doorMat = std('#d7d8d3', { roughness: 0.58 });
        const gasketMat = std('#2c3035', { roughness: 0.9 });
        const makeDoor = (sign) => {
          const g = new THREE.Group();
          g.position.set(sign * 8.08, 0, 2.42);
          const dw = 8.06;
          const door = add(boxMesh(dw, 22.4, 0.3, doorMat), {}, g);
          door.position.set(-sign * dw / 2, Y(320), 0);
          [[dw - 0.8, 0.1, 0, 10.8], [dw - 0.8, 0.1, 0, -10.8], [0.1, 21.6, (dw - 0.8) / 2, 0], [0.1, 21.6, -(dw - 0.8) / 2, 0]].forEach(([w, h, ox, oy]) => {
            const gk = boxMesh(w, h, 0.08, gasketMat);
            gk.position.set(-sign * dw / 2 + ox, Y(320) + oy, -0.19);
            g.add(gk);
          });
          [3.6, 12.1, 20.4].forEach((yy) => { const hg = boxMesh(0.22, 0.9, 0.4, std('#9a9d97', { metalness: 0.5, roughness: 0.4 })); hg.position.set(0, yy, 0); g.add(hg); });
          g.rotation.y = sign * THREE.MathUtils.degToRad(104); // open at a steep angle: frames the cabinet
          scene.add(g);
          return { g, dw };
        };
        const left = makeDoor(-1);
        const right = makeDoor(1);
        if (kind === 'control') {
        // left door: Mitsubishi GOT HMI + Secure Meters energy meter
        const hmiMat = std('#262c34', { roughness: 0.5 });
        const hmi = add(boxMesh(3.0, 3.8, 0.45, hmiMat), {}, left.g);
        hmi.position.set(left.dw / 2, 15.6, -0.38);
        const screenMat = std('#1e5faa', { roughness: 0.25, emissive: '#0d3b78', emissiveIntensity: 0.35 });
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 3.0), screenMat);
        screen.rotation.y = Math.PI; screen.position.set(left.dw / 2, 15.6, -0.61); left.g.add(screen);
        keepGlow = screenMat;
        const meterMat = std('#2b3038', { roughness: 0.5 });
        const meter = add(boxMesh(1.8, 1.7, 0.36, meterMat), {}, left.g);
        meter.position.set(left.dw / 2, 11.4, -0.33);
        const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.7), std('#9fe2b5', { emissive: '#3c8f5a', emissiveIntensity: 0.4 }));
        lcd.rotation.y = Math.PI; lcd.position.set(left.dw / 2, 11.6, -0.52); left.g.add(lcd);
        tag(hmi, 'c-hmi', [hmiMat, meterMat]);
        meter.userData.part = 'c-hmi'; pickables.push(meter);
        anchors['c-hmi'] = { obj: hmi, off: new THREE.Vector3(0, 0, -0.5) };
        // right door: nVent Hoffman panel AC + Hicool filter fan
        const acMat = std('#eef0f1', { roughness: 0.4, metalness: 0.1 });
        const ac = add(boxMesh(3.6, 9.7, 1.5, acMat), {}, right.g);
        ac.position.set(-right.dw / 2, 15.6, -0.9);
        const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 10, 40), std('#8d97a3', { metalness: 0.4 }));
        fanRing.position.set(-right.dw / 2, 18.6, -1.66); right.g.add(fanRing);
        const fanDisc = new THREE.Mesh(new THREE.CircleGeometry(0.7, 40), std('#dfe3e7'));
        fanDisc.rotation.y = Math.PI; fanDisc.position.set(-right.dw / 2, 18.6, -1.655); right.g.add(fanDisc);
        const vent = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), std('#3d444c'));
        vent.rotation.y = Math.PI; vent.position.set(-right.dw / 2, 12.4, -1.655); right.g.add(vent);
        tag(ac, 'c-encl', [acMat]);
        anchors['c-encl'] = { obj: ac, off: new THREE.Vector3(0, 0, -0.8) };
        const fanMat = std('#e3e7eb', { metalness: 0.2, roughness: 0.45 });
        const ff = add(boxMesh(2.6, 2.6, 0.5, fanMat), {}, right.g);
        ff.position.set(-right.dw / 2, 4.6, -0.42);
        for (let i = 0; i < 5; i++) { const sl = boxMesh(2.1, 0.12, 0.06, std('#8f9aa8')); sl.position.set(-right.dw / 2, 3.7 + i * 0.45, -0.7); right.g.add(sl); }
        tag(ff, 'c-fan', [fanMat]);
        anchors['c-fan'] = { obj: ff, off: new THREE.Vector3(0, 0, -0.3) };

        } else {
        // door hardware, after the real products
        const lcdTex = (text, bg, fg) => {
          const c = document.createElement('canvas'); c.width = 256; c.height = 128;
          const q = c.getContext('2d'); q.fillStyle = bg; q.fillRect(0, 0, 256, 128);
          q.fillStyle = fg; q.font = 'bold 58px monospace'; q.textAlign = 'center'; q.fillText(text, 128, 84);
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
        };
        const doorItem = ({ door, t, y, id }) => {
          const D = door === 'L' ? left : right;
          const px = door === 'L' ? left.dw / 2 : -right.dw / 2;
          const face = (w, h, map, yy, z) => { const pm = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#ffffff', { map, roughness: 0.3, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.25 })); pm.rotation.y = Math.PI; pm.position.set(px, yy, z); D.g.add(pm); };
          let mesh; let mats = [];
          if (t === 'meter') { // Secure Meters multifunction meter
            const mm = std('#2b3038', { roughness: 0.5 }); mesh = add(boxMesh(2.0, 2.0, 0.4, mm), {}, D.g); mesh.position.set(px, y, -0.35);
            face(1.5, 0.8, lcdTex('415.2V', '#c8f0d4', '#14361f'), y + 0.25, -0.556); mats = [mm];
          } else if (t === 'apfc') { // Secure Meters APFC relay
            const mm = std('#23282e', { roughness: 0.5 }); mesh = add(boxMesh(2.4, 2.4, 0.45, mm), {}, D.g); mesh.position.set(px, y, -0.38);
            face(1.8, 0.9, lcdTex('PF 0.98', '#1a0606', '#ff2b2b'), y + 0.35, -0.61); mats = [mm];
            for (let k = 0; k < 6; k++) { const led = add(cyl(0.07, 0.06, std('#22c55e', { emissive: '#22c55e', emissiveIntensity: 1.2 })), {}, D.g); led.position.set(px - 0.75 + k * 0.3, y - 0.65, -0.62); }
          } else if (t === 'lamps') { // ABB indicating lamps R / Y / B
            const pm = std('#3a3f45'); mesh = add(boxMesh(2.2, 0.8, 0.1, pm), {}, D.g); mesh.position.set(px, y, -0.2); mats = [pm];
            ['#ef4444', '#f59e0b', '#3b82f6'].forEach((c, k) => { const l = add(cyl(0.2, 0.22, std(c, { emissive: c, emissiveIntensity: 1.2, roughness: 0.3 })), {}, D.g); l.position.set(px - 0.6 + k * 0.6, y, -0.36); });
          } else if (t === 'ac') { // nVent Hoffman panel AC
            const am = std('#eef0f1', { roughness: 0.4, metalness: 0.1 }); mesh = add(boxMesh(3.6, 9.7, 1.5, am), {}, D.g); mesh.position.set(px, y, -0.9); mats = [am];
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 10, 40), std('#8d97a3', { metalness: 0.4 })); ring.position.set(px, y + 3, -1.66); D.g.add(ring);
            const vent = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), std('#3d444c')); vent.rotation.y = Math.PI; vent.position.set(px, y - 3.2, -1.655); D.g.add(vent);
          } else if (t === 'fan') { // Hicool filter fan
            const fm = std('#e3e7eb', { metalness: 0.2, roughness: 0.45 }); mesh = add(boxMesh(2.6, 2.6, 0.5, fm), {}, D.g); mesh.position.set(px, y, -0.42); mats = [fm];
            for (let k = 0; k < 5; k++) { const sl = boxMesh(2.1, 0.12, 0.06, std('#8f9aa8')); sl.position.set(px, y - 0.9 + k * 0.45, -0.7); D.g.add(sl); }
          } else { // rating plate
            const pm = std('#c9ced4', { metalness: 0.6, roughness: 0.35 }); mesh = add(boxMesh(2.0, 1.0, 0.04, pm), {}, D.g); mesh.position.set(px, y, -0.17); mats = [pm];
          }
          tag(mesh, id, mats);
          if (!anchors[id]) anchors[id] = { obj: mesh, off: new THREE.Vector3(0, 0, -0.4) };
        };
        spec.door.forEach(doorItem);
        }

        layoutRef.current.forEach((p) => {
          if (!anchors[p.id]) anchors[p.id] = { pos: new THREE.Vector3(X(p.hx), Y(p.hy), PLATE_Z + (partTop[p.id] || 1) + 0.05) };
        });
      } else {
        // MCC lineup: sections with joints, roof canopy, plinth
        const depth = 6;
        SECTIONS.forEach(([x0, x1]) => { texturedBox([x0 + 0.6, 56, x1 - x0 - 1.2, 530], depth, '#d8d9d4', FRONT_Z - depth); });
        add(boxMesh(18.4, 0.36, 6.5, std('#cfd0cb'))).position.set(0, Y(56) + 0.18, FRONT_Z - 3);
        add(boxMesh(18.1, Y(586), 6.2, std('#1d242c', { roughness: 0.8 }))).position.set(0, Y(586) / 2, FRONT_Z - 3.1);

        // module doors stand slightly proud of the frame
        MCC_MODULES.forEach(({ r, id, d = 0.13 }) => { const { mesh, mats } = texturedBox(r, d, '#d3d4cf', FRONT_Z); tag(mesh, id, mats); });

        // real hardware: selector switches, push buttons, glowing lamps, handles
        const black = std('#23282e', { roughness: 0.45 });
        const red = std('#d0342c', { roughness: 0.45 });
        const white = std('#e5e7eb');
        const handle = std('#4a4f55', { metalness: 0.4, roughness: 0.4 });
        const lampMat = (c, on) => std(on ? c : '#5a5f66', on ? { emissive: c, emissiveIntensity: 1.4, roughness: 0.3 } : { roughness: 0.5 });
        const zf = FRONT_Z + 0.13;
        const at = (m, x, y, z) => { m.position.set(X(x), Y(y), z); add(m); return m; };
        // small canvas faces: analogue ammeter dial, meter LCD, ACB trip unit
        const faceTex = (draw, w = 128, h = 128) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
        const dialTex = faceTex((q) => {
          q.fillStyle = '#f4f5f2'; q.fillRect(0, 0, 128, 128);
          q.strokeStyle = '#1d2024'; q.lineWidth = 3; q.beginPath(); q.arc(64, 96, 60, Math.PI * 1.2, Math.PI * 1.8); q.stroke();
          for (let k = 0; k <= 10; k++) { const a = Math.PI * (1.2 + k * 0.06); q.beginPath(); q.moveTo(64 + Math.cos(a) * 52, 96 + Math.sin(a) * 52); q.lineTo(64 + Math.cos(a) * 60, 96 + Math.sin(a) * 60); q.stroke(); }
          q.strokeStyle = '#d0342c'; q.lineWidth = 3; q.beginPath(); q.moveTo(64, 96); q.lineTo(64 + Math.cos(Math.PI * 1.45) * 54, 96 + Math.sin(Math.PI * 1.45) * 54); q.stroke();
          q.fillStyle = '#1d2024'; q.font = 'bold 18px sans-serif'; q.textAlign = 'center'; q.fillText('A', 64, 120);
        });
        const lcdT = faceTex((q) => { q.fillStyle = '#c8f0d4'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#14361f'; q.font = 'bold 54px monospace'; q.textAlign = 'center'; q.fillText('415.2V', 128, 82); }, 256, 128);
        const tripT = faceTex((q) => { q.fillStyle = '#20252b'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#7fb2e5'; q.fillRect(20, 18, 140, 70); q.fillStyle = '#0d2a48'; q.font = 'bold 30px monospace'; q.fillText('1250A', 30, 64); q.fillStyle = '#e30613'; q.fillRect(180, 20, 56, 20); q.fillStyle = '#ffffff'; q.font = 'bold 15px sans-serif'; q.fillText('ACB', 190, 36); }, 256, 128);
        const facePlane = (w, h, map, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#ffffff', { map, roughness: 0.35 })); m.position.set(X(x), Y(y), z); scene.add(m); return m; };
        const bezel = std('#2a2f35', { roughness: 0.5 });
        [121, 197, 273, 349, 425, 501].forEach((y, i) => {
          const x = 542;
          // door-coupled MCCB rotary handle: square base + lever
          at(boxMesh(0.62, 0.62, 0.12, std('#3a3f45')), x + 66, y + 34, zf + 0.06);
          const lever = at(boxMesh(0.2, 0.74, 0.22, black), x + 66, y + 34, zf + 0.23);
          lever.rotation.z = i === 4 ? Math.PI / 2 : 0.0;
          // analogue ammeter
          at(boxMesh(0.74, 0.74, 0.16, bezel), x + 23, y + 50, zf + 0.08);
          facePlane(0.6, 0.6, dialTex, x + 23, y + 50, zf + 0.165);
          at(cyl(0.22, 0.22, black), x + 86, y + 34, zf + 0.11);
          at(cyl(0.22, 0.22, red), x + 102, y + 34, zf + 0.11);
          [['#ef4444', 'r', 14], ['#f59e0b', 'a', 24], ['#22c55e', 'g', 34]].forEach(([c, k, dx]) => {
            at(cyl(0.13, 0.12, lampMat(c, FEEDER_LIT[i] === k)), x + dx, y + 15, zf + 0.06);
          });
          at(boxMesh(0.15, 0.7, 0.28, handle), x + 108, y + 36, zf + 0.14);
        });
        // incomer: R/Y/B lamps, ACB handle, door handle
        [['#ef4444', 452], ['#f59e0b', 466], ['#3b82f6', 480]].forEach(([c, x]) => at(cyl(0.15, 0.12, lampMat(c, true)), x, 151, zf + 0.06));
        // ACB behind a glass window: body, trip unit, ON/OFF buttons, charging handle, status flags
        at(boxMesh(2.9, 4.0, 0.55, std('#3c4248', { roughness: 0.5 })), 440, 246, zf - 0.35);
        at(boxMesh(2.2, 1.0, 0.05, std('#20252b')), 440, 214, zf + 0.21);
        facePlane(2.1, 0.92, tripT, 440, 214, zf + 0.265);
        at(cyl(0.16, 0.16, std('#16a34a', { roughness: 0.4 })), 422, 236, zf + 0.25);
        at(cyl(0.16, 0.16, std('#d0342c', { roughness: 0.4 })), 436, 236, zf + 0.25);
        at(boxMesh(0.42, 0.26, 0.04, std('#f2c230')), 456, 234, zf + 0.22);
        at(boxMesh(0.42, 0.26, 0.04, std('#f4f5f2')), 456, 242, zf + 0.22);
        const charge = at(boxMesh(0.36, 1.3, 0.3, std('#0b0f14', { roughness: 0.4 })), 440, 276, zf + 0.35);
        charge.rotation.x = -0.25;
        const glass = at(boxMesh(80 * S, 112 * S, 0.04, std('#dfeaf5', { transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.1 })), 440, 246, zf + 0.75);
        glass.castShadow = false;
        // Mitsubishi GOC on the incomer door: screen shows live data going out over MQTT
        const gocT = faceTex((q) => {
          q.fillStyle = '#0d2a48'; q.fillRect(0, 0, 256, 200);
          q.fillStyle = '#1e5faa'; q.fillRect(0, 0, 256, 34);
          q.fillStyle = '#ffffff'; q.font = 'bold 20px sans-serif'; q.fillText('Energy · Live', 12, 24);
          q.fillStyle = '#7fb2e5'; [40, 72, 58, 96, 84, 110, 92].forEach((v, k) => q.fillRect(16 + k * 32, 170 - v, 20, v));
          q.fillStyle = '#9fe2b5'; q.font = 'bold 18px sans-serif'; q.fillText('MQTT \u2192 Cloud', 120, 58);
        }, 256, 200);
        const gocMat = std('#262c34', { roughness: 0.5 });
        const goc = at(boxMesh(2.1, 2.56, 0.4, gocMat), 440, 452, zf + 0.2);
        facePlane(1.7, 1.6, gocT, 440, 445, zf + 0.405);
        [0, 1, 2, 3].forEach((k) => at(boxMesh(0.3, 0.3, 0.08, std('#4a525c')), 423 + k * 11, 474, zf + 0.44));
        tag(goc, 'p-goc', [gocMat]);
        // data link: dashed line from the GOC up to a cloud above the lineup
        const cloudT = faceTex((q) => {
          q.fillStyle = '#ffffff';
          [[64, 74, 30], [98, 60, 38], [136, 72, 30], [100, 84, 34]].forEach(([cx, cy, r]) => { q.beginPath(); q.arc(cx, cy, r, 0, 7); q.fill(); });
          q.strokeStyle = '#0a62d9'; q.lineWidth = 5;
          [[64, 74, 30], [98, 60, 38], [136, 72, 30]].forEach(([cx, cy, r]) => { q.beginPath(); q.arc(cx, cy, r, Math.PI, 0); q.stroke(); });
          q.beginPath(); q.moveTo(34, 104); q.lineTo(166, 104); q.stroke();
          q.fillStyle = '#0a62d9'; q.font = 'bold 22px sans-serif'; q.textAlign = 'center'; q.fillText('MQTT', 100, 92);
        }, 200, 130);
        const cloud = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true }));
        cloud.scale.set(2.7, 1.75, 1); cloud.position.set(X(392), Y(56) + 1.45, FRONT_Z + 0.5); scene.add(cloud);
        // route: out of the GOC's side, along the lineup's outer edge, up to the cloud
        const linkGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(X(414), Y(452), zf + 0.3), new THREE.Vector3(X(372), Y(452), zf + 0.3),
          new THREE.Vector3(X(372), Y(56) + 0.7, zf + 0.3), new THREE.Vector3(X(380), Y(56) + 0.9, FRONT_Z + 0.5),
        ]);
        const link = new THREE.Line(linkGeo, new THREE.LineDashedMaterial({ color: '#0a62d9', dashSize: 0.3, gapSize: 0.2 }));
        link.computeLineDistances(); scene.add(link);

        // Secure Meters multifunction meter on the incomer door
        at(boxMesh(1.45, 1.1, 0.2, bezel), 421, 151, zf + 0.1);
        facePlane(1.15, 0.6, lcdT, 421, 151, zf + 0.205);
        at(boxMesh(0.16, 1.6, 0.3, handle), 488, 350, zf + 0.15);
        // ATS selector, drive-door handle, heater push buttons
        at(cyl(0.36, 0.32, black), 790, 195, zf + 0.16);
        at(boxMesh(0.14, 0.66, 0.12, white), 790, 195, zf + 0.34);
        at(boxMesh(0.16, 1.2, 0.3, handle), 808, 335, zf + 0.15);
        at(cyl(0.24, 0.22, black), 738, 530, zf + 0.11);
        at(cyl(0.24, 0.22, red), 756, 530, zf + 0.11);

        layoutRef.current.forEach((p) => { anchors[p.id] = { pos: new THREE.Vector3(X(p.hx), Y(p.hy), FRONT_Z + 0.3) }; });
      }

      // per-frame extras (data-link dashes on the MCC); off under reduced motion
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let tick = null;
      if (!still) {
        // animated dashed data links (MCC GOC → cloud, RMC SCADA → plant)
        const lines = scene.children.filter((o) => o.isLine && o.geometry.attributes.lineDistance);
        if (lines.length) {
          const bases = lines.map((ln) => ln.geometry.attributes.lineDistance.array.slice());
          let off = 0;
          tick = () => {
            off = (off + 0.012) % 0.46;
            lines.forEach((ln, i) => { const a = ln.geometry.attributes.lineDistance.array; for (let k = 0; k < a.length; k++) a[k] = bases[i][k] - off; ln.geometry.attributes.lineDistance.needsUpdate = true; });
          };
        }
      }

      // highlight: soft blue emissive tint on the active part
      const blue = new THREE.Color('#0a62d9');
      const none = new THREE.Color('#000000');
      highlightRef.current = (id) => {
        Object.entries(byPart).forEach(([pid, mats]) => mats.forEach((m) => {
          if (m === keepGlow) return;
          m.emissive = pid === id ? blue : none;
          m.emissiveIntensity = pid === id ? 0.14 : 0;
        }));
      };
      highlightRef.current(activeRef.current);

      // focus (machines): clicking / tapping a part eases the camera toward it
      const focusTarget = new THREE.Vector3();
      let focusDist = 0;
      focusRef.current = (id) => {
        if (!M.focus) return;
        const a = anchors[id];
        if (!a || !a.pos) return;
        focusTarget.copy(baseTarget).lerp(a.pos, 0.9);
        focusDist = baseDist * 0.36;
        focusing = true;
        setZoomed(true);
      };
      resetRef.current = () => {
        focusTarget.copy(baseTarget);
        focusDist = baseDist;
        focusing = true;
        setZoomed(false);
      };

      // controls: gentle turn on desktop only (phones keep normal scrolling)
      const target = new THREE.Vector3(...M.target);
      const baseTarget = target.clone();
      let baseDist = 60;
      let focusing = false;
      const controls = new OrbitControls(camera, canvas);
      controls.target.copy(target);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.rotateSpeed = 0.45;
      controls.minAzimuthAngle = M.azimuth - M.turn;
      controls.maxAzimuthAngle = M.azimuth + M.turn;
      controls.minPolarAngle = Math.PI / 2 - Math.max(0.32, (M.polar ?? 0) + 0.15);
      controls.maxPolarAngle = Math.PI / 2 + 0.02;
      controls.enabled = window.matchMedia('(pointer: fine)').matches && !narrowRef.current;

      // framing: keep the chosen viewing angle, fit the panel to the stage
      camera.position.copy(target).add(new THREE.Vector3().setFromSphericalCoords(60, Math.PI / 2 - (M.polar ?? 0.15), M.azimuth));
      const fit = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 2;
        const visH = narrowRef.current ? 28 : M.visH;
        const needW = narrowRef.current ? (M.narrowW || (kind === 'power' ? 23 : 27)) : (M.fitW || 0);
        const dist = Math.max(visH / t, needW / (t * camera.aspect));
        baseDist = dist;
        const dir = camera.position.clone().sub(controls.target).normalize().multiplyScalar(dist);
        camera.position.copy(controls.target).add(dir);
        camera.updateProjectionMatrix();
      };
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(wrap);

      // hover / tap picking
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const pick = (e) => {
        const r = canvas.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(pickables, false)[0];
        if (hit?.object.userData.part) onActiveRef.current(hit.object.userData.part);
      };
      // hover highlights; a click (not a drag) also zooms to the part
      let down = null;
      const onDown = (e) => { down = [e.clientX, e.clientY]; pick(e); };
      const onUp = (e) => {
        if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) { down = null; return; }
        down = null;
        const r = canvas.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(pickables, false)[0];
        if (hit?.object.userData.part) focusRef.current(hit.object.userData.part);
      };
      canvas.addEventListener('pointermove', pick);
      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointerup', onUp);

      // overlay: leader lines + hotspots follow the parts every frame
      const overlay = overlayRef.current;
      const v = new THREE.Vector3();
      const updateOverlay = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        layoutRef.current.forEach((p) => {
          const a = anchors[p.id];
          if (!a) return;
          if (a.obj) { v.copy(a.off); a.obj.localToWorld(v); } else v.copy(a.pos);
          v.project(camera);
          const px = (v.x + 1) / 2 * w, py = (1 - v.y) / 2 * h;
          const onStage = v.z < 1 && px > 6 && px < w - 6 && py > 6 && py < h - 6;
          const hot = overlay.querySelector(`[data-hot="${p.id}"]`);
          if (hot) { hot.style.transform = `translate(${px}px, ${py}px)`; hot.style.visibility = onStage ? 'visible' : 'hidden'; }
          const line = overlay.querySelector(`[data-line="${p.id}"]`);
          if (line) line.style.visibility = onStage ? 'visible' : 'hidden';
          if (line && onStage && !narrowRef.current) {
            const cy = (p.cy / 660) * h;
            const edge = p.side === 'L' ? w * 0.262 : w * 0.738;
            const bend = p.side === 'L' ? Math.max(edge + 10, Math.min(px - 18, w * 0.33)) : Math.min(edge - 10, Math.max(px + 18, w * 0.67));
            line.setAttribute('d', `M${edge} ${cy} H${bend} L${px} ${py}`);
          }
        });
        const svg = overlay.querySelector('svg');
        if (svg) svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      };

      // render only while on screen and the tab is visible
      let visible = true;
      let first = true;
      const loop = () => {
        cancelAnimationFrame(raf);
        if (disposed || !visible || document.hidden) return;
        if (focusing) {
          const k = still ? 1 : 0.07;
          const off = camera.position.clone().sub(controls.target);
          controls.target.lerp(focusTarget, k);
          const len = off.length() + (focusDist - off.length()) * k;
          camera.position.copy(controls.target).add(off.normalize().multiplyScalar(len));
          if (controls.target.distanceTo(focusTarget) < 0.01 && Math.abs(len - focusDist) < 0.01) focusing = false;
        }
        controls.update();
        if (tick) tick();
        renderer.render(scene, camera);
        updateOverlay();
        if (first) { first = false; onReady?.(); }
        raf = requestAnimationFrame(loop);
      };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }, { rootMargin: '100px' });
      io.observe(wrap);
      const onVis = () => { if (!document.hidden) loop(); };
      document.addEventListener('visibilitychange', onVis);
      loop();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect(); ro.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        canvas.removeEventListener('pointermove', pick);
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointerup', onUp);
        controls.dispose();
        scene.traverse((o) => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach((m) => { m.map?.dispose?.(); m.dispose?.(); }); });
        pmrem.dispose();
        renderer.dispose();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [kind]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={wrapRef} className="p3">
      <canvas ref={canvasRef} className="p3-canvas" />
      {zoomed && (
        <button type="button" className="p3-reset" onClick={() => resetRef.current()}>Full view</button>
      )}
      <div ref={overlayRef} className="p3-overlay" aria-hidden="true">
        {!narrow && (
          <svg className="p3-lines" preserveAspectRatio="none">
            {layout.map((p) => <path key={p.id} data-line={p.id} className={`pe-leader${active === p.id ? ' is-active' : ''}`} />)}
          </svg>
        )}
        {layout.map((p) => (
          <button key={p.id} type="button" data-hot={p.id} tabIndex={-1}
            className={`p3-hot${active === p.id ? ' is-active' : ''}`}
            onMouseEnter={() => onActive(p.id)} onClick={() => onActive(p.id)}>
            {narrow ? <span className="p3-hot-n">{p.n}</span> : <span className="p3-hot-dot" />}
          </button>
        ))}
      </div>
    </div>
  );
}
