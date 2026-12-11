import * as THREE from 'three';

// ---------- util ----------
let seed = 7;
const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const R = (a, b) => a + rnd() * (b - a);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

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

// ---------- renderer ----------
const canvas = document.getElementById('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#5f9440');

const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
let PIX = 3, viewH = 15, yaw = Math.PI / 4, yawTarget = yaw;
const PITCH = THREE.MathUtils.degToRad(52);

scene.add(new THREE.HemisphereLight(0xe4f3ff, 0x4d6b30, 1.25));
const sun = new THREE.DirectionalLight(0xfff0d2, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 });
sun.shadow.bias = -0.0008;
scene.add(sun, sun.target);

// ---------- ground ----------
const grassTex = ctex(16, 16, (g, w, h) => noise(g, w, h, '#6aa646', ['#5f9a3f', '#74b04f', '#589038', '#7dba56'], 70), [45, 45]);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshLambertMaterial({ map: grassTex }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

const colliders = []; // {x,z,r} lingkaran
const blockers = [];  // {x0,x1,z0,z1} kotak

// ---------- rumah kayu ----------
const HX = 0, HZ = 0, W = 5, D = 4, wallTop = 2.9;
const house = new THREE.Group(); house.position.set(HX, 0, HZ); scene.add(house);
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

const found = box(W + 0.3, 0.35, D + 0.3, stone); found.position.y = 0.175; house.add(found);
const walls = box(W, wallTop - 0.35, D, new THREE.MeshLambertMaterial({ map: wallTex }));
walls.position.y = 0.35 + (wallTop - 0.35) / 2; house.add(walls);

const run = D / 2 + 0.45, rise = 2.1, ang = Math.atan2(rise, run), slope = Math.hypot(run, rise);
const roofMat = new THREE.MeshLambertMaterial({ map: roofTex });
for (const s of [1, -1]) {
  const slab = box(W + 0.8, 0.16, slope, roofMat);
  slab.position.set(0, wallTop + 1.8 - rise / 2, s * run / 2);
  slab.rotation.x = s * ang; house.add(slab);
}
const ridge = box(W + 0.9, 0.18, 0.25, darkWood); ridge.position.y = wallTop + 1.85; house.add(ridge);
const gShape = new THREE.Shape(); gShape.moveTo(-D / 2, 0); gShape.lineTo(D / 2, 0); gShape.lineTo(0, 1.75); gShape.closePath();
for (const s of [1, -1]) {
  const gable = new THREE.Mesh(new THREE.ShapeGeometry(gShape), lam('#e9dcc0', { side: THREE.DoubleSide }));
  gable.rotation.y = Math.PI / 2; gable.position.set(s * W / 2, wallTop, 0); house.add(gable);
  const beam = box(0.12, 0.12, D, wood); beam.position.set(s * (W / 2 + 0.03), wallTop, 0); house.add(beam);
}
const chim = box(0.55, 1.6, 0.55, lam('#9a9aa2')); chim.position.set(1.4, wallTop + 1.6, -0.7); house.add(chim);
const chimTop = box(0.65, 0.14, 0.65, lam('#6e6e78')); chimTop.position.set(1.4, wallTop + 2.45, -0.7); house.add(chimTop);
const door = box(0.95, 1.65, 0.1, darkWood); door.position.set(0, 0.35 + 0.82, D / 2 + 0.02); house.add(door);
const step = box(1.4, 0.18, 0.6, stone); step.position.set(0, 0.09, D / 2 + 0.4); house.add(step);
const glass = lam('#a9d0e0');
const addWin = (x, y, z, ry) => {
  const f = box(0.8, 0.8, 0.08, wood), g = box(0.6, 0.6, 0.1, glass), bar = box(0.06, 0.6, 0.12, wood);
  for (const m of [f, g, bar]) { m.position.set(x, y, z); m.rotation.y = ry; house.add(m); }
};
addWin(-1.6, 1.75, D / 2 + 0.02, 0); addWin(1.6, 1.75, D / 2 + 0.02, 0);
addWin(W / 2 + 0.02, 1.75, -0.9, Math.PI / 2); addWin(W / 2 + 0.02, 1.75, 0.9, Math.PI / 2);
blockers.push({ x0: HX - W / 2 - 0.2, x1: HX + W / 2 + 0.2, z0: HZ - D / 2 - 0.2, z1: HZ + D / 2 + 0.2 });

// ---------- props di depan rumah ----------
const barrel = (x, z) => {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.75, 10), lam('#8a5a32')); b.position.y = 0.375; g.add(b);
  for (const y of [0.18, 0.57]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.315, 0.07, 10), lam('#3d3a38')); r.position.y = y; g.add(r); }
  scene.add(g); colliders.push({ x, z, r: 0.35 });
};
barrel(-2.0, 2.6); barrel(-2.65, 2.45); barrel(2.9, -1.2);

const cart = new THREE.Group(); cart.position.set(-3.8, 0, 3.4); cart.rotation.y = 0.5; scene.add(cart);
const bed = box(1.7, 0.25, 1.0, lam('#7a4b2a')); bed.position.y = 0.62; cart.add(bed);
const hay = box(1.5, 0.28, 0.85, lam('#e4c35a')); hay.position.y = 0.86; cart.add(hay);
for (const s of [1, -1]) {
  const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 10), darkWood);
  wh.rotation.x = Math.PI / 2; wh.position.set(-0.2, 0.4, s * 0.56); cart.add(wh);
  const hd = box(1.0, 0.07, 0.07, wood); hd.position.set(1.3, 0.5, s * 0.35); hd.rotation.z = -0.35; cart.add(hd);
}
colliders.push({ x: -3.8, z: 3.4, r: 1.0 });

// ---------- jalan setapak batu ----------
const stoneMat = lam('#e2d4b0');
for (let i = 0; i < 22; i++) {
  const t = i / 21, x = -0.2 - 4.5 * t + Math.sin(t * 4) * 1.2, z = D / 2 + 1.0 + t * 13;
  for (let k = 0; k < 2; k++) {
    const s = box(R(0.35, 0.55), 0.05, R(0.25, 0.4), stoneMat);
    s.position.set(x + R(-0.45, 0.45), 0.025, z + R(-0.2, 0.2)); s.rotation.y = R(-0.4, 0.4); scene.add(s);
  }
}

// ---------- ladang gandum + pagar ----------
const F = { x0: 6, x1: 13, z0: -3, z1: 4 };
const wheatN = 2400;
const wheat = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.8, 0.05), new THREE.MeshLambertMaterial(), wheatN);
const wheatBase = [], dummy = new THREE.Object3D(), col = new THREE.Color();
for (let i = 0; i < wheatN; i++) {
  const x = R(F.x0 + 0.3, F.x1 - 0.3), z = R(F.z0 + 0.3, F.z1 - 0.3), s = R(0.7, 1.25);
  wheatBase.push({ x, z, s });
  wheat.setColorAt(i, col.set(pick(['#e3c25c', '#d4ac44', '#efd373', '#c99b3a'])));
}
wheat.castShadow = true; wheat.receiveShadow = true; scene.add(wheat);
const soil = new THREE.Mesh(new THREE.PlaneGeometry(F.x1 - F.x0, F.z1 - F.z0), lam('#7b5a35'));
soil.rotation.x = -Math.PI / 2; soil.position.set((F.x0 + F.x1) / 2, 0.01, (F.z0 + F.z1) / 2); soil.receiveShadow = true; scene.add(soil);
blockers.push({ x0: F.x0 - 0.2, x1: F.x1 + 0.2, z0: F.z0 - 0.2, z1: F.z1 + 0.2 });
const fenceLine = (x0, z0, x1, z1) => {
  const len = Math.hypot(x1 - x0, z1 - z0), n = Math.round(len / 1.2), a = Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i <= n; i++) { const p = box(0.12, 0.8, 0.12, wood); p.position.set(x0 + (x1 - x0) * i / n, 0.4, z0 + (z1 - z0) * i / n); scene.add(p); }
  for (const y of [0.35, 0.65]) { const r = box(len, 0.07, 0.06, wood); r.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); r.rotation.y = -a; scene.add(r); }
};
fenceLine(F.x0 - 0.2, F.z0 - 0.2, F.x1 + 0.2, F.z0 - 0.2); fenceLine(F.x1 + 0.2, F.z0 - 0.2, F.x1 + 0.2, F.z1 + 0.2);
fenceLine(F.x0 - 0.2, F.z1 + 0.2, F.x1 + 0.2, F.z1 + 0.2); fenceLine(F.x0 - 0.2, F.z0 - 0.2, F.x0 - 0.2, F.z1 - 2);

// ---------- kolam ----------
const P = { x: -9, z: -6, r: 3 };
const sand = new THREE.Mesh(new THREE.CircleGeometry(P.r + 0.45, 18), lam('#cdbb8a')); sand.rotation.x = -Math.PI / 2; sand.position.set(P.x, 0.015, P.z); scene.add(sand);
const water = new THREE.Mesh(new THREE.CircleGeometry(P.r, 18), lam('#4d8fb4')); water.rotation.x = -Math.PI / 2; water.position.set(P.x, 0.03, P.z); water.receiveShadow = true; scene.add(water);
colliders.push({ x: P.x, z: P.z, r: P.r + 0.1 });

// ---------- alam: pinus, semak, batu, bunga ----------
const near = (x, z, m) =>
  blockers.some(b => x > b.x0 - m && x < b.x1 + m && z > b.z0 - m && z < b.z1 + m) ||
  colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + m) ||
  (x > -6.5 && x < 2 && z > 2 && z < 16) || Math.hypot(x + 1.5, z - 6) < 3;
const pineMats = [lam('#2f6b3a'), lam('#3a7d43'), lam('#285e33')], trunkMat = lam('#5b3b24');
const cones = [new THREE.ConeGeometry(1.3, 1.5, 7), new THREE.ConeGeometry(1.0, 1.3, 7), new THREE.ConeGeometry(0.65, 1.1, 7)];
let trees = 0;
for (let tries = 0; tries < 900 && trees < 75; tries++) {
  const x = R(-30, 30), z = R(-30, 30);
  if (near(x, z, 1.6)) continue;
  const s = R(0.8, 1.35), g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = R(0, 6);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.9, 6), trunkMat); tr.position.y = 0.45; g.add(tr);
  const m = pick(pineMats);
  cones.forEach((c, i) => { const k = new THREE.Mesh(c, m); k.position.y = 1.35 + i * 0.85; g.add(k); });
  scene.add(g); colliders.push({ x, z, r: 0.75 * s }); trees++;
}
const bushGeo = new THREE.IcosahedronGeometry(0.55, 0), bushMat = [lam('#3f8a3c'), lam('#4c9a44')];
const rockGeo = new THREE.DodecahedronGeometry(0.35, 0), rockMat = lam('#a3a3ae');
for (let i = 0; i < 60; i++) {
  const x = R(-28, 28), z = R(-28, 28); if (near(x, z, 0.8)) continue;
  const rock = i % 2 === 0;
  const m = new THREE.Mesh(rock ? rockGeo : bushGeo, rock ? rockMat : pick(bushMat));
  const s = rock ? R(0.6, 1.3) : R(0.7, 1.4);
  m.scale.set(s, s * (rock ? 0.6 : 0.8), s); m.position.set(x, rock ? 0.1 : 0.35 * s, z); m.rotation.y = R(0, 6);
  scene.add(m); colliders.push({ x, z, r: 0.5 * s });
}
const tuftN = 900, tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.06, 0.28, 3), lam('#4f8a35'), tuftN);
for (let i = 0; i < tuftN; i++) {
  let x, z; do { x = R(-30, 30); z = R(-30, 30); } while (x > F.x0 && x < F.x1 && z > F.z0 && z < F.z1 || Math.hypot(x - P.x, z - P.z) < P.r + 0.5);
  dummy.position.set(x, 0.12, z); dummy.rotation.set(R(-0.3, 0.3), 0, R(-0.3, 0.3)); dummy.scale.setScalar(1); dummy.updateMatrix(); tufts.setMatrixAt(i, dummy.matrix);
}
scene.add(tufts);
const flowerN = 260, flowers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), new THREE.MeshLambertMaterial(), flowerN);
for (let i = 0; i < flowerN; i++) {
  const x = R(-28, 28), z = R(-28, 28);
  dummy.position.set(x, 0.12, z); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); flowers.setMatrixAt(i, dummy.matrix);
  flowers.setColorAt(i, col.set(pick(['#f4f1e8', '#f2a5c0', '#f7d64a', '#c9a7f0'])));
}
scene.add(flowers);

// ---------- karakter: orang kantoran, proporsi dewasa (~1.85 m) ----------
const M = { skin: lam('#e8b48c'), shirt: lam('#f2f4f7'), cuff: lam('#c3cbd8'), tie: lam('#b8302b'), pants: lam('#2b3b62'), belt: lam('#262626'), shoe: lam('#4a2d1b'), hair: lam('#3b2416'), eye: lam('#1a1a22') };
const hero = new THREE.Group(); scene.add(hero);
const part = (w, h, d, m, x, y, z, parent = hero) => { const b = box(w, h, d, m); b.position.set(x, y, z); parent.add(b); return b; };
const limbs = {};
for (const s of [1, -1]) {
  const leg = new THREE.Group(); leg.position.set(0.1 * s, 0.92, 0); hero.add(leg);
  part(0.17, 0.84, 0.2, M.pants, 0, -0.42, 0, leg);
  part(0.17, 0.1, 0.3, M.shoe, 0, -0.87, 0.04, leg);
  const arm = new THREE.Group(); arm.position.set(0.28 * s, 1.5, 0); hero.add(arm);
  part(0.13, 0.3, 0.14, M.shirt, 0, -0.14, 0, arm);  // lengan atas
  part(0.155, 0.08, 0.165, M.cuff, 0, -0.31, 0, arm); // gulungan lengan
  part(0.105, 0.26, 0.115, M.skin, 0, -0.47, 0, arm); // lengan bawah
  part(0.1, 0.1, 0.09, M.skin, 0, -0.65, 0, arm);     // tangan kosong
  limbs[s > 0 ? 'legR' : 'legL'] = leg; limbs[s > 0 ? 'armR' : 'armL'] = arm;
}
part(0.4, 0.12, 0.23, M.pants, 0, 0.9, 0);
part(0.41, 0.06, 0.24, M.belt, 0, 0.98, 0);
part(0.44, 0.54, 0.25, M.shirt, 0, 1.28, 0);
part(0.06, 0.38, 0.02, M.tie, 0, 1.33, 0.13);
part(0.2, 0.05, 0.2, M.shirt, 0, 1.56, 0);
part(0.1, 0.08, 0.1, M.skin, 0, 1.6, 0);
part(0.2, 0.25, 0.22, M.skin, 0, 1.75, 0);
part(0.22, 0.08, 0.24, M.hair, 0, 1.88, -0.005);
part(0.22, 0.16, 0.05, M.hair, 0, 1.79, -0.105);
for (const s of [1, -1]) part(0.035, 0.035, 0.01, M.eye, 0.05 * s, 1.77, 0.112);
hero.position.set(-1.5, 0, 6); hero.rotation.y = 0.4;

scene.traverse(o => { if (o.isMesh && o !== ground) { o.castShadow = true; o.receiveShadow = true; } });
water.castShadow = sand.castShadow = soil.castShadow = tufts.castShadow = flowers.castShadow = false;

// ---------- input ----------
const keys = {};
addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === 'q' || e.key === 'Q') rotate(-1);
  if (e.key === 'e' || e.key === 'E') rotate(1);
  if (e.key.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
let moveTo = null;
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
canvas.addEventListener('pointerdown', e => {
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, cam);
  if (ray.ray.intersectPlane(plane, hit)) moveTo = hit.clone();
});
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1 : -1); }, { passive: false });
function rotate(d) { yawTarget += d * Math.PI / 2; }
function zoom(d) { viewH = THREE.MathUtils.clamp(viewH + d * 2, 8, 30); resize(); }
let MODE = 'pixel';
const asciiCv = document.getElementById('ascii'), actx = asciiCv.getContext('2d');
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
  MODE = b.dataset.mode;
  document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b));
  PIX = MODE === 'smooth' ? 1 : 3;
  viewH = MODE === 'ascii' ? 11 : 15;
  canvas.style.visibility = MODE === 'ascii' ? 'hidden' : 'visible';
  asciiCv.style.display = MODE === 'ascii' ? 'block' : 'none';
  resize();
});
document.getElementById('rl').onclick = () => rotate(-1);
document.getElementById('rr').onclick = () => rotate(1);
document.getElementById('zi').onclick = () => zoom(-1);
document.getElementById('zo').onclick = () => zoom(1);

// ---------- ukuran & kamera piksel ----------
let rtH = 1, rtW = 1;
const CW = 8, CH = 13; // ukuran sel ASCII (px CSS)
let cols = 1, rows = 1, buf = new Uint8Array(4), dpr = 1;
const rt = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
rt.texture.colorSpace = THREE.SRGBColorSpace;
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  dpr = Math.min(devicePixelRatio, 2);
  cols = Math.ceil(w / CW); rows = Math.ceil(h / CH);
  rt.setSize(cols, rows); buf = new Uint8Array(cols * rows * 4);
  asciiCv.width = w * dpr; asciiCv.height = h * dpr;
  if (PIX === 1) { renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); rtH = h * Math.min(devicePixelRatio, 2); }
  else { renderer.setPixelRatio(1); renderer.setSize(Math.ceil(w / PIX), Math.ceil(h / PIX), false); rtH = Math.ceil(h / PIX); }
  rtW = PIX === 1 ? w : Math.ceil(w / PIX);
  if (MODE === 'ascii') { rtH = rows; rtW = cols; }
  const a = w / h; cam.top = viewH / 2; cam.bottom = -viewH / 2; cam.left = -viewH * a / 2; cam.right = viewH * a / 2; cam.updateProjectionMatrix();
}
const camRO = new ResizeObserver(resize); camRO.observe(canvas);

const tgt = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
function placeCamera() {
  tgt.set(hero.position.x, 0.9, hero.position.z);
  const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(PITCH), Math.sin(PITCH), Math.cos(yaw) * Math.cos(PITCH));
  cam.position.copy(tgt).addScaledVector(dir, 50); cam.lookAt(tgt); cam.updateMatrixWorld();
  if (PIX > 1 || MODE === 'ascii') { // kunci kamera ke grid piksel → tidak "berkilau" saat bergerak
    const py = viewH / rtH, pxx = (cam.right - cam.left) / rtW;
    right.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
    const a = tgt.dot(right), b = tgt.dot(up);
    cam.position.addScaledVector(right, Math.round(a / pxx) * pxx - a).addScaledVector(up, Math.round(b / py) * py - b);
    cam.updateMatrixWorld();
  }
  sun.position.set(tgt.x - 9, 16, tgt.z + 5); sun.target.position.copy(tgt);
}

// ---------- mode ASCII (nuansa terang) ----------
// Tiap sel = 1 piksel hasil render kecil. Warna menentukan jenis karakter
// (rumput, air, gandum, genteng, dinding), terang-gelap menentukan kepadatannya.
const SETS = {
  grass: " ,.'\";:|",
  water: " .-~~=≈",
  wheat: " .'!|/l",
  roof:  " .-=+#%",
  plain: " .:-+*o#@",
};
function hsl(r, g, b) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}
function drawAscii() {
  renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null);
  renderer.readRenderTargetPixels(rt, 0, 0, cols, rows, buf);
  const cw = CW * dpr, ch = CH * dpr;
  actx.fillStyle = '#f7f2e6'; actx.fillRect(0, 0, asciiCv.width, asciiCv.height);
  actx.font = `600 ${Math.round(12 * dpr)}px "JetBrains Mono", ui-monospace, monospace`;
  actx.textAlign = 'center'; actx.textBaseline = 'middle';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = ((rows - 1 - y) * cols + x) * 4, r = buf[i] / 255, g = buf[i + 1] / 255, b = buf[i + 2] / 255;
    const [h, sat, l] = hsl(r, g, b);
    const set = sat < 0.18 ? SETS.plain : h >= 180 && h < 260 ? SETS.water : h >= 75 && h < 180 ? SETS.grass
      : h >= 38 && h < 75 ? (sat > 0.45 && l > 0.45 ? SETS.wheat : SETS.grass) : SETS.roof;
    const dk = Math.min(1, Math.max(0, (0.78 - l) / 0.62));
    const ch_ = set[Math.min(set.length - 1, Math.floor(dk * set.length))];
    // latar sel: warna asli dicampur kertas → terang; huruf: warna asli digelapkan
    actx.fillStyle = `rgb(${(r * 0.6 + 0.4 * 0.97) * 255 | 0},${(g * 0.6 + 0.4 * 0.95) * 255 | 0},${(b * 0.6 + 0.4 * 0.9) * 255 | 0})`;
    actx.fillRect(x * cw, y * ch, cw + 1, ch + 1);
    if (ch_ !== ' ') {
      actx.fillStyle = `rgb(${r * 105 | 0},${g * 105 | 0},${b * 105 | 0})`;
      actx.fillText(ch_, x * cw + cw / 2, y * ch + ch / 2);
    }
  }
}

// ---------- loop ----------
const blocked = (x, z) => Math.abs(x) > 28 || Math.abs(z) > 28 ||
  colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 0.28) ||
  blockers.some(b => x > b.x0 - 0.28 && x < b.x1 + 0.28 && z > b.z0 - 0.28 && z < b.z1 + 0.28);
let last = performance.now(), walkT = 0, t = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
  yaw += (yawTarget - yaw) * Math.min(1, dt * 8);

  let mx = 0, mz = 0;
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
  if (keys.w || keys.arrowup) { mx += fx; mz += fz; }
  if (keys.s || keys.arrowdown) { mx -= fx; mz -= fz; }
  if (keys.d || keys.arrowright) { mx += rx; mz += rz; }
  if (keys.a || keys.arrowleft) { mx -= rx; mz -= rz; }
  if (mx || mz) moveTo = null;
  else if (moveTo) { mx = moveTo.x - hero.position.x; mz = moveTo.z - hero.position.z; if (Math.hypot(mx, mz) < 0.15) { moveTo = null; mx = mz = 0; } }
  const len = Math.hypot(mx, mz), moving = len > 0;
  if (moving) {
    const sp = (keys.shift ? 5.5 : 3.2) * dt;
    const nx = hero.position.x + mx / len * sp, nz = hero.position.z + mz / len * sp;
    let ok = false;
    if (!blocked(nx, nz)) { hero.position.x = nx; hero.position.z = nz; ok = true; }
    else if (!blocked(nx, hero.position.z)) { hero.position.x = nx; ok = true; }
    else if (!blocked(hero.position.x, nz)) { hero.position.z = nz; ok = true; }
    if (!ok) moveTo = null;
    const want = Math.atan2(mx, mz);
    let d = want - hero.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
    hero.rotation.y += d * Math.min(1, dt * 12);
    walkT += dt * (keys.shift ? 11 : 8);
  } else walkT *= 0.8;
  const sw = Math.sin(walkT) * (moving ? 0.6 : 0);
  limbs.legR.rotation.x = sw; limbs.legL.rotation.x = -sw;
  limbs.armR.rotation.x = -sw * 0.8; limbs.armL.rotation.x = sw * 0.8;
  hero.position.y = moving ? Math.abs(Math.sin(walkT)) * 0.04 : 0;

  if (!reduce) for (let i = 0; i < wheatN; i++) {
    const w = wheatBase[i];
    dummy.position.set(w.x, 0.4 * w.s, w.z);
    dummy.rotation.set(Math.sin(t * 1.6 + w.x * 0.5) * 0.12, 0, Math.cos(t * 1.3 + w.z * 0.6) * 0.1);
    dummy.scale.set(1, w.s, 1); dummy.updateMatrix(); wheat.setMatrixAt(i, dummy.matrix);
  }
  wheat.instanceMatrix.needsUpdate = true;

  placeCamera();
  if (MODE === 'ascii') drawAscii();
  else { renderer.setRenderTarget(null); renderer.render(scene, cam); }
  requestAnimationFrame(frame);
}
resize();
requestAnimationFrame(frame);
document.getElementById('loading')?.remove();
