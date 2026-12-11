// ================= partikel debu (lebih pekat) & bekas ban =================
const DUSTN = 900;
const dust = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#ffffff', { transparent: true, opacity: 0.42, depthWrite: false }), DUSTN);
for (let i = 0; i < DUSTN; i++) dust.setColorAt(i, col.set('#d8c49a'));
const dp = Array.from({ length: DUSTN }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 1, max: 1, s: 0.3 }));
let dustI = 0;
dust.frustumCulled = false; dust.renderOrder = 3; scene.add(dust);
function puff(x, y, z, spread, n, up = 1, color = T.dust, big = 1) {
  for (let i = 0; i < n; i++) {
    const p = dp[dustI = (dustI + 1) % DUSTN];
    dust.setColorAt(dustI, col.set(color).multiplyScalar(R(0.9, 1.05))); dust.instanceColor.needsUpdate = true;
    Object.assign(p, { x: x + R(-0.3, 0.3), y: y + 0.1, z: z + R(-0.3, 0.3), vx: R(-spread, spread), vy: R(0.4, 1.4) * up, vz: R(-spread, spread), life: 0, max: R(0.8, 1.7), s: R(0.3, 0.65) * big });
  }
}
const SKIDN = 1200;
const skid = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.3, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#4a3420', transparent: true, opacity: 0.35, depthWrite: false }), SKIDN);
skid.frustumCulled = false; scene.add(skid);
let skidI = 0;
function clearSkids() { for (let i = 0; i < SKIDN; i++) skid.setMatrixAt(i, ZERO); skid.instanceMatrix.needsUpdate = true; skid.material.color.set(T.skid); }
function skidMark(x, z, hd) {
  dummy.position.set(x, heightAt(x, z) + 0.05, z); dummy.rotation.set(0, hd, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
  skid.setMatrixAt(skidI = (skidI + 1) % SKIDN, dummy.matrix); skid.instanceMatrix.needsUpdate = true;
}

// ================= status mobil =================
const S = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, hd: 0, yawRate: 0, steer: 0, grounded: true, air: 0, prevG: 0,
  pitch: 0, roll: 0, susp: 0, suspV: 0, bodyP: 0, bodyR: 0, lastVf: 0, skidX: [0, 0], skidZ: [0, 0], wheelRot: 0, shake: 0 };
function resetCar(th) {
  if (th === undefined) th = Math.atan2(S.z, S.x);
  const r = TR(th); S.x = r * Math.cos(th); S.z = r * Math.sin(th);
  S.hd = Math.atan2(-Math.sin(th), Math.cos(th));
  S.vx = S.vz = S.vy = S.yawRate = 0; S.y = heightAt(S.x, S.z); S.prevG = S.y; S.grounded = true; S.pitch = S.roll = 0;
}
buildWorld(TK); clearSkids();
resetCar(-0.6);
window.__car = S; window.__L = LAYOUT;
window.__dbg = () => ({ fallen: treesA.filter(t => t.st).length, trees: treesA.length, debs: debs.length, flying: debs.filter(o => o.fly).length, buildings: LAYOUT.length, pylons: PYLONS.length });

