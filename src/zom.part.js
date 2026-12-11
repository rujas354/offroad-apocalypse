
// =====================================================================
// ZOMBIE APOCALYPSE: zombie, peti suplai, item senjata, nyawa mobil
// =====================================================================
car.traverse(o => { if (o.isMesh && !o.userData.ns) o.castShadow = true; });
const G = { hp: 100, kills: 0, best: 0, combo: 0, comboT: 0, over: false, overT: 0, time: 0, spawnT: 0, hurtT: 0,
  own: { spike: 0, saw: 0, blade: 0, wheel: 0, armor: 0 } };
try { G.best = +localStorage.getItem('zombie-best') || 0; } catch (_) { /* abaikan */ }
const WEAPONS = ['spike', 'saw', 'blade', 'wheel', 'armor'];
const ITEMS = {
  spike: { n: 'Taji depan', d: 'tabrak dari depan di kecepatan rendah pun mempan', c: '#e0412f' },
  saw: { n: 'Gergaji putar', d: 'zombie di depan langsung tumbang, bahkan saat diam', c: '#f39a2b' },
  blade: { n: 'Pisau samping', d: 'zombie yang menempel di sisi langsung tumbang', c: '#3fa3dc' },
  wheel: { n: 'Bilah roda', d: 'sabit berputar di keempat roda', c: '#a26ad8' },
  armor: { n: 'Pelat baja', d: 'serangan zombie hanya separuh sakitnya', c: '#8a9aa2' },
  repair: { n: 'Perbaikan', d: '+35 nyawa mobil', c: '#43a84a' },
  bomb: { n: 'Bom', d: 'langsung meledak, zombie di sekitar hancur', c: '#d8352a' },
};
function equip(k, on) {
  G.own[k] = on ? 1 : 0;
  setWeapon(k, on);
  syncHud();
}

// ---------- ikon item (tekstur piksel 16×16) ----------
const icon = (type) => ctex(16, 16, g => {
  g.fillStyle = ITEMS[type].c; g.fillRect(0, 0, 16, 16);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 14, 16, 2); g.fillRect(14, 0, 2, 16);
  g.fillStyle = '#ffffff';
  const px = (x, y, w = 1, h = 1) => g.fillRect(x, y, w, h);
  if (type === 'repair') { px(6, 3, 4, 10); px(3, 6, 10, 4); }
  else if (type === 'spike') { for (const x of [2, 7, 12]) { px(x, 10, 3, 2); px(x + 1, 6, 1, 4); } px(2, 12, 13, 2); }
  else if (type === 'saw') { for (let a = 0; a < 8; a++) px(7 + Math.round(Math.cos(a * 0.785) * 5), 7 + Math.round(Math.sin(a * 0.785) * 5), 2, 2); px(6, 6, 4, 4); }
  else if (type === 'blade') { for (let i = 0; i < 10; i++) px(3 + i, 12 - i, 2, 2); px(2, 12, 3, 2); }
  else if (type === 'wheel') { for (let a = 0; a < 12; a++) px(7 + Math.round(Math.cos(a * 0.52) * 4), 7 + Math.round(Math.sin(a * 0.52) * 4), 2, 2); px(7, 1, 2, 3); px(7, 12, 2, 3); px(1, 7, 3, 2); px(12, 7, 3, 2); }
  else if (type === 'bomb') { g.fillStyle = '#1a1a1a'; px(4, 6, 8, 8); px(3, 7, 10, 6); px(5, 5, 6, 10); g.fillStyle = '#ffffff'; px(6, 7, 2, 2); g.fillStyle = '#c8a060'; px(9, 3, 1, 3); px(10, 2, 2, 1); g.fillStyle = '#ffe14a'; px(12, 1, 2, 2); }
  else if (type === 'armor') { px(3, 3, 10, 6); px(4, 9, 8, 2); px(6, 11, 4, 2); g.fillStyle = ITEMS.armor.c; px(7, 4, 2, 7); }
});
const ICONMAT = {}; for (const k in ITEMS) ICONMAT[k] = new THREE.MeshBasicMaterial({ map: icon(k) });
const BEAMMAT = {}; for (const k in ITEMS) BEAMMAT[k] = new THREE.MeshBasicMaterial({ color: ITEMS[k].c, transparent: true, opacity: 0.32, depthWrite: false });
const itemsG = new THREE.Group(); scene.add(itemsG);
let items = [];
const iconGeo = new THREE.BoxGeometry(0.72, 0.72, 0.72), beamGeo = new THREE.BoxGeometry(0.14, 7, 0.14).translate(0, 3.5, 0);
function addItem(type, x, z, pop) {
  const g = new THREE.Group(), y = heightAt(x, z);
  const ic = new THREE.Mesh(iconGeo, ICONMAT[type]); ic.castShadow = true; g.add(ic);
  g.add(new THREE.Mesh(beamGeo, BEAMMAT[type]));
  g.position.set(x, y, z); itemsG.add(g);
  items.push({ type, x, z, y, g, ic, t: pop ? 0 : 1, ph: R(0, 6) });
}
function lootType() {
  const miss = WEAPONS.filter(k => !G.own[k]);
  if (rnd() < 0.18) return 'bomb';
  if (miss.length && (G.hp > 55 || rnd() < 0.6)) return pick(miss);
  return 'repair';
}
function dropItem(x, z) { SFX.crate(); addItem(lootType(), x, z, true); puff(x, heightAt(x, z) + 0.4, z, 1.5, 6, 1.5, '#f3d36b', 0.7); }

// ---------- noda darah di tanah ----------
const SPN = 320;
const splat = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 7).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), SPN);
splat.frustumCulled = false; scene.add(splat); let spI = 0;
for (let i = 0; i < SPN; i++) { splat.setMatrixAt(i, ZERO); splat.setColorAt(i, col.set('#6e1710')); }
function addSplat(x, z, s, c) {
  dummy.position.set(x, heightAt(x, z) + 0.06, z); dummy.rotation.set(0, R(0, 6), 0); dummy.scale.set(s * R(0.8, 1.3), 1, s * R(0.7, 1.1)); dummy.updateMatrix();
  splat.setMatrixAt(spI = (spI + 1) % SPN, dummy.matrix); splat.setColorAt(spI, col.set(c || (rnd() < 0.5 ? '#6e1710' : '#5a1a12'))); splat.instanceMatrix.needsUpdate = true; splat.instanceColor.needsUpdate = true;
  dummy.scale.set(1, 1, 1);
}
const BLOOD = '#7c1a12';
const zHooks = []; // dipanggil tiap dunia zombie dibangun ulang (mis. shelter)
const addMark = (x, z, s, c) => addSplat(x, z, s, c);

// ---------- model zombie (instanced, 7 bagian) ----------
const ZN = 260;
// bentuk organik: anggota tubuh meruncing, dada membungkuk, tengkorak & tangan bergumpal (bukan kotak lagi)
const zg = (...gs) => { const g = mergeGeometries(gs.map(x => (x.index ? x.toNonIndexed() : x)), false); g.computeVertexNormals(); return g; };
const zCyl = (rt, rb, h, y, n = 6) => new THREE.CylinderGeometry(rt, rb, h, n).translate(0, y, 0);
const zBlob = (r, x, y, z, sx = 1, sy = 1, sz = 1, k = 0.3, seed = 1) => jitter(new THREE.IcosahedronGeometry(r, 1), k, seed).scale(sx, sy, sz).translate(x, y, z);
const zLeg = () => zg(zCyl(0.1, 0.075, 0.36, -0.17), zCyl(0.075, 0.055, 0.34, -0.5), zBlob(0.08, 0, -0.68, 0.06, 0.9, 0.55, 1.5, 0.2, 3));
const zArm = s => zg(zCyl(0.07, 0.055, 0.28, -0.13, 5), zCyl(0.055, 0.04, 0.26, -0.38, 5), zBlob(0.065, 0, -0.55, 0.01, 1, 1.25, 0.8, 0.45, s));
const zGeo = [
  zLeg(),                                                                                  // 0 kaki kiri
  zLeg(),                                                                                  // 1 kaki kanan
  zg(zBlob(0.17, 0, 0.06, 0, 1.35, 0.7, 1, 0.25, 5), zBlob(0.24, 0, 0.36, -0.02, 1.05, 1.0, 0.62, 0.28, 8), zBlob(0.13, 0, 0.5, -0.1, 1.6, 0.7, 0.9, 0.3, 11)), // 2 badan bungkuk
  zg(zCyl(0.06, 0.07, 0.12, 0.03), zBlob(0.16, 0, 0.2, 0, 0.92, 1.05, 1.0, 0.22, 13), zBlob(0.09, 0, 0.08, 0.06, 1.1, 0.55, 1.0, 0.3, 17)), // 3 kepala + rahang
  zArm(19),                                                                                // 4 lengan kiri
  zArm(23),                                                                                // 5 lengan kanan
  new THREE.BoxGeometry(0.2, 0.04, 0.03).translate(0, 0.21, 0.155),                      // 6 mata menyala
];
const zMesh = zGeo.map((g, k) => {
  const m = new THREE.InstancedMesh(g, k === 6 ? new THREE.MeshBasicMaterial({ color: '#ff5a2a' }) : new THREE.MeshLambertMaterial({ flatShading: true }), ZN);
  m.castShadow = k !== 6; m.receiveShadow = k !== 6; m.frustumCulled = false;
  for (let i = 0; i < ZN; i++) { m.setMatrixAt(i, ZERO); m.setColorAt(i, col.set('#ffffff')); }
  scene.add(m); return m;
});
const SKIN = ['#8fa07a', '#9aa585', '#7f9470', '#a3a88a', '#8a9a80'];
const SHIRT = ['#5a6a7a', '#7a4a3a', '#4a5a3a', '#8a8070', '#3a3a4a', '#9a6a4a', '#5a4a6a', '#a09a8a', '#6a2e2a', '#c8c2b0'];
const PANTS = ['#3a3f4a', '#4a3f34', '#2f3a3a', '#5a5048', '#2a3548'];
const Z = Array.from({ length: ZN }, () => ({ on: false, st: 0, x: 0, y: 0, z: 0, hd: 0, sp: 1, s: 1, ph: 0, vx: 0, vy: 0, vz: 0,
  q: new THREE.Quaternion(), w: new V3(), t: 0, lf: 0, ll: 0, cd: 0, wa: 0, wt: 0, ground: false, lie: 0, ql: new THREE.Quaternion(), type: 0, hp: 2, inv: 0, burn: 0, down: 0, up: 0, lunge: 0 }));
// jenis zombie: pejalan (2 tabrakan), pelari (2, cepat), raksasa (3, lambat tapi sakit)
const ZT = [{ n: 'walker', hp: 2, s: [0.92, 1.1] }, { n: 'runner', hp: 2, s: [0.9, 1.0] }, { n: 'brute', hp: 3, s: [1.35, 1.5] }];
function spawnZ(x, z, runner, brute) {
  let i = Z.findIndex(o => !o.on);
  if (i < 0) { // daur ulang zombie paling jauh dari mobil
    let far = -1, fd = 60 * 60;
    Z.forEach((o, k) => { if (o.st === 1) return; const d = (o.x - S.x) ** 2 + (o.z - S.z) ** 2; if (d > fd) { fd = d; far = k; } });
    if (far < 0) return; i = far;
  }
  const o = Z[i];
  const type = brute ? 2 : runner ? 1 : 0, ty = ZT[type];
  Object.assign(o, { on: true, st: 0, x, z, y: heightAt(x, z), hd: R(-3.14, 3.14), sp: type === 1 ? R(3.6, 4.4) : type === 2 ? R(1.3, 1.8) : R(1.3, 2.3), s: R(ty.s[0], ty.s[1]), ph: R(0, 6),
    t: 0, cd: 0, wa: R(-3.14, 3.14), wt: R(1, 5), ground: false, lie: 0, yell: 0, lure: 0, sh: 0, atk: 0, trap: 0, type, hp: ty.hp, inv: 0, burn: 0, down: 0, up: 0, lunge: 0 });
  const skin = type === 2 ? pick(['#6f7f5c', '#7a845e', '#66735a']) : pick(SKIN), shirt = type === 2 ? pick(['#3a2a22', '#4a3a2a', '#2e2a26']) : pick(SHIRT), pants = pick(PANTS);
  [pants, pants, shirt, skin, skin, skin].forEach((c, k) => { zMesh[k].setColorAt(i, col.set(c)); zMesh[k].instanceColor.needsUpdate = true; });
}
const okSpot = (x, z) => Math.max(Math.abs(x), Math.abs(z)) < LIM - 3 && Math.hypot(x - P.x, z - P.z) > P.r + 1 &&
  !blockers.some(b => x > b.x0 - 0.5 && x < b.x1 + 0.5 && z > b.z0 - 0.5 && z < b.z1 + 0.5) && !solids.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 0.5) &&
  massH(x, z) < 0.5 && riverD(x, z) > 3.5 && !inPocket(x, z);
function inPocket(x, z) { const [a, b] = shLocal(x, z); return a < SHP.GA + 1 && a > -14 && Math.abs(b) < 11; }
function horde(cx, cz, n) {
  const runners = G.kills > 25 ? 0.22 : G.kills > 8 ? 0.12 : 0.04, brutes = G.kills > 40 ? 0.14 : G.kills > 12 ? 0.09 : 0.05;
  for (let k = 0, tries = 0; k < n && tries < n * 4; tries++) { const x = cx + R(-3.5, 3.5), z = cz + R(-3.5, 3.5); if (okSpot(x, z)) { const u = rnd(); spawnZ(x, z, u < runners, u > 1 - brutes); k++; } }
}

// ---------- grid pohon supaya zombie tidak menembus batang ----------
let tGrid = new Map();
const gKey = (x, z) => (Math.floor(x / 4) + 64) * 512 + Math.floor(z / 4) + 64;
function buildGrid() { tGrid = new Map(); for (const t of treesA) { const k = gKey(t.x, t.z); (tGrid.get(k) || tGrid.set(k, []).get(k)).push(t); } }
function pushOut(o) {
  const cx = Math.floor(o.x / 4), cz = Math.floor(o.z / 4);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    const list = tGrid.get((cx + a + 64) * 512 + cz + b + 64); if (!list) continue;
    for (const t of list) { if (t.st) continue; const dx = o.x - t.x, dz = o.z - t.z, d = Math.hypot(dx, dz), m = t.r + 0.3; if (d < m && d > 1e-4) { o.x = t.x + dx / d * m; o.z = t.z + dz / d * m; } }
  }
  for (const c of solids) { const dx = o.x - c.x, dz = o.z - c.z, d = Math.hypot(dx, dz), m = c.r + 0.3; if (d < m && d > 1e-4) { o.x = c.x + dx / d * m; o.z = c.z + dz / d * m; } }
  for (const b of blockers) {
    if (o.x < b.x0 - 0.3 || o.x > b.x1 + 0.3 || o.z < b.z0 - 0.3 || o.z > b.z1 + 0.3) continue;
    const l = o.x - (b.x0 - 0.3), r = b.x1 + 0.3 - o.x, u = o.z - (b.z0 - 0.3), d = b.z1 + 0.3 - o.z, m = Math.min(l, r, u, d);
    if (m === l) o.x = b.x0 - 0.3; else if (m === r) o.x = b.x1 + 0.3; else if (m === u) o.z = b.z0 - 0.3; else o.z = b.z1 + 0.3;
  }
  o.x = clamp(o.x, -LIM + 1, LIM - 1); o.z = clamp(o.z, -LIM + 1, LIM - 1);
}

// ---------- bangkai mobil & peti suplai (dibangun ulang bersama dunia) ----------
// cat pudar + karat menjalar + lubang karat; di-cache per warna
const RUSTT = {};
function rustTex(paint, burnt) {
  const key = paint + burnt; if (RUSTT[key]) return RUSTT[key];
  const sd = Object.keys(RUSTT).length * 17.3;
  return RUSTT[key] = ctex(32, 32, (g, w, h) => {
    const base = new THREE.Color(paint), c = new THREE.Color(), rA = new THREE.Color(burnt ? '#4a2a1a' : '#8a4a22'), rB = new THREE.Color(burnt ? '#2a1c16' : '#5e2e16'), hole = new THREE.Color('#1a120e');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const n = fbm(x / 7 + sd, y / 7 - sd), n2 = vnoise(x / 2.5 + sd, y / 2.5), streak = vnoise(x / 1.5 + sd, y / 14) * (y / h);
      c.copy(base).multiplyScalar(0.78 + 0.22 * n2 + (rnd() - 0.5) * 0.08);            // cat pudar tak rata
      const r = n + streak * 0.35 + (burnt ? 0.25 : 0);
      if (r > 0.5) c.lerp(rA, ss(0.5, 0.62, r) * 0.9);
      if (r > 0.66) c.lerp(rB, ss(0.66, 0.78, r));
      if (r > 0.84 && n2 > 0.55) c.copy(hole);                                         // keropos tembus
      if (rnd() < 0.03) c.multiplyScalar(1.25);                                        // goresan
      g.fillStyle = '#' + c.getHexString(); g.fillRect(x, y, 1, 1);
    }
  }, [1, 1]);
}
// pelat penyok: kotak bersegmen lalu tiap titik didorong acak (posisi sama → tetap rapat)
function dentBox(w, h, d, k, crush = 0) {
  const geo = new THREE.BoxGeometry(w, h, d, 3, 2, 5), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const hh = hash2(x * 13.1 + z * 7.7, y * 11.3 + w), h2 = hash2(hh * 31, z * 3.1);
    x *= 1 - hh * k; y *= 1 - h2 * k * 1.4; z *= 1 - hash2(h2 * 7, x) * k * 0.5;
    if (crush && z > d / 2 - 0.5) { z -= crush * (0.5 + hh * 0.6); y -= crush * 0.4 * h2; x *= 1 - crush * 0.25 * hh; }    // ujung remuk
    p.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals(); return geo;
}
function wreck(x, z, rot) {
  const g = new THREE.Group(), burnt = rnd() < 0.35, col0 = burnt ? '#3e3632' : pick(['#6a7a7a', '#8a6a4a', '#5a6a4a', '#7a5a5a', '#8a8a7a', '#4a5a6a', '#9a8a5a', '#5a4a3a']);
  const paint = new THREE.MeshLambertMaterial({ map: rustTex(col0, burnt), flatShading: true }), rs = lam('#6a3418'), dk = lam('#141416'), tire = lam('#1e1f22'), glassB = lam('#3a4a52');
  const frontCrush = rnd() < 0.6 ? R(0.3, 0.9) : 0, roofCrush = rnd() < 0.45 ? R(0.55, 0.8) : 1;
  const body = new THREE.Mesh(dentBox(1.7, 0.55, 3.7, 0.09, frontCrush), paint); at(g, body, 0, 0.6, 0);
  const cab = new THREE.Mesh(dentBox(1.5, 0.5, 1.7, 0.12), paint); at(g, cab, R(-0.05, 0.05), 0.87 + 0.25 * roofCrush, -0.25, 0, 0, R(-0.08, 0.08)); cab.scale.y = roofCrush;
  // kaca: sebagian pecah (tinggal bingkai gelap), sebagian retak
  for (const [zz, a] of [[0.62, -0.3], [-1.12, 0.3]]) at(g, box(1.5, 0.3 * roofCrush, 0.05, rnd() < 0.5 ? dk : glassB), 0, 0.88 + 0.27 * roofCrush, zz, a);
  for (const sd of [1, -1]) {
    at(g, box(0.04, 0.26 * roofCrush, 1.3, dk), sd * 0.76, 0.88 + 0.26 * roofCrush, -0.25);
    if (rnd() < 0.35) { // pintu copot tergeletak di tanah
      at(g, box(0.06, 0.5, 1.0, dk), sd * 0.86, 0.62, -0.1);
      const door = new THREE.Mesh(dentBox(0.08, 0.6, 1.0, 0.15), paint); at(g, door, sd * R(1.5, 2.3), 0.08, R(-0.8, 0.6), Math.PI / 2 * sd * 0.98, R(-0.5, 0.5), 0);
    }
    for (let k = 0; k < 2; k++) at(g, box(0.03, R(0.12, 0.25), R(0.3, 0.8), rs), sd * 0.87, R(0.45, 0.7), R(-1.4, 1.4)); // koyak berkarat
  }
  // kap mesin: terbuka bengkok atau hilang
  const hood = rnd();
  if (hood < 0.4) { const hm = new THREE.Mesh(dentBox(1.5, 0.05, 1.1, 0.2), paint); at(g, hm, 0, 1.15, 1.25 - frontCrush * 0.3, R(-0.9, -0.5), R(-0.2, 0.2)); }
  else if (hood < 0.7) at(g, box(1.2, 0.3, 0.8, dk), 0, 0.85, 1.3 - frontCrush * 0.4);                              // ruang mesin bolong
  // bumper menggantung
  const bmp = box(1.75, 0.14, 0.14, burnt ? dk : lam('#5a5e62')); at(g, bmp, R(-0.1, 0.1), rnd() < 0.5 ? 0.25 : 0.4, 1.9 - frontCrush * 0.9, 0, R(-0.3, 0.3), rnd() < 0.5 ? R(-0.35, 0.35) : 0);
  // roda: hilang / kempis; kalau ada yang hilang bodi miring ke sana
  let tiltX = 0, tiltZ = 0;
  for (const [sx, sz] of [[1, 1.2], [-1, 1.2], [1, -1.2], [-1, -1.2]]) {
    if (rnd() < 0.3) { tiltZ += sx * 0.07; tiltX += (sz > 0 ? 0.06 : -0.06); continue; }
    const w = at(g, new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 8), tire), sx * 0.78, 0.3, sz, 0, 0, Math.PI / 2);
    if (rnd() < 0.5) { w.scale.set(1, 1, 0.75); w.position.y = 0.24; }
  }
  g.position.set(x, heightAt(x, z) + 0.05, z); g.rotation.set(tiltX + R(-0.04, 0.04), rot, tiltZ + R(-0.06, 0.06));
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  addDeb(g, 1.5, 3.2, burnt ? '#3e3632' : '#7a4a2a');
  (window.__wk ||= []).push([x, z]);
}
let crateMat = null;
function crate(x, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.75, 0.85), crateMat);
  m.position.set(x, heightAt(x, z) + 0.37, z); m.rotation.y = R(0, 6); m.castShadow = m.receiveShadow = true;
  addDeb(m, 0.55, 0.5, '#6a7a42'); debs[debs.length - 1].loot = 1;
}
function zWorld() {
  seed = 99;
  crateMat = new THREE.MeshLambertMaterial({ map: ctex(16, 16, g => {
    g.fillStyle = '#5f7040'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#3f4a2a'; g.fillRect(0, 0, 16, 2); g.fillRect(0, 14, 16, 2); g.fillRect(0, 0, 2, 16); g.fillRect(14, 0, 2, 16);
    g.fillStyle = '#e8c84a'; g.fillRect(5, 7, 6, 2); g.fillStyle = '#f2f0e6'; g.fillRect(7, 4, 2, 8); g.fillRect(4, 7, 8, 2);
  }) });
  world.add(new THREE.Mesh(new THREE.BoxGeometry(0.001, 0.001, 0.001), crateMat)); // supaya ikut dibuang saat ganti suasana
  // bangkai mobil di pinggir lintasan & dekat bangunan
  for (let i = 0, n = 0; i < 300 && n < 30; i++) {
    let x, z, rot;
    if (n < 18) { const th = R(-Math.PI, Math.PI); if (RAMPS.some(r0 => Math.abs(angDiff(th, r0)) < 0.18)) continue; const r = TR(th) + pick([-1, 1]) * R(5.5, 8); x = r * Math.cos(th); z = r * Math.sin(th); rot = -th + R(-0.6, 0.6); }
    else { const L = pick(LAYOUT); const a = R(0, 6.28), r = L.size + R(3, 7); x = L.x + Math.cos(a) * r; z = L.z + Math.sin(a) * r; rot = R(0, 6.28); }
    if (!okSpot(x, z) || colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 1.2) || Math.hypot(x - F.x0 - 3, z) < 8) continue;
    wreck(x, z, rot); colliders.push({ x, z, r: 2 }); n++;
  }
  // peti suplai: tiga di depan posisi awal, sisanya tersebar
  for (const d of [9, 16, 23]) crate(S.x + Math.sin(S.hd) * d + R(-0.4, 0.4), S.z + Math.cos(S.hd) * d + R(-0.4, 0.4));
  for (let i = 0, n = 0; i < 600 && n < 45; i++) {
    let x, z;
    if (rnd() < 0.6) { const L = pick(LAYOUT); const a = R(0, 6.28), r = L.size + R(2.5, 6); x = L.x + Math.cos(a) * r; z = L.z + Math.sin(a) * r; }
    else { x = R(-LIM + 5, LIM - 5); z = R(-LIM + 5, LIM - 5); }
    if (!okSpot(x, z) || colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 0.4)) continue;
    crate(x, z); n++;
  }
  // tong & peti kayu lama juga kadang berisi barang
  for (const o of debs) if (!o.loot && o.c === '#8a5a32' && o.m >= 0.5 && rnd() < 0.35) o.loot = 1;
  buildGrid();
  zHooks.forEach(f => f());
  // item tergeletak di reruntuhan & menara
  items.forEach(i => itemsG.remove(i.g)); items = [];
  const spots = LAYOUT.filter(L => L.type === 'ruins' || L.type === 'tower' || L.type === 'watch');
  const bag = [...WEAPONS, ...WEAPONS, 'repair', 'repair', 'repair'];
  for (let i = 0, n = 0; i < 200 && n < 10; i++) { const x = R(-LIM + 8, LIM - 8), z = R(-LIM + 8, LIM - 8); if (okSpot(x, z) && Math.hypot(x - S.x, z - S.z) > 20) { addItem('bomb', x, z); n++; } }
  spots.forEach((L, k) => { const a = R(0, 6.28), x = L.x + Math.cos(a) * (L.size + 1.5), z = L.z + Math.sin(a) * (L.size + 1.5); addItem(bag[k % bag.length], x, z); });
  // zombie awal tersebar di seluruh map
  Z.forEach(o => o.on = false);
  for (let i = 0; i < 400 && Z.filter(o => o.on).length < 150; i++) {
    const L = rnd() < 0.55 ? pick(LAYOUT) : null, cx = L ? L.x + R(-12, 12) : R(-LIM, LIM), cz = L ? L.z + R(-12, 12) : R(-LIM, LIM);
    if (Math.hypot(cx - S.x, cz - S.z) < 30 && Math.hypot(cx - TR(-0.6) * Math.cos(-0.6), cz - TR(-0.6) * Math.sin(-0.6)) < 30) continue;
    horde(cx, cz, Math.round(R(1, 5)));
  }
  for (let i = 0; i < SPN; i++) splat.setMatrixAt(i, ZERO); splat.instanceMatrix.needsUpdate = true;
  seed = 12345;
}

// ---------- tabrakan mobil ↔ zombie (dipanggil tiap sub-langkah fisika) ----------
let HL = 2.2, HW = 0.98, HR = 2.2;
const carDims = () => { HL = CM.f - 0.05; HR = -CM.r - 0.05; HW = CM.hw; };
const CHAR = '#2a2420';
function killZ(o, nx, nz, power, fire, quiet) {
  const sp = Math.hypot(S.vx, S.vz), cv = fire ? 0 : 1;
  o.st = 2; o.t = 0; o.ground = false; o.lie = 0; o.burn = fire ? Math.max(o.burn, 2.5) : o.burn;
  o.vx = S.vx * R(0.6, 1.0) * cv + nx * (2 + power); o.vz = S.vz * R(0.6, 1.0) * cv + nz * (2 + power); o.vy = R(3, 5) + sp * 0.16 * cv;
  o.q.setFromAxisAngle(UPV, o.hd); o.w.set(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(5 + sp * 0.4 * cv);
  gore(o, nx, nz, 1.4 + sp * 0.05, fire);
  if (!quiet) { impactRing(o.x, o.y + 0.3, o.z, fire ? '#ffb02e' : '#ff6a50', o.type === 2 ? 1.4 : 1); sparks(o.x, o.y + 1, o.z, 6, 5); }
  addSplat(o.x + nx * 0.8, o.z + nz * 0.8, R(0.9, 1.6) * (o.type === 2 ? 1.4 : 1), fire ? CHAR : 0);
  if (fire) { const i = Z.indexOf(o); [3, 2, 0, 1, 4, 5].forEach(k => { zMesh[k].setColorAt(i, col.set(CHAR)); zMesh[k].instanceColor.needsUpdate = true; }); }
  o.atk = 0; G.kills++;
  if (quiet) { if (G.kills > G.best) G.best = G.kills; return; }
  G.combo = G.comboT > 0 ? G.combo + 1 : 1; G.comboT = 1.6;
  S.shake = Math.max(S.shake, o.type === 2 ? 0.4 : 0.2);
  if (G.kills > G.best) { G.best = G.kills; try { localStorage.setItem('zombie-best', G.best); } catch (_) { /* abaikan */ } }
  showKill(); SFX.kill(sp, G.own.saw || G.own.blade || G.own.spike || G.own.wheel);
  if (o.type === 2) SFX.thud(10);
}
// muncratan darah + potongan daging (partikel debu berwarna) + percikan
function gore(o, nx, nz, k, fire) {
  const y = o.y + 1.1 * o.s;
  if (fire) { flame(o.x, y - 0.4, o.z, 1.2, 10, 1.2, 1.1); puff(o.x, y, o.z, 1, 4, 1.6, '#3a3432', 0.9); return; }
  puff(o.x, y, o.z, k, 8, 1.3, BLOOD, 0.75); puff(o.x + nx * 0.4, y, o.z + nz * 0.4, k * 1.3, 4, 2, '#a3221a', 0.45);
  puff(o.x, y + 0.2, o.z, k * 0.8, 3, 1.8, SKIN[o.type === 2 ? 2 : 0], 0.5);
}
// pukulan: kurangi nyawa zombie; kalau masih hidup ia terpental lalu bangun lagi
function hitZ(o, nx, nz, power, dmg, metal) {
  if (o.inv > 0 || o.st === 2) return false;
  o.hp -= dmg; o.inv = 0.4;
  if (metal) sparks(o.x, o.y + 0.9 * o.s, o.z, 10, 7);
  if (o.hp <= 0.01) { killZ(o, nx, nz, power); return true; }
  knockZ(o, nx, nz, power, 1);
  return true;
}
function knockZ(o, nx, nz, power, fromCar) {
  const sp = Math.hypot(S.vx, S.vz) * fromCar, heavy = o.type === 2 ? 0.55 : 1;
  o.st = 3; o.t = 0; o.ground = false; o.lie = 0; o.up = 0; o.down = (o.type === 2 ? R(0.6, 0.9) : R(0.9, 1.5));
  o.vx = (S.vx * fromCar * R(0.7, 1.0) + nx * (3 + power)) * heavy; o.vz = (S.vz * fromCar * R(0.7, 1.0) + nz * (3 + power)) * heavy;
  o.vy = (R(4, 6) + sp * 0.22) * heavy;
  o.q.setFromAxisAngle(UPV, o.hd); o.w.set(R(-1, 1), R(-0.5, 0.5), R(-1, 1)).multiplyScalar((5 + sp * 0.35) * heavy);
  gore(o, nx, nz, 1 + sp * 0.04, false); addSplat(o.x, o.z, R(0.5, 0.9));
  if (fromCar) impactRing(o.x, o.y + 0.3, o.z, '#ffe0b0', 0.6);
  S.shake = Math.max(S.shake, o.type === 2 ? 0.3 : 0.14);
  SFX.zhit(o.type);
}
function burnZ(o, nx, nz) {
  o.burn = 3.2; o.inv = 0;
  if (o.st === 1) o.st = 0;
  o.hp -= 1.2;
  if (o.hp <= 0.01) killZ(o, nx, nz, 5, true);
  else knockZ(o, nx, nz, 4, 0);
}
function zHit() {
  if (G.over) return;
  carDims();
  const sh = Math.sin(S.hd), ch = Math.cos(S.hd), vf = S.vx * sh + S.vz * ch, vl = S.vx * ch - S.vz * sh, sp = Math.hypot(S.vx, S.vz), own = G.own;
  for (const o of Z) {
    if (!o.on || (o.st !== 0 && o.st !== 3)) continue;
    const dx = o.x - S.x, dz = o.z - S.z;
    if (dx * dx + dz * dz > 30) continue;
    if (o.st === 3) { // terkapar & dilindas
      if (!o.ground || o.inv > 0 || sp < 3 || S.y - o.y > 1.2) continue;
      const lf = dx * sh + dz * ch, ll = dx * ch - dz * sh;
      if (lf < HL && lf > -HR && Math.abs(ll) < HW) { hitZ(o, 0, 0, 0, 1 + (sp > 14 ? 0.5 : 0)); S.suspV += 1.2; SFX.thud(4); }
      continue;
    }
    const lf = dx * sh + dz * ch, ll = dx * ch - dz * sh;
    const nearWheel = Math.abs(Math.abs(lf) - 1.3) < 0.65;
    const front = HL + 0.3 + (own.saw ? 0.85 : own.spike ? 0.4 : 0);
    const side = HW + 0.3 + (own.blade && Math.abs(lf) < 1.4 ? 0.55 : 0) + (own.wheel && nearWheel ? 0.5 : 0);
    if (lf > front || lf < -HR - 0.3 || Math.abs(ll) > side) continue;
    const nx = dx / (Math.hypot(dx, dz) || 1), nz = dz / (Math.hypot(dx, dz) || 1);
    if (S.y - o.y > 1.4) { if (S.vy < -3) hitZ(o, nx, nz, 1, 2); continue; } // mobil lewat di atas; mendarat = gepeng
    const face = lf > HL - 0.45 && Math.abs(ll) < HW + 0.25 ? 'f' : lf < -HR + 0.45 ? 'r' : 's';
    // kekuatan tabrakan: kecepatan + senjata di sisi itu
    let hit = false, metal = false, slow = 0.985, imp = 0;
    if (face === 'f') { imp = Math.max(0, vf); hit = vf > (own.spike ? 2.2 : 7) || (own.saw && Math.abs(ll) < 1.3); metal = own.spike || own.saw; if (metal) slow = 0.995; }
    else if (face === 'r') { imp = -vf; hit = vf < -5; }
    else { imp = Math.max(Math.abs(vl), sp * 0.6); metal = (own.blade && Math.abs(lf) < 1.5) || (own.wheel && nearWheel); hit = (own.blade && sp > 1.2 && Math.abs(lf) < 1.5) || (own.wheel && nearWheel && sp > 2) || Math.abs(vl) > 5 || sp > 13; if (metal) slow = 0.997; }
    if (hit) {
      const dmg = o.atk || o.trap || nearGate(o.x, o.z) ? 99 : 1 + (metal ? 0.5 : 0) + (imp > 15 ? 0.5 : 0) + (imp > 22 ? 0.5 : 0);
      if (hitZ(o, nx, nz, face === 'f' ? imp * 0.25 : 2, dmg, metal)) { const k = o.type === 2 && o.st !== 2 ? 0.9 : slow; S.vx *= k; S.vz *= k; }
      continue;
    }
    if (o.inv > 0) continue;
    // tidak cukup kencang: zombie terdorong lalu mencengkeram
    if (face === 'f') o.lf = HL + 0.28, o.ll = clamp(ll, -HW, HW);
    else if (face === 'r') o.lf = -HR - 0.28, o.ll = clamp(ll, -HW, HW);
    else o.lf = clamp(lf, -HR + 0.35, HL - 0.35), o.ll = Math.sign(ll) * (HW + 0.28);
    o.x = S.x + o.lf * sh + o.ll * ch; o.z = S.z + o.lf * ch - o.ll * sh;
    if (o.cd <= 0 && sp < 7 && !nearGate(o.x, o.z)) { o.st = 1; o.t = 0; SFX.snarl(0); }
  }
}

// ---------- update zombie, item & nyawa (per frame) ----------
const mBase = new THREE.Matrix4(), mPart = new THREE.Matrix4(), mTmp = new THREE.Matrix4(), qP = new THREE.Quaternion(), qY = new THREE.Quaternion(), qLie = new THREE.Quaternion(),
  eP = new THREE.Euler(), vP = new V3(), vS = new V3(), ONE = new V3(1, 1, 1), axX = new V3(1, 0, 0);
function part(i, k, x, y, z, rx, rz) { eP.set(rx, 0, rz); qP.setFromEuler(eP); mPart.compose(vP.set(x, y, z), qP, ONE); mTmp.multiplyMatrices(mBase, mPart); zMesh[k].setMatrixAt(i, mTmp); }
function poseZ(i, o, t) {
  if (!o.on) { for (const m of zMesh) m.setMatrixAt(i, ZERO); return; }
  vS.set(o.s, o.s, o.s);
  if (o.st >= 2) mBase.compose(vP.set(o.x, o.y, o.z), o.q, vS);
  else { qY.setFromAxisAngle(UPV, o.hd); mBase.compose(vP.set(o.x, o.y, o.z), qY, vS); }
  let lean = 0.28, sw = Math.sin(o.ph), aL = -1.35 + Math.sin(o.ph * 0.5) * 0.15, aR = -1.25 + Math.cos(o.ph * 0.5 + 1) * 0.15, legA = 0.55, hz = Math.sin(o.ph * 0.5) * 0.25, armZ = 0, legZ = 0;
  if (o.st === 1 || (o.st === 0 && o.atk)) { lean = 0.45; aL = -1.7 + Math.sin(t * 13 + i) * 0.45; aR = -1.7 + Math.cos(t * 12 + i) * 0.45; sw = Math.sin(t * 6 + i) * 0.3; hz = Math.sin(t * 9 + i) * 0.3; }
  if (o.st === 3 && o.up > 0.6) { lean = 0.6; aL = -0.6; aR = -0.9; sw = 0.2; }
  else if (o.st >= 2) { lean = 0; sw = 0; aL = -0.4; aR = 0.3; legA = 0; armZ = 1.1; legZ = 0.35; hz = 0.4; }
  const cl = Math.cos(lean), sl = Math.sin(lean);
  part(i, 0, -0.12, 0.74, 0, sw * legA, -legZ); part(i, 1, 0.12, 0.74, 0, -sw * legA, legZ);
  part(i, 2, 0, 0.72, 0, lean, 0);
  part(i, 3, 0, 0.72 + 0.58 * cl, 0.58 * sl, lean * 0.6, hz); part(i, 6, 0, 0.72 + 0.58 * cl, 0.58 * sl, lean * 0.6, hz);
  part(i, 4, -0.3, 0.72 + 0.52 * cl, 0.52 * sl, aL, -armZ); part(i, 5, 0.3, 0.72 + 0.52 * cl, 0.52 * sl, aR, armZ);
}
function updateZ(dt, t) {
  G.time += dt; G.comboT -= dt; G.hurtT -= dt;
  const sh = Math.sin(S.hd), ch = Math.cos(S.hd), sp = Math.hypot(S.vx, S.vz), own = G.own;
  let near = 0, grabbing = 0, hordeN = 0;
  if (K.fireQ) { K.fireQ = 0; if (!fireSkill() && FIRE.cd > 0 && !G.over) say(`🔥 Api belum siap: ${Math.ceil(FIRE.cd)} detik lagi`); }
  for (let i = 0; i < ZN; i++) {
    const o = Z[i];
    if (!o.on) { poseZ(i, o, t); continue; }
    o.cd -= dt; o.t += dt; o.inv -= dt;
    // terbakar: api di badan, nyawa terkikis, lari panik
    if (o.burn > 0) {
      o.burn -= dt;
      if (rnd() < dt * 26) flame(o.x + R(-0.2, 0.2), o.y + R(0.4, 1.3) * o.s, o.z + R(-0.2, 0.2), 0.35, 1, 0.8, 0.8);
      if (o.st !== 2) { o.hp -= dt * 0.7; if (o.hp <= 0.01) { killZ(o, Math.sin(o.hd), Math.cos(o.hd), 1, true); poseZ(i, o, t); continue; } }
    }
    if (o.st === 0) {
      const dx = S.x - o.x, dz = S.z - o.z, d = Math.hypot(dx, dz);
      if (d < 45) near++;
      if (d < 20) hordeN++;
      if (d < 24 && !G.over && Math.random() < dt * 0.25) SFX.groan(d);
      if (o.sp > 3.4 && d < 28 && !o.yell && !G.over) { o.yell = 1; SFX.shriek(d); }
      if (o.lure > 0) o.lure -= dt;
      let want, spd;
      if (o.burn > 0) { o.wt -= dt * 3; if (o.wt < 0) { o.wa = R(-3.14, 3.14); o.wt = R(1, 2); } want = o.wa; spd = o.sp * 1.3 + 1.5; }
      else if ((d < 34 || o.lure > 0) && !G.over) {
        want = Math.atan2(dx, dz); spd = o.sp * (d < 34 ? 1 : 1.3);
        // menerjang saat sudah dekat
        if (d < 7 && o.lunge <= 0 && rnd() < dt * 1.5) { o.lunge = 0.7; if (o.type !== 0 || rnd() < 0.3) SFX.snarl(d); }
        if (o.lunge > 0) { o.lunge -= dt; spd *= o.lunge > 0 ? 2 : 1; if (o.lunge <= 0) o.lunge = -R(1.5, 3); }
        else if (o.lunge < 0) o.lunge += dt;
      }
      else { o.wt -= dt; if (o.wt < 0) { o.wa = R(-3.14, 3.14); o.wt = R(2, 6); } want = o.wa; spd = o.sp * 0.3; }
      // zombie di dekat shelter (atau gerombolan serangan) menyerbu tembok
      // hanya gelombang serangan atau zombie yang sangat dekat yang menyerbu pagar gerbang
      o.atk = 0; o.trap = 0;
      if (!G.over && o.burn <= 0 && o.lure <= 0 && (o.sh || Math.hypot(o.x - GX, o.z - GZ) < 16)) {
        const st = shTarget(o.x, o.z);
        if (o.sh || (st.d < 14 && st.d < d)) {
          if (st.a > GA - 0.5) {
            want = Math.atan2(st.tx - o.x, st.tz - o.z); spd = o.sp * (o.sh && st.d > 30 ? 1.2 : 1);
            if (st.inTrap) { o.trap = 1; spd *= 0.5; }
            if (st.atWall) { o.atk = 1; spd = 0; o.hd = Math.atan2(-SHU[0], -SHU[1]); if (rnd() < dt * 0.4) SFX.knock(o.type === 2 ? 3 : 1); }
          } else o.sh = 0;
        }
      }
      if (riverD(o.x, o.z) < 3) spd *= 0.55;
      if (o.cd > 0) spd = 0;
      o.hd += clamp(angDiff(want, o.hd), -2.6 * dt, 2.6 * dt);
      o.x += Math.sin(o.hd) * spd * dt; o.z += Math.cos(o.hd) * spd * dt; o.ph += spd * dt * 4.2 + dt * 0.5;
      if (d < 60) pushOut(o);
      if (o.burn > 0 && rnd() < dt * 3) for (const p of Z) if (p !== o && p.on && p.st === 0 && p.burn <= 0 && Math.abs(p.x - o.x) < 0.9 && Math.abs(p.z - o.z) < 0.9) p.burn = 2; // api menular
      o.y = heightAt(o.x, o.z);
    } else if (o.st === 1) { // mencengkeram mobil
      grabbing++;
      o.x = S.x + o.lf * sh + o.ll * ch; o.z = S.z + o.lf * ch - o.ll * sh; o.y = heightAt(o.x, o.z);
      o.hd = Math.atan2(S.x - o.x, S.z - o.z);
      if (!G.over) { G.hp -= dt * (own.armor ? 2.2 : 4.5) * (o.type === 2 ? 1.8 : 1); G.hurtT = 0.25; SFX.claw(); }
      const side = Math.abs(o.ll) > HW, frontF = o.lf > HL;
      const cut = (side && (own.blade || own.wheel) && sp > 0.5) || (frontF && (own.saw || (own.spike && sp > 1.5)));
      const nx = (o.x - S.x) / (Math.hypot(o.x - S.x, o.z - S.z) || 1), nz = (o.z - S.z) / (Math.hypot(o.x - S.x, o.z - S.z) || 1);
      const tough = o.type === 2 ? 1.4 : 1;
      if (cut) { o.st = 0; o.inv = 0; hitZ(o, nx, nz, 3 + sp * 0.2, 1.5, true); }
      else if (sp > 9 * tough || (Math.abs(S.yawRate) > 1.7 * tough && sp > 3.5) || S.air > 0.25 || (sp > 5 && rnd() < dt * 0.8 / tough)) { o.st = 0; o.inv = 0; hitZ(o, nx, nz, 3 + sp * 0.2, 1); }
      else if (G.over && o.t > 1) { o.st = 0; o.cd = 1; }
    } else { // tumbang & terlempar
      const g = heightAt(o.x, o.z);
      if (!o.ground) {
        o.vy -= 20 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt;
        const wl = o.w.length(); if (wl > 1e-3) { tmpQ.setFromAxisAngle(vP.copy(o.w).divideScalar(wl), wl * dt); o.q.premultiply(tmpQ); }
        if (o.y < g + 0.15) {
          o.y = g + 0.15;
          if (o.vy < -3) { o.vy *= -0.3; o.vx *= 0.5; o.vz *= 0.5; o.w.multiplyScalar(0.5); puff(o.x, g, o.z, 0.8, 2, 0.8, T.dust); addSplat(o.x, o.z, R(0.6, 1)); }
          else { o.ground = true; o.hd = Math.atan2(o.vx, o.vz) + R(-0.5, 0.5); o.ql.setFromAxisAngle(UPV, o.hd).multiply(tmpQ.setFromAxisAngle(axX, rnd() < 0.5 ? -Math.PI / 2 : Math.PI / 2)); }
        }
      } else if (o.st === 2) {
        o.lie = Math.min(1, o.lie + dt * 5); o.q.slerp(o.ql, o.lie);
        o.y = g + 0.15 - Math.max(0, o.t - 7) * 0.3;
        if (o.t > 9) o.on = false;
      } else { // terkapar sebentar, lalu bangun lagi
        o.y = g + 0.15;
        if (o.lie < 1) { o.lie = Math.min(1, o.lie + dt * 5); o.q.slerp(o.ql, o.lie); }
        else if ((o.down -= dt) < 0) {
          if (o.up === 0) { SFX.rise(o.type, Math.hypot(S.x - o.x, S.z - o.z)); o.hd = Math.atan2(S.x - o.x, S.z - o.z); }
          o.up = Math.min(1, o.up + dt * (o.type === 1 ? 2.6 : 1.7));
          tmpQ.setFromAxisAngle(UPV, o.hd); o.q.slerp(tmpQ, o.up * 0.6 + 0.1); o.y = g + 0.15 * (1 - o.up);
          if (o.up >= 1) { o.st = 0; o.cd = 0.2; o.y = g; o.lunge = 0; }
        }
      }
    }
    poseZ(i, o, t);
  }
  for (const m of zMesh) m.instanceMatrix.needsUpdate = true;
  SFX.hordeSet(hordeN);
  // saling dorong antar-zombie yang dekat mobil
  const live = Z.filter(o => o.on && o.st === 0 && Math.abs(o.x - S.x) < 40 && Math.abs(o.z - S.z) < 40);
  for (let a = 0; a < live.length; a++) for (let b = a + 1; b < live.length; b++) {
    const p = live[a], q = live[b], dx = q.x - p.x, dz = q.z - p.z, d2 = dx * dx + dz * dz;
    if (d2 < 0.42 && d2 > 1e-6) { const d = Math.sqrt(d2), k = (0.65 - d) / 2 / d; p.x -= dx * k; p.z -= dz * k; q.x += dx * k; q.z += dz * k; }
  }
  // gelombang zombie baru makin lama makin banyak
  const target = Math.min(190, 70 + G.time * 0.4 + G.kills * 0.4);
  G.spawnT -= dt;
  if (!G.over && near < target && G.spawnT <= 0) {
    G.spawnT = R(0.6, 1.6);
    for (let k = 0; k < 6; k++) {
      const ahead = sp > 4 && rnd() < 0.7, a = ahead ? Math.atan2(S.vx, S.vz) + R(-0.7, 0.7) : R(-3.14, 3.14), r = R(30, 46), cx = S.x + Math.sin(a) * r, cz = S.z + Math.cos(a) * r;
      if (Math.max(Math.abs(cx), Math.abs(cz)) > LIM - 4) continue;
      horde(cx, cz, Math.round(R(5, 9 + Math.min(8, G.kills / 12)))); break;
    }
  }
  // gergaji berputar
  for (const sg of W.saws) sg.rotation.y += dt * (18 + sp);
  // item: melayang, berputar, diambil
  for (let k = items.length - 1; k >= 0; k--) {
    const it = items[k]; it.t = Math.min(1, it.t + dt * 2);
    it.ic.position.y = 0.9 + Math.sin(t * 2.5 + it.ph) * 0.15 + (1 - it.t) * 1.2; it.ic.rotation.y = t * 1.6 + it.ph;
    it.ic.scale.setScalar(0.3 + 0.7 * it.t);
    if (!G.over && Math.hypot(S.x - it.x, S.z - it.z) < 2.3 && S.y - it.y < 2.5) {
      let type = it.type;
      if (type === 'bomb') { itemsG.remove(it.g); items.splice(k, 1); explode(it.x, it.z); continue; }
      if (type !== 'repair' && G.own[type]) type = 'repair';
      if (type === 'repair') { G.hp = Math.min(100, G.hp + 35); say(`🔧 ${ITEMS.repair.n}: ${ITEMS.repair.d}`); }
      else { equip(type, 1); say(`Dapat ${ITEMS[type].n}: ${ITEMS[type].d}`); }
      puff(it.x, it.y + 1, it.z, 2, 10, 1.5, ITEMS[it.type].c, 0.6); SFX.pick(type);
      itemsG.remove(it.g); items.splice(k, 1);
    }
  }
  // bom baru muncul acak di sekitar pemain
  G.bombT = (G.bombT || 20) - dt;
  if (G.bombT <= 0 && !G.over) {
    G.bombT = R(18, 32);
    if (items.filter(i => i.type === 'bomb').length < 8) for (let k = 0; k < 10; k++) {
      const a = R(-3.14, 3.14), r = R(25, 50), x = S.x + Math.sin(a) * r, z = S.z + Math.cos(a) * r;
      if (okSpot(x, z)) { addItem('bomb', x, z, true); break; }
    }
  }
  // asap kalau mobil rusak berat
  if (G.hp < 40 && rnd() < (G.over ? 0.9 : 0.25)) { const [x, z] = wpos(0, 1.7); puff(x, S.y + 1.3, z, 0.4, 1, 1.6, G.hp < 15 ? '#2a2826' : '#6a6864', 0.9); }
  if (!G.over && G.hp <= 0) { G.hp = 0; G.over = true; G.overT = 0; S.shake = 1; SFX.boom(); if (G.lost === 'shelter') { for (let k = 0; k < 6; k++) puff(SH.x + R(-6, 6), SH.y + 1.5, SH.z + R(-6, 6), 2.5, 8, 1.4, '#3a3634', 1.6); } else for (let k = 0; k < 4; k++) puff(S.x, S.y + 1, S.z, 2.5, 8, 1.4, '#3a3634', 1.3); }
  if (G.over) { G.overT += dt; if (G.overT > 1.3 && overEl.hidden) showOver(); }
  syncHud(grabbing);
}

// ---------- HUD ----------
const hpEl = document.getElementById('hpbar'), hpTx = document.getElementById('hptx'), killsEl = document.getElementById('kills'), bestKEl = document.getElementById('bestk');
const killPop = document.getElementById('killpop'), overEl = document.getElementById('over'), slotsEl = document.getElementById('slots'), grabEl = document.getElementById('grab');
slotsEl.innerHTML = WEAPONS.map(k => `<span class="slot" data-w="${k}" title="${ITEMS[k].n}" aria-label="${ITEMS[k].n}: belum punya"><canvas width="16" height="16"></canvas></span>`).join('');
slotsEl.querySelectorAll('.slot').forEach(s => s.querySelector('canvas').getContext('2d').drawImage(ICONMAT[s.dataset.w].map.image, 0, 0));
let lastHud = '';
function syncHud(grabbing = 0) {
  const hp = Math.ceil(G.hp), key = `${hp}|${G.kills}|${G.best}|${WEAPONS.map(k => G.own[k]).join('')}|${grabbing > 0}|${G.hurtT > 0}`;
  if (key === lastHud) return; lastHud = key;
  hpEl.style.width = hp + '%'; hpEl.style.background = hp > 50 ? '#7bc043' : hp > 25 ? '#f3c13a' : '#e0412f';
  hpTx.textContent = hp; killsEl.textContent = G.kills; bestKEl.textContent = G.best;
  slotsEl.querySelectorAll('.slot').forEach(s => { const on = !!G.own[s.dataset.w]; s.classList.toggle('on', on); s.setAttribute('aria-label', `${ITEMS[s.dataset.w].n}: ${on ? 'terpasang' : 'belum punya'}`); });
  grabEl.hidden = !(grabbing > 0 && !G.over);
  document.body.classList.toggle('hurt', G.hurtT > 0 && !G.over);
}
let popT = 0;
function showKill() {
  killPop.textContent = G.combo >= 3 ? `COMBO ×${G.combo}!` : '+1 zombie';
  killPop.classList.toggle('big', G.combo >= 3); if (G.combo >= 3) SFX.combo(G.combo);
  killPop.hidden = false; clearTimeout(popT); popT = setTimeout(() => killPop.hidden = true, 900);
}
function showOver() {
  document.getElementById('overh').textContent = G.lost === 'shelter' ? 'Shelter jatuh!' : 'Mobil hancur!';
  document.getElementById('overk').textContent = G.kills; document.getElementById('overb').textContent = G.best;
  overEl.hidden = false; document.getElementById('again').focus();
}
function restart() {
  overEl.hidden = true;
  Object.assign(G, { hp: 100, kills: 0, combo: 0, comboT: 0, over: false, overT: 0, time: 0, spawnT: 0, lost: null }); FIRE.cd = 0; FIRE.t = -1; FIRE.ready = true;
  WEAPONS.forEach(k => equip(k, 0));
  buildWorld(TK); clearSkids(); resetCar(-0.6); zWorld(); lastHud = ''; syncHud();
}
document.getElementById('again').onclick = restart;
addEventListener('keydown', e => { if (G.over && !overEl.hidden && e.key === 'Enter') restart(); });

// ---------- peta mini: zombie & barang ----------
function miniDots(g) {
  shelterMini(g);
  for (const o of Z) { if (!o.on || o.st === 2 || Math.abs(o.x - S.x) > 50 || Math.abs(o.z - S.z) > 50) continue; const [x, y] = toMini(o.x, o.z); g.fillStyle = '#c8261b'; g.fillRect(x - 2.5, y - 2.5, 5, 5); }
  for (const it of items) { const [x, y] = toMini(it.x, it.z); g.fillStyle = '#1a1a1a'; g.fillRect(x - 5, y - 5, 10, 10); g.fillStyle = ITEMS[it.type].c; g.fillRect(x - 4, y - 4, 8, 8); }
  for (const o of debs) if (o.loot) { const p = o.o.position, [x, y] = toMini(p.x, p.z); g.fillStyle = '#f3d36b'; g.fillRect(x - 2, y - 2, 4, 4); }
}

// ---------- pilihan mobil ----------
const carBtns = document.querySelectorAll('[data-car]');
const syncCar = () => carBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.car === CK));
carBtns.forEach(b => b.onclick = () => {
  if (b.dataset.car === CK) return;
  buildCar(b.dataset.car); syncCar(); SFX.horn(); placeLights(); syncLogs(); if (cargoG.visible) setCargo(true);
  try { localStorage.setItem('zombie-car', CK); } catch (_) { /* abaikan */ }
  say(`Mobil: ${CARS[CK].n}`);
});
syncCar();
zWorld(); syncHud();
window.__G = G; window.__equip = equip; window.__crates = () => debs.filter(o => o.c === '#6a7a42').slice(0, 3).map(o => [o.loot, o.o.position.x.toFixed(1), o.o.position.z.toFixed(1)].join(',')); window.__Z = Z; window.__items = () => items.map(i => ({ type: i.type, x: i.x, z: i.z }));
