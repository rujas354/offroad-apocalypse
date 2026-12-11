// DEMO CONTENT: replace with your game. A survivor walks around a small world in the house style.
import { THREE, scene, theme, lam, glow, box, cyl, at, R, pick, rnd, setSeed, heightAt, makeGround, puff, ctex, dummy, col, clamp, angDiff, K, screenDir, view, say, pop } from './engine.js';
import { SFX, ambience } from './sfx.js';

const world = new THREE.Group(); scene.add(world);
export const P = { x: 0, z: 0, y: 0, hd: 0, vx: 0, vz: 0, ph: 0, score: 0 };
let pickups = [], trees = null;
const wind = ambience('lowpass', 420);

// ---- person with adult proportions (pivoted limbs for a walk cycle) ----
function person(c) {
  const g = new THREE.Group(), skin = lam(c.skin), shirt = lam(c.shirt), pants = lam(c.pants), lim = {};
  for (const s of [-1, 1]) { const leg = new THREE.Group(); leg.position.set(s * 0.12, 0.74, 0); at(leg, box(0.17, 0.72, 0.2, pants), 0, -0.36, 0); at(leg, box(0.19, 0.1, 0.28, lam('#2a2422')), 0, -0.68, 0.04); g.add(leg); lim[s < 0 ? 'lL' : 'lR'] = leg; }
  at(g, box(0.46, 0.58, 0.27, shirt), 0, 1.03, 0); at(g, box(0.48, 0.08, 0.29, lam('#3a2c22')), 0, 0.76, 0); // torso + belt
  at(g, box(0.3, 0.3, 0.3, skin), 0, 1.5, 0); at(g, box(0.32, 0.1, 0.32, lam(c.hair)), 0, 1.66, -0.01);   // head + hair
  for (const s of [-1, 1]) { const arm = new THREE.Group(); arm.position.set(s * 0.3, 1.28, 0); at(arm, box(0.13, 0.32, 0.15, shirt), 0, -0.14, 0); at(arm, box(0.12, 0.26, 0.12, skin), 0, -0.42, 0); g.add(arm); lim[s < 0 ? 'aL' : 'aR'] = arm; }
  at(g, box(0.36, 0.42, 0.16, lam('#5a6a3a')), 0, 1.05, -0.2); // backpack
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.userData = lim; return g;
}
export const hero = person({ skin: '#d9a77c', shirt: '#4f6b8a', pants: '#3a3f4a', hair: '#3a2a1e' });
scene.add(hero);

// ---- small house built from boxes ----
function house(x, z) {
  const T = theme.T, g = new THREE.Group(), y = heightAt(x, z); g.position.set(x, y, z);
  const wall = new THREE.MeshLambertMaterial({ map: ctex(16, 16, q => { q.fillStyle = '#e6dcc6'; q.fillRect(0, 0, 16, 16); q.fillStyle = '#5a3822'; q.fillRect(0, 0, 16, 2); q.fillRect(0, 14, 16, 2); q.fillRect(0, 0, 2, 16); q.fillRect(14, 0, 2, 16); }, [2, 1]) });
  at(g, box(4.3, 1.3, 3.7, lam('#8d8e96')), 0, -0.3, 0); at(g, box(4, 2.4, 3.4, wall), 0, 1.5, 0);
  for (const s of [1, -1]) { at(g, box(4.6, 0.16, 2.4, lam('#b8683b')), 0, 3.3, s * 0.95, s * 0.62); if (T.snowCap) at(g, box(4.5, 0.1, 2.1, lam('#f4f8fb')), 0, 3.42, s * 0.9, s * 0.62); }
  at(g, box(0.9, 1.6, 0.1, lam('#3f2717')), 0, 1.1, 1.72); at(g, box(0.7, 0.7, 0.1, lam('#a9d0e0')), 1.2, 1.7, 1.72); at(g, box(0.5, 1.4, 0.5, lam('#9a9aa2')), 1.2, 3.6, -0.6);
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); world.add(g);
}

export function buildWorld() {
  world.clear(); setSeed(7); pickups = [];
  const T = theme.T;
  world.add(makeGround(200, 220, (x, z, c) => { const d = Math.abs(Math.hypot(x, z) - 24); if (d < 2.5) c.lerp(new THREE.Color(T.dirt), 1 - d / 2.5); }));
  house(6, -4); house(-14, 9);
  // instanced pine trees
  const N = 260, parts = [[new THREE.CylinderGeometry(0.16, 0.22, 0.9, 6).translate(0, 0.45, 0), '#5b3b24'], [new THREE.ConeGeometry(1.3, 1.5, 7).translate(0, 1.35, 0), null], [new THREE.ConeGeometry(1.0, 1.3, 7).translate(0, 2.2, 0), null], [new THREE.ConeGeometry(0.65, 1.1, 7).translate(0, 3.05, 0), null]];
  if (T.snowCap) parts.push([new THREE.ConeGeometry(0.78, 0.5, 7).translate(0, 2.62, 0), '#f4f8fb']);
  const meshes = parts.map(([g]) => { const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ flatShading: true }), N); m.castShadow = m.receiveShadow = true; world.add(m); return m; });
  trees = [];
  for (let i = 0, k = 0; i < 3000 && k < N; i++) {
    const x = R(-95, 95), z = R(-95, 95); if (Math.hypot(x, z) < 12 || Math.abs(Math.hypot(x, z) - 24) < 3.5) continue;
    const s = R(0.8, 1.4); dummy.position.set(x, heightAt(x, z) - 0.1, z); dummy.rotation.set(0, R(0, 6), 0); dummy.scale.setScalar(s); dummy.updateMatrix();
    const leaf = pick(T.leaf); meshes.forEach((m, j) => { m.setMatrixAt(k, dummy.matrix); m.setColorAt(k, col.set(parts[j][1] || leaf)); });
    trees.push({ x, z, r: 0.5 * s }); k++;
  }
  dummy.scale.set(1, 1, 1);
  // rocks
  const rockM = lam(T.rock);
  for (let i = 0; i < 160; i++) { const x = R(-95, 95), z = R(-95, 95), s = R(0.5, 1.4), m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35, 0), rockM); m.scale.set(s, s * 0.6, s); m.position.set(x, heightAt(x, z) + 0.08, z); m.castShadow = true; world.add(m); }
  // glowing pickups on the dirt ring
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, x = Math.cos(a) * 24, z = Math.sin(a) * 24, g = new THREE.Group(); g.position.set(x, heightAt(x, z), z); const ic = at(g, box(0.6, 0.6, 0.6, glow('#f3d36b')), 0, 0.9, 0); at(g, new THREE.Mesh(new THREE.BoxGeometry(0.12, 6, 0.12).translate(0, 3, 0), new THREE.MeshBasicMaterial({ color: '#f3d36b', transparent: true, opacity: 0.3, depthWrite: false })), 0, 0, 0); world.add(g); pickups.push({ x, z, g, ic }); }
  wind(0.07);
}

export function update(dt, t) {
  // screen-relative movement (keyboard or joystick)
  const ix = (K.right - K.left) + K.jx, iy = (K.up - K.down) - K.jy, mag = Math.min(1, Math.hypot(ix, iy));
  const run = K.act ? 1.7 : 1, sp = 4.2 * run * mag;
  if (mag > 0.1) { const [dx, dz] = screenDir(ix / Math.max(1, mag) , iy / Math.max(1, mag)); const want = Math.atan2(dx, dz); P.hd += angDiff(want, P.hd) * Math.min(1, dt * 12); P.vx = Math.sin(P.hd) * sp; P.vz = Math.cos(P.hd) * sp; }
  else { P.vx *= 0.8; P.vz *= 0.8; }
  P.x = clamp(P.x + P.vx * dt, -95, 95); P.z = clamp(P.z + P.vz * dt, -95, 95);
  for (const tr of trees) { const dx = P.x - tr.x, dz = P.z - tr.z, d = Math.hypot(dx, dz), m = tr.r + 0.3; if (d < m && d > 1e-4) { P.x = tr.x + dx / d * m; P.z = tr.z + dz / d * m; } }
  P.y = heightAt(P.x, P.z);
  const v = Math.hypot(P.vx, P.vz); P.ph += v * dt * 2.2;
  const L = hero.userData, sw = Math.sin(P.ph) * Math.min(1, v / 3) * 0.7;
  L.lL.rotation.x = sw; L.lR.rotation.x = -sw; L.aL.rotation.x = -sw * 0.8; L.aR.rotation.x = sw * 0.8;
  hero.position.set(P.x, P.y + Math.abs(Math.sin(P.ph)) * 0.05 * Math.min(1, v / 3), P.z); hero.rotation.set(0, P.hd, 0);
  if (v > 1.5) { if (Math.sin(P.ph) * Math.sin(P.ph - v * dt * 2.2) < 0) { SFX.step(); if (run > 1) puff(P.x, P.y, P.z, 0.6, 1, 0.6); } }
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i]; p.ic.rotation.y = t * 1.6; p.ic.position.y = 0.9 + Math.sin(t * 2.5 + i) * 0.15;
    if (Math.hypot(P.x - p.x, P.z - p.z) < 1.2) { world.remove(p.g); pickups.splice(i, 1); P.score++; SFX.pick(); puff(p.x, P.y + 1, p.z, 1.5, 10, 1.4, '#f3d36b', 0.6); pop(P.score % 5 ? `+1` : `COMBO ×${P.score}!`, !(P.score % 5)); view.shake = 0.2; if (!pickups.length) say('Semua kotak terkumpul!'); }
  }
  document.getElementById('score').textContent = P.score;
}
