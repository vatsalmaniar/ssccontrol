// Studio look shared by every 3D panel and machine: bevelled edges, softbox
// lighting, contact shadow, ambient occlusion, selection outline, wiring and
// automatic framing. Loaded together with three.js (see Panel3D.jsx).

import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { HorizontalBlurShader } from 'three/examples/jsm/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/examples/jsm/shaders/VerticalBlurShader.js';

// three.js with one swap: every BoxGeometry gets a small bevel, so edges catch
// the light like sheet metal and moulded plastic do. Equal boxes share geometry.
export function bevelledThree() {
  const cache = new Map();
  function BevelBox(w, h, d) {
    const k = `${w.toFixed(4)},${h.toFixed(4)},${d.toFixed(4)}`;
    if (!cache.has(k)) {
      const min = Math.min(w, h, d);
      cache.set(k, min < 0.015
        ? new T.BoxGeometry(w, h, d)
        : new RoundedBoxGeometry(w, h, d, min > 1.2 ? 2 : 1, Math.min(0.075, min * 0.17)));
    }
    return cache.get(k);
  }
  return { ...T, BoxGeometry: BevelBox, PlainBoxGeometry: T.BoxGeometry };
}

// photo-studio surroundings: a big overhead softbox, two side strips and a dim floor
export function studioEnvironment(renderer) {
  const s = new T.Scene();
  const panel = (w, h, power, pos) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color().setScalar(power), side: T.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); s.add(m);
  };
  s.add(new T.Mesh(new T.SphereGeometry(30, 32, 16), new T.MeshBasicMaterial({ color: new T.Color().setScalar(0.78), side: T.BackSide })));
  panel(22, 14, 5, [0, 18, 5]);
  panel(6, 22, 4, [-19, 5, 9]);
  panel(4, 20, 3, [19, 4, 7]);
  panel(26, 5, 1.6, [0, 7, 21]);
  const floor = new T.Mesh(new T.CircleGeometry(28, 32), new T.MeshBasicMaterial({ color: new T.Color().setScalar(0.4) }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -9; s.add(floor);
  const pmrem = new T.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(s, 0.03);
  pmrem.dispose();
  s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return rt;
}

// backdrop: soft vertical gradient, like seamless studio paper
export function studioBackdrop() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  const l = g.createLinearGradient(0, 0, 0, 512);
  l.addColorStop(0, '#f7f8fa'); l.addColorStop(0.6, '#eef0f3'); l.addColorStop(1, '#e3e6eb');
  g.fillStyle = l; g.fillRect(0, 0, 256, 512);
  // a little grain hides the banding of a slow gradient
  const px = g.getImageData(0, 0, 256, 512);
  for (let i = 0; i < px.data.length; i += 4) { const n = Math.random() * 3 - 1.5; px.data[i] += n; px.data[i + 1] += n; px.data[i + 2] += n; }
  g.putImageData(px, 0, 0);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  return t;
}

// key light split into three slightly offset lamps: shadow edges turn soft
export function studioLights(scene, small) {
  const lights = []; let turn = 0;
  scene.add(new T.HemisphereLight('#ffffff', '#c9cdd4', 0.35));
  [[-9, 30, 42], [-5.5, 32.5, 43], [-7.5, 28, 45]].forEach((p) => {
    const k = new T.DirectionalLight('#fffaf3', 0.62);
    k.position.set(...p);
    k.castShadow = true;
    k.shadow.mapSize.setScalar(small ? 1024 : 2048);
    Object.assign(k.shadow.camera, { left: -24, right: 24, top: 28, bottom: -8, near: 1, far: 100 });
    k.shadow.bias = -0.0006; k.shadow.normalBias = 0.025;
    k.shadow.autoUpdate = false;
    scene.add(k); lights.push(k);
  });
  return {
    redraw: () => lights.forEach((k) => { k.shadow.needsUpdate = true; }),
    // while something moves, one light per frame: a third of the work, and no eye can tell
    redrawNext: () => { turn = (turn + 1) % lights.length; lights[turn].shadow.needsUpdate = true; },
  };
}

const skip = (o) => o.userData.noAO || (o.isMesh && [].concat(o.material)[0].transparent) || o.isLine || o.isSprite;
const hideWhere = (scene, test) => {
  const off = [];
  scene.traverse((o) => { if (o.visible && test(o)) { o.visible = false; off.push(o); } });
  return () => off.forEach((o) => { o.visible = true; });
};

// blurred footprint of everything near the floor: seats the model on the ground
export function contactShadow(renderer, scene, w = 52, d = 30) {
  const N = 1024;
  const a = new T.WebGLRenderTarget(N, N); const b = new T.WebGLRenderTarget(N, N);
  const plane = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: a.texture, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
  plane.rotation.x = -Math.PI / 2; plane.scale.y = -1; plane.position.y = 0.002;
  plane.material.side = T.DoubleSide;
  plane.userData.noAO = plane.userData.noFit = true;
  scene.add(plane);
  const cam = new T.OrthographicCamera(-w / 2, w / 2, d / 2, -d / 2, 0, 2.6);
  cam.rotation.x = Math.PI / 2; cam.updateMatrixWorld();
  const depth = new T.MeshDepthMaterial({ side: T.DoubleSide });
  depth.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1.0 - fragCoordZ \), opacity \);/, 'gl_FragColor = vec4( vec3( 0.0 ), 1.0 - fragCoordZ );');
  };
  const quad = new FullScreenQuad();
  const hb = new T.ShaderMaterial(HorizontalBlurShader); const vb = new T.ShaderMaterial(VerticalBlurShader);
  hb.depthTest = vb.depthTest = false;
  const update = () => {
    const show = hideWhere(scene, (o) => skip(o) || o.userData.noGround); // a load that travels leaves no mark behind
    const bg = scene.background; scene.background = null;
    const alpha = renderer.getClearAlpha(); renderer.setClearAlpha(0);
    scene.overrideMaterial = depth;
    renderer.setRenderTarget(a); renderer.clear(); renderer.render(scene, cam);
    scene.overrideMaterial = null;
    [2.4, 1.1, 0.5].forEach((r) => {
      hb.uniforms.tDiffuse.value = a.texture; hb.uniforms.h.value = (r * d / w) / 256;
      quad.material = hb; renderer.setRenderTarget(b); quad.render(renderer);
      vb.uniforms.tDiffuse.value = b.texture; vb.uniforms.v.value = r / 256;
      quad.material = vb; renderer.setRenderTarget(a); quad.render(renderer);
    });
    renderer.setRenderTarget(null); renderer.setClearAlpha(alpha);
    scene.background = bg; show();
  };
  return { update, dispose: () => { a.dispose(); b.dispose(); hb.dispose(); vb.dispose(); depth.dispose(); quad.dispose(); } };
}

// desktop pipeline: multisampled render + ambient occlusion in the gaps
export function aoPipeline(renderer, scene, camera) {
  const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4, stencilBuffer: true });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, 4, 4);
  ao.blendIntensity = 0.75;
  ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1, scale: 1.1, samples: 16 });
  ao.updatePdMaterial({ lumaPhi: 3, depthPhi: 0.6, normalPhi: 3, radius: 14, rings: 3, samples: 16 });
  // occlusion is soft, so half resolution looks the same at a quarter of the cost
  const fullSize = ao.setSize.bind(ao);
  ao.setSize = (w, h) => { const k = w > 1400 ? 0.5 : 0.75; fullSize(Math.round(w * k), Math.round(h * k)); };
  // glass, lines and the selection outline must not cast occlusion
  let show = null;
  let bg = null;
  ao.overrideVisibility = () => { show = hideWhere(scene, skip); bg = scene.background; scene.background = null; };
  ao.restoreVisibility = () => { show?.(); scene.background = bg; };
  composer.addPass(ao);
  composer.addPass(new OutputPass());
  return {
    ao,
    target: rt,
    render: () => composer.render(),
    setSize: (w, h, pr) => { composer.setPixelRatio(pr); composer.setSize(w, h); },
    dispose: () => { composer.passes.forEach((p) => p.dispose?.()); composer.dispose(); rt.dispose(); },
  };
}

// crisp blue line around the whole selected part (stencil + inverted hull)
export function outliner(scene, color = '#0a62d9') {
  const group = new T.Group(); scene.add(group);
  const res = { value: new T.Vector2(1, 1) };
  const mask = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, side: T.DoubleSide,
    stencilWrite: true, stencilRef: 1, stencilFunc: T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp });
  const hull = new T.MeshBasicMaterial({ color, side: T.DoubleSide, depthWrite: false, depthTest: false, toneMapped: false,
    stencilWrite: true, stencilRef: 1, stencilFunc: T.NotEqualStencilFunc });
  hull.onBeforeCompile = (s) => {
    s.uniforms.uRes = res;
    s.vertexShader = `uniform vec2 uRes;\n${s.vertexShader}`.replace('#include <project_vertex>', `#include <project_vertex>
      vec3 on = normalize( normalMatrix * normal );
      float ol = length( on.xy );
      gl_Position.xy += ( on.xy / max( ol, 1e-4 ) ) * smoothstep( 0.05, 0.35, ol ) * 5.0 / uRes * gl_Position.w;`);
  };
  let links = [];
  const sync = () => links.forEach(([src, m, h]) => { src.updateWorldMatrix(true, false); m.matrix.copy(src.matrixWorld); h.matrix.copy(src.matrixWorld); });
  return {
    set(meshes) {
      group.clear();
      links = meshes.map((src) => [mask, hull].reduce((out, mat, i) => {
        const c = new T.Mesh(src.geometry, mat);
        c.matrixAutoUpdate = false; c.renderOrder = 50 + i; c.frustumCulled = false;
        c.userData.noAO = c.userData.noFit = true;
        group.add(c); out.push(c); return out;
      }, [src]));
      sync();
    },
    sync,
    setSize: (w, h) => res.value.set(w, h),
    dispose: () => { mask.dispose(); hull.dispose(); },
  };
}

// camera target + distance at which the whole model fills the stage, for a given
// viewing direction (dir points from the model to the camera)
export function frameModel(scene, camera, dir, fillX = 0.9, fillY = 0.86) {
  scene.updateMatrixWorld(true);
  const pts = []; const box = new T.Box3(); const all = new T.Box3();
  scene.traverse((o) => {
    if (!o.isMesh || o.userData.noFit) return;
    box.setFromObject(o); all.union(box);
    for (let i = 0; i < 8; i++) pts.push(new T.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z));
  });
  const cam = camera.clone(); const target = all.getCenter(new T.Vector3()); let dist = 60;
  const v = new T.Vector3(); const right = new T.Vector3(); const up = new T.Vector3();
  const tan = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
  for (let n = 0; n < 10; n++) {
    cam.position.copy(target).addScaledVector(dir, dist); cam.lookAt(target); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    pts.forEach((p) => { v.copy(p).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); });
    right.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
    target.addScaledVector(right, ((x0 + x1) / 2) * tan * dist * camera.aspect).addScaledVector(up, ((y0 + y1) / 2) * tan * dist);
    dist *= Math.max((x1 - x0) / 2 / fillX, (y1 - y0) / 2 / fillY);
  }
  return { target, dist };
}

// ── wiring: from each device's terminals into the nearest wire duct ─────────
// way: number of wires, z: terminal height off the plate, c: colours (phase
// colours for power, blue / grey for control)
const PHASE = ['#b3261e', '#d9a400', '#1f4fa3'];
const CTRL = ['#3a5f9e', '#565d66'];
const WIRED = {
  mccb: { n: 3, z: 1.4, c: PHASE, r: 0.075 }, vfd: { n: 3, z: 0.9, c: PHASE, r: 0.065, only: 'bottom' },
  contactor: { n: 3, z: 1.05, c: PHASE, r: 0.045 }, olr: { n: 3, z: 0.8, c: PHASE, r: 0.045, only: 'bottom' },
  thyristor: { n: 3, z: 1.5, c: PHASE, r: 0.075 }, softstarter: { n: 3, z: 1.6, c: PHASE, r: 0.075 }, safetyplc: { n: 12, z: 1.2, c: CTRL, r: 0.03 },
  ssr: { n: 2, z: 1.2, c: PHASE, r: 0.05 }, acb: { n: 3, z: 1.7, c: PHASE, r: 0.12 }, atsw: { n: 4, z: 1.6, c: [...PHASE, '#1d2024'], r: 0.1 },
  mcb: { n: 1, z: 0.7, c: ['#2b2f35'], r: 0.045 }, smps: { n: 2, z: 0.85, c: CTRL, r: 0.035 },
  relaycard: { n: 6, z: 0.35, c: CTRL, r: 0.03 }, liftctl: { n: 14, z: 1.1, c: CTRL, r: 0.035 }, srb: { n: 2, z: 1.2, c: CTRL, r: 0.03 },
  terms: { n: 17, z: 0.4, c: CTRL, r: 0.03 }, iqr: { n: 9, z: 1.0, c: CTRL, r: 0.03, only: 'bottom' },
  rio: { n: 8, z: 0.9, c: CTRL, r: 0.03, only: 'bottom' }, reactor: { n: 3, z: 0.9, c: PHASE, r: 0.06 },
};
export function addWiring(scene, parts, ducts, { S, X, Y, plateZ }) {
  const byColor = {};
  const flat = ducts.filter(([, , w, h]) => w >= h);
  parts.forEach(({ t, r: [x, y, w, h] }) => {
    const spec = WIRED[t]; if (!spec) return;
    ['top', 'bottom'].forEach((end) => {
      if (spec.only && spec.only !== end) return;
      const down = end === 'bottom'; const y0 = down ? y + h : y; const mid = x + w / 2;
      const duct = flat.filter((q) => mid > q[0] && mid < q[0] + q[2] && (down ? q[1] >= y0 - 3 : q[1] + q[3] <= y0 + 3))
        .sort((p, q) => Math.abs(p[1] - y0) - Math.abs(q[1] - y0))[0];
      if (!duct) return;
      const yd = down ? duct[1] : duct[1] + duct[3];
      if (Math.abs(yd - y0) > 46) return;
      // another device sits in between: it is wired there instead
      if (parts.some(({ r: q }) => mid > q[0] && mid < q[0] + q[2] && (down ? q[1] >= y0 - 1 && q[1] < yd - 1 : q[1] + q[3] <= y0 + 1 && q[1] + q[3] > yd + 1))) return;
      const dy = down ? 1 : -1;
      for (let i = 0; i < spec.n; i++) {
        const wx = spec.n === 1 ? mid : x + w * (0.16 + 0.68 * i / (spec.n - 1));
        const curve = new T.CatmullRomCurve3([
          new T.Vector3(X(wx), Y(y0 - dy * Math.min(4, h * 0.08)), plateZ + spec.z),
          new T.Vector3(X(wx), Y(y0 + dy * 1.5), plateZ + spec.z * 0.98 + 0.08),
          new T.Vector3(X(wx), Y(yd - dy * 0.5), plateZ + 0.5),
          new T.Vector3(X(wx), Y(yd + dy * 4), plateZ + 0.42),
        ]);
        (byColor[spec.c[i % spec.c.length]] ||= []).push(new T.TubeGeometry(curve, 10, spec.r * (S / 0.04), 6, false));
      }
    });
  });
  Object.entries(byColor).forEach(([c, geos]) => {
    const m = new T.Mesh(mergeGeometries(geos), new T.MeshStandardMaterial({ color: c, roughness: 0.5 }));
    m.castShadow = m.receiveShadow = true; scene.add(m);
    geos.forEach((g) => g.dispose());
  });
}

// operator screen: header, live trend, values and keys
export function screenTexture(title = 'Overview', values = ['182 °C', '64 bar', '1 450 rpm']) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 330;
  const g = c.getContext('2d');
  g.fillStyle = '#0c2340'; g.fillRect(0, 0, 512, 330);
  g.fillStyle = '#1a5fb4'; g.fillRect(0, 0, 512, 48);
  g.fillStyle = '#ffffff'; g.font = '600 24px sans-serif'; g.fillText(title, 18, 33);
  g.fillStyle = '#4ade80'; g.beginPath(); g.arc(484, 24, 8, 0, 7); g.fill();
  g.fillStyle = '#123258'; g.fillRect(16, 62, 316, 190);
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1;
  for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(16, 62 + i * 38); g.lineTo(332, 62 + i * 38); g.stroke(); }
  [['#5cc8ff', 150, 30, 0.03], ['#4ade80', 190, 16, 0.05]].forEach(([col, y, a, f]) => {
    g.strokeStyle = col; g.lineWidth = 4; g.beginPath();
    for (let x = 0; x <= 316; x += 4) g[x ? 'lineTo' : 'moveTo'](16 + x, y + Math.sin(x * f) * a * Math.exp(-x / 260));
    g.stroke();
  });
  values.forEach((v, i) => { g.fillStyle = '#123258'; g.fillRect(346, 62 + i * 66, 150, 56); g.fillStyle = '#ffffff'; g.font = '600 25px sans-serif'; g.fillText(v, 358, 99 + i * 66); });
  for (let i = 0; i < 5; i++) { g.fillStyle = i === 0 ? '#2f9e50' : i === 4 ? '#c5342c' : '#2a4a72'; g.fillRect(16 + i * 97, 270, 90, 44); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// Draw the whole model in a few calls: meshes that share a finish are merged into
// one. The originals stay in the scene, hidden, for picking and for the outline.
// Moving parts (doors) are merged on their own, inside their group.
export function mergeForDrawing(scene, movers = []) {
  scene.updateMatrixWorld(true);
  const key = (o) => {
    const m = o.material;
    return [m.color.getHex(), m.roughness, m.metalness, m.emissive?.getHex(), m.emissiveIntensity, m.map?.uuid, m.emissiveMap?.uuid, m.side, o.castShadow, o.receiveShadow].join('|');
  };
  const mergeIn = (root, stop) => {
    const inv = root.matrixWorld.clone().invert(); const sets = new Map();
    const walk = (o) => {
      if (stop.includes(o)) return;
      if (o.isMesh && o.visible && !o.userData.noFit && !Array.isArray(o.material) && o.material.isMeshStandardMaterial && !o.material.transparent) {
        const k = key(o); if (!sets.has(k)) sets.set(k, []); sets.get(k).push(o);
      }
      o.children.forEach(walk);
    };
    root.children.forEach(walk);
    sets.forEach((list) => {
      if (list.length < 2) return;
      const geos = list.map((o) => {
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        Object.keys(g.attributes).forEach((a) => { if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); });
        g.clearGroups();
        return g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
      });
      const m = new T.Mesh(mergeGeometries(geos), list[0].material);
      geos.forEach((g) => g.dispose());
      m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow;
      m.userData.noFit = true; // framing measures the originals
      list.forEach((o) => { o.visible = false; });
      root.add(m);
    });
  };
  movers.forEach((g) => mergeIn(g, []));
  mergeIn(scene, movers);
}
