import * as THREE from 'three';

// ================= util =================
let seed = 7;
const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const R = (a, b) => a + rnd() * (b - a);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

function ctex(w, h, fn, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
const noise = (g, w, h, base, cols, n) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = pick(cols); g.fillRect(Math.floor(R(0, w)), Math.floor(R(0, h)), 1, 1); } };
const lam = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra });
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

// ================= renderer =================
const canvas = document.getElementById('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#5f9440');

const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 300);
let PIX = 2, viewH = 22, yaw = Math.PI / 4, yawTarget = yaw;
const PITCH = THREE.MathUtils.degToRad(50);

scene.add(new THREE.HemisphereLight(0xe4f3ff, 0x4d6b30, 1.25));
const sun = new THREE.DirectionalLight(0xfff0d2, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
sun.shadow.bias = -0.0008;
scene.add(sun, sun.target);

// ================= medan: bukit + lintasan tanah + ramp =================
const F = { x0: 6, x1: 13, z0: -3, z1: 4 };          // ladang gandum
const P = { x: -9, z: -6, r: 3 };                     // kolam
const TR = th => 27 + 5 * Math.sin(2 * th) + 3 * Math.cos(3 * th + 0.5); // jari-jari lintasan
const RAMPS = [0.35, 2.3, -2.05];                     // posisi ramp (sudut)
const hills = (x, z) => 1.3 * Math.sin(x * 0.08 + 1) * Math.cos(z * 0.07 - 0.5) + 0.55 * Math.sin(x * 0.21 + z * 0.17) + 0.22 * Math.sin(x * 0.47 - z * 0.39);
const RH = 1.8;
const ramp = s => s > -7 && s < 0 ? RH * Math.pow((s + 7) / 7, 1.4) : s >= 0 && s < 1.6 ? RH * (1 - s / 1.6) : 0;
function trackW(x, z) { const th = Math.atan2(z, x); return { th, w: ss(4.4, 2.4, Math.abs(Math.hypot(x, z) - TR(th))) }; }
function flat(x, z) {
  const dx = Math.max(F.x0 - x, 0, x - F.x1), dz = Math.max(F.z0 - z, 0, z - F.z1);
  return ss(6, 9.5, Math.hypot(x, z)) * ss(2.5, 6, Math.hypot(dx, dz)) * ss(P.r + 0.8, P.r + 3.5, Math.hypot(x - P.x, z - P.z));
}
function heightAt(x, z) {
  const { th, w } = trackW(x, z), tr = TR(th);
  let h = hills(x, z) * (1 - 0.7 * w);
  h += w * 0.09 * (1 + Math.sin(th * 55));           // gundukan kecil di lintasan
  for (const r0 of RAMPS) h += w * ramp(angDiff(th, r0) * tr);
  return h * flat(x, z);
}

const SIZE = 130, SEG = 260;
const groundTex = ctex(16, 16, (g, w, h) => noise(g, w, h, '#f2f2f2', ['#e2e2e2', '#ffffff', '#d6d6d6', '#ebebeb'], 80), [SIZE / 2, SIZE / 2]);
const gg = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG); gg.rotateX(-Math.PI / 2);
{
  const pos = gg.attributes.position, cols = new Float32Array(pos.count * 3);
  const grass = new THREE.Color('#6aa646'), dirt = new THREE.Color('#b48d5c'), dirtDark = new THREE.Color('#94703f'), rampCol = new THREE.Color('#dcbb86'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = heightAt(x, z);
    pos.setY(i, h);
    const { th, w } = trackW(x, z), f = flat(x, z);
    c.copy(grass).multiplyScalar(0.9 + 0.06 * h);
    const rut = Math.abs(Math.abs(Math.hypot(x, z) - TR(th)) - 1.0) < 0.25 ? 1 : 0; // alur ban
    c.lerp(rut ? dirtDark : dirt, w * f);
    let rp = 0; for (const r0 of RAMPS) rp = Math.max(rp, ramp(angDiff(th, r0) * TR(th)) / RH);
    if (rp > 0.02) c.lerp(rampCol, w * f * (0.35 + 0.5 * rp));
    cols.set([c.r, c.g, c.b], i * 3);
  }
  gg.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  gg.computeVertexNormals();
}
const ground = new THREE.Mesh(gg, new THREE.MeshLambertMaterial({ map: groundTex, vertexColors: true }));
ground.receiveShadow = true; scene.add(ground);

const colliders = []; // {x,z,r,h}
const blockers = [];  // {x0,x1,z0,z1,h}
// benda dinamis: bisa terlempar / tumbang
const debs = [], treesA = [];
function addDeb(o, r, m, c) { debs.push({ o, r, m, c, vx: 0, vy: 0, vz: 0, w: new THREE.Vector3(), fly: false, cd: 0 }); }

// ================= rumah kayu =================
const W = 5, D = 4, wallTop = 2.9;
const house = new THREE.Group(); scene.add(house);
const wallTex = ctex(32, 32, (g) => {
  g.fillStyle = '#eee2c6'; g.fillRect(0, 0, 32, 32);
  for (let i = 0; i < 40; i++) { g.fillStyle = pick(['#e6d8ba', '#f4ead2']); g.fillRect(R(0, 32) | 0, R(0, 32) | 0, 1, 1); }
  g.fillStyle = '#5a3822';
  g.fillRect(0, 0, 32, 3); g.fillRect(0, 29, 32, 3); g.fillRect(0, 0, 3, 32); g.fillRect(29, 0, 3, 32); g.fillRect(0, 14, 32, 3);
  for (let i = 0; i < 12; i++) { g.fillRect(3 + i, 15 - i, 2, 2); g.fillRect(27 - i, 15 - i, 2, 2); }
}, [2, 1]);
const roofTex = ctex(16, 16, (g) => {
  g.fillStyle = '#b8683b'; g.fillRect(0, 0, 16, 16);
  for (let i = 0; i < 30; i++) { g.fillStyle = pick(['#c4754a', '#a95d33']); g.fillRect(R(0, 16) | 0, R(0, 16) | 0, 1, 1); }
  g.fillStyle = '#8a4526';
  for (let y = 3; y < 16; y += 4) g.fillRect(0, y, 16, 1);
  for (let y = 0; y < 16; y += 4) for (let x = (y / 4) % 2 ? 2 : 6; x < 16; x += 8) g.fillRect(x, y, 1, 3);
}, [6, 4]);
const stone = lam('#8d8e96'), wood = lam('#5a3822'), darkWood = lam('#3f2717');
{
  const found = box(W + 0.3, 0.35, D + 0.3, stone); found.position.y = 0.175; house.add(found);
  const walls = box(W, wallTop - 0.35, D, new THREE.MeshLambertMaterial({ map: wallTex })); walls.position.y = 0.35 + (wallTop - 0.35) / 2; house.add(walls);
  const run = D / 2 + 0.45, rise = 2.1, ang = Math.atan2(rise, run), slope = Math.hypot(run, rise);
  const roofMat = new THREE.MeshLambertMaterial({ map: roofTex });
  for (const s of [1, -1]) { const slab = box(W + 0.8, 0.16, slope, roofMat); slab.position.set(0, wallTop + 1.8 - rise / 2, s * run / 2); slab.rotation.x = s * ang; house.add(slab); }
  const ridge = box(W + 0.9, 0.18, 0.25, darkWood); ridge.position.y = wallTop + 1.85; house.add(ridge);
  const gShape = new THREE.Shape(); gShape.moveTo(-D / 2, 0); gShape.lineTo(D / 2, 0); gShape.lineTo(0, 1.75); gShape.closePath();
  for (const s of [1, -1]) {
    const gable = new THREE.Mesh(new THREE.ShapeGeometry(gShape), lam('#e9dcc0', { side: THREE.DoubleSide }));
    gable.rotation.y = Math.PI / 2; gable.position.set(s * W / 2, wallTop, 0); house.add(gable);
  }
  const chim = box(0.55, 1.6, 0.55, lam('#9a9aa2')); chim.position.set(1.4, wallTop + 1.6, -0.7); house.add(chim);
  const door = box(0.95, 1.65, 0.1, darkWood); door.position.set(0, 1.17, D / 2 + 0.02); house.add(door);
  const glass = lam('#a9d0e0');
  const addWin = (x, z, ry) => { for (const [w, h, d, m] of [[0.8, 0.8, 0.08, wood], [0.6, 0.6, 0.1, glass], [0.06, 0.6, 0.12, wood]]) { const b = box(w, h, d, m); b.position.set(x, 1.75, z); b.rotation.y = ry; house.add(b); } };
  addWin(-1.6, D / 2 + 0.02, 0); addWin(1.6, D / 2 + 0.02, 0); addWin(W / 2 + 0.02, -0.9, Math.PI / 2); addWin(W / 2 + 0.02, 0.9, Math.PI / 2);
  blockers.push({ x0: -W / 2 - 0.2, x1: W / 2 + 0.2, z0: -D / 2 - 0.2, z1: D / 2 + 0.2, h: 5 });
  const barrel = (x, z) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.75, 10), lam('#8a5a32')); b.position.set(x, 0.375, z); scene.add(b);
    colliders.push({ x, z, r: 0.35, h: 0.8 }); addDeb(b, 0.36, 0.8, '#8a5a32');
  };
  barrel(-2.0, 2.6); barrel(-2.65, 2.45); barrel(2.9, -1.2);
}

// ================= ladang gandum + pagar, kolam =================
const wheatN = 2400;
const wheat = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.8, 0.05).translate(0, 0.4, 0), new THREE.MeshLambertMaterial(), wheatN);
const wheatBase = [], dummy = new THREE.Object3D(), col = new THREE.Color();
for (let i = 0; i < wheatN; i++) {
  wheatBase.push({ x: R(F.x0 + 0.3, F.x1 - 0.3), z: R(F.z0 + 0.3, F.z1 - 0.3), s: R(0.7, 1.25), f: 0, dx: 0, dz: 0 });
  wheat.setColorAt(i, col.set(pick(['#e3c25c', '#d4ac44', '#efd373', '#c99b3a'])));
  const w = wheatBase[i]; dummy.position.set(w.x, 0, w.z); dummy.scale.set(1, w.s, 1); dummy.updateMatrix(); wheat.setMatrixAt(i, dummy.matrix);
}
dummy.scale.set(1, 1, 1);
scene.add(wheat);
const soil = new THREE.Mesh(new THREE.PlaneGeometry(F.x1 - F.x0, F.z1 - F.z0), lam('#7b5a35'));
soil.rotation.x = -Math.PI / 2; soil.position.set((F.x0 + F.x1) / 2, 0.01, (F.z0 + F.z1) / 2); scene.add(soil);
const fenceLine = (x0, z0, x1, z1) => {
  const len = Math.hypot(x1 - x0, z1 - z0), n = Math.round(len / 1.2), a = Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i <= n; i++) { const p = box(0.12, 0.8, 0.12, wood); p.position.set(x0 + (x1 - x0) * i / n, 0.4, z0 + (z1 - z0) * i / n); scene.add(p); addDeb(p, 0.3, 0.35, '#8a5a32'); }
  for (let i = 0; i < n; i++) for (const y of [0.35, 0.65]) { // palang dipotong per ruas agar bisa patah satu-satu
    const r = box(len / n, 0.07, 0.06, wood); r.position.set(x0 + (x1 - x0) * (i + 0.5) / n, y, z0 + (z1 - z0) * (i + 0.5) / n); r.rotation.y = -a; scene.add(r); addDeb(r, 0.45, 0.25, '#8a5a32');
  }
};
fenceLine(F.x0 - 0.2, F.z0 - 0.2, F.x1 + 0.2, F.z0 - 0.2); fenceLine(F.x1 + 0.2, F.z0 - 0.2, F.x1 + 0.2, F.z1 + 0.2);
fenceLine(F.x0 - 0.2, F.z1 + 0.2, F.x1 + 0.2, F.z1 + 0.2); fenceLine(F.x0 - 0.2, F.z0 - 0.2, F.x0 - 0.2, F.z1 + 0.2);
{
  const sand = new THREE.Mesh(new THREE.CircleGeometry(P.r + 0.45, 18), lam('#cdbb8a')); sand.rotation.x = -Math.PI / 2; sand.position.set(P.x, 0.015, P.z); scene.add(sand);
  const water = new THREE.Mesh(new THREE.CircleGeometry(P.r, 18), lam('#4d8fb4')); water.rotation.x = -Math.PI / 2; water.position.set(P.x, 0.03, P.z); water.receiveShadow = true; scene.add(water);
  colliders.push({ x: P.x, z: P.z, r: P.r - 0.6, h: 0.5 });
}

// ================= alam =================
const nearStuff = (x, z, m) => trackW(x, z).w > 0.02 || flat(x, z) < 0.98 ||
  colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + m) || Math.abs(x) > 60 || Math.abs(z) > 60;
const pineMats = [lam('#2f6b3a'), lam('#3a7d43'), lam('#285e33')], trunkMat = lam('#5b3b24');
const cones = [new THREE.ConeGeometry(1.3, 1.5, 7), new THREE.ConeGeometry(1.0, 1.3, 7), new THREE.ConeGeometry(0.65, 1.1, 7)];
const trunkGeo = new THREE.CylinderGeometry(0.16, 0.22, 0.9, 6);
let trees = 0;
for (let tries = 0; tries < 3000 && trees < 170; tries++) {
  const x = R(-60, 60), z = R(-60, 60);
  if (nearStuff(x, z, 1.8)) continue;
  const s = R(0.8, 1.4), g = new THREE.Group(); g.position.set(x, heightAt(x, z) - 0.1, z); g.scale.setScalar(s); g.rotation.y = R(0, 6);
  const tr = new THREE.Mesh(trunkGeo, trunkMat); tr.position.y = 0.45; g.add(tr);
  const m = pick(pineMats); cones.forEach((c, i) => { const k = new THREE.Mesh(c, m); k.position.y = 1.35 + i * 0.85; g.add(k); });
  scene.add(g); colliders.push({ x, z, r: 0.7 * s, h: 9 }); trees++;
  treesA.push({ g, x, z, r: 0.55 * s, s, st: 0, ang: 0, av: 0, axis: new THREE.Vector3(), q0: g.quaternion.clone() });
}
const bushGeo = new THREE.IcosahedronGeometry(0.55, 0), bushMat = [lam('#3f8a3c'), lam('#4c9a44')];
const rockGeo = new THREE.DodecahedronGeometry(0.35, 0), rockMat = lam('#a3a3ae');
for (let i = 0; i < 140; i++) {
  const x = R(-58, 58), z = R(-58, 58); if (nearStuff(x, z, 0.8)) continue;
  const rock = i % 2 === 0, s = rock ? R(0.6, 1.4) : R(0.7, 1.4);
  const m = new THREE.Mesh(rock ? rockGeo : bushGeo, rock ? rockMat : pick(bushMat));
  m.scale.set(s, s * (rock ? 0.6 : 0.8), s); m.position.set(x, heightAt(x, z) + (rock ? 0.08 : 0.3 * s), z); m.rotation.y = R(0, 6);
  scene.add(m); colliders.push({ x, z, r: 0.5 * s, h: rock ? 0.35 : 0.9 });
  addDeb(m, (rock ? 0.3 : 0.45) * s, rock ? 0.9 * s : 0.4 * s, rock ? '#a3a3ae' : '#4c9a44');
}
const tuftN = 1800, tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.06, 0.28, 3), lam('#4f8a35'), tuftN);
for (let i = 0; i < tuftN; i++) {
  let x, z; do { x = R(-60, 60); z = R(-60, 60); } while (trackW(x, z).w > 0.3 || (x > F.x0 && x < F.x1 && z > F.z0 && z < F.z1) || Math.hypot(x - P.x, z - P.z) < P.r + 0.5);
  dummy.position.set(x, heightAt(x, z) + 0.1, z); dummy.rotation.set(R(-0.3, 0.3), 0, R(-0.3, 0.3)); dummy.updateMatrix(); tufts.setMatrixAt(i, dummy.matrix);
}
scene.add(tufts);
const flowerN = 500, flowers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), new THREE.MeshLambertMaterial(), flowerN);
for (let i = 0; i < flowerN; i++) {
  let x, z; do { x = R(-60, 60); z = R(-60, 60); } while (trackW(x, z).w > 0.3);
  dummy.position.set(x, heightAt(x, z) + 0.1, z); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); flowers.setMatrixAt(i, dummy.matrix);
  flowers.setColorAt(i, col.set(pick(['#f4f1e8', '#f2a5c0', '#f7d64a', '#c9a7f0'])));
}
scene.add(flowers);
// tiang bendera di samping tiap ramp
for (const r0 of RAMPS) {
  const a = r0 - 0.08, tr = TR(a);
  for (const side of [-1, 1]) {
    const rr = tr + side * 4.2, x = rr * Math.cos(a), z = rr * Math.sin(a), y = heightAt(x, z);
    const pg = new THREE.Group(); pg.position.set(x, y + 0.7, z); scene.add(pg);
    pg.add(box(0.12, 1.4, 0.12, lam('#f2f2ee')));
    const flag = box(0.04, 0.35, 0.5, lam('#e0412f')); flag.position.set(0, 0.55, 0.25); pg.add(flag);
    addDeb(pg, 0.35, 0.3, '#f2f2ee');
  }
}

// ================= mobil offroad =================
const C = {
  paint: lam('#b8bdc3'), paintD: lam('#b9501f'), stripe: lam('#f3ead2'), black: lam('#26282c'), trim: lam('#3c4046'),
  glass: lam('#1f262d'), chrome: lam('#c9ccd1'), tire: lam('#1d1e20'), rim: lam('#d2d5d9'), jerry: lam('#4f6b3a'), bag: lam('#a48a5f'),
  head: new THREE.MeshBasicMaterial({ color: '#fff4b8' }), tail: new THREE.MeshBasicMaterial({ color: '#e0302b' }), amber: new THREE.MeshBasicMaterial({ color: '#ffb23a' }),
};
const car = new THREE.Group(); scene.add(car); car.rotation.order = 'YXZ';
const body = new THREE.Group(); car.add(body);
const bp = (w, h, d, m, x, y, z, rx = 0) => { const b = box(w, h, d, m); b.position.set(x, y, z); b.rotation.x = rx; body.add(b); return b; };
// --- truk baja bersudut: profil samping diekstrusi selebar bodi ---
// profil (z = depan/belakang, y = tinggi): hidung → puncak atap → bak belakang
const NOSE = [2.12, 1.0], PEAK = [0.05, 1.95], TAIL = [-2.12, 1.22];
const roofY = z => z >= PEAK[0] ? PEAK[1] + (NOSE[1] - PEAK[1]) * (z - PEAK[0]) / (NOSE[0] - PEAK[0]) : PEAK[1] + (TAIL[1] - PEAK[1]) * (z - PEAK[0]) / (TAIL[0] - PEAK[0]);
const BW = 1.86;
const prof = new THREE.Shape();
prof.moveTo(2.02, 0.62); prof.lineTo(NOSE[0], 0.8); prof.lineTo(...NOSE); prof.lineTo(...PEAK); prof.lineTo(...TAIL); prof.lineTo(-2.12, 0.62); prof.closePath();
const shellGeo = new THREE.ExtrudeGeometry(prof, { depth: BW, bevelEnabled: false });
shellGeo.translate(0, 0, -BW / 2); shellGeo.rotateY(-Math.PI / 2);
const steel = lam('#b8bdc3'), steelD = lam('#9aa0a7'), glassDS = lam('#1f262d', { side: THREE.DoubleSide });
const shell = new THREE.Mesh(shellGeo, steel); body.add(shell);
const slab = (z0, z1, w, m, off = 0.012, th = 0.03) => { // pelat tipis yang menempel di garis atap
  const y0 = roofY(z0), y1 = roofY(z1), len = Math.hypot(z1 - z0, y1 - y0);
  const [zf, yf, zb, yb] = z0 > z1 ? [z0, y0, z1, y1] : [z1, y1, z0, y0];
  const b = box(w, th, len, m); b.position.set(0, (y0 + y1) / 2 + off, (z0 + z1) / 2); b.rotation.x = Math.atan2(yb - yf, zf - zb); body.add(b); return b;
};
slab(1.3, 0.12, 1.7, C.glass);                           // kaca depan (miring)
slab(-0.05, -0.85, 1.6, C.glass);                        // kaca belakang
slab(-0.95, -2.05, 1.7, steelD, 0.01, 0.02);             // penutup bak
for (const s of [1, -1]) {                               // kaca samping
  const w = new THREE.Shape(); w.moveTo(1.22, 1.3); w.lineTo(1.22, roofY(1.22) - 0.07); w.lineTo(PEAK[0], PEAK[1] - 0.08); w.lineTo(-0.85, roofY(-0.85) - 0.07); w.lineTo(-0.85, 1.3); w.closePath();
  const wm = new THREE.Mesh(new THREE.ShapeGeometry(w), glassDS); wm.rotation.y = -Math.PI / 2;
  wm.position.x = s * (BW / 2 + 0.006); body.add(wm);
  bp(0.02, 0.62, 0.025, steelD, s * (BW / 2 + 0.008), 0.98, 0.15);   // garis pintu
  bp(0.02, 0.62, 0.025, steelD, s * (BW / 2 + 0.008), 0.98, -0.85);
  bp(0.02, 0.025, 2.6, steelD, s * (BW / 2 + 0.008), 1.28, 0.2);     // garis pinggang
  for (const z of [1.3, -1.3]) {                         // lengkung roda bersudut (cladding hitam)
    bp(0.12, 0.16, 1.3, C.black, s * (BW / 2 + 0.03), 1.0, z);
    bp(0.12, 0.3, 0.16, C.black, s * (BW / 2 + 0.03), 0.84, z + 0.62);
    bp(0.12, 0.3, 0.16, C.black, s * (BW / 2 + 0.03), 0.84, z - 0.62);
  }
}
bp(BW + 0.06, 0.16, 4.15, C.trim, 0, 0.66, 0);           // list bawah gelap
bp(BW + 0.02, 0.04, 0.04, C.head, 0, 0.99, NOSE[0] + 0.01); // lampu strip depan
bp(BW + 0.02, 0.06, 0.04, C.tail, 0, 1.18, TAIL[0] - 0.01); // lampu strip belakang
bp(1.3, 0.18, 0.05, C.trim, 0, 0.72, 2.1);               // bumper depan
bp(BW, 0.14, 0.05, C.trim, 0, 0.72, -2.13);              // bumper belakang
bp(1.2, 0.08, 0.6, C.trim, 0, 0.55, 1.6);                // skid plate
// roda dengan tapak bergerigi
const WR = 0.48, WHEELS = [[1.0, 1.3], [-1.0, 1.3], [1.0, -1.3], [-1.0, -1.3]];
const wheels = WHEELS.map(([x, z], i) => {
  const piv = new THREE.Group(); piv.position.set(x, WR, z); car.add(piv);
  const spin = new THREE.Group(); piv.add(spin);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(WR - 0.04, WR - 0.04, 0.38, 14), C.tire); t.rotation.z = Math.PI / 2; spin.add(t);
  for (let k = 0; k < 14; k++) {
    const a = k / 14 * Math.PI * 2, kb = box(0.4, 0.09, 0.13, C.tire);
    kb.position.set(0, Math.cos(a) * (WR - 0.03), Math.sin(a) * (WR - 0.03)); kb.rotation.x = -a; spin.add(kb);
  }
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 6), C.rim); rim.rotation.z = Math.PI / 2; spin.add(rim);
  spin.add(box(0.42, 0.08, 0.08, C.trim));
  return { piv, spin, x, z, front: i < 2, off: 0 };
});

// partikel debu & bekas ban
const DUSTN = 260;
const dust = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#ffffff'), DUSTN);
for (let i = 0; i < DUSTN; i++) dust.setColorAt(i, col.set('#d8c49a'));
const dp = Array.from({ length: DUSTN }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 1, max: 1, s: 0.3 }));
let dustI = 0;
dust.frustumCulled = false; scene.add(dust);
function puff(x, y, z, spread, n, up = 1, color = '#d8c49a') {
  for (let i = 0; i < n; i++) {
    const p = dp[dustI = (dustI + 1) % DUSTN];
    dust.setColorAt(dustI, col.set(color)); dust.instanceColor.needsUpdate = true;
    Object.assign(p, { x: x + R(-0.2, 0.2), y: y + 0.1, z: z + R(-0.2, 0.2), vx: R(-spread, spread), vy: R(0.5, 1.6) * up, vz: R(-spread, spread), life: 0, max: R(0.5, 1.1), s: R(0.18, 0.4) });
  }
}
const SKIDN = 900;
const skid = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.3, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#4a3420', transparent: true, opacity: 0.35, depthWrite: false }), SKIDN);
skid.frustumCulled = false; scene.add(skid);
dummy.scale.set(0, 0, 0); dummy.updateMatrix();
for (let i = 0; i < SKIDN; i++) skid.setMatrixAt(i, dummy.matrix);
dummy.scale.set(1, 1, 1);
let skidI = 0;
function skidMark(x, z, hd) {
  dummy.position.set(x, heightAt(x, z) + 0.05, z); dummy.rotation.set(0, hd, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
  skid.setMatrixAt(skidI = (skidI + 1) % SKIDN, dummy.matrix); skid.instanceMatrix.needsUpdate = true;
}

scene.traverse(o => { if (o.isMesh && o !== ground && o !== skid && o !== dust) { o.castShadow = true; o.receiveShadow = true; } });
tufts.castShadow = flowers.castShadow = soil.castShadow = false;

// ================= status fisika mobil =================
const S = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, hd: 0, yawRate: 0, steer: 0, grounded: true, air: 0, prevG: 0,
  pitch: 0, roll: 0, susp: 0, suspV: 0, bodyP: 0, bodyR: 0, lastVf: 0, skidX: [0, 0], skidZ: [0, 0], wheelRot: 0, shake: 0 };
function resetCar(th) {
  if (th === undefined) th = Math.atan2(S.z, S.x);
  const r = TR(th); S.x = r * Math.cos(th); S.z = r * Math.sin(th);
  S.hd = Math.atan2(-Math.sin(th), Math.cos(th)); // searah sudut bertambah
  S.vx = S.vz = S.vy = S.yawRate = 0; S.y = heightAt(S.x, S.z); S.prevG = S.y; S.grounded = true;
}
resetCar(-0.6);
window.__car = S; window.__dbg = () => ({ fallen: treesA.filter(t => t.st).length, flying: debs.filter(o => o.fly).length, moved: debs.filter(o => o.cd !== 0 || o.fly).length, wheat: wheatBase.filter(w => w.f).length });

// ================= input =================
const isTouch = matchMedia('(pointer: coarse)').matches;
const K = { gas: 0, brake: 0, left: 0, right: 0, hb: 0, joy: 0 };
let autoGas = isTouch;
const KEYMAP = { arrowup: 'gas', w: 'gas', arrowdown: 'brake', s: 'brake', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', ' ': 'hb' };
window.__keys = K;
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input')) return;
  const k = e.key.toLowerCase();
  if (KEYMAP[k]) { K[KEYMAP[k]] = 1; e.preventDefault(); }
  if (k === 'q') rotate(-1); if (k === 'e') rotate(1); if (k === 'r') resetCar();
});
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (KEYMAP[k]) K[KEYMAP[k]] = 0; });
addEventListener('blur', () => { for (const k in K) K[k] = 0; });
document.querySelectorAll('[data-k]').forEach(b => {
  const on = e => { e.preventDefault(); K[b.dataset.k] = 1; b.setAttribute('aria-pressed', 'true'); };
  const off = () => { K[b.dataset.k] = 0; b.setAttribute('aria-pressed', 'false'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
});

// joystick mengambang: sentuh di mana saja di separuh kiri layar
const joy = document.getElementById('joy'), jBase = document.getElementById('jbase'), jKnob = document.getElementById('jknob');
let jId = null, jx = 0, jy = 0;
const JR = 55;
let triedLandscape = false;
async function goLandscape() {
  if (triedLandscape) return; triedLandscape = true;
  try { await document.documentElement.requestFullscreen?.(); await screen.orientation?.lock?.('landscape'); } catch (e) { /* tidak didukung: pakai petunjuk putar HP */ }
}
joy.addEventListener('pointerdown', e => {
  e.preventDefault(); goLandscape(); document.querySelector('.jhint')?.remove();
  jId = e.pointerId; jx = e.clientX; jy = e.clientY; try { joy.setPointerCapture(e.pointerId); } catch (_) {}
  jBase.style.transform = `translate(${jx - JR}px, ${jy - JR}px)`; jBase.hidden = false; jKnob.style.transform = 'translate(0,0)';
});
joy.addEventListener('pointermove', e => {
  if (e.pointerId !== jId) return;
  let dx = e.clientX - jx, dy = e.clientY - jy; const d = Math.hypot(dx, dy);
  if (d > JR) { dx *= JR / d; dy *= JR / d; }
  jKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  K.joy = clamp(dx / (JR * 0.8), -1, 1);
  K.brake = dy > JR * 0.6 ? 1 : 0;          // tarik ke bawah = rem / mundur
});
const jEnd = e => { if (e.pointerId !== jId) return; jId = null; K.joy = 0; K.brake = 0; jBase.hidden = true; };
joy.addEventListener('pointerup', jEnd); joy.addEventListener('pointercancel', jEnd);
document.getElementById('playanyway').onclick = () => document.body.classList.add('portrait-ok');

canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1 : -1); }, { passive: false });
function rotate(d) { yawTarget += d * Math.PI / 2; }
function zoom(d) { viewH = clamp(viewH + d * 2.5, 8, 44); resize(); }
document.getElementById('rl').onclick = () => rotate(-1);
document.getElementById('rr').onclick = () => rotate(1);
document.getElementById('zi').onclick = () => zoom(-1);
document.getElementById('zo').onclick = () => zoom(1);
document.getElementById('rs').onclick = () => resetCar();

// tombol layar penuh
const fsBtn = document.getElementById('fs'), toast = document.getElementById('toast');
let toastT = 0;
const say = msg => { toast.textContent = msg; toast.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => toast.hidden = true, 4000); };
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
fsBtn.onclick = async () => {
  try {
    if (fsEl()) { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) throw new Error('unsupported');
    await req.call(el, { navigationUI: 'hide' });
    try { await screen.orientation?.lock?.('landscape'); } catch (_) { /* boleh gagal */ }
  } catch (e) {
    say('Layar penuh ditolak oleh browser di sini. Coba buka artifact ini di tab sendiri, atau di iPhone pakai "Tambah ke Layar Utama".');
  }
};
const fsSync = () => { const on = !!fsEl(); fsBtn.textContent = on ? '✕' : '⛶'; fsBtn.setAttribute('aria-label', on ? 'Keluar layar penuh' : 'Layar penuh'); };
document.addEventListener('fullscreenchange', fsSync); document.addEventListener('webkitfullscreenchange', fsSync);

// panel pengaturan (tombol gir)
const gear = document.getElementById('gear'), panel = document.getElementById('settings');
const setOpen = o => { panel.hidden = !o; gear.setAttribute('aria-expanded', o); };
gear.onclick = () => setOpen(panel.hidden);
document.getElementById('closeset').onclick = () => setOpen(false);
addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
const agIn = document.getElementById('autogas');
agIn.checked = autoGas; agIn.onchange = () => { autoGas = agIn.checked; };

let MODE = 'pixel';
const pixIn = document.getElementById('pixsize'), pixOut = document.getElementById('pixval');
pixIn.oninput = () => { PIX = +pixIn.value; pixOut.textContent = PIX + '×'; if (MODE === 'pixel') resize(); };
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
  MODE = b.dataset.mode;
  document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b));
  pixIn.disabled = MODE !== 'pixel';
  resize();
});

// ================= ukuran & kamera =================
let rtH = 1, rtW = 1, dpr = 1;
const CW = 6, CH = 10;             // ukuran sel ASCII (px CSS)
let cols = 1, rows = 1;
const rt = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: THREE.HalfFloatType });
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  dpr = Math.min(devicePixelRatio, 2);
  cols = Math.ceil(w / CW); rows = Math.ceil(h / CH);
  rt.setSize(cols, rows); post.uniforms.grid.value.set(cols, rows);
  const px = MODE === 'pixel' ? PIX : 1;
  if (px === 1) { renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); rtW = w * dpr; rtH = h * dpr; }
  else { renderer.setPixelRatio(1); renderer.setSize(Math.ceil(w / px), Math.ceil(h / px), false); rtW = Math.ceil(w / px); rtH = Math.ceil(h / px); }
  if (MODE === 'ascii') { rtW = cols; rtH = rows; }
  const a = w / h; cam.top = viewH / 2; cam.bottom = -viewH / 2; cam.left = -viewH * a / 2; cam.right = viewH * a / 2; cam.updateProjectionMatrix();
}

const camT = new THREE.Vector3(S.x, S.y, S.z), tgt = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), dir = new THREE.Vector3();
function placeCamera(dt) {
  camT.x = damp(camT.x, S.x + S.vx * 0.3, 4, dt); camT.z = damp(camT.z, S.z + S.vz * 0.3, 4, dt); camT.y = damp(camT.y, S.y, 3, dt);
  tgt.copy(camT);
  if (S.shake > 0) { tgt.x += R(-1, 1) * S.shake * 0.15; tgt.z += R(-1, 1) * S.shake * 0.15; }
  dir.set(Math.sin(yaw) * Math.cos(PITCH), Math.sin(PITCH), Math.cos(yaw) * Math.cos(PITCH));
  cam.position.copy(tgt).addScaledVector(dir, 80); cam.lookAt(tgt); cam.updateMatrixWorld();
  if (MODE !== 'smooth' && !(MODE === 'pixel' && PIX < 1.5)) { // kunci ke grid piksel agar tidak berkilau
    const py = viewH / rtH, pxx = (cam.right - cam.left) / rtW;
    right.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
    const a = tgt.dot(right), b = tgt.dot(up);
    cam.position.addScaledVector(right, Math.round(a / pxx) * pxx - a).addScaledVector(up, Math.round(b / py) * py - b);
    cam.updateMatrixWorld();
  }
  sun.position.set(tgt.x - 12, tgt.y + 22, tgt.z + 7); sun.target.position.copy(tgt);
}

// ================= ASCII terang di GPU =================
// 1) scene dirender ke tekstur kecil (1 piksel = 1 sel)
// 2) semua huruf digambar SEKALI ke atlas
// 3) shader memilih huruf + warna untuk setiap sel, serentak di GPU
const SETS = [" ,.'\";:|", " .-~~==≈", " ..'!|/l", " .-=++#%", " .:-+*#@"]; // rumput, air, gandum, genteng, netral
const GW = 24, GH = 40;
const atlasCv = document.createElement('canvas'); atlasCv.width = GW * 8; atlasCv.height = GH * SETS.length;
const atlas = new THREE.CanvasTexture(atlasCv);
atlas.minFilter = atlas.magFilter = THREE.LinearFilter; atlas.generateMipmaps = false;
function drawAtlas() {
  const g = atlasCv.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, atlasCv.width, atlasCv.height);
  g.fillStyle = '#fff'; g.font = `700 ${GH * 0.8}px "JetBrains Mono", ui-monospace, monospace`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  SETS.forEach((s, r) => [...s].forEach((ch, c) => g.fillText(ch, c * GW + GW / 2, r * GH + GH / 2)));
  atlas.needsUpdate = true;
}
drawAtlas();
document.fonts?.load('600 20px "JetBrains Mono"').then(drawAtlas).catch(() => {});
const post = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: rt.texture }, tAtlas: { value: atlas }, grid: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    uniform sampler2D tScene, tAtlas; uniform vec2 grid; varying vec2 vUv;
    vec3 hsl(vec3 c){
      float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), l = (mx + mn) * 0.5, d = mx - mn;
      if (d < 1e-4) return vec3(0.0, 0.0, l);
      float s = d / (1.0 - abs(2.0 * l - 1.0)), h;
      if (mx == c.r) h = mod((c.g - c.b) / d, 6.0); else if (mx == c.g) h = (c.b - c.r) / d + 2.0; else h = (c.r - c.g) / d + 4.0;
      return vec3(mod(h * 60.0 + 360.0, 360.0), s, l);
    }
    void main(){
      vec2 g = vUv * grid, cell = floor(g), lc = fract(g);
      vec3 c = pow(clamp(texture2D(tScene, (cell + 0.5) / grid).rgb, 0.0, 1.0), vec3(1.0 / 2.2));
      vec3 q = hsl(c);
      float set = q.y < 0.18 ? 4.0 : (q.x >= 180.0 && q.x < 260.0) ? 1.0 : (q.x >= 75.0 && q.x < 180.0) ? 0.0
                : (q.x >= 38.0 && q.x < 75.0) ? ((q.y > 0.45 && q.z > 0.45) ? 2.0 : 0.0) : 3.0;
      float lvl = min(7.0, floor(clamp((0.78 - q.z) / 0.62, 0.0, 1.0) * 8.0));
      float a = texture2D(tAtlas, vec2((lvl + lc.x) / 8.0, 1.0 - (set + 1.0 - lc.y) / ${SETS.length.toFixed(1)})).r;
      vec3 bg = c * 0.72 + vec3(0.25, 0.24, 0.22), fg = c * 0.3;
      gl_FragColor = vec4(mix(bg, fg, a), 1.0);
    }`,
  depthTest: false, depthWrite: false,
});
const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const camRO = new ResizeObserver(resize); camRO.observe(canvas);
function renderFrame() {
  if (MODE === 'ascii') {
    renderer.setRenderTarget(rt); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.render(postScene, postCam);
  } else { renderer.setRenderTarget(null); renderer.render(scene, cam); }
}

// ================= fisika =================
const wpos = (lx, lz) => { const c = Math.cos(S.hd), s = Math.sin(S.hd); return [S.x + lx * c + lz * s, S.z - lx * s + lz * c]; };
const tmpQ = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
function collide() {
  const RAD = 1.3, sp = Math.hypot(S.vx, S.vz);
  const hit = (nx, nz, pen) => { // dorong keluar, buang komponen menabrak, sisanya tetap meluncur
    S.x += nx * pen; S.z += nz * pen;
    const vn = S.vx * nx + S.vz * nz;
    if (vn < 0) { S.vx -= 1.25 * vn * nx; S.vz -= 1.25 * vn * nz; if (vn < -5) { S.shake = Math.min(1, -vn / 14); S.suspV -= 1.2; } }
  };
  // pohon: tumbang kalau ditabrak cukup cepat
  for (const t of treesA) {
    if (t.st) continue;
    const dx = S.x - t.x, dz = S.z - t.z, d = Math.hypot(dx, dz), m = t.r + RAD;
    if (d >= m || d < 1e-4) continue;
    if (sp > 4.5) {
      t.st = 1; t.av = 0.5 + sp * 0.07;
      t.axis.set(S.vz, 0, -S.vx).normalize();   // jatuh searah laju mobil
      S.vx *= 0.82; S.vz *= 0.82; S.shake = Math.max(S.shake, 0.45); S.suspV -= 1;
      const y = heightAt(t.x, t.z);
      puff(t.x, y + 2.2 * t.s, t.z, 2.5, 14, 0.6, '#3f8a3c'); puff(t.x, y + 2.8 * t.s, t.z, 2.5, 8, 0.6, '#5aa04a'); puff(t.x, y, t.z, 1.2, 4, 1, '#5b3b24');
    } else hit(dx / d, dz / d, m - d);
  }
  // batu, semak, tong, pagar: terlempar
  for (const o of debs) {
    if (o.cd > 0) continue;
    const p = o.o.position, dx = p.x - S.x, dz = p.z - S.z, d = Math.hypot(dx, dz);
    if (d > o.r + RAD || p.y - S.y > 1.6) continue;
    const nx = d > 1e-4 ? dx / d : Math.sin(S.hd), nz = d > 1e-4 ? dz / d : Math.cos(S.hd), k = 1 / (0.6 + o.m);
    o.vx = S.vx * R(0.8, 1.25) * k + nx * R(2, 4); o.vz = S.vz * R(0.8, 1.25) * k + nz * R(2, 4);
    o.vy = R(2, 3.5) + sp * R(0.12, 0.3) * k;
    o.w.set(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar((4 + sp * 0.6) * k);
    o.fly = true; o.cd = 0.35;
    const slow = 1 - Math.min(0.12, 0.05 * o.m);  // mobil cuma sedikit melambat
    S.vx *= slow; S.vz *= slow; S.suspV -= 0.4 * o.m;
    if (o.m > 0.6) S.shake = Math.max(S.shake, 0.15);
    puff(p.x, p.y, p.z, 1.5, 3, 1, o.c);
  }
  for (const b of blockers) {
    const qx = clamp(S.x, b.x0, b.x1), qz = clamp(S.z, b.z0, b.z1), dx = S.x - qx, dz = S.z - qz, d = Math.hypot(dx, dz);
    if (d < RAD && S.y < b.h) { if (d > 1e-4) hit(dx / d, dz / d, RAD - d); else hit(0, 1, RAD); }
  }
  const lim = 60;
  if (Math.abs(S.x) > lim) { S.x = Math.sign(S.x) * lim; S.vx *= -0.4; }
  if (Math.abs(S.z) > lim) { S.z = Math.sign(S.z) * lim; S.vz *= -0.4; }
}
// gerak benda dinamis
function updateWorld(dt, t) {
  for (const o of debs) {
    if (o.cd > 0) o.cd -= dt;
    if (!o.fly) continue;
    const p = o.o.position;
    o.vy -= 24 * dt; p.x += o.vx * dt; p.y += o.vy * dt; p.z += o.vz * dt;
    const wl = o.w.length();
    if (wl > 1e-3) { tmpQ.setFromAxisAngle(o.w.clone().divideScalar(wl), wl * dt); o.o.quaternion.premultiply(tmpQ); }
    const g = heightAt(p.x, p.z) + o.r * 0.6;
    if (p.y < g) {
      p.y = g;
      if (o.vy < -2.5) { o.vy *= -0.35; puff(p.x, g - o.r * 0.6, p.z, 0.8, 2); }
      else o.vy = 0;
      o.vx *= 0.62; o.vz *= 0.62; o.w.multiplyScalar(0.6);
      if (Math.hypot(o.vx, o.vz) < 0.4 && Math.abs(o.vy) < 0.5) { o.fly = false; o.w.set(0, 0, 0); }
    }
    if (Math.hypot(p.x - P.x, p.z - P.z) < P.r && p.y < 0.4 && o.vy < -1) puff(p.x, 0.05, p.z, 1.4, 5, 1.3, '#d3ecf6');
  }
  for (const tr of treesA) {
    if (tr.st !== 1) continue;
    tr.av += 3.2 / tr.s * Math.sin(tr.ang + 0.08) * dt;   // makin miring makin cepat jatuh
    tr.ang += tr.av * dt;
    if (tr.ang >= 1.5) {
      tr.ang = 1.5;
      if (tr.av > 0.8) { tr.av *= -0.22; const y = heightAt(tr.x, tr.z); const dx = -tr.axis.z, dz = tr.axis.x;
        for (const k of [1.5, 2.5, 3.5]) puff(tr.x + dx * k * tr.s, y, tr.z + dz * k * tr.s, 1.6, 4, 0.8); puff(tr.x + dx * 3 * tr.s, y + 0.5, tr.z + dz * 3 * tr.s, 2, 6, 0.6, '#3f8a3c'); S.shake = Math.max(S.shake, 0.12); }
      else { tr.av = 0; tr.st = 2; }
    }
    tr.g.quaternion.copy(tr.q0).premultiply(tmpQ.setFromAxisAngle(tr.axis, tr.ang));
  }
}
function physics(dt) {
  const sh = Math.sin(S.hd), chd = Math.cos(S.hd);
  let vf = S.vx * sh + S.vz * chd, vl = S.vx * chd - S.vz * sh;
  const dirt = trackW(S.x, S.z).w > 0.5, inPond = Math.hypot(S.x - P.x, S.z - P.z) < P.r;
  S.steer = damp(S.steer, clamp(K.left - K.right - K.joy, -1, 1), 10, dt);
  const gas = K.gas || (autoGas && !K.brake);
  if (S.grounded) {
    if (gas) vf += (vf < -0.5 ? 26 : 14 * (1 - clamp(vf / 26, 0, 1) * 0.6)) * dt;
    if (K.brake) vf -= (vf > 0.5 ? 26 : 9) * dt;
    if (!gas && !K.brake) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 2.5 * dt);
    vf -= vf * (inPond ? 1.6 : dirt ? 0.32 : 0.45) * dt;
    if (K.hb) vf -= vf * 0.9 * dt;
    vf = clamp(vf, -9, 26);
    const grip = K.hb ? 0.9 : inPond ? 2.5 : dirt ? 4.2 : 5.8;
    vl *= Math.exp(-grip * dt);
    const turn = S.steer * 2.3 * clamp(vf / 5, -1, 1) * (1 - 0.4 * clamp(Math.abs(vf) / 26, 0, 1)) * (K.hb ? 1.55 : 1);
    S.yawRate = damp(S.yawRate, turn, K.hb ? 6 : 10, dt);
  } else {
    S.yawRate += S.steer * 0.8 * dt;
  }
  // kecepatan dunia memakai arah lama → sisa geser lateral = drift
  S.vx = vf * sh + vl * chd; S.vz = vf * chd - vl * sh;
  S.hd += S.yawRate * dt;
  S.x += S.vx * dt; S.z += S.vz * dt;
  collide();

  // vertikal: gravitasi + kontak tanah (rata-rata 4 roda)
  const hs = WHEELS.map(([lx, lz]) => { const [x, z] = wpos(lx, lz); return heightAt(x, z); });
  const g = (hs[0] + hs[1] + hs[2] + hs[3]) / 4;
  S.vy -= 26 * dt; S.y += S.vy * dt;
  if (S.y <= g) {
    if (!S.grounded) {
      const imp = -S.vy;
      if (imp > 3) { S.suspV -= imp * 0.22; S.shake = Math.min(0.8, imp / 18); for (const [lx, lz] of WHEELS) { const [x, z] = wpos(lx, lz); puff(x, g, z, 2.2, 5); } }
    }
    S.y = g; S.vy = clamp((g - S.prevG) / dt, -14, 14); S.grounded = true; S.air = 0;
  } else { S.grounded = S.y - g < 0.03; if (!S.grounded) S.air += dt; }
  S.prevG = g;

  // kemiringan bodi
  const front = (hs[0] + hs[1]) / 2, rear = (hs[2] + hs[3]) / 2, left = (hs[0] + hs[2]) / 2, rightH = (hs[1] + hs[3]) / 2;
  if (S.grounded) { S.pitch = damp(S.pitch, Math.atan2(rear - front, 2.6), 12, dt); S.roll = damp(S.roll, Math.atan2(left - rightH, 2.0), 12, dt); }
  else { S.pitch = damp(S.pitch, clamp(-S.vy * 0.03, -0.45, 0.45), 2.2, dt); S.roll = damp(S.roll, 0, 2, dt); }

  // suspensi pegas + condong saat akselerasi/belok
  S.suspV += (-70 * S.susp - 8 * S.suspV) * dt; S.susp += S.suspV * dt; S.susp = clamp(S.susp, -0.28, 0.2);
  const acc = (vf - S.lastVf) / dt; S.lastVf = vf;
  S.bodyP = damp(S.bodyP, clamp(acc * 0.006, -0.08, 0.08), 6, dt);
  S.bodyR = damp(S.bodyR, clamp(-S.yawRate * vf * 0.012, -0.12, 0.12), 6, dt);

  // roda
  S.wheelRot += vf * dt / WR;
  const slopeZ = (front - rear) / 2.5, slopeX = (left - rightH) / 1.9;
  wheels.forEach((w, i) => {
    const want = S.grounded ? clamp(hs[i] - (g + w.z * slopeZ + w.x * slopeX), -0.2, 0.2) : -0.14;
    w.off = damp(w.off, want, 18, dt);
    w.piv.position.y = WR + w.off;
    w.piv.rotation.y = w.front ? S.steer * 0.45 : 0;
    w.spin.rotation.x = S.wheelRot;
  });

  // efek: debu & bekas ban
  const sp = Math.hypot(S.vx, S.vz);
  if (S.grounded) {
    for (const k of [2, 3]) {
      const [x, z] = wpos(WHEELS[k][0], WHEELS[k][1] - 0.2);
      if (Math.abs(vl) > 2.2 || (K.hb && sp > 4)) {
        if (rnd() < 0.7) puff(x, hs[k], z, 1.2, 1);
        if (Math.hypot(x - S.skidX[k - 2], z - S.skidZ[k - 2]) > 0.32) { skidMark(x, z, S.hd); S.skidX[k - 2] = x; S.skidZ[k - 2] = z; }
      } else if (dirt && sp > 8 && rnd() < sp / 60) puff(x, hs[k], z, 0.6, 1, 0.6);
    }
  }
  if (inPond && sp > 2 && rnd() < 0.5) { const [x, z] = wpos(R(-1, 1), R(-2, 2)); puff(x, 0.05, z, 1.2 + sp * 0.08, 2, 1.6, '#d3ecf6'); }
  // gandum rebah dilindas
  if (S.x > F.x0 - 2 && S.x < F.x1 + 2 && S.z > F.z0 - 2 && S.z < F.z1 + 2 && sp > 1) {
    const vx = S.vx / sp, vz = S.vz / sp;
    for (const w of wheatBase) {
      if (w.f > 0.95) continue;
      const dx = w.x - S.x, dz = w.z - S.z;
      if (dx * dx + dz * dz < 2.4) { if (w.f < 0.5 && rnd() < 0.03) puff(w.x, 0.4, w.z, 1, 1, 1, '#e3c25c'); w.f = 1; w.dx = vx; w.dz = vz; }
    }
  }
  S.shake = Math.max(0, S.shake - dt * 2.5);
  return { vf, vl, sp };
}

// ================= HUD =================
const spdEl = document.getElementById('spd'), airEl = document.getElementById('air'), driftEl = document.getElementById('drift'), bestEl = document.getElementById('best');
let bestAir = 0;

// ================= loop =================
let last = performance.now(), t = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
  yaw = damp(yaw, yawTarget, 8, dt);
  let info; for (let i = 0; i < 2; i++) info = physics(dt / 2);
  updateWorld(dt, t);

  car.position.set(S.x, S.y, S.z);
  car.rotation.set(S.pitch, S.hd, S.roll);
  body.position.y = S.susp;
  body.rotation.set(S.bodyP, 0, S.bodyR);

  dp.forEach((p, i) => {
    if (p.life < p.max) { p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vx *= 0.96; p.vz *= 0.96; p.vy *= 0.97; }
    const k = p.life < p.max ? (1 - p.life / p.max) * p.s : 0;
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(k + 1e-4); dummy.updateMatrix(); dust.setMatrixAt(i, dummy.matrix);
  });
  dust.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < wheatN; i++) {
    const w = wheatBase[i], sw = reduce ? 0 : 1 - w.f, lean = w.f * 1.35;
    dummy.position.set(w.x, 0, w.z);
    dummy.rotation.set(Math.sin(t * 1.6 + w.x * 0.5) * 0.12 * sw + w.dz * lean, 0, Math.cos(t * 1.3 + w.z * 0.6) * 0.1 * sw - w.dx * lean);
    dummy.scale.set(1, w.s, 1); dummy.updateMatrix(); wheat.setMatrixAt(i, dummy.matrix);
  }
  wheat.instanceMatrix.needsUpdate = true;

  spdEl.textContent = Math.round(info.sp * 3.6);
  if (S.air > 0.25) { bestAir = Math.max(bestAir, S.air); airEl.textContent = `Melayang ${S.air.toFixed(1)} dtk`; airEl.hidden = false; }
  else airEl.hidden = true;
  driftEl.hidden = !(S.grounded && Math.abs(info.vl) > 3 && info.sp > 6);
  bestEl.textContent = bestAir.toFixed(1);

  placeCamera(dt);
  renderFrame();
  requestAnimationFrame(frame);
}
resize();
requestAnimationFrame(frame);
document.getElementById('loading')?.remove();
