
// =====================================================================
// SHELTER PENYINTAS: tembok kayu, menara, penembak, nyawa, misi supply
// =====================================================================
const SH = { x: SHELTER.x, z: SHELTER.z, y: 0, R: 8.2, gate: 0, hp: 100, max: 100, ammo: 60, ammoMax: 150,
  shooters: [], waveT: 40, alarmT: 0, kills: 0, wall: null, flag: null, fire: null };
// misi: 0 = jeda, 1 = ambil supply, 2 = antar ke shelter
const MIS = { st: 0, t: 12, x: 0, z: 0, mark: null, cargo: null, n: 0 };

// ---------- penyintas (model kecil yang bisa berputar & menembak) ----------
const SURV_SHIRT = ['#3f5f8a', '#7a3a2a', '#4f6a3a', '#8a7a4a', '#5a4a6a'];
function survivor(x, y, z, k) {
  const g = new THREE.Group(), skin = lam(pick(['#e0b48a', '#c98f62', '#8a5a3a', '#f0c8a0'])), shirt = lam(SURV_SHIRT[k % SURV_SHIRT.length]), dark = lam('#2a2c30');
  at(g, box(0.18, 0.7, 0.2, dark), -0.11, 0.35, 0); at(g, box(0.18, 0.7, 0.2, dark), 0.11, 0.35, 0);
  at(g, box(0.48, 0.6, 0.3, shirt), 0, 1.0, 0);
  at(g, box(0.3, 0.3, 0.3, skin), 0, 1.47, 0);
  at(g, box(0.34, 0.08, 0.34, lam(pick(['#4a5a3a', '#2a2a2a', '#8a6a3a']))), 0, 1.64, 0); // topi/helm
  const arms = new THREE.Group(); arms.position.set(0, 1.18, 0); g.add(arms);
  at(arms, box(0.12, 0.12, 0.55, shirt), -0.2, 0, 0.22); at(arms, box(0.12, 0.12, 0.55, shirt), 0.2, 0, 0.22);
  at(arms, box(0.08, 0.12, 0.85, lam('#1e1f22')), 0.02, 0.05, 0.55);                    // senapan
  g.position.set(x, y, z); g.rotation.y = R(0, 6.28);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  world.add(g);
  return { g, arms, cd: R(0.3, 1), aim: 0, recoil: 0, tgt: null };
}

// ---------- bangun shelter (dipanggil tiap dunia dibangun ulang) ----------
function shelterBuild() {
  const cx = SH.x, cz = SH.z, cy = SH.y = heightAt(cx, cz), Rw = SH.R;
  SH.gate = Math.atan2(-cz, -cx); // gerbang menghadap ke tengah map (ke lintasan)
  Object.assign(SH, { max: 100, hp: 100, wood: 0, towers: [], wallLv: 1, ammo: 60, waveT: 45, alarmT: 0, kills: 0, shooters: [] });
  Object.assign(MIS, { st: 0, t: 10, n: 0 }); if (MIS.mark) { world.remove(MIS.mark); MIS.mark = null; } setCargo(false);
  const g = new THREE.Group(), wood = MAT.wood, dw = MAT.darkWood, metal = lam('#6a7078'), rust = lam('#8a4a26'), canvas = lam('#c8b890'), canvas2 = lam('#7a8a5a'), sand = lam('#a89870');
  // lantai tanah padat
  const pad = new THREE.Mesh(new THREE.CircleGeometry(Rw + 0.6, 24).rotateX(-Math.PI / 2), lam(T.dirt || '#8a7050')); pad.position.set(cx, cy + 0.04, cz); pad.receiveShadow = true; world.add(pad);
  // tembok kayu segi delapan dengan tiang runcing, gerbang baja
  for (let k = 0; k < 8; k++) {
    const a0 = SH.gate + Math.PI / 8 + k * Math.PI / 4, a1 = a0 + Math.PI / 4, am = (a0 + a1) / 2;
    const x0 = cx + Math.cos(a0) * Rw, z0 = cz + Math.sin(a0) * Rw, x1 = cx + Math.cos(a1) * Rw, z1 = cz + Math.sin(a1) * Rw;
    const L = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, my = heightAt(mx, mz), rot = Math.atan2(x1 - x0, z1 - z0);
    const gateSeg = k === 7; // segmen terakhir = sisi gerbang (am ≈ SH.gate)
    const seg = new THREE.Group(); seg.position.set(mx, my, mz); seg.rotation.y = rot; g.add(seg);
    if (gateSeg) {
      at(seg, box(0.2, 2.6, L * 0.92, metal), 0, 1.3, 0);
      for (const z of [-L * 0.25, L * 0.25]) at(seg, box(0.24, 2.3, 0.08, rust), 0, 1.2, z);
      at(seg, box(0.26, 0.14, L * 0.92, dw), 0, 2.0, 0); at(seg, box(0.26, 0.14, L * 0.92, dw), 0, 0.6, 0);
      for (const s of [-1, 1]) at(seg, box(0.5, 3.4, 0.5, dw), 0, 1.7, s * L * 0.48);
    } else {
      const n = Math.round(L / 0.42);
      for (let i = 0; i < n; i++) {
        const z = -L / 2 + (i + 0.5) * L / n, h = 2.3 + ((i * 7 + k * 3) % 5) * 0.08;
        at(seg, new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, h, 6), i % 3 ? wood : dw), 0, h / 2 - 0.2, z);
        at(seg, new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.45, 6), i % 3 ? wood : dw), 0, h + 0.02 - 0.2, z);
      }
      at(seg, box(0.5, 0.16, L, dw), -0.1, 1.5, 0);                         // balok pengikat
    }
  }
  // dua menara jaga di sisi gerbang
  const towers = [];
  for (const s of [-1, 1]) {
    const a = SH.gate + s * 0.62, tx = cx + Math.cos(a) * (Rw - 1.4), tz = cz + Math.sin(a) * (Rw - 1.4), ty = heightAt(tx, tz), H = 3.2;
    const tg = new THREE.Group(); tg.position.set(tx, ty, tz); g.add(tg);
    for (const [px, pz] of [[0.8, 0.8], [0.8, -0.8], [-0.8, 0.8], [-0.8, -0.8]]) at(tg, box(0.22, H + 1.4, 0.22, dw), px, (H + 1.4) / 2, pz);
    at(tg, box(2.0, 0.18, 2.0, wood), 0, H, 0);
    for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const rg = new THREE.Group(); rg.rotation.y = r; tg.add(rg); at(rg, box(2.0, 0.5, 0.08, wood), 0, H + 0.4, 0.98); }
    at(tg, new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.9, 4), canvas2), 0, H + 1.9, 0, 0, Math.PI / 4);
    towers.push([tx, ty + H + 0.09, tz]);
  }
  // tenda, karung pasir, peti amunisi, tong
  const tent = (x, z, r, m) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1.6, 1.7, 3, 1), m); t.rotation.set(0, r, Math.PI / 2); t.scale.set(1, 1.5, 1); t.position.set(x, heightAt(x, z) + 0.75, z); g.add(t); };
  const ia = SH.gate + Math.PI;
  tent(cx + Math.cos(ia + 0.6) * 4.2, cz + Math.sin(ia + 0.6) * 4.2, ia, canvas);
  tent(cx + Math.cos(ia - 0.7) * 4.3, cz + Math.sin(ia - 0.7) * 4.3, ia + 0.5, canvas2);
  for (let k = 0; k < 10; k++) { const a = SH.gate + R(-0.4, 0.4) + (k < 5 ? 0.9 : -0.9), r = R(5, 6.4), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; at(g, box(0.7, 0.3, 0.4, sand), x, heightAt(x, z) + 0.15 + (k % 2) * 0.3, z, 0, a); }
  for (let k = 0; k < 5; k++) { const a = ia + R(-1.4, 1.4), r = R(2, 5.5), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; at(g, box(0.6, 0.45, 0.5, k % 2 ? lam('#4f6b3a') : rust), x, heightAt(x, z) + 0.22, z, 0, R(0, 3)); }
  // tiang bendera
  const fx = cx + Math.cos(ia) * 1.5, fz = cz + Math.sin(ia) * 1.5, fy = heightAt(fx, fz);
  at(g, box(0.1, 6, 0.1, metal), fx, fy + 3, fz);
  // panggung kayu untuk penembak di dalam tembok
  for (const a of [SH.gate + 2.0, SH.gate + Math.PI, SH.gate - 2.0]) { const x = cx + Math.cos(a) * (Rw - 0.9), z = cz + Math.sin(a) * (Rw - 0.9), y = heightAt(x, z); at(g, box(1.1, 0.14, 1.1, wood), x, y + 1.15, z, 0, a); for (const [px, pz] of [[0.45, 0.45], [-0.45, 0.45], [0.45, -0.45], [-0.45, -0.45]]) at(g, box(0.12, 1.15, 0.12, dw), x + px, y + 0.57, z + pz); }
  bake(g);
  SH.flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9, 4, 1), new THREE.MeshLambertMaterial({ color: '#e0412f', side: THREE.DoubleSide, flatShading: true }));
  SH.flag.position.set(fx + 0.7, fy + 5.4, fz); SH.flag.castShadow = true; world.add(SH.flag);
  // api unggun
  const fireX = cx, fireZ = cz; SH.fire = [fireX, heightAt(fireX, fireZ), fireZ];
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; at(world, box(0.5, 0.1, 0.1, dw), fireX + Math.cos(a) * 0.2, SH.fire[1] + 0.1, fireZ + Math.sin(a) * 0.2, 0, a); }
  // tabrakan: tembok = lingkaran padat untuk mobil & zombie
  solids.push({ x: cx, z: cz, r: Rw + 0.35, h: cy + 3 });
  // penembak: dua di menara, tiga di jalan jaga
  towers.forEach(([x, y, z], k) => SH.shooters.push(survivor(x, y, z, k)));
  for (const a of [SH.gate + 2.0, SH.gate + Math.PI, SH.gate - 2.0]) { const x = cx + Math.cos(a) * (Rw - 0.9), z = cz + Math.sin(a) * (Rw - 0.9); SH.shooters.push(survivor(x, heightAt(x, z) + 1.2, z, SH.shooters.length)); }
  for (const o of Z) if (o.on && Math.hypot(o.x - cx, o.z - cz) < Rw + 3) o.on = false;
}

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

// ---------- penanda misi & panah penunjuk ----------
function missionMark(x, z) {
  const g = new THREE.Group(), y = heightAt(x, z);
  const green = lam('#4f6b3a'), wood = lam('#8a6a3a');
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

// ---------- tracer peluru ----------
const TRN = 10, tracers = [];
const trMat = new THREE.MeshBasicMaterial({ color: '#ffe48a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
for (let i = 0; i < TRN; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1), trMat); m.visible = false; scene.add(m); tracers.push({ m, t: 0 }); }
let trI = 0;
const v1 = new V3(), v2 = new V3();
function tracer(a, b) {
  const tr = tracers[trI = (trI + 1) % TRN]; tr.t = 0.06; tr.m.visible = true;
  tr.m.position.copy(a).lerp(b, 0.5); tr.m.scale.z = a.distanceTo(b); tr.m.lookAt(b);
}

// ---------- HUD shelter ----------
const shWood = document.getElementById('shwood'), shStock = document.getElementById('shstock'), shHp = document.getElementById('shhp'), shHpTx = document.getElementById('shhptx'), shAmmo = document.getElementById('shammo'), shMis = document.getElementById('shmis'), shPanel = document.getElementById('shpanel');
let shLast = '';
function syncShelterHud() {
  const hp = Math.ceil(SH.hp), d = MIS.st === 1 ? Math.hypot(MIS.x - S.x, MIS.z - S.z) : MIS.st === 2 ? Math.max(0, Math.hypot(SH.x - S.x, SH.z - S.z) - SH.R) : 0;
  const mis = MIS.st === 1 ? `📦 Ambil supply · ${Math.round(d)} m` : MIS.st === 2 ? `🏠 Antar ke shelter · ${Math.round(d)} m` : SH.ammo < 40 ? '📦 Misi supply segera…' : '✔ Shelter aman';
  const key = `${hp}|${SH.max}|${SH.ammo}|${mis}|${SH.alarmT > 0}|${WOOD.car}|${SH.wood}`;
  if (key === shLast) return; shLast = key;
  shHp.style.width = (hp / SH.max * 100) + '%'; shWood.textContent = `${WOOD.car}/${WOOD.cap}`; shStock.textContent = SH.wood; shHp.style.background = hp / SH.max > 0.5 ? '#7bc043' : hp / SH.max > 0.25 ? '#f3c13a' : '#e0412f';
  shHpTx.textContent = hp; shAmmo.textContent = SH.ammo; shMis.textContent = mis;
  shPanel.classList.toggle('alarm', SH.alarmT > 0);
}

// ---------- update per frame ----------
function updateShelter(dt, t) {
  const cx = SH.x, cz = SH.z;
  // bendera berkibar
  if (SH.flag) { const p = SH.flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.7; p.setZ(i, Math.sin(t * 6 - x * 3) * 0.12 * x); } p.needsUpdate = true; SH.flag.geometry.computeVertexNormals(); }
  // api unggun
  if (SH.fire && rnd() < dt * 14) flame(SH.fire[0], SH.fire[1] + 0.1, SH.fire[2], 0.25, 1, 0.7, 0.7);
  for (const tr of tracers) if (tr.t > 0 && (tr.t -= dt) <= 0) tr.m.visible = false;
  if (G.over) { arrow.visible = false; return; }
  SH.alarmT -= dt;
  // penyintas menembak zombie terdekat
  let attackers = 0;
  for (const o of Z) if (o.on && o.atk) attackers++;
  for (const s of SH.shooters) {
    s.recoil = Math.max(0, s.recoil - dt * 6); s.arms.position.z = -s.recoil * 0.15; s.cd -= dt;
    const p = s.g.position;
    if (!s.tgt || !s.tgt.on || s.tgt.st === 2 || Math.hypot(s.tgt.x - p.x, s.tgt.z - p.z) > 28) {
      s.tgt = null; let best = 28 * 28;
      for (const o of Z) { if (!o.on || o.st === 2) continue; const d = (o.x - p.x) ** 2 + (o.z - p.z) ** 2 - (o.atk ? 60 : 0); if (d < best) { best = d; s.tgt = o; } }
    }
    if (s.tgt) {
      const want = Math.atan2(s.tgt.x - p.x, s.tgt.z - p.z);
      s.g.rotation.y += angDiff(want, s.g.rotation.y) * Math.min(1, dt * 8);
      if (s.cd <= 0 && SH.ammo > 0 && Math.abs(angDiff(want, s.g.rotation.y)) < 0.3) {
        s.cd = R(0.45, 0.8); SH.ammo--; s.recoil = 1;
        const o = s.tgt, hit = rnd() < 0.78, gx = p.x + Math.sin(s.g.rotation.y) * 1.0, gz = p.z + Math.cos(s.g.rotation.y) * 1.0, gy = p.y + 1.25;
        v1.set(gx, gy, gz); v2.set(o.x + (hit ? 0 : R(-1.5, 1.5)), o.y + (hit ? 1 * o.s : R(0.2, 2)), o.z + (hit ? 0 : R(-1.5, 1.5)));
        tracer(v1, v2); glowP(gx, gy, gz, 0, 0.5, 0, 0.35, 0.06, 1); sparks(gx, gy, gz, 2, 2);
        SFX.shot(Math.hypot(gx - S.x, gz - S.z));
        if (hit) {
          const d = Math.hypot(o.x - p.x, o.z - p.z) || 1, nx = (o.x - p.x) / d, nz = (o.z - p.z) / d;
          puff(o.x, o.y + 1.1 * o.s, o.z, 0.8, 3, 1.2, BLOOD, 0.4);
          o.hp -= 0.75;
          if (o.hp <= 0.01) { if (o.st === 1) o.st = 0; killZ(o, nx, nz, 1, false, true); SH.kills++; }
          else if (o.st === 0) { o.cd = 0.25; o.x += nx * 0.25; o.z += nz * 0.25; }
        } else puff(v2.x, heightAt(v2.x, v2.z) + 0.1, v2.z, 0.6, 2, 0.8, T.dust, 0.5);
      }
    }
  }
  // zombie yang memukul tembok menguras nyawa shelter
  if (attackers) { SH.hp -= dt * attackers * 0.45 * (1.2 - 0.2 * SH.wallLv); if (SH.alarmT < -6) { SH.alarmT = 3; SFX.alarm(); say('⚠ Shelter diserang! Bantu tabrak zombie di tembok'); } }
  // gelombang serangan ke shelter
  SH.waveT -= dt;
  if (SH.waveT <= 0) {
    SH.waveT = R(45, 70);
    const n = Math.round(R(6, 10) + Math.min(10, G.time / 60));
    for (let k = 0; k < 8; k++) {
      const a = R(-3.14, 3.14), r = R(28, 38), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (Math.max(Math.abs(x), Math.abs(z)) > LIM - 4) continue;
      const before = new Set(Z.filter(o => o.on));
      horde(x, z, n);
      for (const o of Z) if (o.on && !before.has(o)) o.sh = 1;
      SH.alarmT = 3; SFX.alarm(); say('⚠ Gerombolan zombie menuju shelter!');
      break;
    }
  }
  // misi supply
  if (MIS.st === 0) {
    MIS.t -= dt;
    if (MIS.t <= 0 && (SH.ammo < 90 || MIS.n === 0)) {
      for (let k = 0; k < 60; k++) {
        const a = R(-3.14, 3.14), r = R(55, 100), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
        if (!okSpot(x, z) || Math.max(Math.abs(x), Math.abs(z)) > LIM - 10) continue;
        Object.assign(MIS, { st: 1, x, z }); MIS.mark = missionMark(x, z); MIS.n++;
        say('📦 Misi: ambil supply amunisi (ikuti panah kuning)'); SFX.ready();
        horde(x + R(-6, 6), z + R(-6, 6), Math.round(R(4, 8))); // dijaga zombie
        break;
      }
    }
  } else if (MIS.st === 1) {
    if (Math.hypot(MIS.x - S.x, MIS.z - S.z) < 3 && S.y - heightAt(MIS.x, MIS.z) < 2.5) {
      MIS.st = 2; world.remove(MIS.mark); MIS.mark = null; setCargo(true); SFX.pick('saw');
      puff(MIS.x, heightAt(MIS.x, MIS.z) + 0.5, MIS.z, 2, 10, 1.5, '#f3d36b', 0.7);
      say('📦 Supply diangkut! Bawa ke shelter');
    }
  } else if (MIS.st === 2) {
    if (Math.hypot(SH.x - S.x, SH.z - S.z) < SH.R + 4) {
      MIS.st = 0; MIS.t = R(20, 35); setCargo(false);
      SH.ammo = Math.min(SH.ammoMax, SH.ammo + 70); SH.hp = Math.min(SH.max, SH.hp + 20);
      SFX.deliver(); for (const s of SH.shooters) glowP(s.g.position.x, s.g.position.y + 2, s.g.position.z, 0, 2, 0, 0.3, 0.8, 2);
      say('✔ Supply terkirim! +70 amunisi, tembok diperbaiki');
    }
  }
  // panah penunjuk tujuan
  const tx = MIS.st === 1 ? MIS.x : MIS.st === 2 ? SH.x : null, tz = MIS.st === 1 ? MIS.z : SH.z;
  arrow.visible = tx !== null && Math.hypot(tx - S.x, tz - S.z) > 9;
  if (arrow.visible) { arrow.position.set(S.x, S.y + 3.6 + Math.sin(t * 4) * 0.15, S.z); arrow.rotation.y = Math.atan2(tx - S.x, tz - S.z); }
  // kalah kalau shelter jatuh
  if (SH.hp <= 0) { SH.hp = 0; G.hp = 0; G.lost = 'shelter'; }
  syncShelterHud();
}
function shelterMini(g) {
  const [x, y] = toMini(SH.x, SH.z); g.fillStyle = '#1a1a1a'; g.fillRect(x - 7, y - 7, 14, 14); g.fillStyle = SH.alarmT > 0 ? '#e0412f' : '#7bc043'; g.fillRect(x - 5, y - 5, 10, 10);
  if (MIS.st === 1) { const [mx, my] = toMini(MIS.x, MIS.z); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(mx, my, 7, 0, 7); g.fill(); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(mx, my, 5, 0, 7); g.fill(); }
}
zHooks.push(shelterBuild);
shelterBuild();
window.__SH = SH; window.__MIS = MIS;
