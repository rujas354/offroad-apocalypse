
// =====================================================================
// CAHAYA, SIANG-MALAM, PARTIKEL MENYALA & SKILL API
// =====================================================================

// ---------- partikel menyala (additive): api, percikan, bara ----------
const GLN = 1600;
const glowI = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), GLN);
glowI.frustumCulled = false; glowI.renderOrder = 5; scene.add(glowI);
for (let i = 0; i < GLN; i++) { glowI.setMatrixAt(i, ZERO); glowI.setColorAt(i, col.set('#000000')); }
const gp = Array.from({ length: GLN }, () => ({ life: 1, max: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, s: 0.3, k: 0 }));
let gI = 0;
function glowP(x, y, z, vx, vy, vz, s, life, k) {
  const p = gp[gI = (gI + 1) % GLN];
  p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.s = s; p.life = 0; p.max = life; p.k = k;
}
// api: naik, mengembang, kuning → oranye → merah → padam
function flame(x, y, z, spread, n, up = 1, big = 1) {
  for (let i = 0; i < n; i++) glowP(x + R(-0.25, 0.25), y + R(0, 0.3), z + R(-0.25, 0.25), R(-spread, spread), R(1.6, 3.6) * up, R(-spread, spread), R(0.25, 0.55) * big, R(0.35, 0.8), 0);
}
// percikan logam: kecil, cepat, jatuh
function sparks(x, y, z, n, sp = 7, c = 1) {
  for (let i = 0; i < n; i++) { const a = R(0, 6.28), v = R(0.4, 1) * sp; glowP(x, y, z, Math.cos(a) * v, R(1, 5), Math.sin(a) * v, R(0.07, 0.13), R(0.25, 0.55), c); }
}
const FC = [new THREE.Color('#fff4b0'), new THREE.Color('#ffb02e'), new THREE.Color('#ff5418'), new THREE.Color('#5a1606')];
const SC = new THREE.Color('#fff0a0'), BC = new THREE.Color('#ff8a2a'), tmpC = new THREE.Color();
function updateGlow(dt) {
  const gK = 0.62 + 0.38 * TIME.night; // siang: lebih redup supaya tidak jadi putih
  for (let i = 0; i < GLN; i++) {
    const p = gp[i];
    if (p.life >= p.max) { if (p.y > -90) { p.y = -99; glowI.setMatrixAt(i, ZERO); } continue; }
    p.life += dt; const u = Math.min(1, p.life / p.max);
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    let s;
    if (p.k === 0) { p.vx *= 0.9; p.vz *= 0.9; p.vy *= 0.97; s = p.s * (0.7 + u * 0.9) * (1 - u * u);
      const f = u * 3, a = Math.min(2, Math.floor(f)); tmpC.copy(FC[a]).lerp(FC[a + 1], f - a); }
    else if (p.k === 1) { p.vy -= 16 * dt; s = p.s * (1 - u * 0.5); tmpC.copy(SC).multiplyScalar(1 - u * 0.7); }
    else { p.vy += 0.6 * dt; p.vx *= 0.98; p.vz *= 0.98; s = p.s * (1 - u); tmpC.copy(BC).multiplyScalar(1 - u * 0.5); }
    tmpC.multiplyScalar(gK);
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(u * 2, u * 1.4, 0); dummy.scale.setScalar(Math.max(1e-4, s)); dummy.updateMatrix();
    glowI.setMatrixAt(i, dummy.matrix); glowI.setColorAt(i, tmpC);
  }
  dummy.scale.set(1, 1, 1); dummy.rotation.set(0, 0, 0);
  glowI.instanceMatrix.needsUpdate = true; glowI.instanceColor.needsUpdate = true;
}

// ---------- lampu (jumlahnya tetap supaya shader tidak dikompilasi ulang) ----------
const headL = new THREE.SpotLight('#ffe8c0', 0, 64, 0.9, 1.0, 0.8);
headL.castShadow = true; headL.shadow.mapSize.set(1024, 1024); headL.shadow.bias = -0.0015; headL.shadow.camera.near = 0.5; headL.shadow.camera.far = 48;
const headT = new THREE.Object3D(); car.add(headL, headT); headT.position.set(0, -1.2, 14); headL.target = headT;
const tailL = new THREE.PointLight('#ff2a1a', 0, 7, 2); car.add(tailL);
// lampu sorot tambahan di atap: lebar, menerangi sekeliling depan mobil
const roofL = new THREE.SpotLight('#fff0d4', 0, 44, 0.62, 0.9, 0.8); const roofT = new THREE.Object3D(); car.add(roofL, roofT); roofL.target = roofT;
// kilat ledakan bom
const flashL = new THREE.PointLight('#ffc070', 0, 40, 1.1); scene.add(flashL);
const fireL = new THREE.PointLight('#ff7a2a', 0, 40, 0.9); scene.add(fireL);
const sirenL = new THREE.PointLight('#ff2a2a', 0, 16, 1.4); car.add(sirenL); sirenL.position.set(0, 2.6, -0.15);
// cahaya pendar di lampu depan & belakang (malam): sprite lembut
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); const t = new THREE.CanvasTexture(c); return t; })();
const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: '#fff2c8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const LAMP_ON = new THREE.Color('#ffe7b0');
const tailGlowMat = glowMat.clone(); tailGlowMat.color.set('#ff3a2a');
const glows = [0, 1, 2, 3].map(i => { const s = new THREE.Sprite(i < 2 ? glowMat : tailGlowMat); s.scale.setScalar(i < 2 ? 0.6 : 0.5); car.add(s); return s; });
// berkas sorot lampu depan (kerucut tembus pandang)
const lbGeo = new THREE.ConeGeometry(2.6, 12, 18, 6, true).translate(0, -6, 0).rotateX(-Math.PI / 2);
{ const p = lbGeo.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const f = Math.max(0, 1 - Math.hypot(p.getX(i), p.getY(i), p.getZ(i)) / 12.3) ** 1.3; c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = f; } lbGeo.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
const beamMat = new THREE.MeshBasicMaterial({ color: '#fff2c0', vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
const beams = [-0.6, 0.6].map(x => { const m = new THREE.Mesh(lbGeo, beamMat); m.rotation.x = 0.13; m.position.x = x; m.userData.ns = 1; m.castShadow = m.receiveShadow = false; car.add(m); return m; });

function placeLights() {
  headL.position.set(0, 1.15, CM.f - 0.1); headT.position.set(0, -1.5, CM.f + 13); tailL.position.set(0, 1.0, CM.r - 0.4);
  beams.forEach(b => { b.position.y = 1.0; b.position.z = CM.f + 0.05; });
  roofL.position.set(0, (CM.roof || 2.1) + 0.15, CM.win.z + CM.win.l * 0.5); roofT.position.set(0, -2.5, 18); // diarahkan jauh ke depan, kap mesin tidak silau
}
placeLights();

// ---------- siang - malam ----------
const TIME = { mode: 'cycle', t: 40, len: 300, night: 0 };
try { const m = localStorage.getItem('zombie-time'); if (['cycle', 'day', 'night'].includes(m)) TIME.mode = m; } catch (_) { /* abaikan */ }
const NIGHT = { sky: new THREE.Color('#33406a'), gnd: new THREE.Color('#1a1f30'), sun: new THREE.Color('#8aa0e8'), bg: new THREE.Color('#141a2a'), fog: new THREE.Color('#1a2032') };
const DUSK = new THREE.Color('#ff9452');
const lc1 = new THREE.Color(), lc2 = new THREE.Color();
function nightTarget() {
  if (TIME.mode === 'day') return 0;
  if (TIME.mode === 'night') return 1;
  const ph = (TIME.t % TIME.len) / TIME.len; // 0–.42 siang, .42–.52 senja, .52–.9 malam, .9–1 fajar
  return ph < 0.42 ? 0 : ph < 0.52 ? ss(0.42, 0.52, ph) : ph < 0.9 ? 1 : 1 - ss(0.9, 1, ph);
}
function updateLight(dt) {
  TIME.t += dt;
  const n = TIME.night = damp(TIME.night, nightTarget(), TIME.mode === 'cycle' ? 3 : 1.5, dt);
  const dusk = Math.max(0, 1 - Math.abs(n - 0.45) * 3.2) * (T.sunI > 2.5 ? 0.6 : 1);
  hemi.color.set(T.sky).lerp(NIGHT.sky, n); hemi.groundColor.set(T.gnd).lerp(NIGHT.gnd, n);
  hemi.intensity = T.hemiI * (1 - n) + 0.95 * n;
  sun.color.set(T.sun).lerp(DUSK, dusk * 0.7).lerp(NIGHT.sun, n); sun.intensity = T.sunI * (1 - n) + 0.45 * n;
  scene.background.set(T.bg).lerp(NIGHT.bg, n * 0.9);
  if (scene.fog) scene.fog.color.set(T.fog || T.bg).lerp(NIGHT.fog, n);
  // lampu mobil menyala otomatis saat gelap
  const on = ss(0.2, 0.55, n), dead = typeof G !== 'undefined' && G.over;
  headL.intensity = dead ? 0 : on * 75; tailL.intensity = dead ? 0 : on * 6; roofL.intensity = dead || CM.police ? 0 : on * 32; LENS.color.set('#6f6d66').lerp(LAMP_ON, on);
  beamMat.opacity = dead ? 0 : on * 0.16;
  const sh = on > 0.08; if (headL.castShadow !== sh) headL.castShadow = sh;
  // jendela rumah menyala di malam hari
  scene.environmentIntensity = 0.55 * (1 - n * 0.75);
  glowMat.opacity = dead ? 0 : on * 0.5; glows.forEach((m, i) => { m.position.set(i < 2 ? (i ? 0.62 : -0.62) : (i === 2 ? 0.75 : -0.75), i < 2 ? 1.02 : 1.02, i < 2 ? CM.f + 0.08 : CM.r - 0.06); m.material = i < 2 ? glowMat : tailGlowMat; }); tailGlowMat.opacity = dead ? 0 : on * 0.5;
  if (MAT.glass) MAT.glass.emissive.set('#ffc860').multiplyScalar(on * 0.85);
  document.body.style.setProperty('--night', n.toFixed(3));
}

// ---------- skill api: semburan api melingkar ----------
const FIRE = { cd: 0, CD: 15, t: -1, R: 9, hit: new Set(), ready: true };
function fireSkill() {
  if (FIRE.cd > 0 || FIRE.t >= 0 || G.over) return false;
  FIRE.CD = nearGate(S.x, S.z) ? 8 : 15; FIRE.cd = FIRE.CD; FIRE.t = 0; FIRE.hit = new Set(); FIRE.ready = false; FIRE.marked = false;
  S.shake = Math.max(S.shake, 0.6); SFX.fire();
  for (let k = 0; k < 40; k++) { const a = R(0, 6.28); glowP(S.x + Math.cos(a) * 1.4, S.y + 0.9, S.z + Math.sin(a) * 1.4, Math.cos(a) * R(10, 14), R(0.5, 2), Math.sin(a) * R(10, 14), R(0.4, 0.7), R(0.5, 0.75), 0); }
  return true;
}
function updateFire(dt) {
  if (FIRE.cd > 0) { FIRE.cd = Math.max(0, FIRE.cd - dt); if (FIRE.cd === 0 && !FIRE.ready) { FIRE.ready = true; SFX.ready(); } }
  if (FIRE.t < 0) { fireL.intensity = damp(fireL.intensity, 0, 6, dt); return; }
  const ft = FIRE.t += dt;
  const e = Math.min(1, ft / 0.75), r = 1.6 + (FIRE.R - 1.6) * (1 - (1 - e) ** 3);
  const cx = S.x, cz = S.z;
  if (ft < 0.75) for (let k = 0; k < 14; k++) { // semburan dari badan mobil ke luar
    const a = R(0, 6.28), v = R(10, 13);
    glowP(cx + Math.cos(a) * 1.5, S.y + R(0.6, 1.2), cz + Math.sin(a) * 1.5, Math.cos(a) * v, R(0.3, 1.8), Math.sin(a) * v, R(0.35, 0.65), R(0.45, 0.7), 0);
  }
  if (ft < 2.4) { // dinding api di tepi lingkaran
    const n = ft < 0.75 ? 24 : Math.round(16 * (1 - (ft - 0.75) / 1.65)) + 4;
    for (let k = 0; k < n; k++) { const a = R(0, 6.28), rr = r * R(0.86, 1.03), x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr; flame(x, heightAt(x, z), z, 0.5, 1, R(0.8, 1.4), R(0.9, 1.5)); }
    if (rnd() < 0.5) { const a = R(0, 6.28); puff(cx + Math.cos(a) * r, heightAt(cx + Math.cos(a) * r, cz + Math.sin(a) * r) + 1.5, cz + Math.sin(a) * r, 0.6, 1, 1.4, '#3a3432', 1.1); }
    for (let k = 0; k < 3; k++) { const a = R(0, 6.28); glowP(cx + Math.cos(a) * r, S.y + R(0.5, 2), cz + Math.sin(a) * r, R(-1, 1), R(1, 3), R(-1, 1), R(0.06, 0.1), R(1, 2), 2); }
  }
  if (!FIRE.marked && ft > 0.7) { FIRE.marked = true; for (let k = 0; k < 30; k++) { const a = k / 30 * 6.28; addMark(cx + Math.cos(a) * FIRE.R * R(0.85, 1), cz + Math.sin(a) * FIRE.R * R(0.85, 1), R(0.9, 1.5), '#2a2320'); } }
  // zombie yang tersapu gelombang api terbakar
  for (const o of Z) {
    if (!o.on || o.st === 2 || FIRE.hit.has(o)) continue;
    const d = Math.hypot(o.x - cx, o.z - cz);
    if (d < r + 0.6 && ft < 2.2) { FIRE.hit.add(o); burnZ(o, (o.x - cx) / (d || 1), (o.z - cz) / (d || 1)); }
  }
  const k = (ft < 0.25 ? ft / 0.25 : 1) * (ft > 1.9 ? Math.max(0, 1 - (ft - 1.9) / 0.9) : 1);
  fireL.position.set(cx, S.y + 2.6, cz); fireL.intensity = k * (110 + 50 * Math.random()) * (0.55 + TIME.night * 0.25);
  if (ft > 2.9) FIRE.t = -1;
}

// ---------- HUD skill api ----------
const fireBtn = document.getElementById('firebtn'), fireCdEl = document.getElementById('firecd'), fireHud = document.getElementById('firehud'),
  fireFill = document.getElementById('firefill'), fireTx = document.getElementById('firetx');
let fireLast = '';
function syncFireHud() {
  const cd = Math.ceil(FIRE.cd), key = cd + '|' + (FIRE.t >= 0);
  fireFill.style.width = ((1 - FIRE.cd / FIRE.CD) * 100).toFixed(1) + '%';
  if (key === fireLast) return;
  const wasCool = fireBtn.classList.contains('cool');
  fireLast = key;
  fireBtn.classList.toggle('cool', cd > 0); fireHud.classList.toggle('cool', cd > 0);
  fireCdEl.textContent = cd > 0 ? cd + 's' : '';
  fireTx.textContent = cd > 0 ? `🔥 ${cd} dtk` : '🔥 SIAP [F]';
  fireBtn.setAttribute('aria-label', cd > 0 ? `Semburan api: siap dalam ${cd} detik` : 'Semburan api melingkar: siap');
  if (wasCool && cd === 0) { fireBtn.classList.remove('ready'); void fireBtn.offsetWidth; fireBtn.classList.add('ready'); say('🔥 Semburan api siap!'); }
}

// ---------- asap knalpot ----------
let exT = 0;
function exhaust(dt) {
  exT -= dt; if (exT > 0 || G.over) return;
  const sp = Math.hypot(S.vx, S.vz), g = K.gas || autoGas;
  exT = g ? 0.05 : 0.18;
  const [x, z] = wpos(CM.hw * 0.55, CM.r - 0.1);
  puff(x, S.y + 0.55, z, 0.25, 1, 0.9 + (g ? 0.5 : 0), g && sp < 8 ? '#4a4644' : '#8a8682', g ? 0.55 : 0.4);
}

// ---------- pilihan waktu ----------
const timeBtns = document.querySelectorAll('[data-time]');
const syncTime = () => timeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.time === TIME.mode));
timeBtns.forEach(b => b.onclick = () => {
  TIME.mode = b.dataset.time; syncTime();
  if (TIME.mode === 'cycle') TIME.t = TIME.night > 0.5 ? TIME.len * 0.6 : TIME.len * 0.1;
  try { localStorage.setItem('zombie-time', TIME.mode); } catch (_) { /* abaikan */ }
  say(`Waktu: ${b.textContent}`);
});
syncTime();
function updateFx2(dt) { updateRings(dt); updateBoom(dt); updateSiren(dt); updateHorn(dt); updateNitro(dt); updateLight(dt); updateFire(dt); updateGlow(dt); exhaust(dt); syncFireHud(); }
window.__fire = FIRE; window.__time = TIME; window.__fireSkill = fireSkill;

// ---------- lampu rotator mobil polisi: selalu berkedip, tanpa suara ----------
const RED = new THREE.Color('#ff2a2a'), BLUE = new THREE.Color('#2a6bff'), DIM_R = new THREE.Color('#4a3434'), DIM_B = new THREE.Color('#343a4a');
function updateSiren(dt) {
  SIREN.on = !!CM.police && !G.over;
  if (!SIREN.on) { SIREN.red.color.copy(CM.police ? DIM_R : RED); SIREN.blue.color.copy(CM.police ? DIM_B : BLUE); sirenL.intensity = 0; return; }
  SIREN.t += dt;
  const ph = (SIREN.t * 2.2) % 1, redOn = ph < 0.5 && (ph * 8 % 2) < 1.3, blueOn = ph >= 0.5 && ((ph - 0.5) * 8 % 2) < 1.3;
  SIREN.red.color.copy(redOn ? RED : DIM_R); SIREN.blue.color.copy(blueOn ? BLUE : DIM_B);
  sirenL.color.copy(redOn ? RED : BLUE); sirenL.intensity = (redOn || blueOn ? 1 : 0.15) * (14 + 26 * TIME.night);
}
window.__siren = SIREN;

// ---------- klakson: memancing zombie mendekat ----------
const HORN = { cd: 0 };
function honk() {
  if (G.over || HORN.cd > 0) return; HORN.cd = 0.8; SFX.horn();
  let n = 0;
  for (const o of Z) if (o.on && (o.st === 0 || o.st === 3) && Math.hypot(o.x - S.x, o.z - S.z) < 45) { o.lure = 5; o.sh = 0; o.atk = 0; n++; }
  impactRing(S.x, S.y + 0.4, S.z, '#ffe7a8', 3); impactRing(S.x, S.y + 0.4, S.z, '#ffd23a', 1.6);
  if (n && !HORN.said) { HORN.said = 1; say(`📯 Klakson! ${n} zombie mengejarmu — tarik mereka menjauhi pagar`); }
}
function updateHorn(dt) { HORN.cd = Math.max(0, HORN.cd - dt); if (K.hornQ) { K.hornQ = 0; honk(); } }

// ---------- speed boost (nitro) ----------
const NITRO = { v: 1, on: false, t: 0 };
const nitroFill = document.getElementById('nitrofill'), boostBtn = document.getElementById('boostbtn'), dashNitro = document.getElementById('dnitro');
function updateNitro(dt) {
  const want = K.boost && !G.over && NITRO.v > 0.02 && S.grounded;
  if (want && !NITRO.on) { SFX.boost(); NITRO.t = 0; }
  NITRO.on = want && (NITRO.on || NITRO.v > 0.12);
  NITRO.v = clamp(NITRO.v + (NITRO.on ? -0.35 : 0.12) * dt, 0, 1);
  if (NITRO.on) {
    NITRO.t -= dt;
    if (NITRO.t <= 0) {
      NITRO.t = 0.03;
      for (const sx of [-1, 1]) {
        const [x, z] = wpos(CM.hw * 0.45 * sx, CM.r - 0.15), bx = -Math.sin(S.hd) * 6, bz = -Math.cos(S.hd) * 6;
        glowP(x, S.y + 0.55, z, bx + R(-0.6, 0.6), R(0.2, 1), bz + R(-0.6, 0.6), R(0.22, 0.4), R(0.15, 0.3), 0);
        if (rnd() < 0.3) glowP(x, S.y + 0.55, z, bx * 0.6, 0.5, bz * 0.6, 0.18, 0.25, 1);
      }
    }
  }
  const pct = (NITRO.v * 100).toFixed(0) + '%';
  if (nitroFill) nitroFill.style.height = pct; if (dashNitro) dashNitro.style.width = pct;
  if (boostBtn) boostBtn.classList.toggle('on', NITRO.on);
}
window.__nitro = NITRO;

// ---------- ledakan bom ----------
const ringGeo = new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2);
const ringMat = new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
const shock = new THREE.Mesh(ringGeo, ringMat); shock.visible = false; shock.userData.ns = 1; scene.add(shock);
const BOOM = { t: -1, x: 0, z: 0, y: 0 };
const BR = 12; // jari-jari ledakan
function explode(x, z) {
  const y = heightAt(x, z);
  Object.assign(BOOM, { t: 0, x, z, y });
  S.shake = 1; SFX.bomb();
  let n = 0;
  for (const o of Z) {
    if (!o.on || o.st === 2) continue;
    const dx = o.x - x, dz = o.z - z, d = Math.hypot(dx, dz);
    if (d > BR * 1.4) continue;
    const nx = dx / (d || 1), nz = dz / (d || 1);
    if (d < BR) { if (o.st === 1) o.st = 0; killZ(o, nx, nz, 10 * (1 - d / BR) + 4, true); o.vy += 6 * (1 - d / BR); n++; }
    else burnZ(o, nx, nz);
  }
  // bola api, percikan, bara, asap tebal, debu
  for (let k = 0; k < 90; k++) { const a = R(0, 6.28), e = R(-0.2, 1), v = R(4, 13); glowP(x, y + 0.8, z, Math.cos(a) * v * Math.cos(e), R(2, 9), Math.sin(a) * v * Math.cos(e), R(0.5, 1.1), R(0.5, 1.1), 0); }
  sparks(x, y + 1, z, 50, 16); for (let k = 0; k < 30; k++) glowP(x + R(-2, 2), y + R(0.5, 3), z + R(-2, 2), R(-3, 3), R(2, 6), R(-3, 3), R(0.07, 0.12), R(1.5, 3), 2);
  for (let k = 0; k < 6; k++) puff(x + R(-2, 2), y + 1.5, z + R(-2, 2), 3, 6, 2.2, k < 3 ? '#2a2624' : '#4a4642', 1.6);
  puff(x, y + 0.3, z, 6, 16, 0.5, T.dust, 1.4);
  addMark(x, z, 5, '#1e1a18'); for (let k = 0; k < 10; k++) { const a = R(0, 6.28), r = R(2, 6); addMark(x + Math.cos(a) * r, z + Math.sin(a) * r, R(0.8, 1.6), '#2a2320'); }
  say(n ? `💣 BOOM! ${n} zombie hancur` : '💣 BOOM!');
}
function updateBoom(dt) {
  if (BOOM.t < 0) { if (flashL.intensity > 0) flashL.intensity = 0; return; }
  const t = BOOM.t += dt;
  flashL.position.set(BOOM.x, BOOM.y + 3, BOOM.z);
  flashL.intensity = t < 0.08 ? 600 : 600 * Math.exp(-(t - 0.08) * 4.5) * (0.85 + Math.random() * 0.3);
  shock.visible = t < 0.7; const r = 1 + (1 - (1 - Math.min(1, t / 0.7)) ** 3) * BR * 1.3;
  shock.position.set(BOOM.x, BOOM.y + 0.25, BOOM.z); shock.scale.setScalar(r); ringMat.opacity = Math.max(0, 0.85 * (1 - t / 0.7));
  if (t < 1.2 && rnd() < 0.6) flame(BOOM.x + R(-1.5, 1.5), BOOM.y + R(0.3, 2), BOOM.z + R(-1.5, 1.5), 0.8, 2, 1.4, 1.3);
  if (t > 1.6) { BOOM.t = -1; shock.visible = false; }
}
window.__explode = explode;

// ---------- cincin hantaman (tabrakan, kill) ----------
const IRN = 8, irings = [];
for (let i = 0; i < IRN; i++) { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.visible = false; scene.add(m); irings.push({ m, t: 1, s: 1 }); }
let irI = 0;
function impactRing(x, y, z, color, size = 1) {
  const r = irings[irI = (irI + 1) % IRN]; r.t = 0; r.s = size; r.m.material.color.set(color); r.m.position.set(x, y, z); r.m.visible = true;
}
function updateRings(dt) {
  for (const r of irings) { if (!r.m.visible) continue; r.t += dt * 3.2; if (r.t >= 1) { r.m.visible = false; continue; } r.m.scale.setScalar(0.3 + r.s * 2.6 * (1 - (1 - r.t) ** 2)); r.m.material.opacity = 0.8 * (1 - r.t); }
}

// ---------- suasana: debu/serbuk sari melayang (siang), kunang-kunang (malam) ----------
const AMBN = 220, AMB = (() => {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(AMBN * 3), cl = new Float32Array(AMBN * 3);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
  const m = new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 4; scene.add(pts);
  const P = Array.from({ length: AMBN }, () => ({ x: R(-30, 30), y: R(0.3, 4), z: R(-30, 30), ph: R(0, 6.28), sp: R(0.4, 1.2) }));
  return { g, pos, cl, P, m };
})();
const AMB_DAY = new THREE.Color('#fff0c0'), AMB_FLY = new THREE.Color('#c8ff6a'), AMB_SNOW = new THREE.Color('#ffffff');
function updateAmbient(dt, t) {
  const n = TIME.night, wet = T.weather === 'rain' ? 0.3 : 1, { pos, cl, P } = AMB;
  for (let i = 0; i < AMBN; i++) {
    const p = P[i];
    p.x += (Math.sin(t * 0.3 * p.sp + p.ph) * 0.6 + 0.35) * dt; p.z += Math.cos(t * 0.23 * p.sp + p.ph * 2) * 0.5 * dt; p.y += Math.sin(t * p.sp + p.ph) * 0.25 * dt;
    let dx = p.x - S.x, dz = p.z - S.z; // bungkus di sekitar mobil
    if (dx > 30) p.x -= 60; else if (dx < -30) p.x += 60; if (dz > 30) p.z -= 60; else if (dz < -30) p.z += 60;
    const gy = heightAt(p.x, p.z); if (p.y < gy + 0.3 || p.y > gy + 5) p.y = gy + R(0.5, 3.5);
    pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
    // siang: debu redup halus; malam: kunang-kunang berkedip (sebagian saja)
    const blink = Math.max(0, Math.sin(t * 1.7 * p.sp + p.ph * 3)) ** 3, fly = i % 3 === 0 ? n * blink : 0, day = (1 - n) * (0.18 + 0.12 * Math.sin(t * 2 * p.sp + p.ph)) * (i % 2 ? 1 : 0);
    const c = T.snowCap ? AMB_SNOW : AMB_DAY;
    cl[i * 3] = (c.r * day + AMB_FLY.r * fly * 0.9) * wet; cl[i * 3 + 1] = (c.g * day + AMB_FLY.g * fly * 0.9) * wet; cl[i * 3 + 2] = (c.b * day + AMB_FLY.b * fly * 0.9) * wet;
  }
  AMB.g.attributes.position.needsUpdate = true; AMB.g.attributes.color.needsUpdate = true;
}
