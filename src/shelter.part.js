
// =====================================================================
// SHELTER DI CELAH TEBING: pagar gerbang, ranjau, penembak, misi supply
// =====================================================================
const GA = SHP.GA, GWD = SHP.GW;
const [GX, GZ] = shWorld(GA, 0);               // tengah pagar gerbang
const DROP = shWorld(GA + 3.5, 0);              // titik setor supply & kayu
const SH = { x: GX, z: GZ, y: 0, hp: 100, max: 100, ammo: 100, ammoMax: 200, shooters: [], waveT: 45, alarmT: 0, kills: 0, calm: 0,
  wood: 0, towers: [], wallLv: 1, trapLv: 1, flag: null, fire: null, torches: [], lights: [] };
const MIS = { st: 0, t: 12, x: 0, z: 0, mark: null, n: 0 };
const TRAP_DPS = [0, 0.35, 0.8, 1.4];
// posisi zombie relatif terhadap pagar: titik serang terdekat di depan pagar
function shTarget(x, z) {
  const [a, b] = shLocal(x, z), bb = clamp(b, -GWD + 0.6, GWD - 0.6), [tx, tz] = shWorld(GA + 1.3, bb);
  return { a, b, tx, tz, d: Math.hypot(x - tx, z - tz), atWall: a > GA && a < GA + 2.0 && Math.abs(b) < GWD + 0.3, inTrap: a > GA + 0.4 && a < GA + 3.0 && Math.abs(b) < GWD + 0.4 };
}
const nearGate = (x, z) => Math.hypot(x - GX, z - GZ) < 16;

// ---------- penyintas ----------
const SURV_SHIRT = ['#3f5f8a', '#7a3a2a', '#4f6a3a', '#8a7a4a', '#5a4a6a'];
function survivor(x, y, z, k) {
  const g = new THREE.Group(), skin = lam(pick(['#e0b48a', '#c98f62', '#8a5a3a', '#f0c8a0'])), shirt = lam(SURV_SHIRT[k % SURV_SHIRT.length]), dark = lam('#2a2c30');
  at(g, box(0.18, 0.7, 0.2, dark), -0.11, 0.35, 0); at(g, box(0.18, 0.7, 0.2, dark), 0.11, 0.35, 0);
  at(g, box(0.48, 0.6, 0.3, shirt), 0, 1.0, 0);
  at(g, box(0.3, 0.3, 0.3, skin), 0, 1.47, 0);
  at(g, box(0.34, 0.08, 0.34, lam(pick(['#4a5a3a', '#2a2a2a', '#8a6a3a']))), 0, 1.64, 0);
  const arms = new THREE.Group(); arms.position.set(0, 1.18, 0); g.add(arms);
  at(arms, box(0.12, 0.12, 0.55, shirt), -0.2, 0, 0.22); at(arms, box(0.12, 0.12, 0.55, shirt), 0.2, 0, 0.22);
  at(arms, box(0.08, 0.12, 0.85, lam('#1e1f22')), 0.02, 0.05, 0.55);
  g.position.set(x, y, z); g.rotation.y = Math.atan2(SHU[0], SHU[1]);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  world.add(g);
  return { g, arms, cd: R(0.3, 1), recoil: 0, tgt: null };
}

// ---------- ranjau kayu di depan pagar (bertambah tiap level) ----------
let trapG = null;
function buildTraps(lv) {
  if (trapG) { world.remove(trapG); trapG.traverse(o => o.geometry?.dispose()); }
  const g = new THREE.Group(), wood = MAT.wood, dw = MAT.darkWood, tip = lam(lv >= 2 ? '#c9ccd1' : '#d8b07a'), rot = Math.atan2(SHU[0], SHU[1]);
  const rows = lv >= 3 ? [1.5, 2.4] : [1.9];
  for (const a of rows) for (let b = -GWD + 0.6; b <= GWD - 0.5; b += lv >= 2 ? 0.75 : 1.1) {
    const [x, z] = shWorld(a + R(-0.1, 0.1), b), y = heightAt(x, z), s = new THREE.Group(); s.position.set(x, y, z); s.rotation.y = rot; g.add(s);
    for (const sgn of [1, -1]) { at(s, box(0.09, 0.09, 1.3, sgn > 0 ? wood : dw), 0, 0.42, 0.1, sgn * 0.75 - 0.35, 0, 0); }
    at(s, new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 4), tip), 0, 0.68, 0.62, Math.PI / 2 - 0.4);
    if (lv >= 2) at(s, box(0.05, 0.05, 0.9, lam('#4a4c50')), 0, 0.3, 0.2, 0, Math.PI / 2, 0);
  }
  trapG = bake(g);
}

// ---------- bangun shelter ----------
function shelterBuild() {
  SH.y = heightAt(GX, GZ);
  Object.assign(SH, { max: 100, hp: 100, wood: 0, towers: [], wallLv: 1, trapLv: 1, ammo: 100, waveT: 45, alarmT: 0, kills: 0, calm: 0, shooters: [], torches: [] });
  Object.assign(MIS, { st: 0, t: 10, n: 0 }); if (MIS.mark) { world.remove(MIS.mark); MIS.mark = null; } setCargo(false);
  trapG = null;
  const g = new THREE.Group(), wood = MAT.wood, dw = MAT.darkWood, metal = lam('#6a7078'), rust = lam('#8a4a26'), canvas = lam('#c8b890'), canvas2 = lam('#7a8a5a'), sand = lam('#a89870');
  const rot = Math.atan2(SHU[0], SHU[1]);
  const put = (m, a, b, dy = 0, ry = 0) => { const [x, z] = shWorld(a, b); m.position.set(x, heightAt(x, z) + dy, z); m.rotation.y = rot + ry; g.add(m); return m; };
  // pagar kayu runcing melintang di mulut celah, gerbang baja di tengah
  for (let b = -GWD - 0.8; b <= GWD + 0.8; b += 0.42) {
    if (Math.abs(b) < 2.1) continue;
    const h = 2.6 + ((Math.round(b * 7) % 4 + 4) % 4) * 0.1, m = (Math.round(b * 3) % 3) ? wood : dw;
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, h, 6), m), GA, b, h / 2 - 0.3);
    put(new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.45, 6), m), GA, b, h - 0.08);
  }
  for (const y of [0.7, 1.9]) put(box(0.2, 0.16, GWD * 2 + 1.6, dw), GA - 0.25, 0, y, Math.PI / 2);
  const gate = box(4.1, 2.7, 0.22, metal); put(gate, GA, 0, 1.35);
  for (const b of [-1, 0, 1]) put(box(0.08, 2.4, 0.26, rust), GA, b, 1.25);
  put(box(4.2, 0.16, 0.3, dw), GA, 0, 2.0); put(box(4.2, 0.16, 0.3, dw), GA, 0, 0.6);
  for (const b of [-2.25, 2.25]) put(box(0.5, 3.8, 0.5, dw), GA, b, 1.9);
  // jalan jaga di belakang pagar
  put(box(GWD * 2, 0.14, 1.3, wood), GA - 1.1, 0, 1.55);
  for (let b = -GWD + 0.5; b <= GWD - 0.4; b += 2.4) for (const a of [GA - 0.6, GA - 1.6]) put(box(0.14, 1.55, 0.14, dw), a, b, 0.77);
  // menara jaga di kedua ujung pagar
  const towerTops = [];
  for (const s of [-1, 1]) {
    const b = s * (GWD - 0.6), a = GA - 1.8, H = 4.2;
    for (const [pa, pb] of [[0.8, 0.8], [0.8, -0.8], [-0.8, 0.8], [-0.8, -0.8]]) put(box(0.24, H + 1.4, 0.24, dw), a + pa, b + pb, (H + 1.4) / 2);
    put(box(2.0, 0.18, 2.0, wood), a, b, H);
    for (const [pa, pb, w] of [[0.95, 0, 1], [-0.95, 0, 1], [0, 0.95, 0], [0, -0.95, 0]]) put(box(w ? 0.1 : 2, 0.55, w ? 2 : 0.1, wood), a + pa, b + pb, H + 0.4, Math.PI / 2);
    put(new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.9, 4), canvas2), a, b, H + 1.9, Math.PI / 4);
    const [tx, tz] = shWorld(a, b); towerTops.push([tx, heightAt(tx, tz) + H + 0.09, tz]);
  }
  // perkemahan di dalam celah
  const tent = (a, b, ry, m) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1.6, 1.7, 3, 1), m); t.scale.set(1, 1.5, 1); const [x, z] = shWorld(a, b); t.position.set(x, heightAt(x, z) + 0.75, z); t.rotation.set(0, rot + ry, Math.PI / 2); g.add(t); };
  tent(-4, -3.8, 0.2, canvas); tent(-5.5, 3.6, -0.3, canvas2); tent(1, -4.6, 1.4, canvas2); tent(-8, 0.2, 0, canvas);
  for (let k = 0; k < 12; k++) put(box(0.7, 0.3, 0.4, sand), GA - 2.6, -GWD + 1.2 + (k % 6) * 0.75 + (k < 6 ? 0 : 7.2), 0.15 + (k % 2) * 0.3, R(-0.2, 0.2));
  for (let k = 0; k < 6; k++) put(box(0.6, 0.45, 0.5, k % 2 ? lam('#4f6b3a') : rust), R(-7, 4), R(-5, 5), 0.22, R(0, 3));
  put(box(1.2, 0.9, 0.8, lam('#5a6a4a')), -2, 5.2, 0.45);                                     // genset
  // tiang bendera
  const [fx, fz] = shWorld(-1.5, 2.5), fy = heightAt(fx, fz);
  at(g, box(0.1, 7, 0.1, metal), fx, fy + 3.5, fz);
  bake(g);
  SH.flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0, 4, 1), new THREE.MeshLambertMaterial({ color: '#e0412f', side: THREE.DoubleSide, flatShading: true }));
  SH.flag.position.set(fx + 0.75, fy + 6.4, fz); SH.flag.castShadow = true; world.add(SH.flag);
  // api unggun besar di tengah perkemahan
  const [cx, cz] = shWorld(-2, 0), cy = heightAt(cx, cz); SH.fire = [cx, cy, cz];
  for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; at(world, box(0.9, 0.16, 0.16, dw), cx + Math.cos(a) * 0.35, cy + 0.15, cz + Math.sin(a) * 0.35, 0.3, a); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; at(world, box(0.3, 0.25, 0.3, MAT.stoneL || metal), cx + Math.cos(a) * 1.1, cy + 0.12, cz + Math.sin(a) * 1.1, 0, a); }
  // obor di sepanjang pagar
  for (const b of [-GWD + 0.2, -4.5, -2.6, 2.6, 4.5, GWD - 0.2]) {
    const [x, z] = shWorld(GA + 0.35, b), y = heightAt(x, z);
    at(world, box(0.1, 3.4, 0.1, dw), x, y + 1.7, z); at(world, box(0.22, 0.25, 0.22, metal), x, y + 3.4, z);
    const glow = new THREE.Sprite(torchGlowMat); glow.position.set(x, y + 3.75, z); glow.scale.setScalar(2.2); world.add(glow);
    SH.torches.push([x, y + 3.6, z]);
  }
  // tabrakan: pagar lurus (mobil meluncur di sepanjangnya) + dinding tebing
  for (let b = -GWD - 0.9; b <= GWD + 0.9; b += 0.9) { const [x, z] = shWorld(GA, b); solids.push({ x, z, r: 0.75, h: SH.y + 4, soft: 1 }); }
  for (let a = GA - 1; a <= 21; a += 1.5) for (const s of [-1, 1]) { const [x, z] = shWorld(a, s * 9.1); solids.push({ x, z, r: 1.3, h: SH.y + 30, soft: 1 }); }
  for (let t = 0; t < 6.28; t += 0.045) {
    const a = 24 * 0.96 * Math.cos(t), b = 21 * 0.96 * Math.sin(t), x = MASS.x + SHU[0] * a + SHV[0] * b, z = MASS.z + SHU[1] * a + SHV[1] * b, [a2, b2] = shLocal(x, z);
    if (Math.abs(b2) < 10 && a2 > 4) continue;
    solids.push({ x, z, r: 1.5, h: 99, soft: 1 });
  }
  // penembak: dua di menara, tiga di jalan jaga
  towerTops.forEach(([x, y, z], k) => SH.shooters.push(survivor(x, y, z, k)));
  for (const b of [-4, 0, 4]) { const [x, z] = shWorld(GA - 1.1, b); SH.shooters.push(survivor(x, heightAt(x, z) + 1.62, z, SH.shooters.length)); }
  buildTraps(1);
  for (const o of Z) if (o.on) { const [a, b] = shLocal(o.x, o.z); if ((a < GA + 1 && Math.abs(b) < 11 && a > -14) || massH(o.x, o.z) > 0.8) o.on = false; }
}
const torchGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: '#ffb050', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
// lampu api unggun & lampu sorot berputar (malam)
const campL = new THREE.PointLight('#ff9a40', 0, 38, 0.85); scene.add(campL);
const searchMat = new THREE.MeshBasicMaterial({ color: '#fff6d0', vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
const searchGeo = new THREE.ConeGeometry(3.2, 22, 18, 6, true).translate(0, -11, 0).rotateX(-Math.PI / 2);
{ const p = searchGeo.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const f = (1 - Math.hypot(p.getX(i), p.getY(i), p.getZ(i)) / 22.3) ** 1.6; c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = Math.max(0, f); } searchGeo.setAttribute('color', new THREE.BufferAttribute(c, 3)); } // memudar ke ujung
const searches = [0, 1].map(() => { const m = new THREE.Mesh(searchGeo, searchMat); m.userData.ns = 1; scene.add(m); return m; });

// ---------- muatan supply di atas mobil ----------
const cargoG = new THREE.Group(); car.add(cargoG); cargoG.visible = false;
{
  const green = lam('#4f6b3a'), dark = lam('#2f3a22'), white = lam('#f2f0e6');
  at(cargoG, box(0.9, 0.42, 0.6, green), -0.25, 0, 0); at(cargoG, box(0.9, 0.42, 0.6, green), 0.3, 0, 0.1, 0, 0.2);
  at(cargoG, box(0.7, 0.36, 0.5, dark), 0, 0.4, 0.05); at(cargoG, box(0.2, 0.04, 0.5, white), 0, 0.59, 0.05);
  cargoG.traverse(o => { if (o.isMesh) o.castShadow = true; });
}
const CARGOPOS = { jeep: [2.3, 0.0], pickup: [2.12, -0.1], truck: [2.28, -0.05], police: [1.47, -1.72] };
function setCargo(on) { const [y, z] = CARGOPOS[CK] || [2.3, 0]; cargoG.visible = on; cargoG.position.set(0, y, z); }

// ---------- penanda misi, panah & garis putus-putus penunjuk jalan ----------
function missionMark(x, z) {
  const g = new THREE.Group(), y = heightAt(x, z), green = lam('#4f6b3a'), wood = lam('#8a6a3a');
  at(g, box(1.6, 0.16, 1.3, wood), 0, 0.08, 0);
  for (const [px, pz, py] of [[-0.4, -0.3, 0.37], [0.4, -0.3, 0.37], [-0.4, 0.3, 0.37], [0.4, 0.3, 0.37], [0, 0, 0.8]]) at(g, box(0.7, 0.42, 0.5, green), px, py, pz);
  at(g, box(0.5, 0.06, 0.06, lam('#f2f0e6')), 0, 1.03, 0);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 30, 10, 1, true), new THREE.MeshBasicMaterial({ color: '#ffd23a', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = 15; beam.userData.ns = 1; g.add(beam);
  g.traverse(o => { if (o.isMesh && !o.userData.ns) o.castShadow = true; });
  g.position.set(x, y, z); world.add(g); return g;
}
const arrow = new THREE.Group(); scene.add(arrow);
{
  const m = new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false });
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.8, 4).rotateX(Math.PI / 2), m); head.position.z = 0.9; arrow.add(head);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.9), m); tail.position.z = 0.15; arrow.add(tail);
}
const DASHN = 44;
const dashI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 0.05, 0.9), new THREE.MeshBasicMaterial({ color: '#ffd23a', transparent: true, opacity: 0.85, depthWrite: false, fog: false }), DASHN);
dashI.frustumCulled = false; dashI.renderOrder = 4; scene.add(dashI);
for (let i = 0; i < DASHN; i++) dashI.setMatrixAt(i, ZERO);
let dashOff = 0;
function guideLine(tx, tz, dt) {
  dashOff = (dashOff + dt * 3) % 1.8;
  // kalau tujuannya shelter & mobil ada di belakang gunung, lewati dulu titik di depan mulut celah
  const pts = [[S.x, S.z]];
  if (tx === DROP[0]) { const [a, b] = shLocal(S.x, S.z); if (a < GA + 14 || Math.abs(b) > 12) pts.push(shWorld(GA + 24, 0)); }
  pts.push([tx, tz]);
  let n = 0, used = 0;
  for (let s = 0; s < pts.length - 1 && n < DASHN; s++) {
    const [x0, z0] = pts[s], [x1, z1] = pts[s + 1], L = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(x1 - x0, z1 - z0);
    for (let d = (s ? 0 : 3) + (s ? 0 : dashOff); d < L && n < DASHN && used < 70; d += 1.8, used += 1.8) {
      const x = x0 + (x1 - x0) * d / L, z = z0 + (z1 - z0) * d / L;
      dummy.position.set(x, heightAt(x, z) + 0.12, z); dummy.rotation.set(0, ang, 0); dummy.updateMatrix(); dashI.setMatrixAt(n++, dummy.matrix);
    }
  }
  for (let i = n; i < DASHN; i++) dashI.setMatrixAt(i, ZERO);
  dashI.instanceMatrix.needsUpdate = true;
}
function hideGuide() { for (let i = 0; i < DASHN; i++) dashI.setMatrixAt(i, ZERO); dashI.instanceMatrix.needsUpdate = true; }

// ---------- tracer peluru ----------
const TRN = 12, tracers = [];
const trMat = new THREE.MeshBasicMaterial({ color: '#ffe48a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
for (let i = 0; i < TRN; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1), trMat); m.visible = false; scene.add(m); tracers.push({ m, t: 0 }); }
let trI = 0;
const v1 = new V3(), v2 = new V3();
function tracer(a, b) { const tr = tracers[trI = (trI + 1) % TRN]; tr.t = 0.06; tr.m.visible = true; tr.m.position.copy(a).lerp(b, 0.5); tr.m.scale.z = a.distanceTo(b); tr.m.lookAt(b); }

// ---------- HUD shelter: panel + papan info melayang di atas gerbang ----------
const shWood = document.getElementById('shwood'), shStock = document.getElementById('shstock'), shHp = document.getElementById('shhp'), shHpTx = document.getElementById('shhptx'),
  shAmmo = document.getElementById('shammo'), shMis = document.getElementById('shmis'), shPanel = document.getElementById('shpanel');
const tagEl = document.getElementById('shtag'), tagHp = document.getElementById('taghp'), tagTx = document.getElementById('tagtx'), tagInfo = document.getElementById('taginfo');
let shLast = '';
function syncShelterHud() {
  const hp = Math.ceil(SH.hp), d = MIS.st === 1 ? Math.hypot(MIS.x - S.x, MIS.z - S.z) : MIS.st === 2 ? Math.hypot(DROP[0] - S.x, DROP[1] - S.z) : 0;
  const mis = MIS.st === 1 ? `📦 Ambil supply · ${Math.round(d)} m` : MIS.st === 2 ? `🏠 Antar ke shelter · ${Math.round(d)} m` : SH.ammo < 50 ? '📦 Misi supply segera…' : '✔ Shelter aman';
  const key = `${hp}|${SH.max}|${SH.ammo}|${mis}|${SH.alarmT > 0}|${WOOD.car}|${SH.wood}|${SH.trapLv}|${SH.wallLv}`;
  if (key === shLast) return; shLast = key;
  const pct = hp / SH.max * 100, colr = pct > 50 ? '#7bc043' : pct > 25 ? '#f3c13a' : '#e0412f';
  shHp.style.width = pct + '%'; shHp.style.background = colr; shHpTx.textContent = hp;
  shWood.textContent = `${WOOD.car}/${WOOD.cap}`; shStock.textContent = SH.wood; shAmmo.textContent = SH.ammo; shMis.textContent = mis;
  shPanel.classList.toggle('alarm', SH.alarmT > 0); tagEl.classList.toggle('alarm', SH.alarmT > 0);
  tagHp.style.width = pct + '%'; tagHp.style.background = colr; tagTx.textContent = `${hp}/${SH.max}`;
  tagInfo.textContent = `🔫 ${SH.ammo} · 🪵 ${SH.wood} · 🧱 Lv${SH.wallLv} · 🪤 Lv${SH.trapLv}`;
}
const tagV = new V3();
function placeTag() {
  const [x, z] = shWorld(GA - 1, 0); tagV.set(x, SH.y + 7.5, z).project(cam);
  const sy = (1 - tagV.y) / 2 * innerHeight, on = tagV.z < 1 && Math.abs(tagV.x) < 1.1 && Math.abs(tagV.y) < 1.1 && sy > Math.min(190, innerHeight * 0.36); // jangan menimpa HUD atas
  tagEl.hidden = !on;
  if (on) tagEl.style.transform = `translate(${((tagV.x + 1) / 2 * innerWidth).toFixed(0)}px, ${((1 - tagV.y) / 2 * innerHeight).toFixed(0)}px) translate(-50%, -100%)`;
}

// ---------- update per frame ----------
function updateShelter(dt, t) {
  const n = TIME.night;
  if (SH.flag) { const p = SH.flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.75; p.setZ(i, Math.sin(t * 6 - x * 3) * 0.12 * x); } p.needsUpdate = true; SH.flag.geometry.computeVertexNormals(); }
  // api unggun besar & obor: partikel api + cahaya hangat yang berkedip
  if (SH.fire) {
    for (let k = 0; k < 2; k++) if (rnd() < dt * 30) flame(SH.fire[0] + R(-0.4, 0.4), SH.fire[1] + 0.2, SH.fire[2] + R(-0.4, 0.4), 0.3, 1, 1.1, 1.2);
    if (rnd() < dt * 6) puff(SH.fire[0] + R(-0.3, 0.3), SH.fire[1] + 2.4, SH.fire[2] + R(-0.3, 0.3), 0.3, 1, 1.6, n > 0.5 ? '#3c3a40' : '#8a8580', 1.5); // asap
    if (rnd() < dt * 4) glowP(SH.fire[0], SH.fire[1] + 1.5, SH.fire[2], R(-0.5, 0.5), R(1.5, 3), R(-0.5, 0.5), R(0.05, 0.09), R(1.5, 3), 2);
    campL.position.set(SH.fire[0], SH.fire[1] + 2.2, SH.fire[2]); campL.intensity = (6 + 30 * n) * (0.8 + Math.random() * 0.35);
  }
  for (const [x, y, z] of SH.torches) if (rnd() < dt * 12) flame(x + R(-0.08, 0.08), y, z + R(-0.08, 0.08), 0.12, 1, 0.6, 0.45);
  torchGlowMat.opacity = 0.25 + 0.6 * n;
  // lampu sorot menyapu langit-langit malam
  searchMat.opacity = 0.11 * ss(0.3, 0.8, n);
  searches.forEach((m, i) => { const s = i ? 1 : -1, [x, z] = shWorld(GA - 1.8, s * (GWD - 0.6)); m.position.set(x, heightAt(x, z) + 5.4, z); m.rotation.set(-0.45, Math.atan2(SHU[0], SHU[1]) + s * 0.3 + Math.sin(t * 0.5 + i * 2) * 0.7, 0); m.visible = n > 0.2; });
  for (const tr of tracers) if (tr.t > 0 && (tr.t -= dt) <= 0) tr.m.visible = false;
  placeTag();
  if (G.over) { arrow.visible = false; hideGuide(); return; }
  SH.alarmT -= dt;
  // zombie di tembok & di ranjau
  let attackers = 0, weight = 0;
  for (const o of Z) {
    if (!o.on || o.st !== 0) continue;
    if (o.atk) { attackers++; weight += o.type === 2 ? 0.55 : 0.22; }
    if (o.trap) {
      o.hp -= dt * TRAP_DPS[SH.trapLv];
      if (rnd() < dt * 2) puff(o.x, o.y + 0.5, o.z, 0.5, 1, 0.8, BLOOD, 0.35);
      if (o.hp <= 0.01) { const [, b] = shLocal(o.x, o.z); killZ(o, SHU[0], SHU[1], 1, false, true); SH.kills++; }
    }
  }
  // penyintas menembak, mendahulukan zombie di tembok
  for (const s of SH.shooters) {
    s.recoil = Math.max(0, s.recoil - dt * 6); s.arms.position.z = -s.recoil * 0.15; s.cd -= dt;
    const p = s.g.position;
    if (!s.tgt || !s.tgt.on || s.tgt.st === 2 || Math.hypot(s.tgt.x - p.x, s.tgt.z - p.z) > 32) {
      s.tgt = null; let best = 32 * 32;
      for (const o of Z) { if (!o.on || o.st === 2) continue; const d = (o.x - p.x) ** 2 + (o.z - p.z) ** 2 - (o.atk ? 400 : 0); if (d < best) { best = d; s.tgt = o; } }
    }
    if (s.tgt) {
      const want = Math.atan2(s.tgt.x - p.x, s.tgt.z - p.z);
      s.g.rotation.y += angDiff(want, s.g.rotation.y) * Math.min(1, dt * 8);
      if (s.cd <= 0 && SH.ammo > 0 && Math.abs(angDiff(want, s.g.rotation.y)) < 0.3) {
        s.cd = R(0.4, 0.7); SH.ammo--; s.recoil = 1;
        const o = s.tgt, hit = rnd() < 0.8, gx = p.x + Math.sin(s.g.rotation.y) * 1.0, gz = p.z + Math.cos(s.g.rotation.y) * 1.0, gy = p.y + 1.25;
        v1.set(gx, gy, gz); v2.set(o.x + (hit ? 0 : R(-1.5, 1.5)), o.y + (hit ? 1 * o.s : R(0.2, 2)), o.z + (hit ? 0 : R(-1.5, 1.5)));
        tracer(v1, v2); glowP(gx, gy, gz, 0, 0.5, 0, 0.35, 0.06, 1); sparks(gx, gy, gz, 2, 2);
        SFX.shot(Math.hypot(gx - S.x, gz - S.z));
        if (hit) {
          const d = Math.hypot(o.x - p.x, o.z - p.z) || 1, nx = (o.x - p.x) / d, nz = (o.z - p.z) / d;
          puff(o.x, o.y + 1.1 * o.s, o.z, 0.8, 3, 1.2, BLOOD, 0.4);
          o.hp -= 0.8;
          if (o.hp <= 0.01) { if (o.st === 1) o.st = 0; killZ(o, nx, nz, 1, false, true); SH.kills++; }
          else if (o.st === 0) { o.cd = 0.25; o.x += nx * 0.25; o.z += nz * 0.25; }
        } else puff(v2.x, heightAt(v2.x, v2.z) + 0.1, v2.z, 0.6, 2, 0.8, T.dust, 0.5);
      }
    }
  }
  // tembok rusak oleh zombie; pulih sendiri kalau tenang
  if (attackers) {
    SH.calm = 0; SH.hp -= dt * weight * (1.2 - 0.2 * SH.wallLv);
    if (SH.alarmT < -6) { SH.alarmT = 3; SFX.alarm(); say('⚠ Gerbang shelter diserang! Tabrak zombie di depan pagar'); }
  } else { SH.calm += dt; if (SH.calm > 3 && SH.hp < SH.max) SH.hp = Math.min(SH.max, SH.hp + dt * 1.2); }
  // gelombang serangan datang dari depan celah
  SH.waveT -= dt;
  if (SH.waveT <= 0) {
    SH.waveT = R(50, 75);
    const nZ = Math.round(R(6, 10) + Math.min(10, G.time / 60));
    for (let k = 0; k < 10; k++) {
      const [x, z] = shWorld(R(34, 46), R(-22, 22));
      if (Math.max(Math.abs(x), Math.abs(z)) > LIM - 4 || !okSpot(x, z)) continue;
      const before = new Set(Z.filter(o => o.on));
      horde(x, z, nZ);
      for (const o of Z) if (o.on && !before.has(o)) o.sh = 1;
      SH.alarmT = 3; SFX.alarm(); say('⚠ Gerombolan zombie menuju gerbang shelter!');
      break;
    }
  }
  // misi supply
  if (MIS.st === 0) {
    MIS.t -= dt;
    if (MIS.t <= 0 && (SH.ammo < 120 || MIS.n === 0)) {
      for (let k = 0; k < 80; k++) {
        const a = R(-3.14, 3.14), r = R(55, 100), x = GX + Math.cos(a) * r, z = GZ + Math.sin(a) * r;
        if (!okSpot(x, z) || Math.max(Math.abs(x), Math.abs(z)) > LIM - 10) continue;
        Object.assign(MIS, { st: 1, x, z }); MIS.mark = missionMark(x, z); MIS.n++;
        say('📦 Misi: ambil supply amunisi (ikuti garis kuning)'); SFX.ready();
        horde(x + R(-6, 6), z + R(-6, 6), Math.round(R(4, 8)));
        break;
      }
    }
  } else if (MIS.st === 1) {
    if (Math.hypot(MIS.x - S.x, MIS.z - S.z) < 3 && S.y - heightAt(MIS.x, MIS.z) < 2.5) {
      MIS.st = 2; world.remove(MIS.mark); MIS.mark = null; setCargo(true); SFX.pick('saw');
      puff(MIS.x, heightAt(MIS.x, MIS.z) + 0.5, MIS.z, 2, 10, 1.5, '#f3d36b', 0.7);
      say('📦 Supply diangkut! Bawa ke gerbang shelter');
    }
  } else if (MIS.st === 2) {
    if (Math.hypot(DROP[0] - S.x, DROP[1] - S.z) < 7) {
      MIS.st = 0; MIS.t = R(20, 35); setCargo(false);
      SH.ammo = Math.min(SH.ammoMax, SH.ammo + 80); SH.hp = Math.min(SH.max, SH.hp + 25);
      SFX.deliver(); for (const s of SH.shooters) glowP(s.g.position.x, s.g.position.y + 2, s.g.position.z, 0, 2, 0, 0.3, 0.8, 2);
      say('✔ Supply terkirim! +80 amunisi, gerbang diperbaiki');
    }
  }
  // panah & garis putus-putus ke tujuan
  const tx = MIS.st === 1 ? MIS.x : MIS.st === 2 ? DROP[0] : null, tz = MIS.st === 1 ? MIS.z : DROP[1];
  const show = tx !== null && Math.hypot(tx - S.x, tz - S.z) > 6;
  arrow.visible = show;
  if (show) { arrow.position.set(S.x, S.y + 3.6 + Math.sin(t * 4) * 0.15, S.z); arrow.rotation.y = Math.atan2(tx - S.x, tz - S.z); guideLine(tx, tz, dt); } else hideGuide();
  if (SH.hp <= 0) { SH.hp = 0; G.hp = 0; G.lost = 'shelter'; }
  syncShelterHud();
}
function shelterMini(g) {
  const [x, y] = toMini(GX, GZ); g.fillStyle = '#1a1a1a'; g.fillRect(x - 7, y - 7, 14, 14); g.fillStyle = SH.alarmT > 0 ? '#e0412f' : '#7bc043'; g.fillRect(x - 5, y - 5, 10, 10);
  if (MIS.st === 1) { const [mx, my] = toMini(MIS.x, MIS.z); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(mx, my, 7, 0, 7); g.fill(); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(mx, my, 5, 0, 7); g.fill(); }
}
zHooks.push(shelterBuild);
shelterBuild();
window.__SH = SH; window.__MIS = MIS; window.__shLocal = shLocal; window.__shWorld = shWorld;
