// ================= suasana: tombol di pengaturan =================
const themeBtns = document.querySelectorAll('[data-theme]');
const syncTheme = () => themeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === TK));
themeBtns.forEach(b => b.onclick = () => {
  if (b.dataset.theme === TK) return;
  buildWorld(b.dataset.theme); clearSkids();
  try { localStorage.setItem('zombie-theme', TK); } catch (_) { /* abaikan */ }
  resetCar(); zWorld(); syncTheme();
});
syncTheme();

// ================= fisika =================
const GRAV = 15; // lebih ringan → lompatan melayang lebih lama dan natural
const wpos = (lx, lz) => { const c = Math.cos(S.hd), s = Math.sin(S.hd); return [S.x + lx * c + lz * s, S.z - lx * s + lz * c]; };
function collide() {
  const RAD = 1.3, sp = Math.hypot(S.vx, S.vz);
  const hit = (nx, nz, pen, soft, bld) => {
    const vn = S.vx * nx + S.vz * nz;
    if (bld && vn < -7 && hitBuilding(bld, -vn, -nx, -nz, S.x - nx * 1.2, S.z - nz * 1.2)) return; // runtuh: mobil menerobos tapi melambat
    S.x += nx * pen; S.z += nz * pen;
    if (soft) { if (vn < 0) { S.vx -= vn * nx; S.vz -= vn * nz; if (vn < -9) { SFX.crash(-vn * 0.6); S.shake = Math.min(0.5, -vn / 24); } } return; } // meluncur mulus menyusuri pagar/tebing
    if (vn < 0) { S.vx -= 1.25 * vn * nx; S.vz -= 1.25 * vn * nz; if (vn < -5) { SFX.crash(-vn); S.shake = Math.min(1, -vn / 14); S.suspV -= 1.2; } }
  };
  for (const t of treesA) {
    if (t.st) continue;
    const dx = S.x - t.x, dz = S.z - t.z;
    if (Math.abs(dx) > 4 || Math.abs(dz) > 4) continue;
    const d = Math.hypot(dx, dz), m = t.r + RAD;
    if (d >= m || d < 1e-4 || S.y - t.y > 2.5) continue;
    if (sp > 4.5) {
      t.st = 1; t.av = 0.5 + sp * 0.07; SFX.tree(); woodGain(t);
      t.axis.set(S.vz, 0, -S.vx).normalize();
      hideTree(t); t.g = makeTreeGroup(t); t.q0 = t.g.quaternion.clone();
      S.vx *= 0.82; S.vz *= 0.82; S.shake = Math.max(S.shake, 0.45); S.suspV -= 1;
      const leaf = t.cols[1] || '#3f8a3c';
      puff(t.x, t.y + 2.2 * t.s, t.z, 2.5, 16, 0.6, leaf); puff(t.x, t.y + 2.8 * t.s, t.z, 2.5, 8, 0.6, T.snowCap ? '#ffffff' : leaf); puff(t.x, t.y, t.z, 1.2, 5, 1, T.dust);
    } else hit(dx / d, dz / d, m - d);
  }
  for (const o of debs) {
    if (o.cd > 0) continue;
    const p = o.o.position, dx = p.x - S.x, dz = p.z - S.z;
    if (Math.abs(dx) > 4 || Math.abs(dz) > 4) continue;
    const d = Math.hypot(dx, dz);
    if (d > o.r + RAD || p.y - S.y > 1.6) continue;
    const nx = d > 1e-4 ? dx / d : Math.sin(S.hd), nz = d > 1e-4 ? dz / d : Math.cos(S.hd), k = 1 / (0.6 + o.m);
    o.vx = S.vx * R(0.8, 1.25) * k + nx * R(2, 4); o.vz = S.vz * R(0.8, 1.25) * k + nz * R(2, 4);
    o.vy = (o.m > 2 ? R(0.3, 0.9) : R(2, 3.5)) + sp * R(0.12, 0.3) * k;
    if (o.loot && sp > 2) { o.loot = 0; dropItem(p.x, p.z); }
    o.w.set(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar((4 + sp * 0.6) * k);
    o.fly = true; o.cd = 0.35; SFX.knock(o.m);
    const slow = 1 - Math.min(0.12, 0.05 * o.m);
    S.vx *= slow; S.vz *= slow; S.suspV -= 0.4 * o.m;
    if (o.m > 0.6) S.shake = Math.max(S.shake, 0.15);
    puff(p.x, p.y, p.z, 1.5, 4, 1, o.c);
  }
  for (const c of solids) {
    if (c.bld?.dead) continue;
    const dx = S.x - c.x, dz = S.z - c.z, d = Math.hypot(dx, dz), m = c.r + RAD;
    if (d < m && d > 1e-4 && S.y < c.h) hit(dx / d, dz / d, m - d, c.soft, c.bld);
  }
  for (const b of blockers) {
    if (b.bld?.dead) continue;
    const qx = clamp(S.x, b.x0, b.x1), qz = clamp(S.z, b.z0, b.z1), dx = S.x - qx, dz = S.z - qz, d = Math.hypot(dx, dz);
    if (d < RAD && S.y < b.h) { if (d > 1e-4) hit(dx / d, dz / d, RAD - d, 0, b.bld); else hit(-Math.sin(S.hd), -Math.cos(S.hd), RAD, 0, b.bld); }
  }
  if (Math.abs(S.x) > LIM) { S.x = Math.sign(S.x) * LIM; S.vx *= -0.4; }
  if (Math.abs(S.z) > LIM) { S.z = Math.sign(S.z) * LIM; S.vz *= -0.4; }
}
function updateWorld(dt, t) {
  if (RIVM) RIVM.map.offset.x -= dt * 0.35; // arus sungai
  updateWires(dt); updateBuildings(dt); GRIME.carInv.value.copy(car.matrixWorld).invert(); updateAmbient(dt, t);
  WIND.t.value = t; WIND.car.value.set(S.x, S.y, S.z); WIND.k.value = T.weather === 'rain' ? 1.6 : 1; CLOUD.off.value.set(t * 0.006, t * 0.0035);
  for (const o of debs) {
    if (o.cd > 0) o.cd -= dt;
    if (!o.fly) continue;
    const p = o.o.position;
    o.vy -= 22 * dt; p.x += o.vx * dt; p.y += o.vy * dt; p.z += o.vz * dt;
    const wl = o.w.length();
    if (wl > 1e-3) { tmpQ.setFromAxisAngle(o.w.clone().divideScalar(wl), wl * dt); o.o.quaternion.premultiply(tmpQ); }
    const g = heightAt(p.x, p.z) + o.r * 0.6;
    if (p.y < g) {
      p.y = g;
      if (o.vy < -2.5) { o.vy *= -0.35; puff(p.x, g - o.r * 0.6, p.z, 0.8, 3); } else o.vy = 0;
      o.vx *= 0.62; o.vz *= 0.62; o.w.multiplyScalar(0.6);
      if (Math.hypot(o.vx, o.vz) < 0.4 && Math.abs(o.vy) < 0.5) { o.fly = false; o.w.set(0, 0, 0); }
    }
    if (!T.ice && Math.hypot(p.x - P.x, p.z - P.z) < P.r && p.y < 0.4 && o.vy < -1) puff(p.x, 0.05, p.z, 1.4, 6, 1.3, '#d3ecf6');
  }
  for (const tr of treesA) {
    if (tr.st !== 1) continue;
    tr.av += 3.2 / tr.s * Math.sin(tr.ang + 0.08) * dt;
    tr.ang += tr.av * dt;
    if (tr.ang >= 1.5) {
      tr.ang = 1.5;
      if (tr.av > 0.8) {
        SFX.treeFall();
        tr.av *= -0.22; const dx = -tr.axis.z, dz = tr.axis.x;
        for (const k of [1.5, 2.5, 3.5]) puff(tr.x + dx * k * tr.s, tr.y, tr.z + dz * k * tr.s, 1.8, 5, 0.8);
        puff(tr.x + dx * 3 * tr.s, tr.y + 0.5, tr.z + dz * 3 * tr.s, 2, 8, 0.6, tr.cols[1] || T.dust); S.shake = Math.max(S.shake, 0.12);
      } else { tr.av = 0; tr.st = 2; }
    }
    tr.g.quaternion.copy(tr.q0).premultiply(tmpQ.setFromAxisAngle(tr.axis, tr.ang));
  }
  // cuaca mengikuti kamera
  if (precip) {
    const { mesh, d, rain } = precip, cx = camT.x, cy = camT.y, cz = camT.z;
    if (rain) { dummy.rotation.set(0.06, 0, -0.1); } else dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    d.forEach((q, i) => {
      if (rain) { q.x += 2.5 * dt; q.y -= 26 * dt; q.z += 1.2 * dt; }
      else { q.x += (Math.sin(t * 0.9 + q.ph) * 0.7 - 0.4) * dt; q.y -= 2.3 * dt; q.z += Math.cos(t * 0.7 + q.ph) * 0.5 * dt; }
      if (q.y < -2) { q.y = R(18, 26); q.x = R(-36, 36); q.z = R(-36, 36); }
      if (q.x > 36) q.x -= 72; if (q.x < -36) q.x += 72; if (q.z > 36) q.z -= 72; if (q.z < -36) q.z += 72;
      dummy.position.set(cx + q.x, cy + q.y, cz + q.z); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }
}
function physics(dt) {
  const sh = Math.sin(S.hd), chd = Math.cos(S.hd);
  let vf = S.vx * sh + S.vz * chd, vl = S.vx * chd - S.vz * sh;
  const dirt = trackW(S.x, S.z).w > 0.5, inRiver = !T.ice && riverD(S.x, S.z) < 3.1 && S.y < heightAt(S.x, S.z) + 0.6, inPond = Math.hypot(S.x - P.x, S.z - P.z) < P.r || inRiver;
  const inPuddle = puddles.some(p => Math.hypot(S.x - p.x, S.z - p.z) < p.r + 0.6);
  S.steer = damp(S.steer, G.over ? 0 : clamp(K.left - K.right - K.joy, -1, 1), 10, dt);
  const gas = !G.over && (K.gas || (autoGas && !K.brake));
  if (S.grounded) {
    if (gas) vf += (vf < -0.5 ? 26 : 14 * (1 - clamp(vf / 26, 0, 1) * 0.6)) * dt;
    if (NITRO.on && !K.brake) vf += 18 * (1 - clamp(vf / 34, 0, 1) * 0.5) * dt;
    if (K.brake && !G.over) vf -= (vf > 0.5 ? 26 : 9) * dt;
    if (!gas && !K.brake) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 2.5 * dt);
    vf -= vf * (inPond && !T.ice ? 1.6 : inPuddle ? 0.8 : dirt ? 0.32 : 0.45) * dt;
    if (K.hb) vf -= vf * 0.9 * dt;
    vf = clamp(vf, -9, NITRO.on ? 34 : Math.max(26, vf - 6 * dt));
    let grip = (K.hb ? 0.9 : dirt ? 4.2 : 5.8) * T.grip;
    if (inPond) grip = T.ice ? 0.5 : 2.5;
    vl *= Math.exp(-grip * dt);
    const turn = S.steer * 2.3 * clamp(vf / 5, -1, 1) * (1 - 0.4 * clamp(Math.abs(vf) / 26, 0, 1)) * (K.hb ? 1.55 : 1);
    S.yawRate = damp(S.yawRate, turn, (K.hb ? 6 : 10) * (0.6 + 0.4 * T.grip), dt);
  } else {
    S.yawRate = damp(S.yawRate, S.yawRate * 0.6 + S.steer * 0.5, 1.2, dt); // sedikit kendali di udara
  }
  S.vx = vf * sh + vl * chd; S.vz = vf * chd - vl * sh;
  S.hd += S.yawRate * dt;
  S.x += S.vx * dt; S.z += S.vz * dt;
  collide();
  zHit();

  // vertikal
  const hs = WHEELS.map(([lx, lz]) => { const [x, z] = wpos(lx, lz); return heightAt(x, z); });
  const g = (hs[0] + hs[1] + hs[2] + hs[3]) / 4;
  S.vy -= GRAV * dt; S.y += S.vy * dt;
  if (S.y <= g) {
    if (!S.grounded) {
      const imp = -S.vy;
      if (imp > 2.5) {
        SFX.land(imp);
        S.suspV -= imp * 0.13; S.shake = Math.min(0.7, imp / 20);
        for (const [lx, lz] of WHEELS) { const [x, z] = wpos(lx, lz); puff(x, g, z, 2.6, Math.round(4 + imp), 1.1, T.dust, 1.2); }
      }
    }
    S.y = g; S.vy = dt > 0 ? clamp((g - S.prevG) / dt, -16, 16) : 0; S.grounded = true; S.air = 0;
  } else { S.grounded = S.y - g < 0.03; if (!S.grounded) S.air += dt; }
  S.prevG = g;

  const front = (hs[0] + hs[1]) / 2, rear = (hs[2] + hs[3]) / 2, left = (hs[0] + hs[2]) / 2, rightH = (hs[1] + hs[3]) / 2;
  if (S.grounded) { S.pitch = damp(S.pitch, Math.atan2(rear - front, 2.6), 12, dt); S.roll = damp(S.roll, Math.atan2(left - rightH, 2.0), 12, dt); }
  else { // di udara: hidung pelan-pelan mengikuti arah lintasan terbang
    const traj = Math.atan2(-S.vy, Math.max(5, Math.abs(vf))) * 0.75;
    S.pitch = damp(S.pitch, clamp(traj, -0.45, 0.5), 1.6, dt); S.roll = damp(S.roll, 0, 1.5, dt);
  }
  S.suspV += (-55 * S.susp - 7.5 * S.suspV) * dt; S.susp += S.suspV * dt; S.susp = clamp(S.susp, -0.3, 0.2);
  const acc = dt > 0 ? (vf - S.lastVf) / dt : 0; S.lastVf = vf;
  S.bodyP = damp(S.bodyP, clamp(acc * 0.006, -0.08, 0.08), 6, dt);
  S.bodyR = damp(S.bodyR, clamp(-S.yawRate * vf * 0.012, -0.12, 0.12), 6, dt);

  S.wheelRot += vf * dt / WR;
  const slopeZ = (front - rear) / 2.6, slopeX = (left - rightH) / 2.0;
  wheels.forEach((w, i) => {
    const want = S.grounded ? clamp(hs[i] - (g + w.z * slopeZ + w.x * slopeX), -0.2, 0.2) : -0.16;
    w.off = damp(w.off, want, S.grounded ? 18 : 5, dt);
    w.piv.position.y = WR + w.off;
    w.piv.rotation.y = w.front ? S.steer * 0.45 : 0;
    w.spin.rotation.x = S.wheelRot;
  });

  // debu pekat
  const sp = Math.hypot(S.vx, S.vz), powder = T.powder || dirt;
  if (S.grounded) {
    for (const k of [2, 3]) {
      const [x, z] = wpos(WHEELS[k][0], WHEELS[k][1] - 0.25);
      if (Math.abs(vl) > 2.2 || (K.hb && sp > 4)) {
        puff(x, hs[k], z, 1.4, rnd() < 0.6 ? 2 : 1, 1, T.dust, 1.1);
        if (Math.hypot(x - S.skidX[k - 2], z - S.skidZ[k - 2]) > 0.32) { skidMark(x, z, S.hd); S.skidX[k - 2] = x; S.skidZ[k - 2] = z; }
      } else if (powder && sp > 5 && rnd() < sp / 22) puff(x, hs[k], z, 0.8, 1, 0.8, T.dust, 0.9);
      if ((inPond && !T.ice) || inPuddle) { if (sp > 2 && rnd() < 0.6) puff(x, hs[k], z, 1.2 + sp * 0.08, 2, 1.7, '#d3ecf6'); }
    }
  }
  if (S.x > F.x0 - 2 && S.x < F.x1 + 2 && S.z > F.z0 - 2 && S.z < F.z1 + 2 && sp > 1) {
    const vx = S.vx / sp, vz = S.vz / sp;
    for (const w of WH.base) {
      if (w.f > 0.95) continue;
      const dx = w.x - S.x, dz = w.z - S.z;
      if (dx * dx + dz * dz < 2.4) { if (rnd() < 0.03) puff(w.x, 0.4, w.z, 1, 1, 1, T.wheat[0], 0.6); w.f = 1; w.dx = vx; w.dz = vz; }
    }
  }
  S.shake = Math.max(0, S.shake - dt * 2.5);
  return { vf, vl, sp };
}

// ================= HUD & loop =================
const spdEl = document.getElementById('spd'), airEl = document.getElementById('air'), driftEl = document.getElementById('drift');
let bestAir = 0, last = performance.now(), t = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastInfo = { sp: 0, vl: 0 };
function frame(now) {
  const rdt = Math.max(0, Math.min((now - last) / 1000, 0.05)); last = now; // stempel rAF bisa lebih awal dari "last": dt negatif meledakkan damp()
  const dt = PAUSED ? 0 : rdt; t += dt;
  yaw = damp(yaw, yawTarget, 8, rdt);
  let info = lastInfo;
  if (!PAUSED) {   // pengaturan terbuka = game dijeda
    for (let i = 0; i < 2; i++) info = physics(dt / 2);
    lastInfo = info;
    updateWorld(dt, t);
    updateZ(dt, t);
    updateFx2(dt);
    updateShelter(dt, t);
    updateBuild(dt);
  } else placeTag?.();
  SFX.update(rdt, info.sp, info.vl, !PAUSED && !G.over && (K.gas || (autoGas && !K.brake)), S.air, G.over || PAUSED);

  car.position.set(S.x, S.y, S.z);
  car.rotation.set(S.pitch, S.hd, S.roll);
  body.position.y = S.susp;
  body.rotation.set(S.bodyP, 0, S.bodyR);

  dp.forEach((p, i) => {
    if (p.life < p.max) { p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vx *= 0.95; p.vz *= 0.95; p.vy *= 0.96; }
    const u = p.life / p.max, k = p.life < p.max ? p.s * (0.55 + 1.1 * Math.min(1, u * 3)) * (1 - u * u) : 0; // mengembang lalu menghilang
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(u, u * 0.7, 0); dummy.scale.setScalar(k + 1e-4); dummy.updateMatrix(); dust.setMatrixAt(i, dummy.matrix);
  });
  dust.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < WH.base.length; i++) {
    const w = WH.base[i], sw = reduce ? 0 : 1 - w.f, lean = w.f * 1.35;
    dummy.position.set(w.x, 0, w.z);
    dummy.rotation.set(Math.sin(t * 1.6 + w.x * 0.5) * 0.12 * sw + w.dz * lean, 0, Math.cos(t * 1.3 + w.z * 0.6) * 0.1 * sw - w.dx * lean);
    dummy.scale.set(1, w.s, 1); dummy.updateMatrix(); WH.mesh.setMatrixAt(i, dummy.matrix);
  }
  dummy.scale.set(1, 1, 1);
  WH.mesh.instanceMatrix.needsUpdate = true;

  spdEl.textContent = Math.round(info.sp * 3.6);
  if (S.air > 0.3) { bestAir = Math.max(bestAir, S.air); airEl.textContent = `Melayang ${S.air.toFixed(1)} dtk`; airEl.hidden = false; }
  else airEl.hidden = true;
  driftEl.hidden = !(S.grounded && Math.abs(info.vl) > 3 && info.sp > 6);

  placeCamera(dt);
  renderFrame();
  drawMini();
  requestAnimationFrame(frame);
}
resize();
requestAnimationFrame(frame);
document.getElementById('loading')?.remove();
