// Movement for the 3D machines. A builder returns `motion`:
//   movers: groups that move (kept separate when the still parts are merged)
//   period: seconds in one full cycle
//   state(t): the machine's position at time t, as plain numbers; state(0) is the still view
//   lightOnly: true when nothing changes place, so shadows can stay as they are
//   apply(state, dt): puts the groups there; dt drives things that keep spinning
// Panel3D decides when it plays, pauses and eases back to the still view.

const smooth = (k) => k * k * (3 - 2 * k);
export const mix = (a, b, k) => Object.fromEntries(Object.keys(a).map((n) => [n, a[n] + (b[n] - a[n]) * k]));

// steps: [seconds, { what changes }] from the starting position, eased
export function timeline(start, steps) {
  let at = 0; let from = start;
  const segs = steps.map(([len, change]) => {
    const seg = { at, len, from, to: { ...from, ...change } };
    at += len; from = seg.to; return seg;
  });
  const period = at;
  return {
    period,
    state: (t) => {
      const s = segs.find((g) => t < g.at + g.len) || segs[segs.length - 1];
      return mix(s.from, s.to, smooth(Math.min(1, Math.max(0, (t - s.at) / s.len))));
    },
  };
}

// a group holding meshes that are already placed in the scene; pivot is what it turns about
export function mover(THREE, scene, meshes, pivot = [0, 0, 0]) {
  const g = new THREE.Group(); g.position.set(...pivot); scene.add(g);
  meshes.forEach((m) => g.attach(m));
  return g;
}

// belts, rollers and cloth never stop at a "rest" position: they just run on while dt flows
export const conveyor = (pitch, speed) => { let at = 0; return (dt) => { at = (at + dt * speed) % pitch; return at; }; };

// two-link robot arm. Lengths a and b, shoulder at `reach` in front of the turning axis and
// height `h`. Build the upper arm and forearm standing straight up from the origin, the
// turret around the axis and the tool hanging from the wrist; pose() then puts them all
// so that the wrist is at radius r, height y, turned by yaw.
export function robotArm(THREE, scene, { base: [bx, bz], reach, h, a, b }, parts) {
  const turret = new THREE.Group(); const upper = new THREE.Group(); const fore = new THREE.Group(); const tool = new THREE.Group();
  const groups = { turret, upper, fore, tool };
  Object.entries(groups).forEach(([k, g]) => { parts[k].forEach((m) => g.add(m)); scene.add(g); });
  turret.position.set(bx, 0, bz);
  const place = (g, r, y, yaw, lean) => { g.position.set(bx + Math.cos(yaw) * r, y, bz - Math.sin(yaw) * r); g.rotation.set(0, yaw, lean, 'YXZ'); };
  return {
    groups: Object.values(groups), tool,
    pose: (yaw, r, y) => {
      const dx = r - reach; const dy = y - h; const d = Math.min(a + b - 0.01, Math.hypot(dx, dy));
      const lift = Math.atan2(dy, dx) + Math.acos((a * a + d * d - b * b) / (2 * a * d)); // elbow up
      const ex = reach + Math.cos(lift) * a; const ey = h + Math.sin(lift) * a;
      turret.rotation.y = yaw;
      place(upper, reach, h, yaw, lift - Math.PI / 2);
      place(fore, ex, ey, yaw, Math.atan2(y - ey, r - ex) - Math.PI / 2);
      place(tool, r, y, yaw, 0); tool.rotation.y = 0; // the tool keeps facing the same way
    },
  };
}
// where a point is, seen from the arm's axis
export const polar = ([bx, bz], x, z) => ({ yaw: Math.atan2(-(z - bz), x - bx), r: Math.hypot(x - bx, z - bz) });

// many copies of one shape, drawn in one go (belt load, for example)
export function many(THREE, scene, geometry, material, count) {
  const m = new THREE.InstancedMesh(geometry, material, count);
  m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.noFit = true;
  const g = new THREE.Group(); g.add(m); scene.add(g);
  const d = new THREE.Object3D();
  return { group: g, set: (i, x, y, z, s, turn = 0) => { d.position.set(x, y, z); d.scale.setScalar(Math.max(0.001, s)); d.rotation.set(turn, turn * 1.7, 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix); m.instanceMatrix.needsUpdate = true; } };
}
