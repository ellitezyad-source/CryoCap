// Everything on the 3D stage. Simple drawings of the real parts, not exact copies. 1 unit is about 10 cm.
import { THREE, world, onTick, damp, ease, clamp, lerp, calm, label } from './stage.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });
const lit = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
const glass = (color = '#d7ecff', opacity = 0.2) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
const M = {
  white: std('#f4f8fd', { roughness: 0.45 }), foam: std('#eef3f9', { roughness: 0.95 }), navy: std('#0e2f5e', { roughness: 0.4 }), dark: std('#15181f', { roughness: 0.5 }), ice: std('#a9d4f5', { roughness: 0.25 }),
  steel: std('#c9d0da', { metalness: 0.9, roughness: 0.28 }), gold: std('#d9ab4a', { metalness: 0.9, roughness: 0.3 }), pcb: std('#17324f', { roughness: 0.45 }), head: std('#d3deeb', { roughness: 0.55 }), headDark: std('#7f93ad', { roughness: 0.7 }),
  supply: std('#3d8fe0', { roughness: 0.35 }), back: std('#173a70', { roughness: 0.4 }), yellow: std('#f5c04a'), red: std('#d2493a'), hair: std('#4a3024', { roughness: 0.9 }),
};
const add = (parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; };
const soft = (p, w, h, d, r, mat, x, y, z) => add(p, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat, x, y, z);
const box = (p, w, h, d, mat, x, y, z) => add(p, new THREE.BoxGeometry(w, h, d), mat, x, y, z);
const rod = (p, r1, r2, h, mat, x, y, z, seg = 24) => add(p, new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z);
const ball = (p, r, mat, x, y, z) => add(p, new THREE.SphereGeometry(r, 32, 24), mat, x, y, z);
const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const curveOf = (pts) => new THREE.CatmullRomCurve3(pts.map((a) => (Array.isArray(a) ? V(...a) : a)));
const pipe = (p, pts, r, mat, seg = 80) => { const c = curveOf(pts); add(p, new THREE.TubeGeometry(c, seg, r, 10), mat); return c; };
const noise = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const dummy = new THREE.Object3D(), tint = new THREE.Color();
function drawn(w, h, paint) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); paint(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.redraw = (fn) => { fn(g, w, h); t.needsUpdate = true; }; return t;
}

// Small dots that travel along a pipe, so visitors see the liquid move
function flow(parent, curve, count, size, color, speed) {
  const pts = curve.getSpacedPoints(240), m = new THREE.InstancedMesh(new THREE.SphereGeometry(size, 10, 8), lit(color), count); m.frustumCulled = false; parent.add(m);
  return (t, k = 1) => { for (let i = 0; i < count; i++) { const u = ((calm ? 0 : t * speed) + i / count) % 1 * 239, a = Math.floor(u); dummy.position.lerpVectors(pts[a], pts[a + 1], u - a); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(Math.max(0.0001, k)); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); } m.instanceMatrix.needsUpdate = true; };
}

// ---------- Registry: slides ask for scenes by name ----------
const made = {}, makers = {};
export function prop(name) {
  if (!made[name]) { const p = makers[name](); p.g.visible = false; world.add(p.g); made[name] = { v: 0, goal: 0, home: p.g.position.clone(), api: p }; p.entry = made[name]; }
  return made[name].api;
}
export function only(...names) { for (const n of names) prop(n); for (const n in made) made[n].goal = names.includes(n) ? 1 : 0; }
onTick((dt, t) => {
  for (const n in made) {
    const p = made[n]; if (!p.v && !p.goal) continue;
    p.v = calm ? p.goal : clamp(p.v + Math.sign(p.goal - p.v) * dt / 0.7); if (Math.abs(p.v - p.goal) < 0.02) p.v = p.goal;
    const e = ease(p.v), g = p.api.g; g.visible = p.v > 0.01; g.scale.setScalar(0.001 + e); g.position.y = p.home.y - (1 - e) * 1.2;
    if (g.visible) p.api.tick?.(dt, t);
  }
});

// ---------- Parts ----------
function pouch(p, x, y, z, w = 1.7, d = 1.25) {
  const g = group(p, x, y, z); soft(g, w, 0.2, d, 0.1, M.ice, 0, 0, 0); soft(g, w + 0.16, 0.03, d + 0.16, 0.015, glass('#e8f5ff', 0.55), 0, 0, 0); return g;
}
function pump(p, x, y, z) {
  const g = group(p, x, y, z); const b = rod(g, 0.24, 0.24, 0.62, M.navy, 0, 0, 0, 32); b.rotation.z = Math.PI / 2; soft(g, 0.26, 0.56, 0.56, 0.06, M.steel, 0.4, 0, 0);
  const o = rod(g, 0.07, 0.07, 0.3, M.supply, 0.4, 0.38, 0); const i = rod(g, 0.07, 0.07, 0.3, M.back, 0.66, 0, 0); i.rotation.z = Math.PI / 2; soft(g, 0.7, 0.08, 0.44, 0.03, M.dark, 0, -0.29, 0);
  const rotor = group(g, 0.545, 0, 0); for (let k = 0; k < 3; k++) { const a = soft(rotor, 0.03, 0.36, 0.07, 0.01, M.yellow, 0, 0, 0); a.rotation.x = k * Math.PI / 3; } g.userData.rotor = rotor; g.userData.ports = [o, i]; return g;
}
const R = { x: 0.95, y: 1.15, z: 1.1 };
const onHead = (az, pol, k) => V(Math.sin(pol) * Math.sin(az) * R.x * k, Math.cos(pol) * R.y * k, Math.sin(pol) * Math.cos(az) * R.z * k);
// One smooth head: the skull and the jaw blended together, so no line shows where they meet
function headShape() {
  const g = new THREE.SphereGeometry(1, 96, 72), a = g.attributes.position, d = new THREE.Vector3(), o = [0, 2.8, 0.05];
  const reach = (c, r) => { let A = 0, B = 0, C = -1; ['x', 'y', 'z'].forEach((k, i) => { const m = o[i] - c[i]; A += (d[k] / r[i]) ** 2; B += 2 * m * d[k] / r[i] ** 2; C += (m / r[i]) ** 2; }); return (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); };
  for (let i = 0; i < a.count; i++) { d.fromBufferAttribute(a, i).normalize(); const p = reach([0, 3, 0], [R.x, R.y, R.z]), q = reach([0, 2.52, 0.16], [0.74, 0.86, 0.84]), n = 14, s = ((p ** n + q ** n) / 2) ** (1 / n); a.setXYZ(i, o[0] + d.x * s, o[1] + d.y * s, o[2] + d.z * s); }
  g.computeVertexNormals(); return g;
}
function mannequin(p) {
  const g = group(p); const s = (m, x, y, z) => m.scale.set(x, y, z);
  s(ball(g, 1, M.head, 0, 0.42, -0.05), 1.55, 0.5, 0.78); rod(g, 0.42, 0.52, 1.3, M.head, 0, 1.25, -0.12, 36);
  add(g, headShape(), M.head);
  s(ball(g, 0.13, M.head, 0, 2.62, 1.1), 0.85, 1.25, 1.1);
  for (const q of [-1, 1]) { s(ball(g, 0.2, M.head, q * 0.93, 2.68, 0), 0.45, 1.2, 0.8); const e = add(g, new THREE.TorusGeometry(0.13, 0.022, 8, 20, Math.PI), M.headDark, q * 0.34, 2.86, 0.99, false); e.rotation.set(0.05, q * 0.32, Math.PI); }
  const m = add(g, new THREE.TorusGeometry(0.17, 0.02, 8, 20, Math.PI), M.headDark, 0, 2.26, 0.96, false); m.rotation.set(0.25, 0, Math.PI); return g;
}
function coolingCap(p) {
  const g = group(p, 0, 3, 0); g.rotation.x = -0.32;
  const shell = add(g, new THREE.SphereGeometry(1, 56, 36, 0, Math.PI * 2, 0, 1.55), std('#bfe0fa', { roughness: 0.35, side: THREE.DoubleSide }), 0, 0, 0); shell.scale.set(R.x * 1.06, R.y * 1.06, R.z * 1.06);
  const rim = Array.from({ length: 41 }, (_, i) => onHead(i / 40 * Math.PI * 2, 1.55, 1.07)); pipe(g, rim, 0.055, M.navy, 120);
  const flows = [];
  for (let q = 0; q < 4; q++) {      // four zones, each with its own path
    const pts = [], a0 = q * Math.PI / 2 + 0.1, span = Math.PI / 2 - 0.2;
    for (let r = 0; r < 7; r++) for (let i = 0; i <= 6; i++) pts.push(onHead(a0 + span * ((r % 2 ? 6 - i : i) / 6), 0.3 + r * 0.185, 1.09));
    const c = pipe(g, pts, 0.052, M.supply, 260); flows.push(flow(g, c, 16, 0.062, '#e9f6ff', 0.07));
  }
  soft(g, 0.42, 0.2, 0.42, 0.08, M.navy, 0, R.y * 1.09, 0); g.userData.flows = flows; return g;
}
function screenTex() {
  return drawn(360, 220, (c, w, h) => { c.fillStyle = '#0a1738'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.fillStyle = '#8fc2ff'; c.font = '600 30px Fredoka, sans-serif'; c.fillText('Scalp target', w / 2, 58); c.fillStyle = '#fff'; c.font = '700 66px Fredoka, sans-serif'; c.fillText('18–22 °C', w / 2, 134); c.fillStyle = '#63e08a'; c.fillRect(40, 172, 280, 14); });
}
function controller(p, x, y, z) {
  const g = group(p, x, y, z); soft(g, 1.5, 0.3, 1.05, 0.1, M.navy, 0, 0.15, 0); const f = group(g, 0, 0.42, -0.05); f.rotation.x = -0.72; soft(f, 1.4, 0.92, 0.16, 0.07, M.navy, 0, 0, 0);
  const tex = screenTex(); add(f, new THREE.PlaneGeometry(1.2, 0.73), lit('#ffffff', { map: tex }), 0, 0, 0.085, false); document.fonts?.ready.then(() => tex.redraw((c, w, h) => { c.drawImage(screenTex().image, 0, 0); })); return g;
}
function coldBox(p, x, y, z) {
  const g = group(p, x, y, z), w = 2.5, h = 1.9, d = 1.9, k = 0.16;
  soft(g, w, k, d, 0.06, M.foam, 0, k / 2, 0); soft(g, w, h, k, 0.06, M.foam, 0, h / 2, -d / 2 + k / 2); for (const s of [-1, 1]) soft(g, k, h, d, 0.06, M.foam, s * (w / 2 - k / 2), h / 2, 0);
  soft(g, w + 0.12, 0.24, d + 0.12, 0.1, M.white, 0, h + 0.12, 0); const pane = box(g, w - k * 2, h - k, 0.03, glass(), 0, h / 2 + k / 2, d / 2 - 0.04); pane.castShadow = false; pane.renderOrder = 4;
  const bath = box(g, w - k * 2, 0.62, d - k - 0.1, new THREE.MeshPhysicalMaterial({ color: '#4c9fe8', transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false }), 0, k + 0.31, 0.04); bath.castShadow = false; bath.renderOrder = 3;
  for (let i = 0; i < 4; i++) pouch(g, -0.22, 0.62 + i * 0.29, -0.05, 1.45, 1.2); g.userData.pump = pump(g, 0.66, 0.5, 0.45); g.userData.pump.rotation.y = -Math.PI / 2; g.userData.pump.scale.setScalar(0.8); return g;
}

// ---------- The whole system ----------
makers.system = () => {
  const g = new THREE.Group(); const cb = coldBox(g, -2.2, 0, 0); const h = group(g, 2.0, 0, 0); mannequin(h); const cap = coolingCap(h); controller(g, 0, 0, 1.55);
  const s = pipe(g, [[-1.5, 1.2, 0.35], [-1.45, 2.3, 0.35], [-1.0, 3.9, 0.3], [0.3, 5.15, 0.1], [1.5, 4.85, -0.3], [1.92, 4.35, -0.38]], 0.085, M.supply), r = pipe(g, [[2.12, 4.35, -0.5], [1.5, 5.25, -0.6], [0.0, 5.5, -0.5], [-1.5, 4.2, -0.35], [-2.0, 2.6, -0.3], [-2.0, 1.9, -0.3]], 0.085, M.back);
  const fs = flow(g, s, 18, 0.1, '#dff1ff', 0.16), fr = flow(g, r, 18, 0.1, '#ff9d5c', 0.16);
  pipe(g, [[0.7, 0.12, 1.4], [1.2, 0.08, 1.5], [1.7, 0.5, 1.0], [2.0, 1.4, -0.8], [2.4, 2.4, -1.15]], 0.025, M.dark);
  const labels = [label(g, 'Cold box', [-2.9, 2.2, 0.7]), label(g, 'Pump', [-1.5, 0.55, 0.95]), label(g, 'Cooling cap', [2.95, 3.5, 0.3]), label(g, 'Controller', [0.72, 0.2, 2.0])];
  return { g, labels, tick(dt, t) { fs(t); fr(t); cap.userData.flows.forEach((f) => f(t)); if (!calm) cb.userData.pump.userData.rotor.rotation.x = t * 5; } };
};

// ---------- 100 people ----------
makers.people = () => {
  const g = new THREE.Group(), N = 100; const inst = (geo, mat) => { const m = new THREE.InstancedMesh(geo, mat, N); m.castShadow = true; m.frustumCulled = false; g.add(m); return m; };
  const body = inst(new THREE.CapsuleGeometry(0.2, 0.26, 6, 16), std('#ffffff')), head = inst(new THREE.SphereGeometry(0.2, 24, 18), std('#f2c7a2')), hair = inst(new THREE.SphereGeometry(0.235, 24, 14, 0, Math.PI * 2, 0, 1.75), std('#ffffff', { roughness: 0.9, side: THREE.DoubleSide }));
  const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => noise(a + 11) - noise(b + 11)), rank = []; order.forEach((n, i) => { rank[n] = i; }); const cur = new Float32Array(N); const H = ['#4a3024', '#2a1d18', '#7a4c2c', '#1f1a1c'];
  for (let i = 0; i < N; i++) hair.setColorAt(i, tint.set(H[i % 4]));
  const api = { g, lost: 0, tick(dt, t) {
    for (let i = 0; i < N; i++) {
      const on = rank[i] < api.lost ? 1 : 0; cur[i] = damp(cur[i], on, 2.6 - rank[i] / N * 1.4, dt); const x = (i % 10 - 4.5) * 0.74, z = (Math.floor(i / 10) - 4.5) * 0.74, y = calm ? 0 : Math.abs(Math.sin(t * 1.3 + noise(i) * 9)) * 0.03;
      dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.position.set(x, 0.33 + y, z); dummy.updateMatrix(); body.setMatrixAt(i, dummy.matrix); body.setColorAt(i, tint.set('#6e97cc').lerp(new THREE.Color('#f5c04a'), cur[i]));
      dummy.position.y = 0.86 + y; dummy.updateMatrix(); head.setMatrixAt(i, dummy.matrix); dummy.position.y = 0.88 + y; dummy.rotation.x = -0.35; dummy.scale.setScalar(Math.max(0.0001, 1 - ease(cur[i]))); dummy.updateMatrix(); hair.setMatrixAt(i, dummy.matrix);
    }
    for (const m of [body, head, hair]) m.instanceMatrix.needsUpdate = true; body.instanceColor.needsUpdate = true;
  } }; return api;
};

// ---------- Under the skin ----------
makers.follicle = () => {
  const g = new THREE.Group(); const top = std('#f0c3a0', { roughness: 0.8 }), mid = std('#eba596', { roughness: 0.85 }), fat = std('#f4d58a', { roughness: 0.9 });
  soft(g, 6.4, 0.34, 1.7, 0.06, top, 0, 3.3, -0.95); box(g, 6.36, 1.95, 1.62, mid, 0, 2.16, -0.96); soft(g, 6.4, 1.2, 1.7, 0.06, fat, 0, 0.6, -0.95);
  const wall = std('#c8372e', { transparent: true, opacity: 0.5, roughness: 0.3, depthWrite: false }); const vessel = rod(g, 0.42, 0.42, 6.4, wall, 0, 0.72, 0.05, 36); vessel.rotation.z = Math.PI / 2; vessel.castShadow = false; vessel.renderOrder = 3;
  const roots = [-2, 0, 2].map((x) => {
    const r = group(g, x, 0, 0); const sheath = add(r, new THREE.CapsuleGeometry(0.17, 1.35, 8, 20), std('#d98c80'), 0, 2.75, -0.08); sheath.scale.z = 0.8; const bulbMat = std('#5a8fd6', { roughness: 0.4 }); const bulb = ball(r, 0.36, bulbMat, 0, 1.92, 0.02); bulb.scale.y = 1.1;
    const h = group(r, 0, 3.4, -0.05); pipe(h, [[0, -1.4, 0.12], [0, -0.4, 0.12], [0, 0.5, 0.02], [0.12, 1.3, 0], [0.42, 2.1, 0]], 0.085, M.hair, 40);
    const c = pipe(r, [[-0.7, 0.95, 0.12], [-0.62, 1.4, 0.2], [-0.3, 1.75, 0.3], [0, 1.9, 0.36]], 0.075, wall, 30); return { h, bulbMat, bulb, pts: c.getSpacedPoints(40) };
  });
  const cells = new THREE.InstancedMesh(new THREE.SphereGeometry(0.085, 12, 8), std('#e2574b', { roughness: 0.4 }), 70), drug = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.095), lit('#ffd24a'), 40), up = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.085), lit('#ffd24a'), 36);
  for (const m of [cells, drug, up]) { m.frustumCulled = false; g.add(m); }
  const warmSkin = new THREE.Color('#f0c3a0'), coldSkin = new THREE.Color('#a9cdf0'), sick = new THREE.Color('#e0a02a'), well = new THREE.Color('#4a90e2'); let run = 0;
  const labels = [label(g, 'Hair', [2.35, 5.0, 0]), label(g, 'Hair root', [2.3, 1.95, 0.35]), label(g, 'Blood vessel', [-2.6, 0.72, 0.5]), label(g, 'Chemotherapy drug', [0.02, 1.35, 0.4])];
  const api = { g, labels, cold: 0, c: 0, tick(dt, t) {
    api.c = damp(api.c, api.cold, 3, dt); const w = lerp(1, 0.48, api.c); vessel.scale.set(w, 1, w); if (!calm) run += dt * lerp(0.13, 0.05, api.c); top.color.copy(warmSkin).lerp(coldSkin, api.c);
    const put = (m, n, k, s) => { for (let i = 0; i < n; i++) { const u = (noise(i + k) + run) % 1, a = noise(i + k + 40) * 6.28, r = Math.sqrt(noise(i + k + 80)) * 0.3 * w; dummy.position.set(-3.1 + u * 6.2, 0.72 + Math.sin(a) * r, 0.05 + Math.cos(a) * r); dummy.rotation.set(0, 0, t * 0.6 + i); const show = i / n < lerp(1, 0.3, api.c) ? 1 : 0.0001; dummy.scale.set(s * show, s * show * 0.8, s * show); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); } m.instanceMatrix.needsUpdate = true; };
    put(cells, 70, 0, 1); put(drug, 40, 300, 1);
    for (let i = 0; i < 36; i++) { const r = roots[i % 3], n = Math.floor(i / 3), u = (n / 12 + run * 1.7) % 1, p = r.pts[Math.floor(u * 40)]; dummy.position.set((i % 3 - 1) * 2 + p.x, p.y, p.z); dummy.rotation.set(0, 0, t + i); dummy.scale.setScalar(n / 12 < lerp(1, 0.2, api.c) ? 1 : 0.0001); dummy.updateMatrix(); up.setMatrixAt(i, dummy.matrix); } up.instanceMatrix.needsUpdate = true;
    roots.forEach((r, i) => { r.bulbMat.color.copy(sick).lerp(well, api.c); r.h.rotation.z = -(1 - api.c) * (0.5 + i * 0.12); r.h.scale.setScalar(lerp(0.82, 1, api.c)); });
  } }; return api;
};

// ---------- Which cold? A pouch and a thermometer ----------
const degree = (v) => 1.1 + (v + 24) / 28 * 4;
makers.cold = () => {
  const g = new THREE.Group(); const T = group(g, 1.7, 0, 0); rod(T, 0.26, 0.26, 4.7, glass('#ffffff', 0.28), 0, 3.15, 0, 32).castShadow = false; const mat = std('#d2493a', { roughness: 0.35 }); ball(T, 0.5, mat, 0, 0.62, 0); const col = rod(T, 0.15, 0.15, 1, mat, 0, 1, 0); soft(T, 1.5, 0.14, 1.2, 0.05, M.navy, 0, 0.07, 0);
  for (let v = -20; v <= 0; v += 5) box(T, 0.2, 0.03, 0.04, M.white, -0.36, degree(v), 0);
  const zone = add(T, new THREE.CylinderGeometry(0.31, 0.31, degree(-3.5) - degree(-5), 32, 1, true), lit('#63e08a', { transparent: true, opacity: 0.75, side: THREE.DoubleSide }), 0, (degree(-3.5) + degree(-5)) / 2, 0, false);
  const block = group(g, -1.35, 1.5, 0); const bm = std('#a9d4f5', { roughness: 0.2 }); soft(block, 2.5, 1.7, 0.55, 0.25, bm, 0, 0, 0); soft(block, 2.8, 2.0, 0.06, 0.03, glass('#eaf6ff', 0.5), 0, 0, 0);
  const crystals = group(block); for (let i = 0; i < 26; i++) { const c = add(crystals, new THREE.OctahedronGeometry(0.1 + noise(i) * 0.13), std('#ffffff', { roughness: 0.15, transparent: true, opacity: 0.8 }), (noise(i + 20) - 0.5) * 2.1, (noise(i + 50) - 0.5) * 1.3, 0.3); c.rotation.set(i, i * 2, 0); } soft(g, 3.0, 0.4, 1.4, 0.1, M.navy, -1.35, 0.2, 0);
  const labels = [label(g, 'What hospital machines use', [2.02, degree(-4.2), 0])]; const C = new THREE.Color();
  const api = { g, labels, temp: 0, color: '#dcecf8', n: 0, tick(dt, t) { api.n = damp(api.n, api.temp, 3, dt); const y = degree(api.n); col.scale.y = y - 0.8; col.position.y = 0.8 + (y - 0.8) / 2; bm.color.lerp(C.set(api.color), calm ? 1 : 1 - Math.exp(-4 * dt)); mat.color.set('#d2493a').lerp(C.set('#2e7fd8'), clamp(-api.n / 5)); block.position.y = 1.55 + (calm ? 0 : Math.sin(t) * 0.05); block.rotation.y = calm ? 0 : Math.sin(t * 0.5) * 0.16; zone.visible = true; } }; return api;
};

// ---------- Close-ups of the parts ----------
const item = (name, build) => { makers['item-' + name] = () => { const g = new THREE.Group(); rod(g, 2.0, 2.15, 0.25, M.navy, 0, 0.125, 0, 64); const h = group(g, 0, 0.28, 0), extra = build(h) || {}; return { g, tick(dt, t) { if (!calm) h.rotation.y = Math.sin(t * 0.4) * 0.5; extra.tick?.(dt, t); } }; }; };
item('pouch', (h) => { for (let i = 0; i < 3; i++) { const p = pouch(h, (i - 1) * 0.12, 0.2 + i * 0.36, 0, 2.3, 1.6); p.scale.y = 1.6; p.rotation.y = (i - 1) * 0.16; } for (let i = 0; i < 18; i++) { const c = add(h, new THREE.OctahedronGeometry(0.06 + noise(i) * 0.07), M.white, (noise(i + 9) - 0.5) * 3, 0.06, 1.05 + noise(i + 3) * 0.5); c.rotation.set(i, i, 0); } });
item('pump', (h) => { const p = pump(h, -0.3, 0.95, 0); p.scale.setScalar(2.4); return { tick(dt, t) { if (!calm) p.userData.rotor.rotation.x = t * 5; } }; });
item('tube', (h) => { const pts = Array.from({ length: 90 }, (_, i) => { const a = i / 90 * Math.PI * 10; return [Math.cos(a) * 1.15, 0.2 + i / 90 * 1.0, Math.sin(a) * 1.15]; }); const c = pipe(h, pts, 0.09, glass('#cfe8ff', 0.5), 400); const f = flow(h, c, 60, 0.065, '#4c9fe8', 0.05); return { tick(dt, t) { f(t); } }; });
item('board', (h) => {
  const b = group(h, 0, 1.15, 0); b.rotation.x = 1.0; soft(b, 1.5, 0.08, 2.7, 0.03, M.pcb, 0, 0, 0); soft(b, 0.95, 0.14, 1.05, 0.03, M.steel, 0, 0.1, -0.65); box(b, 0.36, 0.14, 0.26, M.steel, 0, 0.1, 1.25); for (const s of [-1, 1]) { soft(b, 0.22, 0.09, 0.2, 0.03, M.dark, s * 0.45, 0.08, 1.1); for (let i = 0; i < 15; i++) { box(b, 0.06, 0.26, 0.06, M.gold, s * 0.66, -0.06, -1.15 + i * 0.165); } }
  const led = ball(b, 0.05, lit('#7dff9a'), 0.4, 0.08, 0.4); return { tick(dt, t) { led.visible = calm || Math.sin(t * 4) > -0.2; } };
});
item('box', (h) => { const c = coldBox(h, 0, 0, 0); c.scale.setScalar(1.05); return { tick(dt, t) { if (!calm) c.userData.pump.userData.rotor.rotation.x = t * 5; } }; });
item('cap', (h) => { const s = group(h, 0, -1.9, 0); mannequin(s); s.scale.setScalar(1); const c = coolingCap(s); s.position.y = 0; s.scale.setScalar(0.92); return { tick(dt, t) { c.userData.flows.forEach((f) => f(t)); } }; });

// ---------- Round tubes against flat channels ----------
makers.contact = () => {
  const g = new THREE.Group(), lifts = [], marks = [];
  const side = (x, flat) => {
    const s = group(g, x, 0, 0); soft(s, 3.1, 0.6, 2.7, 0.14, std('#f0c3a0', { roughness: 0.85 }), 0, 0.3, 0); const L = group(s, 0, 0.6, 0); lifts.push(L);
    const n = flat ? 3 : 5, step = flat ? 0.96 : 0.6, w = flat ? 0.84 : 0.13; soft(L, 3.0, 0.05, 2.6, 0.02, flat ? glass('#bfe0fa', 0.6) : M.steel, 0, flat ? 0.24 : 0.37, 0);
    for (let i = 0; i < n; i++) { const px = (i - (n - 1) / 2) * step; if (flat) soft(L, 0.84, 0.2, 2.55, 0.09, M.supply, px, 0.11, 0); else { const r = rod(L, 0.17, 0.17, 2.6, M.supply, px, 0.17, 0); r.rotation.x = Math.PI / 2; } const m = add(s, new THREE.PlaneGeometry(1, 2.4), lit('#2e7fd8', { transparent: true, opacity: 0.85 }), px, 0.606, 0, false); m.rotation.x = -Math.PI / 2; m.userData.w = w; marks.push(m); }
    return s;
  };
  side(-1.85, false); side(1.85, true); const labels = [label(g, 'Round tubes', [-1.85, 2.9, 0]), label(g, 'Flat channels', [1.85, 2.9, 0])];
  const api = { g, labels, lift: 0, l: 0, m: 0, tick(dt) { api.l = damp(api.l, api.lift, 3, dt); api.m = damp(api.m, 1, 1, dt); lifts.forEach((L) => { L.position.y = 0.6 + api.l * 1.45; L.rotation.x = -api.l * 0.32; }); marks.forEach((m) => { m.scale.x = Math.max(0.001, m.userData.w * api.m); }); } }; return api;
};

// ---------- The test plate: a small copy of a head, layer by layer ----------
makers.plate = () => {
  const g = new THREE.Group(), layers = []; const W = 3.0; const skin = std('#f0a06a', { metalness: 0.35, roughness: 0.4 }), pad = std('#5a3b2a', { roughness: 1 }), heat = std('#d9825a', { emissive: '#ff5a1f', emissiveIntensity: 0.35 });
  const layer = (h, text, build) => { const l = group(g); build(l); layers.push({ l, h, tag: text ? label(l, text, [W / 2 + 0.05, h / 2, W / 2 - 0.6]) : null }); };
  layer(0.7, 'Foam base', (l) => soft(l, W + 0.3, 0.7, W + 0.3, 0.08, M.foam, 0, 0.35, 0));
  layer(0.22, 'Heater = blood warmth', (l) => { for (const x of [-1, 1]) for (const z of [-1, 1]) soft(l, 1.0, 0.2, 0.4, 0.04, heat, x * 0.7, 0.11, z * 0.7); });
  layer(0.12, 'Metal plate = body at 37 °C', (l) => soft(l, W, 0.12, W, 0.03, M.steel, 0, 0.06, 0));
  layer(0.14, 'Soft foam = scalp', (l) => soft(l, W, 0.14, W, 0.03, std('#f3a9b5', { roughness: 0.9 }), 0, 0.07, 0));
  layer(0.06, 'Foil and sensors = skin', (l) => { soft(l, W, 0.05, W, 0.02, skin, 0, 0.03, 0); for (const [x, z] of [[0, 0], [0.95, 0.95]]) ball(l, 0.09, M.red, x, 0.09, z); });
  layer(0.24, 'Hair pad = hair', (l) => { soft(l, W - 0.1, 0.2, W - 0.1, 0.08, pad, 0, 0.12, 0); for (let i = 0; i < 40; i++) { const s = rod(l, 0.012, 0.012, 0.7, M.hair, (noise(i) - 0.5) * 2.5, 0.23, (noise(i + 60) - 0.5) * 2.5, 5); s.rotation.set(Math.PI / 2, 0, noise(i + 7) * 3); } });
  layer(0.24, 'Cooling layer = the cap', (l) => { soft(l, W, 0.2, W, 0.08, glass('#bfe0fa', 0.55), 0, 0.12, 0); const pts = []; for (let r = 0; r < 6; r++) for (const s of r % 2 ? [1, -1] : [-1, 1]) pts.push([s * 1.15, 0.12, -1.2 + r * 0.48]); const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), false, 'catmullrom', 0.12); add(l, new THREE.TubeGeometry(c, 200, 0.09, 10), M.supply); l.userData.flow = flow(l, c, 26, 0.1, '#e9f6ff', 0.06); });
  layer(0.4, 'Foam lid', (l) => soft(l, W + 0.3, 0.4, W + 0.3, 0.08, M.foam, 0, 0.2, 0));
  layer(1.4, 'Weight', (l) => { rod(l, 0.55, 0.55, 1.1, glass('#8fc2ff', 0.6), 0, 0.56, 0, 36); rod(l, 0.2, 0.2, 0.2, M.navy, 0, 1.22, 0); });
  const warm = new THREE.Color('#f08a4a'), chill = new THREE.Color('#3d8fe0');
  const api = { g, open: 1, o: 1, skin: 0, s: 0, labels: layers.map((x) => x.tag).filter(Boolean), tick(dt, t) { api.o = damp(api.o, api.open, 3, dt); api.s = damp(api.s, api.skin, 6, dt); let y = 0; for (const { l, h } of layers) { l.position.y = y; y += h + api.o * 0.36; l.userData.flow?.(t); } skin.color.copy(warm).lerp(chill, api.s); } }; return api;
};
