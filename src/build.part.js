
// =====================================================================
// KAYU & MEMBANGUN: tabrak pohon → angkut kayu → bangun menara / tembok
// =====================================================================
const WOOD = { car: 0, cap: 60, dep: 0 };
const COST = { tower: 100, wall: 100, trap: 60 };

// ---------- tumpukan batang kayu di mobil ----------
const LOGPOS = { jeep: [2.18, -0.95], pickup: [1.02, -1.65], truck: [1.66, -1.45], police: [2.06, -0.62] };
const barkM = lam('#6b4429'), ringM = lam('#d8b07a'), barkD = lam('#553420');
const logsG = new THREE.Group(); car.add(logsG);
const LOGS = [[-0.3, 0], [0, 0], [0.3, 0], [-0.15, 0.27], [0.15, 0.27], [0, 0.54]].map(([z, y], i) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.55 + (i % 2) * 0.12, 7), [i % 2 ? barkD : barkM, ringM, ringM]);
  m.rotation.z = Math.PI / 2; m.position.set((i % 3 - 1) * 0.05, y, z); m.castShadow = true; m.visible = false; logsG.add(m); return m;
});
const strap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.9), lam('#2a2c30')); strap.position.y = 0.17; logsG.add(strap);
function syncLogs() {
  const [y, z] = LOGPOS[CK] || [2.1, -0.8], n = WOOD.car > 0 ? Math.min(6, Math.ceil(WOOD.car / 10)) : 0;
  logsG.position.set(0, y + 0.15, z); LOGS.forEach((m, i) => m.visible = i < n); strap.visible = n > 0;
}
syncLogs();

// kayu dari pohon tumbang: 5 / 10 / 15 batang tergantung besar pohon
function woodGain(t) {
  if (G.over) return;
  const amt = t.type === 'cactus' ? 5 : t.s < 1.0 ? 5 : t.s < 1.25 ? 10 : 15;
  if (WOOD.car >= WOOD.cap) { if (gateSay('full', 3)) say(`🪵 Bak kayu penuh (${WOOD.cap}) — bawa ke shelter`); return; }
  const got = Math.min(amt, WOOD.cap - WOOD.car); WOOD.car += got;
  SFX.wood(); syncLogs();
  for (let k = 0; k < 8; k++) puff(t.x, t.y + R(0.3, 1.4), t.z, 1.8, 1, 1.2, k % 2 ? '#8a5a32' : '#d8b07a', 0.35);
  woodPop(`+${got} 🪵`);
}
const sayT = {};
const gateSay = (k, s) => { const n = performance.now(); if (n - (sayT[k] || 0) < s * 1000) return false; sayT[k] = n; return true; };
const woodEl = document.getElementById('woodpop'); let woodT = 0;
function woodPop(txt) { woodEl.textContent = `${txt}  (${WOOD.car}/${WOOD.cap})`; woodEl.hidden = false; clearTimeout(woodT); woodT = setTimeout(() => woodEl.hidden = true, 1300); }

// ---------- menara penembak (di belakang pagar) ----------
const TOWER_SLOTS = [-5.2, 5.2, -2.0, 2.0];
function towerAt(slot) {
  const [x, z] = shWorld(GA - 3.4, TOWER_SLOTS[slot]), y = heightAt(x, z), H = 4.8;
  const g = new THREE.Group(), wood = MAT.wood, dw = MAT.darkWood, roof = lam('#7a8a5a'), metal = lam('#6a7078');
  for (const [px, pz] of [[0.85, 0.85], [0.85, -0.85], [-0.85, 0.85], [-0.85, -0.85]]) at(g, box(0.26, H + 1.6, 0.26, dw), px, (H + 1.6) / 2 - 0.3, pz);
  for (const lv of [1.2, 2.6, 3.9]) for (const r2 of [0, Math.PI / 2]) { const bg = new THREE.Group(); bg.rotation.y = r2; bg.position.y = lv; g.add(bg); at(bg, box(1.9, 0.12, 0.12, wood), 0, 0, 0.86); at(bg, box(1.9, 0.12, 0.12, wood), 0, 0, -0.86); }
  at(g, box(2.3, 0.2, 2.3, wood), 0, H, 0);
  for (const r2 of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const rg = new THREE.Group(); rg.rotation.y = r2; g.add(rg); at(rg, box(2.3, 0.6, 0.1, metal), 0, H + 0.4, 1.12); }
  at(g, new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.0, 4), roof), 0, H + 2.3, 0, 0, Math.PI / 4);
  g.position.set(x, y, z); g.rotation.y = Math.atan2(SHU[0], SHU[1]);
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  world.add(g);
  return { g, x, y, z, H, t: 0, done: false };
}
// ---------- upgrade pagar: pelat baja (Lv2) lalu tombak besi keluar (Lv3) ----------
function wallUpgrade(lv) {
  const g = new THREE.Group(), metal = lam('#7a8088'), rust = lam('#8a4a26'), spike = lam('#c9ccd1'), rot = Math.atan2(SHU[0], SHU[1]);
  for (let b = -GWD - 0.4; b <= GWD + 0.4; b += lv === 2 ? 1.4 : 0.9) {
    const [x, z] = shWorld(GA + 0.32, b), y = heightAt(x, z), seg = new THREE.Group(); seg.position.set(x, y, z); seg.rotation.y = rot; g.add(seg);
    if (lv === 2) { at(seg, box(1.36, 1.6, 0.08, Math.round(b * 3) % 3 ? metal : rust), 0, 1.0, 0); at(seg, box(0.06, 0.06, 0.06, lam('#2f3235')), 0.5, 1.7, 0.06); at(seg, box(0.06, 0.06, 0.06, lam('#2f3235')), -0.5, 1.7, 0.06); }
    else { at(seg, new THREE.Mesh(new THREE.ConeGeometry(0.09, 1.4, 4), spike), 0, 1.1, 0.55, Math.PI / 2 - 0.35); at(seg, new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.1, 4), spike), 0, 0.5, 0.45, Math.PI / 2 - 0.15); }
  }
  bake(g);
  for (let b = -GWD; b <= GWD; b += 1.5) { const [x, z] = shWorld(GA + 0.8, b); puff(x, SH.y + 1, z, 1.2, 2, 1, '#8a8682', 0.8); }
}

// ---------- panel bangun (muncul di dekat shelter) ----------
const buildEl = document.getElementById('buildpanel'), btnTower = document.getElementById('btower'), btnWall = document.getElementById('bwall'), btnTrap = document.getElementById('btrap'), stockEl = document.getElementById('stock');
function buildTower() {
  if (SH.wood < COST.tower) { say(`🪵 Kurang kayu: butuh ${COST.tower}, gudang ${SH.wood}`); return; }
  const slot = SH.towers.length; if (slot >= TOWER_SLOTS.length) { say('🗼 Semua slot menara sudah terbangun'); return; }
  SH.wood -= COST.tower; SH.towers.push(towerAt(slot)); SFX.build(); say('🗼 Membangun menara penembak…'); syncBuild(true);
}
function upgradeWall() {
  if (SH.wallLv >= 3) { say('🧱 Tembok sudah level maksimal'); return; }
  if (SH.wood < COST.wall) { say(`🪵 Kurang kayu: butuh ${COST.wall}, gudang ${SH.wood}`); return; }
  SH.wood -= COST.wall; SH.wallLv++; SH.max += 50; SH.hp = Math.min(SH.max, SH.hp + 75);
  wallUpgrade(SH.wallLv); SFX.build(); S.shake = Math.max(S.shake, 0.3);
  say(SH.wallLv === 2 ? '🧱 Tembok dilapisi pelat baja! Nyawa maks 150' : '🧱 Duri pertahanan terpasang! Nyawa maks 200'); syncBuild(true);
}
function upgradeTrap() {
  if (SH.trapLv >= 3) { say('🪤 Ranjau sudah level maksimal'); return; }
  if (SH.wood < COST.trap) { say(`🪵 Kurang kayu: butuh ${COST.trap}, gudang ${SH.wood}`); return; }
  SH.wood -= COST.trap; SH.trapLv++; buildTraps(SH.trapLv); SFX.build();
  say(SH.trapLv === 2 ? '🪤 Ranjau diperkuat: ujung besi & kawat' : '🪤 Ranjau dua lapis! Zombie di depan pagar cepat tumbang'); syncBuild(true);
}
btnTower.onclick = buildTower; btnWall.onclick = upgradeWall; btnTrap.onclick = upgradeTrap;
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input') || buildEl.hidden) return;
  const k = e.key.toLowerCase(); if (k === 'b') buildTower(); if (k === 'u') upgradeWall(); if (k === 't') upgradeTrap();
});
let bLast = '';
function syncBuild(force) {
  const near = !G.over && Math.hypot(DROP[0] - S.x, DROP[1] - S.z) < 14;
  const key = `${near}|${SH.wood}|${SH.towers.length}|${SH.wallLv}|${SH.trapLv}`;
  if (key === bLast && !force) return; bLast = key;
  buildEl.hidden = !near;
  stockEl.textContent = SH.wood;
  const tFull = SH.towers.length >= TOWER_SLOTS.length, wFull = SH.wallLv >= 3;
  btnTower.textContent = tFull ? '🗼 Menara penuh' : `🗼 Menara ${SH.towers.length + 1}/4 · ${COST.tower}🪵 [B]`;
  btnWall.textContent = wFull ? '🧱 Tembok maks' : `🧱 Tembok Lv${SH.wallLv + 1} · ${COST.wall}🪵 [U]`;
  btnTower.disabled = tFull || SH.wood < COST.tower; btnWall.disabled = wFull || SH.wood < COST.wall;
  const pFull = SH.trapLv >= 3; btnTrap.textContent = pFull ? '🪤 Ranjau maks' : `🪤 Ranjau Lv${SH.trapLv + 1} · ${COST.trap}🪵 [T]`; btnTrap.disabled = pFull || SH.wood < COST.trap;
}

// ---------- per frame ----------
function updateBuild(dt) {
  // setor kayu saat mobil di dekat shelter
  if (!G.over && WOOD.car > 0 && Math.hypot(DROP[0] - S.x, DROP[1] - S.z) < 7) {
    WOOD.dep += dt;
    if (WOOD.dep > 0.12) {
      WOOD.dep = 0; const n = Math.min(5, WOOD.car); WOOD.car -= n; SH.wood += n; syncLogs(); SFX.knock(1.5);
      const [lx, lz] = wpos(0, (LOGPOS[CK] || [0, -1])[1]);
      glowP(lx, S.y + 2.2, lz, (GX - lx) * 0.6, 3, (GZ - lz) * 0.6, 0.12, 0.6, 2);
      if (WOOD.car === 0) say(`🪵 Kayu disimpan · gudang ${SH.wood}`);
    }
  }
  // menara yang sedang dibangun: naik dari tanah, lalu penembak naik
  for (const tw of SH.towers) {
    if (tw.done) continue;
    tw.t += dt; const u = Math.min(1, tw.t / 1.4);
    tw.g.scale.set(1, 0.05 + 0.95 * (1 - (1 - u) ** 3), 1);
    if (rnd() < 0.5) puff(tw.x + R(-1.3, 1.3), tw.y + 0.3, tw.z + R(-1.3, 1.3), 1.2, 1, 1, T.dust, 0.8);
    if (u >= 1) { tw.done = true; SH.shooters.push(survivor(tw.x, tw.y + tw.H + 0.1, tw.z, SH.shooters.length)); say('🗼 Menara selesai! Penembak baru siap'); SFX.deliver(); }
  }
  syncBuild();
}
zHooks.push(() => { WOOD.car = 0; WOOD.dep = 0; syncLogs(); });
window.__WOOD = WOOD; window.__build = { buildTower, upgradeWall };
