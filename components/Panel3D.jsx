'use client';

import { useEffect, useRef, useState } from 'react';
import { makeParts } from './panel3d-parts';
import { OPEN_SPECS } from './panel-specs';
import { buildImm, buildExtrusion, buildPharma, buildRmc, buildEv, buildElevator } from './machines3d';
import { mix } from './machine-motion';
import { buildPress, buildPallet, buildTextile, buildFurnace, buildCrane } from './machines3d-more';
import { buildCnc } from './machines3d-cnc';
import { buildChiller } from './machines3d-chiller';
import { buildScada } from './panels3d-scada';

const MACHINE_BUILDERS = { imm: buildImm, extrusion: buildExtrusion, pharma: buildPharma, rmc: buildRmc, ev: buildEv, elevator: buildElevator,
  scada: buildScada, cnc: buildCnc, press: buildPress, pallet: buildPallet, textile: buildTextile, furnace: buildFurnace, chiller: buildChiller, crane: buildCrane };

// Real-time 3D panels (three.js; loaded only on this page, only when the panel
// scrolls into view). kind="control": an open double-door PLC panel. kind="power":
// a closed MCC lineup. The FRONT of every part uses the approved 2D artwork,
// rendered into a texture atlas from a hidden layer of the 2D drawing, so 3D and
// 2D always match. The studio look (bevels, light, shadows, outline, framing) lives
// in studio3d.js. Hotspots follow the parts on screen. Frames are drawn only when
// something changes. If WebGL is not available the 2D drawing simply stays.

const S = 0.04; // 2D drawing units -> 3D units
const X = (x) => (x - 600) * S;

// viewing angle per model; distance and centre are worked out from its size
const MODELS = {
  control: { atlas: { x: 410, y: 50, w: 380, h: 510 }, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  power: { atlas: { x: 376, y: 54, w: 448, h: 536 }, floorY: 604, azimuth: 0.4, polar: 0.12, turn: 0.6, zoom: 0.45 },
  vfd: { atlas: null, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  heater: { atlas: null, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  water: { atlas: null, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  ats: { atlas: null, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  safety: { atlas: null, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  scada: { atlas: null, floorY: 622, azimuth: 0.1, polar: 0.24, turn: 0.6, zoom: 0.34 },
  apfc: { atlas: null, floorY: 622, azimuth: -0.08, polar: 0.1, turn: 0.5, zoom: 0.42 },
  extrusion: { atlas: null, floorY: 622, azimuth: 0.52, polar: 0.26, turn: 0.7, zoom: 0.34 },
  pharma: { atlas: null, floorY: 622, azimuth: 0.46, polar: 0.26, turn: 0.7, zoom: 0.34 },
  rmc: { atlas: null, floorY: 622, azimuth: 0.5, polar: 0.22, turn: 0.7, zoom: 0.34 },
  ev: { atlas: null, floorY: 622, azimuth: 0.2, polar: 0.2, turn: 0.7, zoom: 0.36 },
  elevator: { atlas: null, floorY: 622, azimuth: 0.36, polar: 0.14, turn: 0.6, zoom: 0.32 },
  cnc: { atlas: null, floorY: 622, azimuth: 0.22, polar: 0.16, turn: 0.7, zoom: 0.34 },
  chiller: { atlas: null, floorY: 622, azimuth: 0.3, polar: 0.34, turn: 0.7, zoom: 0.34 },
  press: { atlas: null, floorY: 622, azimuth: 0.42, polar: 0.2, turn: 0.7, zoom: 0.36 },
  pallet: { atlas: null, floorY: 622, azimuth: 0.3, polar: 0.3, turn: 0.7, zoom: 0.34 },
  textile: { atlas: null, floorY: 622, azimuth: 0.3, polar: 0.46, turn: 0.7, zoom: 0.34 },
  furnace: { atlas: null, floorY: 622, azimuth: 0.36, polar: 0.26, turn: 0.7, zoom: 0.34 },
  crane: { atlas: null, floorY: 622, azimuth: 0.36, polar: 0.12, turn: 0.7, zoom: 0.34 },
  imm: { atlas: null, floorY: 622, azimuth: 0.42, polar: 0.26, turn: 0.7, zoom: 0.36 },
};
const DOOR_OPEN = 104; const DOOR_START = 28; // degrees

// ── control panel layout (2D rects: x, y, w, h), depth off the plate, side colour, part ──
const PLATE_Z = -2.0;
const CONTROL_BOXES = [
  ...[[474, 100, 116, 12], [468, 112, 13, 168], [484, 168, 106, 11], [484, 222, 106, 11], [422, 282, 168, 12],
    [500, 296, 11, 140], [422, 440, 168, 12], [612, 128, 170, 12], [612, 196, 170, 12],
    ...[0, 1, 2, 3].map((r) => [612, 240 + r * 52, 170, 10]), [612, 462, 170, 10]].map((r) => ({ r, d: 0.62, c: '#a9acca' })),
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
  ...[[384, 112], [504, 32], [544, 112], [664, 32], [704, 112]].map(([x, w]) => ({ r: [x, 70, w, 46], id: 'p-fan' })),
  { r: [384, 120, 112, 462], id: 'p-encl' },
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

export default function Panel3D({ kind = 'control', layout, active, onActive, focus, narrow, atlasRef, snapRef, onReady, onFail }) {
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
  const playRef = useRef(() => {});
  const [zoomed, setZoomed] = useState(false);
  const [moving, setMoving] = useState(null); // null: nothing to play; true / false: playing / paused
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
      let THREE, OrbitControls, studio;
      try {
        studio = await import('./studio3d');
        THREE = studio.bevelledThree();
        ({ OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js'));
      } catch { onFail?.(); return; }
      if (disposed) return;

      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
      } catch { onFail?.(); return; }
      let ratio = Math.min(window.devicePixelRatio || 1, narrowRef.current ? 1.5 : 1.75);
      renderer.setPixelRatio(ratio);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      // neutral tone mapping keeps product colours true (ACES washes reds out)
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate = false; // the model is still: redraw shadows only when a door moves

      const scene = new THREE.Scene();
      const env = studio.studioEnvironment(renderer);
      scene.environment = env.texture;
      scene.environmentIntensity = 0.62;
      scene.background = studio.studioBackdrop();
      const camera = new THREE.PerspectiveCamera(24, 1, 2, 260);
      const shade = studio.studioLights(scene, narrowRef.current);
      const redrawShadows = () => { shade.redraw(); renderer.shadowMap.needsUpdate = true; };

      const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.05, ...o });
      const add = (mesh, { cast = true, receive = true } = {}, parent = scene) => { mesh.castShadow = cast; mesh.receiveShadow = receive; parent.add(mesh); return mesh; };
      const boxMesh = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      const cyl = (r, len, mat, seg = 40) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat); m.rotation.x = Math.PI / 2; return m; };

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 90), new THREE.ShadowMaterial({ opacity: 0.1 }));
      floor.rotation.x = -Math.PI / 2;
      floor.userData.noFit = true;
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
        const geo = new THREE.PlainBoxGeometry(w * S, h * S, d); // fixed vertex order for the atlas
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
      const doors = [];
      const breathe = () => new Promise((r) => { setTimeout(r, 0); }); // let the page draw between the heavy steps
      let motion = null; // see machine-motion.js

      await breathe();
      if (disposed) { renderer.dispose(); return; }
      if (MACHINE_BUILDERS[kind]) {
        const addMats = (id, mats) => { (byPart[id] ||= []).push(...mats); };
        const pts = MACHINE_BUILDERS[kind](THREE, { std, add, boxMesh, cyl, scene, tag, addMats, makeParts, studio });
        motion = pts.motion || null;
        // a part on a moving group gives { obj, off } instead of a fixed point
        layoutRef.current.forEach(({ id }) => { if (pts[id]) anchors[id] = pts[id].obj ? pts[id] : { pos: pts[id] }; });
      } else if (kind !== 'power') {
        const spec = OPEN_SPECS[kind];
        const partTop = {};
        // cabinet
        const ralInner = std('#d3d5d1');
        add(boxMesh(16.6, 0.72, 5.2, std('#1d242c', { roughness: 0.8 }))).position.set(0, 0.36, 0);
        add(boxMesh(16.16, 22.72, 0.12, ralInner)).position.set(0, Y(320), -2.42);
        add(boxMesh(0.14, 22.72, 4.84, ralInner)).position.set(-8.01, Y(320), 0);
        add(boxMesh(0.14, 22.72, 4.84, ralInner)).position.set(8.01, Y(320), 0);
        add(boxMesh(16.16, 0.16, 4.84, ralInner)).position.set(0, Y(36), 0);
        add(boxMesh(16.0, 0.14, 4.7, std('#bcc2c9', { metalness: 0.25 }))).position.set(0, 1.02, 0);
        const pre = layoutRef.current[0].id.split('-')[0]; // every part id starts with the panel's own letter
        const glandMat = std('#aeb7c1', { metalness: 0.55, roughness: 0.32 });
        const domeMat = std('#c3cad2', { metalness: 0.55, roughness: 0.28 });
        [452, 506, 560, 640, 694, 748].forEach((x) => {
          [[new THREE.CylinderGeometry(0.34, 0.34, 0.26, 6), glandMat, 1.22], [new THREE.CylinderGeometry(0.2, 0.3, 0.26, 24), domeMat, 1.48]].forEach(([geo, mat, y], k) => {
            const m = add(new THREE.Mesh(geo, mat)); m.position.set(X(x), y, 0.6); tag(m, `${pre}-glands`, x === 452 ? [k ? domeMat : glandMat] : []);
          });
          add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.0, 12), std('#22272d', { roughness: 0.7 }))).position.set(X(x), 0.6, 0.6);
        });
        // cables from the glands up into the lowest wire duct above them; a gland with no duct above stays spare
        const lowDucts = kind === 'control' ? [[420, 530, 172, 12]] : spec.ducts.filter(([, , w, h]) => w > h);
        const fixed = kind === 'control' ? CONTROL_PARTS : spec.parts;
        [452, 506, 560, 640, 694, 748].forEach((x) => {
          const over = ([rx, , rw]) => x >= rx && x <= rx + rw;
          const y1 = Math.max(0, ...lowDucts.filter(over).map((r) => r[1] + r[3]));
          if (!y1 || fixed.some(({ r }) => over(r) && r[1] + r[3] > y1 + 2)) return;
          const top = Math.max(Y(y1) + 0.1, 2.6);
          const path = new THREE.CatmullRomCurve3([[1.5, 0.6], [1.95, 0.58], [Math.min(top - 0.3, 2.9), PLATE_Z + 0.9], [top, PLATE_Z + 0.32]].map(([y, z]) => new THREE.Vector3(X(x), y, z)));
          add(new THREE.Mesh(new THREE.TubeGeometry(path, 28, 0.13, 10), std('#1d2024', { roughness: 0.6 })));
        });
        anchors[`${pre}-glands`] = { pos: new THREE.Vector3(X(506), 1.5, 1.0) };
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

        // duct under the starters: outgoing motor cables
        add(boxMesh(168 * S, 12 * S, 0.62, std('#a9acca'))).position.set(X(506), Y(536), PLATE_Z + 0.31);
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
        sg.fillStyle = '#b4b6cf'; sg.fillRect(0, 0, 64, 32);
        sg.fillStyle = '#8c8fb2'; for (let k = 0; k < 4; k++) sg.fillRect(6 + k * 16, 4, 5, 24);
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
        const inc = spec.parts.find((q) => q.t === 'mccb' || q.t === 'acb').r;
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

        // LED strip under the roof lights the plate, as in a real cabinet
        add(boxMesh(13.6, 0.16, 0.34, std('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.6 })), { cast: false }).position.set(0, Y(48), 1.5);
        [-4, 4].forEach((lx) => { const lamp = new THREE.PointLight('#fff8ec', 11, 26, 1.6); lamp.position.set(lx, Y(62), 2.0); scene.add(lamp); });
        // wires from every device into the ducts
        studio.addWiring(scene, kind === 'control' ? CONTROL_PARTS : spec.parts, kind === 'control' ? [...CONTROL_BOXES.map((b) => b.r), [422, 530, 168, 12]] : spec.ducts, { S, X, Y, plateZ: PLATE_Z });

        // doors, hinged open, with gasket, hinges and door-mounted parts
        const doorMat = std('#d7d8d3', { roughness: 0.58 });
        const gasketMat = std('#2c3035', { roughness: 0.9 });
        const makeDoor = (sign) => {
          const g = new THREE.Group();
          g.position.set(sign * 8.08, 0, 2.42);
          const dw = 8.06;
          const door = add(boxMesh(dw, 22.4, 0.3, doorMat), {}, g);
          door.position.set(-sign * dw / 2, Y(320), 0);
          tag(door, `${pre}-encl`, sign === 1 ? [doorMat] : []);
          [[dw - 0.8, 0.1, 0, 10.8], [dw - 0.8, 0.1, 0, -10.8], [0.1, 21.6, (dw - 0.8) / 2, 0], [0.1, 21.6, -(dw - 0.8) / 2, 0]].forEach(([w, h, ox, oy]) => {
            const gk = boxMesh(w, h, 0.08, gasketMat);
            gk.position.set(-sign * dw / 2 + ox, Y(320) + oy, -0.19);
            g.add(gk);
          });
          [3.6, 12.1, 20.4].forEach((yy) => { const hg = boxMesh(0.22, 0.9, 0.4, std('#9a9d97', { metalness: 0.5, roughness: 0.4 })); hg.position.set(0, yy, 0); g.add(hg); });
          g.rotation.y = sign * THREE.MathUtils.degToRad(DOOR_OPEN); // open at a steep angle: frames the cabinet
          doors.push({ g, sign });
          scene.add(g);
          return { g, dw };
        };
        const left = makeDoor(-1);
        const right = makeDoor(1);
        if (kind === 'control' || kind === 'vfd') anchors[`${pre}-encl`] = { obj: right.g, off: new THREE.Vector3(-right.dw / 2, 8.2, -0.25) }; // bare door between AC and fan
        if (kind === 'control') {
        // left door: Mitsubishi GOT HMI + Secure Meters energy meter
        const hmiMat = std('#262c34', { roughness: 0.5 });
        const hmi = add(boxMesh(3.0, 3.8, 0.45, hmiMat), {}, left.g);
        hmi.position.set(left.dw / 2, 15.6, -0.38);
        const hmiTex = studio.screenTexture('Line 1');
        const screenMat = std('#ffffff', { map: hmiTex, emissiveMap: hmiTex, roughness: 0.25, emissive: '#ffffff', emissiveIntensity: 0.35 });
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), screenMat);
        screen.rotation.y = Math.PI; screen.position.set(left.dw / 2, 15.6, -0.61); left.g.add(screen);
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
        tag(ac, 'c-ac', [acMat]);
        anchors['c-ac'] = { obj: ac, off: new THREE.Vector3(0, 0, -0.8) };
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
        const doorItem = ({ door, t, y, id, text, title, values, noStop }) => {
          const D = door === 'L' ? left : right;
          const px = door === 'L' ? left.dw / 2 : -right.dw / 2;
          const face = (w, h, map, yy, z) => { const pm = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#ffffff', { map, roughness: 0.3, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.25 })); pm.rotation.y = Math.PI; pm.position.set(px, yy, z); D.g.add(pm); };
          let mesh; let mats = [];
          if (t === 'meter') { // Secure Meters multifunction meter
            const mm = std('#2b3038', { roughness: 0.5 }); mesh = add(boxMesh(2.0, 2.0, 0.4, mm), {}, D.g); mesh.position.set(px, y, -0.35);
            face(1.5, 0.8, lcdTex(text || '415.2V', '#c8f0d4', '#14361f'), y + 0.25, -0.556); mats = [mm];
          } else if (t === 'apfc') { // Secure Meters APFC relay
            const mm = std('#23282e', { roughness: 0.5 }); mesh = add(boxMesh(2.4, 2.4, 0.45, mm), {}, D.g); mesh.position.set(px, y, -0.38);
            face(1.8, 0.9, lcdTex('PF 0.98', '#1a0606', '#ff2b2b'), y + 0.35, -0.61); mats = [mm];
            for (let k = 0; k < 6; k++) { const led = add(cyl(0.07, 0.06, std('#22c55e', { emissive: '#22c55e', emissiveIntensity: 1.2 })), {}, D.g); led.position.set(px - 0.75 + k * 0.3, y - 0.65, -0.62); }
          } else if (t === 'lamps') { // ABB indicating lamps R / Y / B
            const pm = std('#3a3f45'); mesh = add(boxMesh(2.2, 0.8, 0.1, pm), {}, D.g); mesh.position.set(px, y, -0.2); mats = [pm];
            ['#ef4444', '#f59e0b', '#3b82f6'].forEach((c, k) => { const l = add(cyl(0.2, 0.22, std(c, { emissive: c, emissiveIntensity: 1.2, roughness: 0.3 })), {}, D.g); l.position.set(px - 0.6 + k * 0.6, y, -0.36); });
          } else if (t === 'hmi') { // Mitsubishi GOT
            const mm = std('#262c34', { roughness: 0.5 }); mesh = add(boxMesh(4.2, 3.0, 0.45, mm), {}, D.g); mesh.position.set(px, y, -0.38); mats = [mm];
            face(3.8, 2.45, studio.screenTexture(title, values), y, -0.61);
          } else if (t === 'goc') { // Mitsubishi GOC: live values going out to the cloud
            const mm = std('#262c34', { roughness: 0.5 }); mesh = add(boxMesh(2.9, 3.3, 0.4, mm), {}, D.g); mesh.position.set(px, y, -0.36); mats = [mm];
            face(2.5, 1.7, studio.screenTexture('MQTT \u2192 Cloud', ['118 kW', '0.98 PF', 'Online']), y + 0.5, -0.565);
            for (let k = 0; k < 6; k++) { const b = add(boxMesh(0.32, 0.3, 0.08, std('#4a525c')), {}, D.g); b.position.set(px - 1.05 + k * 0.42, y - 0.85, -0.6); }
          } else if (t === 'pid') { // four temperature controllers
            const pm = std('#23282e', { roughness: 0.5 });
            const pt = (sv, pv) => { const c = document.createElement('canvas'); c.width = c.height = 192; const q = c.getContext('2d'); q.fillStyle = '#16191d'; q.fillRect(0, 0, 192, 192); q.textAlign = 'center'; q.font = 'bold 62px monospace'; q.fillStyle = '#ff4a3c'; q.fillText(pv, 96, 70); q.font = 'bold 46px monospace'; q.fillStyle = '#4ade80'; q.fillText(sv, 96, 124); q.fillStyle = '#4a525c'; for (let k = 0; k < 4; k++) q.fillRect(14 + k * 43, 146, 34, 26); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x; };
            [[-1, 1, '180', '180'], [1, 1, '195', '194'], [-1, -1, '210', '209'], [1, -1, '210', '211']].forEach(([sx, sy, sv, pv], k) => {
              const m = add(boxMesh(1.7, 1.7, 0.4, pm), {}, D.g); m.position.set(px + sx * 1.0, y + sy * 1.0, -0.35);
              const f = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.45), std('#ffffff', { map: pt(sv, pv), roughness: 0.3, emissive: '#ffffff', emissiveIntensity: 0.3 })); f.material.emissiveMap = f.material.map; f.rotation.y = Math.PI; f.position.set(px + sx * 1.0, y + sy * 1.0, -0.556); D.g.add(f);
              if (k) tag(m, id, []); else { mesh = m; mats = [pm]; }
            });
            anchors[id] = { pos: null, obj: D.g, off: new THREE.Vector3(px, y, -0.7) };
          } else if (t === 'amf') { // mains-failure controller: source status and mode keys
            const mm = std('#23282e', { roughness: 0.5 }); mesh = add(boxMesh(4.0, 3.2, 0.45, mm), {}, D.g); mesh.position.set(px, y, -0.38); mats = [mm];
            const c = document.createElement('canvas'); c.width = 384; c.height = 300; const q = c.getContext('2d');
            q.fillStyle = '#2b323a'; q.fillRect(0, 0, 384, 300); q.fillStyle = '#c9e7ff'; q.fillRect(92, 20, 200, 96);
            q.fillStyle = '#123258'; q.font = 'bold 28px monospace'; q.fillText('MAINS OK', 116, 58); q.fillText('415V 50Hz', 108, 96);
            q.strokeStyle = '#c9ced4'; q.lineWidth = 5; q.beginPath(); q.moveTo(40, 160); q.lineTo(344, 160); q.stroke();
            [[48, '#22c55e', 'MAINS'], [192, '#22c55e', 'LOAD'], [336, '#5b636c', 'DG']].forEach(([x, col, l]) => { q.fillStyle = col; q.beginPath(); q.arc(x, 160, 14, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.font = 'bold 20px sans-serif'; q.textAlign = 'center'; q.fillText(l, x, 200); });
            [['#c5342c', 'STOP'], ['#2a4a72', 'MAN'], ['#1f9d4d', 'AUTO'], ['#4a525c', 'TEST']].forEach(([col, l], k) => { q.fillStyle = col; q.fillRect(22 + k * 88, 226, 76, 50); q.fillStyle = '#ffffff'; q.font = 'bold 20px sans-serif'; q.fillText(l, 60 + k * 88, 258); });
            const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; face(3.7, 2.9, x, y, -0.61);
          } else if (t === 'pilot' || t === 'estop') { // push buttons, selector, emergency stop
            const pm = std('#3a3f45'); const ring = std('#d4d8dc', { metalness: 0.75, roughness: 0.25 }); const red = std('#d0342c', { roughness: 0.35 });
            const mush = (x, yy, s) => { const parts = [[boxMesh(1.5 * s, 1.5 * s, 0.1, std('#f5c518', { roughness: 0.45 })), -0.24], [cyl(0.32 * s, 0.34, std('#2a2f35')), -0.42], [cyl(0.52 * s, 0.24, red), -0.66]]; parts.forEach(([m, z]) => { add(m, {}, D.g).position.set(x, yy, z); tag(m, id, []); }); };
            if (t === 'estop') {
              const ym = std('#f5c518', { roughness: 0.45 }); mesh = add(boxMesh(2.5, 2.5, 0.5, ym), {}, D.g); mesh.position.set(px, y, -0.4); mats = [ym];
              [[cyl(0.55, 0.3, std('#2a2f35')), -0.75], [cyl(0.88, 0.32, red), -1.0]].forEach(([m, z]) => { add(m, {}, D.g).position.set(px, y, z); tag(m, id, []); });
            } else {
              mesh = add(boxMesh(4.6, 1.9, 0.1, pm), {}, D.g); mesh.position.set(px, y, -0.2); mats = [pm];
              [['#1f9d4d', 1.7], ['#d0342c', 0.7], ['#1e5faa', -0.3]].slice(0, noStop ? 3 : 2).forEach(([c, dx]) => { [[cyl(0.36, 0.14, ring), -0.3], [cyl(0.27, 0.26, std(c, { roughness: 0.4 })), -0.4]].forEach(([m, z]) => { add(m, {}, D.g).position.set(px + dx, y, z); tag(m, id, []); }); });
              const sx = noStop ? -1.5 : -0.3;
              [[cyl(0.4, 0.12, ring), -0.3], [cyl(0.33, 0.2, std('#202327')), -0.38]].forEach(([m, z]) => { add(m, {}, D.g).position.set(px + sx, y, z); tag(m, id, []); });
              const kb = add(boxMesh(0.18, 0.62, 0.24, std('#202327')), {}, D.g); kb.position.set(px + sx, y, -0.56); kb.rotation.z = 0.6; tag(kb, id, []);
              if (!noStop) mush(px - 1.5, y, 1);
            }
          } else if (t === 'keys') { // trapped-key station: three coded locks, one key in place
            const ym = std('#c9ced4', { metalness: 0.6, roughness: 0.35 }); mesh = add(boxMesh(4.4, 2.0, 0.5, ym), {}, D.g); mesh.position.set(px, y, -0.4); mats = [ym];
            [-1.4, 0, 1.4].forEach((dx, k) => {
              const l = add(cyl(0.5, 0.3, std('#f5c518', { roughness: 0.45 })), {}, D.g); l.position.set(px + dx, y, -0.76); tag(l, id, []);
              const s = add(boxMesh(0.12, 0.5, 0.04, std('#1d2024')), {}, D.g); s.position.set(px + dx, y, -0.92);
              if (k < 2) { const kk = add(boxMesh(0.16, 0.62, 0.7, std('#d9dde1', { metalness: 0.8, roughness: 0.25 })), {}, D.g); kk.scale.z = 0.5; kk.position.set(px + dx, y, -1.05); tag(kk, id, []); const tg = add(boxMesh(0.2, 0.9, 0.5, std(k ? '#1e5faa' : '#d0342c')), {}, D.g); tg.scale.z = 0.5; tg.position.set(px + dx, y, -1.32); tag(tg, id, []); }
            });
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

        // top cable entry: a gland plate on the roof over each cable alley, cables leaving to the back
        const nutMat = std('#aeb7c1', { metalness: 0.55, roughness: 0.32 });
        const sheath = std('#1d2024', { roughness: 0.6 });
        const roofY = Y(56) + 0.36;
        [520, 680].forEach((cx, side) => {
          const gp = add(boxMesh(1.5, 0.08, 2.4, nutMat)); gp.position.set(X(cx), roofY + 0.04, FRONT_Z - 1.7); tag(gp, 'p-glands', side ? [] : [nutMat]);
          [-0.36, 0.36].forEach((dx) => [-1.0, -1.75, -2.4].forEach((dz) => {
            const px = X(cx) + dx, pz = FRONT_Z + dz;
            const nut = add(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.22, 6), nutMat)); nut.position.set(px, roofY + 0.19, pz); tag(nut, 'p-glands', []);
            const dome = add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 0.2, 20), nutMat)); dome.position.set(px, roofY + 0.4, pz); tag(dome, 'p-glands', []);
            const back = FRONT_Z - depth - 0.35;
            const path = new THREE.CatmullRomCurve3([[pz, 0.45], [pz, 0.8], [pz - 0.45, 1.15], [back + 0.5, 1.15], [back, 0.7], [back, -1.5]].map(([z, y]) => new THREE.Vector3(px, roofY + y + (dz + 1.7) * 0.18 * (y > 0.7 ? 1 : 0), z)));
            add(new THREE.Mesh(new THREE.TubeGeometry(path, 36, 0.11, 10), sheath));
          }));
        });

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
        // Secure Meters MFM face: brand strip, three-line LCD, keys
        const mfmTex = (rows) => faceTex((q) => {
          q.fillStyle = '#23282e'; q.fillRect(0, 0, 256, 256);
          q.fillStyle = '#ffffff'; q.font = 'bold 30px sans-serif'; q.textAlign = 'center'; q.fillText('SECURE', 128, 36);
          q.fillStyle = '#c8f0d4'; q.fillRect(20, 50, 216, 146);
          q.fillStyle = '#14361f'; q.font = 'bold 40px monospace';
          rows.forEach((r, k) => q.fillText(r, 128, 88 + k * 46));
          q.fillStyle = '#4a525c'; for (let k = 0; k < 4; k++) q.fillRect(24 + k * 54, 212, 44, 26);
        }, 256, 256);
        const tripT = faceTex((q) => { q.fillStyle = '#20252b'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#7fb2e5'; q.fillRect(20, 18, 140, 70); q.fillStyle = '#0d2a48'; q.font = 'bold 30px monospace'; q.fillText('1250A', 30, 64); q.fillStyle = '#e30613'; q.fillRect(180, 20, 56, 20); q.fillStyle = '#ffffff'; q.font = 'bold 15px sans-serif'; q.fillText('ACB', 190, 36); }, 256, 128);
        const facePlane = (w, h, map, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#ffffff', { map, roughness: 0.35 })); m.position.set(X(x), Y(y), z); scene.add(m); return m; };
        const bezel = std('#2a2f35', { roughness: 0.5 });
        const mfm = (x, y, rows, size = 0.98) => {
          tag(at(boxMesh(size, size, 0.2, bezel), x, y, zf + 0.1), 'p-door', []);
          const f = facePlane(size * 0.9, size * 0.9, mfmTex(rows), x, y, zf + 0.206);
          f.material.emissive.set('#ffffff'); f.material.emissiveMap = f.material.map; f.material.emissiveIntensity = 0.18;
        };
        // ABB pilot devices: chrome ring on a legend plate, then the actuator
        const green = std('#1f9d4d', { roughness: 0.4 });
        const chrome = std('#d4d8dc', { metalness: 0.75, roughness: 0.25 });
        const pilot = (m) => { tag(m, 'p-pilot', []); return m; };
        const pushButton = (mat, x, y) => { pilot(at(cyl(0.27, 0.1, chrome), x, y, zf + 0.05)); pilot(at(cyl(0.2, 0.2, mat), x, y, zf + 0.12)); };
        const legendT = (text, bg, fg) => faceTex((q) => { q.fillStyle = bg; q.fillRect(0, 0, 256, 64); q.fillStyle = fg; q.font = 'bold 34px sans-serif'; q.textAlign = 'center'; q.fillText(text, 128, 44); }, 256, 64);
        // emergency stop: yellow plate, red mushroom head
        pilot(at(boxMesh(1.3, 1.3, 0.08, std('#f5c518', { roughness: 0.45 })), 420, 384, zf + 0.04));
        pilot(at(cyl(0.3, 0.3, bezel), 420, 384, zf + 0.2));
        pilot(at(cyl(0.44, 0.2, red), 420, 384, zf + 0.42));
        facePlane(1.2, 0.3, legendT('E-STOP', '#f5c518', '#1d2024'), 420, 406, zf + 0.012);
        // selector switch: ring, knob and white pointer, turned to AUTO
        pilot(at(cyl(0.4, 0.1, chrome), 460, 384, zf + 0.05));
        pilot(at(cyl(0.33, 0.16, black), 460, 384, zf + 0.12));
        const knob = pilot(at(boxMesh(0.18, 0.62, 0.24, black), 460, 384, zf + 0.28)); knob.rotation.z = -0.6;
        const mark = at(boxMesh(0.05, 0.26, 0.02, white), 460 + 0.1 / S, 384 - 0.15 / S, zf + 0.41); mark.rotation.z = -0.6;
        facePlane(1.3, 0.3, legendT('MAN  AUTO', '#eef0f1', '#1d2024'), 460, 365, zf + 0.012);
        [121, 197, 273, 349, 425, 501].forEach((y, i) => {
          const x = 542;
          // door-coupled MCCB rotary handle: square base + lever
          at(boxMesh(0.62, 0.62, 0.12, std('#3a3f45')), x + 66, y + 34, zf + 0.06);
          const lever = at(boxMesh(0.2, 0.74, 0.22, black), x + 66, y + 34, zf + 0.23);
          lever.rotation.z = i === 4 ? Math.PI / 2 : 0.0;
          // one MFM per feeder
          mfm(x + 25, y + 51, [['415.2V', '182.4A', '118 kW'], ['414.8V', '96.1A', '61 kW'], ['415.0V', '44.7A', '29 kW'], ['415.1V', '0.0A', '0 kW'], ['414.9V', '0.0A', '0 kW'], ['239.6V', '18.3A', '4 kW']][i]);
          // start (green) and stop (red) push buttons
          pushButton(green, x + 86, y + 34);
          pushButton(red, x + 102, y + 34);
          [['#ef4444', 'r', 14], ['#f59e0b', 'a', 24], ['#22c55e', 'g', 34]].forEach(([c, k, dx]) => {
            pilot(at(cyl(0.13, 0.12, lampMat(c, FEEDER_LIT[i] === k)), x + dx, y + 15, zf + 0.06));
          });
          at(boxMesh(0.14, 0.7, 0.28, handle), x + 112, y + 36, zf + 0.14);
        });
        // incomer: R/Y/B lamps, ACB handle, door handle
        [['#ef4444', 452], ['#f59e0b', 466], ['#3b82f6', 480]].forEach(([c, x]) => tag(at(cyl(0.15, 0.12, lampMat(c, true)), x, 151, zf + 0.06), 'p-pilot', []));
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

        // Secure Meters MFM in the incomer, changeover, drive and heater compartments
        mfm(421, 151, ['415.2V', '864.0A', '598 kW'], 1.4);
        mfm(732, 196, ['415.0V', '50.0Hz', 'MAINS']);
        mfm(760, 333, ['414.7V', '72.5A', '45 kW']);
        mfm(737, 492, ['415.1V', '60.2A', '43 kW'], 1.24);
        at(boxMesh(0.16, 1.6, 0.3, handle), 488, 350, zf + 0.15);
        // ATS selector, drive-door handle, heater push buttons
        at(cyl(0.36, 0.32, black), 790, 195, zf + 0.16);
        at(boxMesh(0.14, 0.66, 0.12, white), 790, 195, zf + 0.34);
        at(boxMesh(0.16, 1.2, 0.3, handle), 808, 335, zf + 0.15);
        at(cyl(0.24, 0.22, black), 738, 530, zf + 0.11);
        at(cyl(0.24, 0.22, red), 756, 530, zf + 0.11);

        layoutRef.current.forEach((p) => { anchors[p.id] = { pos: p.id === 'p-glands' ? new THREE.Vector3(X(680), roofY + 0.45, FRONT_Z - 0.7) : new THREE.Vector3(X(p.hx), Y(p.hy), FRONT_Z + 0.3) }; });
      }

      await breathe();
      if (disposed) { renderer.dispose(); return; }
      studio.mergeForDrawing(scene, [...doors.map((d) => d.g), ...(motion?.movers || [])]);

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

      // selection: a blue outline around the part; product colours stay true
      const outline = studio.outliner(scene);
      let dirty = true;
      highlightRef.current = (id) => { outline.set(pickables.filter((m) => m.userData.part === id)); dirty = true; };

      // machine movement: plays by itself (once on phones, never under reduced motion),
      // stops for a clicked part and eases back to the still view the parts are shown in
      const rest = motion?.state(0);
      let pose = rest; let clock = 0; let speed = 0;
      let wanted = Boolean(motion) && !still; // the visitor has not paused it
      let settle = null; // easing back to rest: { from, k, speed }
      let inView = false;
      const show = (s, dt) => { pose = s; motion.apply(s, dt); outline.sync(); if (!motion.lightOnly) { shade.redrawNext(); renderer.shadowMap.needsUpdate = true; } dirty = true; };
      const atRest = (fn) => { if (!motion) return fn(); const now = pose; motion.apply(rest, 0); const out = fn(); motion.apply(now, 0); return out; };
      const settleDown = () => {
        if (!motion || pose === rest) return;
        if (still) { clock = 0; show(rest, 0); redrawShadows(); } else settle ||= { from: pose, k: 0, speed };
      };
      const setWanted = (on) => { wanted = on; setMoving(on); if (!on) { redrawShadows(); dirty = true; } };
      const dropMotion = () => { settleDown(); wanted = false; setMoving(null); }; // this device is struggling: stay still
      playRef.current = () => setWanted(!wanted);
      setMoving(motion ? wanted : null);
      // returns true when it moved something
      const moveOn = (dt) => {
        if (settle) {
          settle.k = Math.min(1, settle.k + dt / 0.9);
          const k = settle.k * settle.k * (3 - 2 * settle.k);
          show(mix(settle.from, rest, k), dt * settle.speed * (1 - k));
          if (settle.k === 1) { pose = rest; clock = 0; speed = 0; settle = null; redrawShadows(); }
          return true;
        }
        const run = wanted && inView && !zoomedIn && !intro;
        speed = run ? Math.min(1, speed + dt / 0.6) : 0; // spinning parts run up gently
        if (!run) return false;
        clock += dt;
        if (clock >= motion.period) {
          clock %= motion.period;
          if (narrowRef.current) { clock = 0; pose = { ...rest }; setWanted(false); settleDown(); return true; }
        }
        show(motion.state(clock), dt * speed);
        return true;
      };

      // focus: clicking / tapping a part eases the camera toward it
      const anchorAt = (a, out) => (a.obj ? a.obj.localToWorld(out.copy(a.off)) : out.copy(a.pos));
      const focusTarget = new THREE.Vector3();
      let focusDist = 0;
      focusRef.current = (id) => {
        const a = anchors[id];
        if (!a) return;
        intro = null;
        atRest(() => focusTarget.copy(baseTarget).lerp(anchorAt(a, new THREE.Vector3()), 0.92));
        settleDown();
        focusDist = baseDist * M.zoom;
        // parts on an open door are seen edge-on from the front: turn to face the door,
        // and turn back for the next part inside the cabinet
        const door = a.obj && doors.find(({ g }) => a.obj === g || a.obj.parent === g);
        focusAz = door ? azimuth - door.sign * (M.turn - 0.02) : facingDoor ? azimuth : null;
        facingDoor = Boolean(door);
        focusing = zoomedIn = true;
        setZoomed(true);
      };
      resetRef.current = () => {
        focusTarget.copy(baseTarget);
        focusDist = baseDist;
        focusAz = facingDoor ? azimuth : null; facingDoor = false;
        focusing = true; zoomedIn = false;
        setZoomed(false);
      };

      // controls: a gentle turn. On touch, sideways drags turn the model and
      // vertical swipes keep scrolling the page.
      const azimuth = M.azimuth + (narrowRef.current && MACHINE_BUILDERS[kind] ? 0.3 : 0);
      const dir0 = new THREE.Vector3().setFromSphericalCoords(1, Math.PI / 2 - M.polar, azimuth);
      const baseTarget = new THREE.Vector3();
      let baseDist = 60;
      let focusing = false;
      let zoomedIn = false;
      let focusAz = null;
      let intro = still ? null : { t: 0 }; // opening move: the camera glides in from further back and to one side
      let facingDoor = false;
      const orbit = new THREE.Spherical();
      const controls = new OrbitControls(camera, canvas);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.rotateSpeed = 0.45;
      controls.minAzimuthAngle = azimuth - M.turn;
      controls.maxAzimuthAngle = azimuth + M.turn;
      controls.minPolarAngle = Math.PI / 2 - Math.max(0.36, M.polar + 0.18);
      controls.maxPolarAngle = Math.PI / 2 - 0.01;
      canvas.style.touchAction = 'pan-y';
      controls.addEventListener('start', () => { intro = null; });
      const glide = () => {
        const e = 1 - (1 - intro.t) ** 4; // starts at once, settles slowly
        orbit.setFromVector3(dir0);
        orbit.theta += 0.34 * (1 - e); orbit.phi -= 0.07 * (1 - e); orbit.radius = baseDist * (1 + 0.22 * (1 - e));
        controls.target.copy(baseTarget); camera.position.setFromSpherical(orbit).add(baseTarget);
        dirty = true;
      };

      // framing: the whole model fills the stage, whatever its size or shape
      const contact = studio.contactShadow(renderer, scene);
      const fine = window.matchMedia('(pointer: fine)').matches && !narrowRef.current;
      let ao = null;
      if (fine) { try { ao = studio.aoPipeline(renderer, scene, camera); } catch { ao = null; } }
      const resize = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        renderer.setPixelRatio(ratio);
        renderer.setSize(w, h, false);
        ao?.setSize(w, h, ratio);
        outline.setSize(w, h);
        dirty = true;
      };
      const fit = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const angles = doors.map(({ g }) => g.rotation.y);
        doors.forEach(({ g, sign }) => { g.rotation.y = sign * THREE.MathUtils.degToRad(DOOR_OPEN); });
        const f = atRest(() => studio.frameModel(scene, camera, dir0, narrowRef.current ? 0.95 : 0.9, 0.86));
        doors.forEach(({ g }, i) => { g.rotation.y = angles[i]; });
        baseTarget.copy(f.target); baseDist = f.dist;
        if (!zoomedIn) {
          const dir = camera.position.lengthSq() ? camera.position.clone().sub(controls.target).normalize() : dir0;
          controls.target.copy(baseTarget);
          camera.position.copy(baseTarget).addScaledVector(dir, baseDist);
          focusing = false;
        }
        resize();
      };
      fit();
      highlightRef.current(activeRef.current);
      const ro = new ResizeObserver(fit);
      ro.observe(wrap);

      // hover / tap picking
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const pick = (e) => {
        if (e.type === 'pointermove' && e.buttons) return; // turning, not pointing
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

      // overlay: hotspots follow the parts
      const overlay = overlayRef.current;
      const v = new THREE.Vector3();
      const updateOverlay = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        layoutRef.current.forEach((p) => {
          const a = anchors[p.id];
          const hot = a && overlay.querySelector(`[data-hot="${p.id}"]`);
          if (!hot) return;
          anchorAt(a, v).project(camera);
          const px = (v.x + 1) / 2 * w, py = (1 - v.y) / 2 * h;
          hot.style.transform = `translate(${px}px, ${py}px)`;
          hot.style.visibility = v.z < 1 && px > 6 && px < w - 6 && py > 6 && py < h - 6 ? 'visible' : 'hidden';
        });
      };

      // doors swing open once, when the panel first appears
      const swing = (deg) => doors.forEach(({ g, sign }) => { g.rotation.y = sign * THREE.MathUtils.degToRad(deg); });
      let opening = doors.length > 0 && !still;
      let openAt = 0;
      if (opening) swing(DOOR_START);
      scene.updateMatrixWorld(true);
      outline.sync();
      contact.update();
      redrawShadows();

      // render only while on screen, and only when something changed
      let visible = true;
      let built = false; let first = true; let shown = false; let lastIntro = 0;
      let last = 0; let slow = 0; let lastTick = 0; let lastMove = 0; let slowMoves = 0;
      const loop = (now = 0) => {
        cancelAnimationFrame(raf);
        if (disposed || !built || !visible || document.hidden) return;
        raf = requestAnimationFrame(loop);
        if (opening && shown) {
          openAt ||= now + 250;
          const k = Math.min(1, Math.max(0, (now - openAt) / 1300));
          swing(DOOR_START + (DOOR_OPEN - DOOR_START) * (1 - (1 - k) ** 3));
          redrawShadows();
          dirty = true;
          if (k === 1) { opening = false; scene.updateMatrixWorld(true); contact.update(); }
          scene.updateMatrixWorld(true); outline.sync();
        }
        if (motion && !first && (!narrowRef.current || now - lastMove > 30)) { // phones: 30 frames a second is enough
          const gap = now - lastMove; lastMove = now;
          const moved = moveOn(Math.min(gap, 60) / 1000);
          if (moved && narrowRef.current && gap < 1000) {
            slowMoves = gap > 60 ? slowMoves + 1 : Math.max(0, slowMoves - 1);
            if (slowMoves > 14) { slowMoves = 0; dropMotion(); }
          }
        }
        if (intro) {
          if (shown) intro.t = Math.min(1, intro.t + Math.min(now - lastIntro, 34) / 1700);
          lastIntro = now; glide();
          if (intro.t === 1) intro = null;
        }
        if (focusing) {
          const k = still ? 1 : 0.09;
          const off = camera.position.clone().sub(controls.target);
          controls.target.lerp(focusTarget, k);
          const len = off.length() + (focusDist - off.length()) * k;
          let turnLeft = 0;
          if (focusAz !== null) {
            orbit.setFromVector3(off);
            orbit.theta += (focusAz - orbit.theta) * k;
            turnLeft = Math.abs(focusAz - orbit.theta);
            off.setFromSpherical(orbit);
          }
          camera.position.copy(controls.target).add(off.normalize().multiplyScalar(len));
          if (controls.target.distanceTo(focusTarget) < 0.01 && Math.abs(len - focusDist) < 0.01 && turnLeft < 0.002) focusing = false;
          dirty = true;
        }
        if (controls.update()) dirty = true;
        if (tick && now - lastTick > 40) { lastTick = now; tick(); dirty = true; }
        if (!dirty) { last = 0; return; }
        dirty = false;
        // slower machines: lower the resolution first, then drop the extra shading
        if (last && fine && (!tick || (motion && wanted)) && !intro) {
          slow = now - last > 34 ? slow + 1 : Math.max(0, slow - 1);
          if (slow > 14) {
            slow = 0;
            if (ratio > 1.25) ratio = 1.25; else if (ao) { ao.dispose(); ao = null; } else if (motion && wanted) dropMotion();
            resize(); dirty = false;
          }
        }
        last = now;
        if (ao) ao.render(); else renderer.render(scene, camera);
        updateOverlay();
        // the first frame is drawn unseen (it is the slow one); the view fades in from the second
        if (first) { first = false; last = 0; dirty = true; } else if (!shown) { shown = true; last = 0; lastIntro = now; onReady?.(); }
      };
      if (snapRef) {
        snapRef.current = () => {
          if (ao) ao.render(); else renderer.render(scene, camera); // same task as the copy, so the picture is still there
          const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
          c.getContext('2d').drawImage(canvas, 0, 0); return c;
        };
      }
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { dirty = true; loop(); } }, { rootMargin: '100px' });
      io.observe(wrap);
      const seen = new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.3 }); // movement waits until a good part of it is on screen
      seen.observe(wrap);
      const onVis = () => { if (!document.hidden) { dirty = true; loop(); } };
      document.addEventListener('visibilitychange', onVis);

      let compiling = Promise.resolve();
      cleanup = () => {
        if (snapRef) snapRef.current = null;
        cancelAnimationFrame(raf);
        io.disconnect(); seen.disconnect(); ro.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        canvas.removeEventListener('pointermove', pick);
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointerup', onUp);
        controls.dispose();
        // leaving while the materials are still being compiled: let that finish before releasing them
        compiling.finally(() => {
          scene.traverse((o) => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach((m) => { m.map?.dispose?.(); m.emissiveMap?.dispose?.(); m.dispose?.(); }); });
          scene.background?.dispose(); env.dispose(); contact.dispose(); outline.dispose(); ao?.dispose();
          renderer.dispose();
        });
      };

      // compile the materials before the first frame, off the main thread where the browser can
      try { if (ao) renderer.setRenderTarget(ao.target); compiling = renderer.compileAsync(scene, camera).catch(() => {}); renderer.setRenderTarget(null); await Promise.race([compiling, new Promise((r) => { setTimeout(r, 1500); })]); } catch { renderer.setRenderTarget(null); }
      built = true;
      if (!disposed) loop();
    })();

    return () => { disposed = true; cleanup(); };
  }, [kind]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={wrapRef} className="p3">
      <canvas ref={canvasRef} className="p3-canvas" />
      {zoomed && (
        <button type="button" className="p3-reset" onClick={() => resetRef.current()}>Full view</button>
      )}
      {moving !== null && !zoomed && (
        <button type="button" className="p3-reset p3-play" onClick={() => playRef.current()} aria-label={moving ? 'Pause the machine' : 'Run the machine'}>{moving ? 'Pause' : 'Play'}</button>
      )}
      <div ref={overlayRef} className="p3-overlay" aria-hidden="true">
        {layout.map((p) => (
          <button key={p.id} type="button" data-hot={p.id} tabIndex={-1}
            className={`p3-hot${active === p.id ? ' is-active' : ''}`}
            onMouseEnter={() => onActive(p.id)} onClick={() => { onActive(p.id); focusRef.current(p.id); }}>
            <span className="p3-hot-n">{p.n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
