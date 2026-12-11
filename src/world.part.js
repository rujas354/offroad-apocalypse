import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// ================= util =================
let seed = 7;
const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const R = (a, b) => a + rnd() * (b - a);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const V3 = THREE.Vector3;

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
// balok bertepi tumpul (chamfer) → siluet lebih lembut & organik daripada kotak tajam
const box = (w, h, d, mat) => { const m = Math.min(w, h, d); return new THREE.Mesh(m < 0.07 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(m * 0.24, 0.14)), mat); };
const dummy = new THREE.Object3D(), col = new THREE.Color(), tmpQ = new THREE.Quaternion(), UPV = new V3(0, 1, 0);
// noise nilai halus (untuk bercak tanah, rumpun rumput, bayangan awan)
const hash2 = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, z) { const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi), b = hash2(xi + 1, zi), c = hash2(xi, zi + 1), d = hash2(xi + 1, zi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const fbm = (x, z) => vnoise(x, z) * 0.55 + vnoise(x * 2.1 + 5, z * 2.1 - 3) * 0.3 + vnoise(x * 4.3 - 7, z * 4.3 + 1) * 0.15;
// ---- angin: rumput & daun bergoyang, rumput tersibak mobil (di vertex shader) ----
const WIND = { t: { value: 0 }, car: { value: new V3(0, -99, 0) }, k: { value: 1 } };
function windify(mat, mode, amp = 1) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.wT = WIND.t; sh.uniforms.wCar = WIND.car; sh.uniforms.wK = WIND.k; sh.uniforms.wAmp = { value: amp };
    sh.vertexShader = 'uniform float wT, wK, wAmp; uniform vec3 wCar;\n' + sh.vertexShader.replace('#include <project_vertex>', `
      vec4 wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp; vec3 org = (modelMatrix * instanceMatrix[3]).xyz;
      #else
        vec3 org = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      #endif
      wp = modelMatrix * wp;
      float gust = 0.55 + 0.45 * sin(dot(org.xz, vec2(0.11, 0.07)) - wT * 1.7) + 0.15 * sin(org.x * 1.7 + wT * 3.1);
      ${mode === 'grass' ? `
      float h = max(wp.y - org.y, 0.0);
      wp.xz += vec2(0.9, 0.45) * gust * h * h * 0.55 * wK * wAmp;
      vec2 dc = wp.xz - wCar.xz; float dd = length(dc), push = (1.0 - smoothstep(0.9, 2.8, dd)) * step(abs(wp.y - wCar.y), 2.5);
      wp.xz += dc / max(dd, 0.001) * push * h * 1.3; wp.y -= push * h * 0.7;` : `
      float h = clamp((wp.y - org.y) * 0.5 + 0.5, 0.0, 1.5);
      wp.xz += vec2(0.9, 0.45) * gust * 0.06 * wAmp * wK * h + vec2(sin(wT * 2.3 + org.x), cos(wT * 1.9 + org.z)) * 0.02 * wAmp;`}
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => 'wind-' + mode;
  return mat;
}
// bayangan awan yang melintas di tanah
const CLOUD = { off: { value: new THREE.Vector2() }, tex: null, k: { value: 0.3 } };
function cloudify(mat) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.cTex = { value: CLOUD.tex }; sh.uniforms.cOff = CLOUD.off; sh.uniforms.cK = CLOUD.k;
    sh.vertexShader = 'varying vec2 vCw;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vCw = (modelMatrix * vec4(transformed, 1.0)).xz;');
    sh.fragmentShader = 'uniform sampler2D cTex; uniform vec2 cOff; uniform float cK; varying vec2 vCw;\n' + sh.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n float cl = texture2D(cTex, vCw / 90.0 + cOff).r; diffuseColor.rgb *= 1.0 - cK * smoothstep(0.5, 0.72, cl);');
  };
  mat.customProgramCacheKey = () => 'cloud';
  return mat;
}

// lapuk/kotor: noda, rembesan air di dinding, lumut di permukaan atas (dunia) atau lumpur di bawah (mobil, koordinat lokal)
const GRIME = { moss: { value: new THREE.Color('#4a5a2a') }, mud: { value: new THREE.Color('#5a4630') }, carInv: { value: new THREE.Matrix4() } };
function grimify(mat, local = false, k = 1) {
  if (!mat || !mat.userData || mat.userData.grime || mat.isMeshBasicMaterial || mat.transparent) return mat;
  mat.userData.grime = true;
  mat.onBeforeCompile = sh => {
    sh.uniforms.cTex = { value: CLOUD.tex }; sh.uniforms.cOff = CLOUD.off; sh.uniforms.cK = CLOUD.k; sh.uniforms.mossC = GRIME.moss; sh.uniforms.mudC = GRIME.mud; sh.uniforms.carInv = GRIME.carInv;
    sh.vertexShader = 'uniform mat4 carInv; varying vec3 vGp; varying vec3 vGn;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' +
      (local ? ' vGp = (carInv * modelMatrix * vec4(transformed, 1.0)).xyz; vGn = normalize(mat3(carInv) * mat3(modelMatrix) * objectNormal);' : ' vGp = (modelMatrix * vec4(transformed, 1.0)).xyz; vGn = normalize(mat3(modelMatrix) * objectNormal);'));
    sh.fragmentShader = 'uniform sampler2D cTex; uniform vec2 cOff; uniform float cK; uniform vec3 mossC; uniform vec3 mudC; varying vec3 vGp; varying vec3 vGn;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 { vec3 n = normalize(vGn); float side = 1.0 - abs(n.y);
   float n1 = texture2D(cTex, vGp.xz * ${local ? '0.9' : '0.13'} + vGp.y * 0.21).r;
   float n2 = texture2D(cTex, vec2(vGp.x + vGp.z, vGp.y) * ${local ? '1.7' : '0.31'} + 0.37).r;
   float drip = texture2D(cTex, vec2((vGp.x - vGp.z) * ${local ? '2.4' : '0.55'}, vGp.y * 0.06)).r;
   float K = ${k.toFixed(2)};
   diffuseColor.rgb *= 1.0 - K * (smoothstep(0.5, 0.78, n2) * 0.32 + side * smoothstep(0.52, 0.8, drip) * 0.28);
   ${local
        ? 'float low = smoothstep(1.05, 0.35, vGp.y) * smoothstep(0.42, 0.62, n1 + (1.0 - vGp.y) * 0.25); diffuseColor.rgb = mix(diffuseColor.rgb, mudC * (0.8 + 0.4 * n2), low * 0.75 * K);'
        : 'float m = smoothstep(0.52, 0.72, n1) * max(smoothstep(0.35, 0.8, n.y), side * 0.35); diffuseColor.rgb = mix(diffuseColor.rgb, mossC * (0.75 + 0.5 * n2), m * 0.7 * K);\n   float cl = texture2D(cTex, vGp.xz / 90.0 + cOff).r; diffuseColor.rgb *= 1.0 - cK * smoothstep(0.5, 0.72, cl);'}
 }`);
  };
  mat.customProgramCacheKey = () => 'grime' + (local ? 'L' : 'W') + k;
  return mat;
}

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
// pantulan lingkungan untuk cat mobil yang mengkilap (hanya material Standard: mobil)
{ const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose(); }
const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 110 });
sun.shadow.bias = -0.0008;
scene.add(sun, sun.target);

// ================= suasana =================
const THEMES = {
  wasteland: { bg: '#8d8a6a', sky: '#aab4c6', gnd: '#4a4436', hemiI: 0.8, sun: '#ffcf96', sunI: 2.5, sunDir: [-19, 14, 11],
    grass: '#8c8a5c', dirt: '#8f7a5c', rut: '#6a5640', ramp: '#ad9574', dust: '#a8957a', skid: '#3a2e22', grip: 0.9, powder: true,
    trees: { dead: 0.5, pine: 0.3, round: 0.2 }, leaf: ['#45553a', '#3c4b33', '#4f5a3c'], leaf2: ['#6a6a3a', '#5a5f36', '#7a6a3a'], birchLeaf: ['#7a7a42'],
    bush: ['#6a6a40', '#5a5a38', '#7a6e44'], rock: '#8a8580', tuft: '#7a7a48', tufts: 0.7, flowers: 0, water: '#5a6a58', sand: '#9a8a6a',
    wheat: ['#a89a5a', '#988a4a', '#b0a060'], roof: '#5a4a42', wall: '#b8ad98', stone: '#7a7670', barn: '#5a3a30', fog: '#aaa58c' },
  normal: { bg: '#5f9440', sky: '#b4c8e6', gnd: '#4d6b30', hemiI: 0.8, sun: '#ffdcaa', sunI: 2.8, sunDir: [-17, 15, 10],
    grass: '#6aa646', dirt: '#b48d5c', rut: '#94703f', ramp: '#dcbb86', dust: '#d8c49a', skid: '#4a3420', grip: 1, powder: false,
    trees: { pine: 0.45, round: 0.4, birch: 0.15 }, leaf: ['#2f6b3a', '#3a7d43', '#285e33'], leaf2: ['#3f8a3c', '#4f9a40', '#5aa04a'], birchLeaf: ['#8fbf4a', '#a6c95a'],
    bush: ['#3f8a3c', '#4c9a44'], rock: '#a3a3ae', tuft: '#4f8a35', tufts: 1, flowers: 1, water: '#4d8fb4', sand: '#cdbb8a',
    wheat: ['#e3c25c', '#d4ac44', '#efd373', '#c99b3a'], roof: '#b8683b', wall: '#eee2c6', stone: '#8d8e96', barn: '#9c3b2b' },
  snow: { bg: '#dfe8ef', sky: '#9fb4dc', gnd: '#8a9bb4', hemiI: 0.9, sun: '#ffe4c4', sunI: 2.3, sunDir: [-17, 14, 10],
    grass: '#eef3f7', dirt: '#c9d3dc', rut: '#a4b1be', ramp: '#ffffff', dust: '#ffffff', skid: '#8d9cab', grip: 0.55, powder: true,
    trees: { pine: 0.8, dead: 0.2 }, leaf: ['#2c5a40', '#335f47', '#264f38'], leaf2: ['#2c5a40'], birchLeaf: ['#2c5a40'],
    bush: ['#e4ebf0', '#d5dee6'], rock: '#8e98a8', tuft: '#ffffff', tufts: 0, flowers: 0, water: '#bfe3f2', sand: '#dde6ec',
    wheat: ['#d9d2bd', '#e8e2d0', '#cfc6ab'], roof: '#7a4a32', wall: '#e6dcc6', stone: '#8a909c', barn: '#8e3626', snowCap: true, ice: true, weather: 'snow', fog: '#e9f0f5' },
  desert: { bg: '#e6c88f', sky: '#c9cce0', gnd: '#b08a50', hemiI: 0.85, sun: '#ffd8a0', sunI: 3.0, sunDir: [-15, 17, 9],
    grass: '#e2c387', dirt: '#c99a5e', rut: '#a87a45', ramp: '#f0d9a8', dust: '#e8cf98', skid: '#9a7040', grip: 0.85, powder: true,
    trees: { cactus: 0.7, dead: 0.3 }, leaf: ['#5f8f4a'], leaf2: ['#5f8f4a'], birchLeaf: ['#5f8f4a'], cactus: ['#5f8f4a', '#6a9a52', '#567f42'],
    bush: ['#a88a52', '#9a7a45'], rock: '#c98b5a', tuft: '#b59a5a', tufts: 0.5, flowers: 0, water: '#3f9ab0', sand: '#f0dcae',
    wheat: ['#c9a86a', '#b8955a'], roof: '#c27a4a', wall: '#e2c49a', stone: '#c49a6c', barn: '#b5653d' },
  rain: { bg: '#53654f', sky: '#98a8bc', gnd: '#3a4a34', hemiI: 1.0, sun: '#c8d4e0', sunI: 0.95, sunDir: [-10, 20, 11],
    grass: '#557f40', dirt: '#77583a', rut: '#523b26', ramp: '#94775a', dust: '#6b5134', skid: '#2e2014', grip: 0.7, powder: false,
    trees: { pine: 0.5, round: 0.5 }, leaf: ['#25553a', '#2d5f3f'], leaf2: ['#2f6e30', '#386f34'], birchLeaf: ['#6f9a3a'],
    bush: ['#2f6e30', '#386f34'], rock: '#80848c', tuft: '#3f6e2c', tufts: 1, flowers: 0.3, water: '#456f88', sand: '#8f8466',
    wheat: ['#b89b48', '#a88a3e'], roof: '#8a4e30', wall: '#d6ccb4', stone: '#74767e', barn: '#7e2f24', weather: 'rain', fog: '#6a7a72', puddles: true },
  sunset: { bg: '#c98a5a', sky: '#9a8cc0', gnd: '#4a3a40', hemiI: 0.75, sun: '#ff9a52', sunI: 3.0, sunDir: [-26, 10, 13],
    grass: '#7f9a42', dirt: '#b8875a', rut: '#8e6440', ramp: '#e0b383', dust: '#e0b88a', skid: '#5a3a22', grip: 1, powder: false,
    trees: { round: 0.45, pine: 0.35, birch: 0.2 }, leaf: ['#3d5e34', '#46663a'], leaf2: ['#d9822b', '#c4532a', '#e0a030', '#b8452a'], birchLeaf: ['#f0c040', '#e8a830'],
    bush: ['#b8692e', '#8a7a35'], rock: '#a89a9a', tuft: '#8a8a3a', tufts: 1, flowers: 1, water: '#5a7fa0', sand: '#d8b88a',
    wheat: ['#e8b850', '#d89a40'], roof: '#a85a35', wall: '#f0dcc0', stone: '#8a8088', barn: '#a03a28' },
};
let TK = 'wasteland';
try { const s = localStorage.getItem('zombie-theme'); if (THEMES[s]) TK = s; } catch (_) { /* tidak tersedia */ }
let T = THEMES[TK];

// ================= medan: map luas, lintasan besar, pegunungan di tepi =================
const F = { x0: 6, x1: 13, z0: -3, z1: 4 };          // ladang gandum
const P = { x: -9, z: -6, r: 3 };                     // kolam
const LIM = 115;
const TR = th => 62 + 12 * Math.sin(2 * th) + 7 * Math.cos(3 * th + 0.5) + 3 * Math.sin(5 * th + 1);
const RAMPS = [0.35, 1.35, 2.3, 3.05, -2.05, -1.0];
const RH = 1.8;
const ramp = s => s > -7 && s < 0 ? RH * Math.pow((s + 7) / 7, 1.4) : s >= 0 && s < 1.6 ? RH * (1 - s / 1.6) : 0;
const hills = (x, z) => 2.2 * Math.sin(x * 0.045 + 1) * Math.cos(z * 0.04 - 0.5) + 0.9 * Math.sin(x * 0.11 + z * 0.09) + 0.35 * Math.sin(x * 0.27 - z * 0.23) + 0.15 * Math.sin(x * 0.6 + z * 0.5);
function trackW(x, z) { const th = Math.atan2(z, x); return { th, w: ss(4.8, 2.8, Math.abs(Math.hypot(x, z) - TR(th))) }; }
function flat(x, z) {
  const dx = Math.max(F.x0 - x, 0, x - F.x1), dz = Math.max(F.z0 - z, 0, z - F.z1);
  return ss(6, 9.5, Math.hypot(x, z)) * ss(2.5, 6, Math.hypot(dx, dz)) * ss(P.r + 0.8, P.r + 3.5, Math.hypot(x - P.x, z - P.z));
}
// ---------- sungai berkelok melintasi map (dangkal di penyeberangan lintasan) ----------
const RIV = { rz: x => 34 + 22 * Math.sin(x * 0.024 + 0.4) + 6 * Math.sin(x * 0.061), rzp: x => 22 * 0.024 * Math.cos(x * 0.024 + 0.4) + 6 * 0.061 * Math.cos(x * 0.061) };
const riverD = (x, z) => Math.abs(z - RIV.rz(x)) / Math.hypot(1, RIV.rzp(x));
const riverDepth = (x, z) => 1.6 * (0.3 + 0.7 * (1 - trackW(x, z).w));
// ---------- gunung batu dengan celah (shelter) & bukit yang bisa didaki ----------
const SHA = -0.75, SHC = TR(SHA) + 28;                     // pusat celah shelter
const SHU = [-Math.cos(SHA), -Math.sin(SHA)], SHV = [-SHU[1], SHU[0]]; // u = arah mulut celah (ke tengah map), v = tegak lurus
const SHP = { x: Math.cos(SHA) * SHC, z: Math.sin(SHA) * SHC, GA: 11, GW: 7.6 };
const MASS = { x: SHP.x - SHU[0] * 5, z: SHP.z - SHU[1] * 5 };
const shLocal = (x, z) => { const dx = x - SHP.x, dz = z - SHP.z; return [dx * SHU[0] + dz * SHU[1], dx * SHV[0] + dz * SHV[1]]; };
const shWorld = (a, b) => [SHP.x + SHU[0] * a + SHV[0] * b, SHP.z + SHU[1] * a + SHV[1] * b];
function massH(x, z) {
  const dx = x - MASS.x, dz = z - MASS.z, a = dx * SHU[0] + dz * SHU[1], b = dx * SHV[0] + dz * SHV[1];
  const q = Math.hypot(a / 24, b / 21); if (q > 1.05) return 0;
  const [a2, b2] = shLocal(x, z), carve = ss(8.6, 6.4, Math.abs(b2)) * ss(-10.5, -8, a2);
  return (17 + 3 * Math.sin(x * 0.3) * Math.cos(z * 0.27)) * ss(1.0, 0.6, q) * (1 - carve);
}
const HILL = { x: Math.cos(2.0) * (TR(2.0) + 30), z: Math.sin(2.0) * (TR(2.0) + 30), h: 9, r: 16 };
const hillH = (x, z) => HILL.h * Math.exp(-((x - HILL.x) ** 2 + (z - HILL.z) ** 2) / (HILL.r * HILL.r));
const PALM = { x: Math.cos(3.0) * 96, z: Math.sin(3.0) * 96 }; // kebun sawit
function baseH(x, z) {
  const { th, w } = trackW(x, z), tr = TR(th);
  let h = hills(x, z) * (1 - 0.7 * w) + w * 0.09 * (1 + Math.sin(th * 80));
  for (const r0 of RAMPS) h += w * ramp(angDiff(th, r0) * tr);
  const e = Math.max(Math.abs(x), Math.abs(z));
  h += ss(88, 128, e) * 7 * (0.65 + 0.35 * Math.sin(x * 0.07) * Math.cos(z * 0.06));
  h += massH(x, z) + hillH(x, z);
  const rd = riverD(x, z); if (rd < 6) h -= riverDepth(x, z) * ss(5.2, 2.4, rd);
  return h * flat(x, z);
}
const pads = []; // bantalan rata di bawah bangunan
function heightAt(x, z) {
  let h = baseH(x, z);
  for (const p of pads) { const dx = x - p.x, dz = z - p.z; if (dx * dx + dz * dz < (p.r + 3.5) ** 2) h = p.h + (h - p.h) * ss(p.r, p.r + 3.5, Math.hypot(dx, dz)); }
  return h;
}

// ================= tata letak bangunan (tetap, tidak tergantung suasana) =================
// shelter penyintas: di luar lintasan, dekat posisi awal
const LAYOUT = [
  { type: 'massif', x: MASS.x, z: MASS.z, size: 25 }, { type: 'hill', x: HILL.x, z: HILL.z, size: 15 }, { type: 'palms', x: PALM.x, z: PALM.z, size: 13 },
  { type: 'house', x: 0, z: 0, size: 4.5, rot: 0 },
  { type: 'cabin', x: -15, z: 9, size: 3.5, rot: 0 },
  { type: 'cabin', x: 4, z: -16, size: 3.5, rot: Math.PI / 2 },
  { type: 'barn', x: 19, z: 13, size: 5, rot: 0 },
  { type: 'mbg', x: -26, z: -15, size: 5, rot: 0.5 }, { type: 'kopdes', x: 23, z: -21, size: 5, rot: -0.7 },
  { type: 'field', x: 9.5, z: 0.5, size: 5 }, { type: 'pond', x: P.x, z: P.z, size: 4 },
];
seed = 101;
const farFromTrack = (x, z, m) => Math.abs(Math.hypot(x, z) - TR(Math.atan2(z, x))) > m + 6;
function place(type, size, rmin, rmax, n) {
  for (let i = 0, k = 0; i < 600 && k < n; i++) {
    const a = R(-Math.PI, Math.PI), r = R(rmin, rmax), x = r * Math.cos(a), z = r * Math.sin(a);
    if (Math.max(Math.abs(x), Math.abs(z)) > LIM - 10 || !farFromTrack(x, z, size)) continue;
    if (LAYOUT.some(o => Math.hypot(o.x - x, o.z - z) < o.size + size + 6) || riverD(x, z) < size + 5) continue;
    LAYOUT.push({ type, x, z, size, rot: rnd() < 0.5 ? 0 : Math.PI / 2 }); k++;
  }
}
place('ruins', 4.5, 24, 31, 2); place('watch', 2.5, 24, 31, 2);
place('tower', 2.5, 82, 108, 3); place('ruins', 4.5, 82, 108, 3); place('watch', 2.5, 82, 108, 3);
place('barn', 5, 82, 108, 2); place('cabin', 3.5, 82, 108, 4);
const PYLONS = [];
{ // jalur sutet melintasi map
  const A = new V3(-108, 0, -78), B = new V3(108, 0, 52), n = Math.floor(A.distanceTo(B) / 24), rot = Math.atan2(B.x - A.x, B.z - A.z);
  for (let i = 0; i <= n; i++) {
    const x = A.x + (B.x - A.x) * i / n, z = A.z + (B.z - A.z) * i / n;
    if (!farFromTrack(x, z, 2) || LAYOUT.some(o => Math.hypot(o.x - x, o.z - z) < o.size + 5) || Math.hypot(x, z) < 22 || riverD(x, z) < 6) continue;
    const L = { type: 'pylon', x, z, size: 2, rot }; LAYOUT.push(L); PYLONS.push(L);
  }
}
for (const L of LAYOUT) if (!['field', 'pond', 'massif', 'hill', 'palms'].includes(L.type)) pads.push({ x: L.x, z: L.z, r: L.size + 0.6, h: baseH(L.x, L.z) });

// ================= dunia (dibangun ulang tiap ganti suasana) =================
const world = new THREE.Group(); scene.add(world);
let WIRES = [], BLDS = [], RIVM = null, colliders = [], blockers = [], solids = [], debs = [], treesA = [], treeInst = {}, WH = null, puddles = [], precip = null, MAT = {};
function addDeb(o, r, m, c) { world.add(o); debs.push({ o, r, m, c, vx: 0, vy: 0, vz: 0, w: new V3(), fly: false, cd: 0 }); }
function beam(a, b, t, mat, parent) {
  const d = new V3().subVectors(b, a), L = d.length(), m = box(t, L, t, mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UPV, d.normalize()); parent.add(m); return m;
}
function bake(g) { // gabungkan mesh per material → jauh lebih ringan
  g.updateMatrixWorld(true);
  const byMat = new Map();
  g.traverse(o => {
    if (!o.isMesh) return;
    let geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k);
    geo.clearGroups(); geo.applyMatrix4(o.matrixWorld);
    (byMat.get(o.material) || byMat.set(o.material, []).get(o.material)).push(geo);
    o.geometry.dispose();
  });
  const out = new THREE.Group();
  for (const [m, geos] of byMat) { if (m !== MAT.glass && m !== MAT.snow) grimify(m); const mesh = new THREE.Mesh(mergeGeometries(geos, false), m); mesh.castShadow = mesh.receiveShadow = true; out.add(mesh); geos.forEach(x => x.dispose()); }
  world.add(out); return out;
}
const aabb = (x, z, hw, hd, rot, y, h) => { if (Math.abs(Math.sin(rot)) > 0.5) [hw, hd] = [hd, hw]; blockers.push({ x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd, h: y + h }); };

function houseB(L, o) {
  const { w, d, top } = o, y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z); g.rotation.y = L.rot;
  const add = (m, x, yy, z, rx = 0, ry = 0) => { m.position.set(x, yy, z); m.rotation.set(rx, ry, 0); g.add(m); return m; };
  add(box(w + 0.3, 1.35, d + 0.3, MAT.stone), 0, -0.325, 0);
  add(box(w, top - 0.35, d, o.wallMat), 0, 0.35 + (top - 0.35) / 2, 0);
  const run = d / 2 + 0.45, rise = d * 0.52, ang = Math.atan2(rise, run), slope = Math.hypot(run, rise), peak = rise - 0.3;
  for (const s of [1, -1]) {
    add(box(w + 0.8, 0.16, slope, o.roofMat), 0, top + peak - rise / 2, s * run / 2, s * ang);
    if (T.snowCap) add(box(w + 0.7, 0.1, slope * 0.9, MAT.snow), 0, top + peak - rise / 2 + 0.12, s * run / 2 * 0.95, s * ang);
  }
  add(box(w + 0.9, 0.18, 0.25, MAT.darkWood), 0, top + peak + 0.05, 0);
  const gShape = new THREE.Shape(); gShape.moveTo(-d / 2, 0); gShape.lineTo(d / 2, 0); gShape.lineTo(0, peak); gShape.closePath();
  for (const s of [1, -1]) add(new THREE.Mesh(new THREE.ShapeGeometry(gShape), o.gableMat), s * w / 2, top, 0, 0, Math.PI / 2);
  if (o.chimney) { add(box(0.55, 1.6, 0.55, MAT.stoneL), w * 0.28, top + peak * 0.9, -d * 0.18); if (T.snowCap) add(box(0.6, 0.1, 0.6, MAT.snow), w * 0.28, top + peak * 0.9 + 0.82, -d * 0.18); }
  add(box(o.doorW || 0.95, o.doorH || 1.65, 0.1, MAT.darkWood), 0, 0.35 + (o.doorH || 1.65) / 2, d / 2 + 0.02);
  if (o.barnX) { const dw = o.doorW, dh = o.doorH, z = d / 2 + 0.08; beam(new V3(-dw / 2, 0.4, z), new V3(dw / 2, 0.35 + dh, z), 0.12, MAT.trim, g); beam(new V3(dw / 2, 0.4, z), new V3(-dw / 2, 0.35 + dh, z), 0.12, MAT.trim, g); }
  for (const x of o.wins || []) { add(box(0.8, 0.8, 0.08, MAT.wood), x, top * 0.62, d / 2 + 0.02); add(box(0.6, 0.6, 0.1, MAT.glass), x, top * 0.62, d / 2 + 0.03); }
  for (const z of o.sideWins || []) { add(box(0.08, 0.8, 0.8, MAT.wood), w / 2 + 0.02, top * 0.62, z); add(box(0.1, 0.6, 0.6, MAT.glass), w / 2 + 0.03, top * 0.62, z); }
  bake(g); aabb(L.x, L.z, w / 2 + 0.25, d / 2 + 0.25, L.rot, y, 6);
}
// rumah hangus: dinding patah-patah, atap runtuh, bekas terbakar
// ---------- bangunan yang bisa dihancurkan ----------
const BLD_HP = { cabin: 1.5, house: 2, ruins: 2, watch: 1.2, barn: 3, mbg: 3, kopdes: 3, tower: 4.5 };
const BLD_COL = { tower: '#8a8682', watch: '#6a4a30', barn: '#7a3a2a', mbg: '#dfe4ea', kopdes: '#e8e0d4' };
// mobil menabrak bangunan cukup kencang: bangunan retak/runtuh, mobil rusak & melambat
function hitBuilding(B, imp, nx, nz, px, pz) {
  if (B.dead || B.cd > 0 || G.over) return false;
  B.cd = 0.4;
  const own = G.own, ram = own.spike || own.saw ? 0.7 : 0;
  B.hp -= 0.6 + (imp - 7) / 5 + ram;
  G.hp -= (3 + imp * 0.5) * (own.armor ? 0.5 : 1) * (CK === 'truck' ? 0.6 : 1); G.hurtT = 0.45;
  const c = BLD_COL[B.L.type] || T.stone;
  puff(px, S.y + 1, pz, 1.6, 8, 1.2, c, 1.2); sparks(px, S.y + 1, pz, 8, 6, 1);
  for (let i = 0; i < 3; i++) chunk(px + R(-1, 1), pz + R(-1, 1), nx, nz, imp * 0.5, c);
  S.shake = Math.min(1, 0.4 + imp / 30); SFX.crash(imp); impactRing(px, S.y + 0.4, pz, '#ffd9a0', 1.4);
  if (!B.hint) { B.hint = 1; if (!hitBuilding.told) { hitBuilding.told = 1; say('🏚 Bangunan bisa ditabrak sampai runtuh — tapi mobil ikut rusak & melambat'); } }
  if (B.hp > 0) return false;
  collapse(B, nx, nz, imp); S.vx *= 0.5; S.vz *= 0.5;
  return true;
}
function chunk(x, z, nx, nz, sp, c) {
  const s = R(0.25, 0.6), m = box(s, s * 0.7, s * 1.2, lam(c)); m.position.set(x, heightAt(x, z) + R(0.5, 2.5), z); m.rotation.set(R(0, 3), R(0, 3), 0);
  addDeb(m, s * 0.8, 0.6, c); const d = debs[debs.length - 1];
  d.fly = true; d.cd = 0.5; d.vx = nx * R(0.3, 0.8) * sp + R(-2, 2); d.vz = nz * R(0.3, 0.8) * sp + R(-2, 2); d.vy = R(3, 8); d.w.set(R(-6, 6), R(-6, 6), R(-6, 6));
}
function collapse(B, nx, nz, imp) {
  B.dead = true; const L = B.L, y = heightAt(L.x, L.z), c = BLD_COL[L.type] || T.stone, r = L.type === 'tower' || L.type === 'watch' ? 2.4 : L.type === 'barn' || L.type === 'mbg' || L.type === 'kopdes' ? 4 : 2.8;
  blockers = blockers.filter(b => b.bld !== B); solids = solids.filter(o => o.bld !== B);
  for (const o of B.objs) { world.remove(o); o.traverse(m => m.geometry?.dispose()); }
  // gundukan puing rendah (masih bisa dilewati)
  const g = new THREE.Group(), mats = [lam(c), MAT.ruin, lam('#2e2a28'), MAT.darkWood];
  for (let i = 0; i < 16; i++) { const a = R(0, 6.28), d = Math.sqrt(rnd()) * r, x = L.x + Math.cos(a) * d, z = L.z + Math.sin(a) * d, w = R(0.5, 1.5), m = box(w, R(0.15, 0.55) * (1 - d / r * 0.6), w * R(0.5, 1.2), mats[i % 4]); m.position.set(x, heightAt(x, z) + 0.1, z); m.rotation.set(R(-0.3, 0.3), R(0, 3), R(-0.3, 0.3)); g.add(m); }
  bake(g);
  for (let i = 0; i < 16; i++) chunk(L.x + R(-r, r) * 0.7, L.z + R(-r, r) * 0.7, nx, nz, 4 + imp * 0.4, i % 3 ? c : '#3a3634');
  for (let i = 0; i < 9; i++) { const a = R(0, 6.28), d = R(0, r); puff(L.x + Math.cos(a) * d, y + R(0.5, 2.5), L.z + Math.sin(a) * d, 2, 6, R(1, 1.8), i % 2 ? c : '#6a6460', R(1.4, 2.2)); }
  for (const o of Z) if (o.on && (o.st === 0 || o.st === 3) && Math.hypot(o.x - L.x, o.z - L.z) < r + 1.2) killZ(o, (o.x - L.x) / r, (o.z - L.z) / r, 4);
  S.shake = 1; SFX.collapse(); impactRing(L.x, y + 0.3, L.z, '#d8c8b0', 3.2);
  say('💥 Bangunan runtuh!');
}
function updateBuildings(dt) { for (const B of BLDS) if (B.cd > 0) B.cd -= dt; }

function ruinedHouseB(L, o) {
  const y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z); g.rotation.y = L.rot || 0;
  const { w, d } = o, wall = o.wall, soot = lam('#2e2a28'), beamM = MAT.darkWood;
  const sides = [[-w / 2, -d / 2, w / 2, -d / 2], [w / 2, -d / 2, w / 2, d / 2], [w / 2, d / 2, -w / 2, d / 2], [-w / 2, d / 2, -w / 2, -d / 2]];
  for (const [x0, z0, x1, z1] of sides) for (let i = 0; i < 4; i++) {
    if (rnd() < 0.2) continue;
    const horiz = z0 === z1, len = (horiz ? Math.abs(x1 - x0) : Math.abs(z1 - z0)) / 4, h = R(0.7, 2.9);
    const cx = x0 + (x1 - x0) * (i + 0.5) / 4, cz = z0 + (z1 - z0) * (i + 0.5) / 4;
    const m = box(horiz ? len - 0.05 : 0.3, h, horiz ? 0.3 : len - 0.05, rnd() < 0.3 ? soot : wall); m.position.set(cx, h / 2, cz); g.add(m);
  }
  for (let i = 0; i < 3; i++) { const b = box(0.18, 0.18, d * R(0.6, 1.1), beamM); b.position.set(R(-w / 3, w / 3), R(0.3, 1.6), R(-0.4, 0.4)); b.rotation.set(R(-0.5, 0.5), R(-0.3, 0.3), R(-0.6, 0.6)); g.add(b); }
  const slab = box(w * 0.7, 0.15, d * 0.6, MAT.roof || soot); slab.position.set(R(-0.5, 0.5), 0.5, R(-0.4, 0.4)); slab.rotation.set(R(0.2, 0.45), 0, R(-0.3, 0.3)); g.add(slab);
  const floor = box(w, 0.06, d, soot); floor.position.y = 0.03; g.add(floor);
  bake(g); aabb(L.x, L.z, w / 2 + 0.2, d / 2 + 0.2, L.rot || 0, y, 3);
  for (let i = 0; i < 6; i++) { const a = R(0, 6.28), r = R(w * 0.6, w * 0.9), x = L.x + Math.cos(a) * r, z = L.z + Math.sin(a) * r, s = R(0.25, 0.5); const m = box(s, s * 0.7, s * 1.2, rnd() < 0.5 ? soot : wall); m.position.set(x, heightAt(x, z) + s * 0.3, z); m.rotation.y = R(0, 6); addDeb(m, s * 0.8, 0.6, '#6a6460'); }
}
// papan nama piksel (tekstur kanvas)
function signTex(kind) {
  return ctex(64, 32, g => {
    if (kind === 'mbg') {
      g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, 64, 32); g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, 64, 5); g.fillRect(0, 27, 64, 5);
      g.fillStyle = '#1f5fa8'; g.beginPath(); g.arc(13, 16, 9, 0, 7); g.fill(); g.fillStyle = '#f4f1e6'; g.beginPath(); g.arc(13, 15, 6, 0, Math.PI); g.fill(); // piring
      g.fillStyle = '#e0a020'; g.fillRect(11, 9, 4, 4);
      g.fillStyle = '#1f2a44'; g.font = 'bold 13px monospace'; g.fillText('MBG', 25, 17); g.font = 'bold 6px monospace'; g.fillText('DAPUR GIZI', 25, 25);
    } else {
      g.fillStyle = '#f4f1e6'; g.fillRect(0, 0, 64, 32); g.fillStyle = '#c62828'; g.fillRect(0, 0, 64, 16);
      g.fillStyle = '#ffffff'; g.font = 'bold 11px monospace'; g.fillText('KOPDES', 6, 12);
      g.fillStyle = '#c62828'; g.font = 'bold 6px monospace'; g.fillText('MERAH PUTIH', 8, 25);
      g.fillStyle = '#e0a020'; g.fillRect(52, 19, 8, 8); g.fillStyle = '#c62828'; g.fillRect(54, 21, 4, 4);
    }
    // goresan & karat supaya terlihat terbengkalai
    g.fillStyle = 'rgba(60,40,30,.45)'; for (let i = 0; i < 26; i++) g.fillRect((i * 37) % 64, (i * 23) % 32, 1 + (i % 3), 1);
    g.fillStyle = 'rgba(30,20,15,.6)'; g.fillRect(44, 0, 3, 9); g.fillRect(4, 22, 7, 2);
  });
}
// bangunan MBG / Kopdes yang hancur tapi papan namanya masih ada
function signRuin(L, kind) {
  const y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z); g.rotation.y = L.rot;
  const wallM = lam(kind === 'mbg' ? '#dfe4ea' : '#e8e0d4'), trim = lam(kind === 'mbg' ? '#1f5fa8' : '#c62828'), soot = lam('#2e2a28');
  const W = 8, D = 5.5;
  for (let i = 0; i < 6; i++) { const h = [3.2, 2.4, 1.2, 3.0, 0.8, 2.6][i], x = -W / 2 + (i + 0.5) * W / 6; at(g, box(W / 6 - 0.05, h, 0.35, i === 2 ? soot : wallM), x, h / 2, D / 2); if (h > 2) at(g, box(W / 6 - 0.05, 0.3, 0.4, trim), x, Math.min(h, 2.4) - 0.2, D / 2 + 0.02); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const h = R(0.8, 3), z = -D / 2 + (i + 0.5) * D / 3; at(g, box(0.35, h, D / 3 - 0.05, rnd() < 0.3 ? soot : wallM), s * W / 2, h / 2, z); }
  for (let i = 0; i < 4; i++) { const h = R(0.5, 1.8), x = -W / 2 + (i + 0.5) * W / 4; if (i !== 1) at(g, box(W / 4 - 0.05, h, 0.35, wallM), x, h / 2, -D / 2); }
  at(g, box(W * 0.8, 0.2, D * 0.7, lam('#7a7f86')), 0.4, 0.7, 0, 0.35, 0, 0.15);   // atap seng yang ambruk
  at(g, box(W, 0.06, D, soot), 0, 0.03, 0);
  // papan nama di tiang, sedikit miring
  // dua papan nama dua sisi (depan & samping) supaya terbaca dari sudut kamera mana pun
  const signM = new THREE.MeshLambertMaterial({ map: signTex(kind) }), edge = lam('#3a3c40'), post = lam('#5a5f66');
  const sroot = new THREE.Group(); sroot.position.copy(g.position); sroot.rotation.copy(g.rotation); sroot.userData.keep = 1; world.add(sroot);
  for (const [px, pz, ry, tilt] of [[-W / 2 - 1.2, D / 2 + 1.6, 0, kind === 'mbg' ? 0.08 : -0.12], [W / 2 + 1.6, D / 2 - 1.2, Math.PI / 2, kind === 'mbg' ? -0.1 : 0.06]]) {
    const sg = new THREE.Group(); sg.position.set(px, 0, pz); sg.rotation.set(0, ry, tilt); sroot.add(sg);
    for (const x of [-1.5, 1.5]) at(sg, box(0.14, 3.8, 0.14, post), x, 1.9, 0);
    at(sg, new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.9, 0.1), [edge, edge, edge, edge, signM, signM]), 0, 3.2, 0.1);
  }
  for (const r of [g, sroot]) r.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
  world.add(g);
  aabb(L.x, L.z, W / 2 + 0.3, D / 2 + 0.3, Math.abs(Math.sin(L.rot)) > 0.5 ? Math.PI / 2 : 0, y, 3.2);
  for (let i = 0; i < 8; i++) { const a = R(0, 6.28), r = R(5, 7), x = L.x + Math.cos(a) * r, z = L.z + Math.sin(a) * r, s = R(0.25, 0.55); const m = box(s, s * 0.7, s * 1.2, rnd() < 0.5 ? wallM : soot); m.position.set(x, heightAt(x, z) + s * 0.3, z); m.rotation.y = R(0, 6); addDeb(m, s * 0.8, 0.6, '#8a8682'); }
}
function ruinsB(L) {
  const y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z);
  const W = Math.max(5, L.size * 1.5), D = Math.max(4, L.size * 1.2), th = 0.55;
  const sides = [[-W / 2, -D / 2, W / 2, -D / 2], [W / 2, -D / 2, W / 2, D / 2], [W / 2, D / 2, -W / 2, D / 2], [-W / 2, D / 2, -W / 2, -D / 2]];
  for (const [x0, z0, x1, z1] of sides) for (let i = 0; i < 3; i++) {
    if (rnd() < 0.25) continue;
    const h = R(0.6, 3.4), cx = x0 + (x1 - x0) * (i + 0.5) / 3, cz = z0 + (z1 - z0) * (i + 0.5) / 3, horiz = z0 === z1;
    const lw = horiz ? Math.abs(x1 - x0) / 3 - 0.1 : th, ld = horiz ? th : Math.abs(z1 - z0) / 3 - 0.1;
    const m = box(lw, h + 1, ld, MAT.ruin); m.position.set(cx, (h - 1) / 2, cz); g.add(m);
    if (rnd() < 0.5) { const c = box(lw * 0.5, 0.35, ld, MAT.ruin); c.position.set(cx + (horiz ? lw * 0.25 : 0), h + 0.17, cz + (horiz ? 0 : ld * 0.25)); g.add(c); }
    if (T.snowCap) { const s = box(lw + 0.05, 0.1, ld + 0.05, MAT.snow); s.position.set(cx, h + 0.05, cz); g.add(s); }
    blockers.push({ x0: L.x + cx - lw / 2, x1: L.x + cx + lw / 2, z0: L.z + cz - ld / 2, z1: L.z + cz + ld / 2, h: y + h });
  }
  bake(g);
  for (let i = 0; i < 9; i++) { // puing yang bisa terlempar
    const a = R(0, 6.28), r = R(3, 5.5), x = L.x + Math.cos(a) * r, z = L.z + Math.sin(a) * r, s = R(0.25, 0.5);
    const m = box(s, s * 0.7, s * 1.2, MAT.ruin); m.position.set(x, heightAt(x, z) + s * 0.3, z); m.rotation.y = R(0, 6); addDeb(m, s * 0.8, 0.6, T.stone);
  }
}
function watchB(L) {
  const y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z); g.rotation.y = L.rot + 0.4;
  const H = 6.2, a = 1.15;
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) beam(new V3(sx * a * 1.1, -0.5, sz * a * 1.1), new V3(sx * a * 0.9, H + 1.2, sz * a * 0.9), 0.24, MAT.wood, g);
  for (const lv of [[0.3, 3.1], [3.1, H]]) for (const [p, q] of [[[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]], [[-1, 1], [1, 1]]]) {
    beam(new V3(p[0] * a, lv[0], p[1] * a), new V3(q[0] * a, lv[1], q[1] * a), 0.1, MAT.darkWood, g);
    beam(new V3(q[0] * a, lv[0], q[1] * a), new V3(p[0] * a, lv[1], p[1] * a), 0.1, MAT.darkWood, g);
  }
  const pf = box(3.2, 0.22, 3.2, MAT.wood); pf.position.y = H; g.add(pf);
  for (const [p, q] of [[[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]], [[-1, 1], [1, 1]]]) beam(new V3(p[0] * 1.5, H + 0.9, p[1] * 1.5), new V3(q[0] * 1.5, H + 0.9, q[1] * 1.5), 0.08, MAT.wood, g);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.7, 4), MAT.roof); roof.position.y = H + 2.1; roof.rotation.y = Math.PI / 4; g.add(roof);
  if (T.snowCap) { const s = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.0, 4), MAT.snow); s.position.y = H + 2.55; s.rotation.y = Math.PI / 4; g.add(s); }
  for (let i = 0; i < 10; i++) beam(new V3(1.35, i * 0.62, -0.3), new V3(1.35, i * 0.62, 0.3), 0.07, MAT.wood, g); // tangga
  bake(g); solids.push({ x: L.x, z: L.z, r: 1.7, h: y + 9 });
}
function towerB(L) {
  const y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.0, 10, 10), MAT.ruin); t.position.y = 4; g.add(t);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 1.8, 0.5, 10), MAT.ruin); band.position.y = 9.1; g.add(band);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, c = box(0.55, 0.6, 0.4, MAT.ruin); c.position.set(Math.cos(a) * 1.8, 9.65, Math.sin(a) * 1.8); c.rotation.y = -a; g.add(c); }
  if (T.snowCap) { const s = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.12, 10), MAT.snow); s.position.y = 9.4; g.add(s); }
  const door = box(0.95, 1.7, 0.3, MAT.darkWood); door.position.set(0, 0.85, 1.95); g.add(door);
  for (const [a, h] of [[0.5, 3.5], [2.6, 5.4], [4.4, 7.3], [1.4, 7.6]]) { const s = box(0.2, 0.7, 0.3, MAT.dark); s.position.set(Math.sin(a) * 1.82, h, Math.cos(a) * 1.82); s.rotation.y = a; g.add(s); }
  bake(g); solids.push({ x: L.x, z: L.z, r: 2.05, h: y + 11 });
}
// tiang sutet yang rusak: sebagian miring & kehilangan lengan, sebagian patah terlipat ke tanah
function pylonB(L) {
  if (!L.dmg) L.dmg = rnd() < 0.45 ? 2 : 1;
  const y = heightAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, y, L.z); g.rotation.y = L.rot;
  const H = 11, corner = (t, sx, sz) => { const s = 1.3 + (0.35 - 1.3) * t; return new V3(sx * s, -0.4 + (H + 0.4) * t, sz * s); };
  const C4 = [[1, 1], [1, -1], [-1, -1], [-1, 1]], lv = [0.04, 0.24, 0.45, 0.66, 0.86, 1], st = MAT.steel, rust = lam('#7a4a2e');
  const snap = L.dmg === 2, tc = snap ? R(0.36, 0.52) : 1, yc = -0.4 + (H + 0.4) * tc;
  const up = new THREE.Group(); up.position.y = yc; g.add(up);
  const o = v => v.clone().sub(new V3(0, yc, 0));                 // koordinat relatif potongan atas
  const bm = (a, b, t, m) => { const hi = snap && Math.min(a.y, b.y) >= yc - 1e-3; beam(hi ? o(a) : a, hi ? o(b) : b, t, m, hi ? up : g); };
  for (const [sx, sz] of C4) {
    if (snap) { beam(corner(0, sx, sz), corner(tc, sx, sz).add(new V3(R(-0.2, 0.2), R(-0.5, 0), R(-0.2, 0.2))), 0.16, st, g); beam(o(corner(tc, sx, sz)), o(corner(1, sx, sz)), 0.16, st, up); }
    else beam(corner(0, sx, sz), corner(1, sx, sz), 0.16, st, g);
  }
  for (let k = 0; k < lv.length - 1; k++) for (let i = 0; i < 4; i++) {
    if (snap && lv[k] < tc && lv[k + 1] > tc) continue;          // rangka di titik patah sudah hilang
    if (rnd() < 0.22) continue;                                   // batang silang yang copot
    const [ax, az] = C4[i], [bx, bz] = C4[(i + 1) % 4], m = rnd() < 0.3 ? rust : st;
    bm(corner(lv[k], ax, az), corner(lv[k], bx, bz), 0.08, m);
    bm(corner(lv[k], ax, az), corner(lv[k + 1], bx, bz), 0.06, m);
  }
  const lost = snap ? -1 : (rnd() * 4) | 0;                       // satu lengan tiang miring patah
  const arms = [[-3.4, H, -0.35, H - 0.9], [3.4, H, 0.35, H - 0.9], [-2.4, H + 1.6, -0.35, H + 0.6], [2.4, H + 1.6, 0.35, H + 0.6]];
  arms.forEach(([x, yy, bx, by], k) => {
    if (k === lost) { bm(new V3(bx, by, 0), new V3(x * 0.45, yy - 0.9, 0.3), 0.08, rust); return; }
    bm(new V3(0, yy, 0), new V3(x, yy, 0), 0.14, st); bm(new V3(bx, by, 0), new V3(x, yy, 0), 0.08, st);
  });
  bm(new V3(0.35, H, 0), new V3(0, H + 2.4, 0), 0.1, st); bm(new V3(-0.35, H, 0), new V3(0, H + 2.4, 0), 0.1, st);
  const tips = [[-3.2, H], [3.2, H], [-2.2, H + 1.6], [2.2, H + 1.6]];
  tips.forEach(([x, yy], k) => { if (k === lost) return; const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.6, 6), MAT.insul); ins.position.set(x, yy - 0.35 - (snap ? yc : 0), 0); (snap ? up : g).add(ins); });
  if (snap) { // potongan atas terlipat sampai ujungnya menyentuh tanah
    const Lu = H + 2.4 - yc, sg = rnd() < 0.5 ? 1 : -1;
    up.rotation.set(R(-0.25, 0.25), 0, sg * Math.acos(clamp(-(yc - 0.4) / Lu, -1, 1)));
    for (let i = 0; i < 5; i++) { const m = box(R(0.6, 1.4), 0.08, 0.08, rnd() < 0.5 ? rust : st); m.position.set(R(-2.5, 2.5), 0.1, R(-2.5, 2.5)); m.rotation.y = R(0, 3); g.add(m); }
  } else g.rotation.set(R(-0.12, 0.12), L.rot, (rnd() < 0.5 ? 1 : -1) * R(0.08, 0.2));
  g.updateMatrixWorld(true);
  L.tips = snap ? [null, null, null, null] : tips.map(([x, yy], k) => k === lost ? null : new V3(x, yy - 0.65, 0).applyMatrix4(g.matrixWorld));
  bake(g); solids.push({ x: L.x, z: L.z, r: 1.6, h: y + 14 });
}
// kabel: yang utuh melengkung, yang putus menjuntai ke tanah dan sesekali memercikkan api
function cables() {
  const mat = new THREE.LineBasicMaterial({ color: T.snowCap ? '#3a3f46' : '#2b2d31' });
  const line = pts => world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
  const dangle = (a, b) => {
    const pts = [], f = R(0.25, 0.42), ex = a.x + (b.x - a.x) * f, ez = a.z + (b.z - a.z) * f, gy = heightAt(ex, ez) + 0.05;
    for (let j = 0; j <= 12; j++) { const t = j / 12, x = a.x + (ex - a.x) * t, z = a.z + (ez - a.z) * t; pts.push(new V3(x, Math.max(heightAt(x, z) + 0.05, a.y + (gy - a.y) * Math.pow(t, 0.55)), z)); }
    for (let j = 1; j <= 4; j++) { const t = f + j * 0.03, x = a.x + (b.x - a.x) * t + R(-0.3, 0.3), z = a.z + (b.z - a.z) * t + R(-0.3, 0.3); pts.push(new V3(x, heightAt(x, z) + 0.05, z)); }
    line(pts); WIRES.push(pts[12]);
  };
  for (let i = 0; i < PYLONS.length - 1; i++) for (let k = 0; k < 4; k++) {
    const a = PYLONS[i].tips[k], b0 = PYLONS[i + 1], a0 = PYLONS[i], b = b0.tips[k];
    if (a && b && rnd() > 0.2) {
      const pts = [], sag = a.distanceTo(b) * 0.06;
      for (let j = 0; j <= 16; j++) { const t = j / 16; pts.push(new V3().lerpVectors(a, b, t).add(new V3(0, -4 * sag * t * (1 - t), 0))); }
      line(pts);
    } else {
      if (a) dangle(a, new V3(b0.x, 0, b0.z));
      if (b && rnd() < 0.6) dangle(b, new V3(a0.x, 0, a0.z));
    }
  }
}
function updateWires(dt) {
  for (const w of WIRES) if (rnd() < dt * 0.9 && Math.abs(w.x - S.x) < 40 && Math.abs(w.z - S.z) < 40) { sparks(w.x, w.y + 0.1, w.z, (2 + rnd() * 5) | 0, 4, 1); if (rnd() < 0.25) puff(w.x, w.y, w.z, 0.3, 1, 0.6, '#5a5654', 0.4); }
}

// ---- jenis pohon (bagian-bagian untuk instancing) ----
// gumpalan daun tak beraturan: beberapa bola berpermukaan acak digabung jadi satu bentuk
function jitter(geo, k, sx = 1.3) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = hash2(Math.round(x * 50) + Math.round(z * 31) * 0.37, Math.round(y * 43) + sx); p.setXYZ(i, x * (1 + (h - 0.5) * k), y * (1 + (hash2(h * 91, 3.3) - 0.5) * k), z * (1 + (hash2(h * 57, 7.1) - 0.5) * k)); }
  geo.computeVertexNormals(); return geo;
}
function blobs(list, seedK = 1) { // list: [x, y, z, r, detail]
  return mergeGeometries(list.map(([x, y, z, r, d = 1], i) => jitter(new THREE.IcosahedronGeometry(r, d).toNonIndexed(), 0.42, i * 7.3 + seedK).translate(x, y, z)), false);
}
function tiers(list, seedK = 1) { // list: [y, r, h, rot]
  return mergeGeometries(list.map(([y, r, h, rot], i) => jitter(new THREE.ConeGeometry(r, h, 8, 2).toNonIndexed(), 0.34, i * 5.1 + seedK).rotateY(rot).translate(R(-0.08, 0.08), y, R(-0.08, 0.08))), false);
}
function treeKinds() {
  const cyl = (a, b, h, n = 6) => new THREE.CylinderGeometry(a, b, h, n), cone = (r, h, n = 7) => new THREE.ConeGeometry(r, h, n), ico = r => new THREE.IcosahedronGeometry(r, 0);
  const K = {
    pine: { r: 0.55, parts: [{ g: cyl(0.14, 0.22, 1.2), p: [0, 0.6, 0], c: 'trunk' },
      { g: tiers([[1.25, 1.4, 1.25, 0], [1.95, 1.12, 1.15, 0.4], [2.6, 0.84, 1.05, 0.9], [3.22, 0.52, 0.95, 0.2]], 1), p: [0, 0, 0], c: 'leaf' },
      { g: tiers([[1.05, 1.32, 0.5, 0.2], [1.75, 1.05, 0.45, 0.7], [2.42, 0.78, 0.4, 1.3]], 9), p: [0, 0, 0], c: 'leafB' }] },
    round: { r: 0.5, parts: [{ g: cyl(0.17, 0.27, 1.9), p: [0, 0.95, 0], c: 'trunk' }, { g: cyl(0.06, 0.1, 1.1), p: [0.35, 1.9, 0.1], r: [0.2, 0, -0.75], c: 'trunk' }, { g: cyl(0.05, 0.09, 1.0), p: [-0.3, 2.0, -0.15], r: [-0.3, 0, 0.8], c: 'trunk' },
      { g: blobs([[0, 2.45, 0, 0.95], [0.62, 2.25, 0.25, 0.72], [-0.6, 2.35, -0.2, 0.75], [0.15, 3.0, -0.35, 0.7], [-0.2, 2.95, 0.4, 0.62], [0.55, 2.85, -0.45, 0.5]], 2), p: [0, 0, 0], c: 'leaf2' },
      { g: blobs([[0.85, 2.6, -0.1, 0.48], [-0.75, 2.75, 0.45, 0.5], [0.1, 3.35, 0.15, 0.45], [-0.25, 2.05, 0.6, 0.45]], 5), p: [0, 0, 0], c: 'leafB' }] },
    birch: { r: 0.35, parts: [{ g: cyl(0.1, 0.15, 3.0), p: [0, 1.5, 0], c: 'birch' },
      { g: blobs([[0, 2.85, 0, 0.62], [0.35, 3.35, 0.15, 0.5], [-0.3, 3.1, -0.2, 0.5], [0.1, 3.8, -0.05, 0.4]], 3), p: [0, 0, 0], c: 'birchLeaf' },
      { g: blobs([[0.45, 2.75, -0.25, 0.36], [-0.4, 3.55, 0.25, 0.34], [0.05, 2.45, 0.4, 0.32]], 8), p: [0, 0, 0], c: 'leafB' }] },
    dead: { r: 0.3, parts: [{ g: cyl(0.1, 0.2, 2.4), p: [0, 1.2, 0], c: 'deadwood' }, { g: cyl(0.05, 0.08, 1.0), p: [0.35, 1.9, 0], r: [0, 0, -0.8], c: 'deadwood' }, { g: cyl(0.04, 0.07, 0.8), p: [-0.3, 2.1, 0.1], r: [0.2, 0, 0.9], c: 'deadwood' }, { g: cyl(0.04, 0.06, 0.7), p: [0.1, 2.5, -0.25], r: [-0.7, 0, 0], c: 'deadwood' }] },
    palm: { r: 0.3, parts: [
      { g: cyl(0.17, 0.22, 1.6, 6), p: [0, 0.8, 0], c: 'palmTrunk' }, { g: cyl(0.15, 0.17, 1.6, 6), p: [0.08, 2.35, 0], r: [0, 0, -0.1], c: 'palmTrunk' }, { g: cyl(0.13, 0.15, 1.4, 6), p: [0.25, 3.8, 0], r: [0, 0, -0.18], c: 'palmTrunk' },
      ...[0, 1, 2, 3, 4, 5, 6].map(k => ({ g: new THREE.BoxGeometry(0.34, 0.05, 1.9).translate(0, 0, 0.95), p: [0.38, 4.55, 0], r: [0.45, k * 0.9, 0, 'YXZ'], c: 'palmLeaf' })),
      { g: ico(0.28), p: [0.38, 4.25, 0.15], c: 'palmFruit' }] },
    cactus: { r: 0.4, parts: [{ g: cyl(0.28, 0.32, 2.6, 8), p: [0, 1.3, 0], c: 'cactus' }, { g: cyl(0.3, 0.3, 0.12, 8), p: [0, 2.62, 0], c: 'cactusTop' }, { g: box(0.55, 0.24, 0.24).geometry, p: [0.4, 1.2, 0], c: 'cactus' }, { g: cyl(0.17, 0.17, 0.9, 8), p: [0.62, 1.6, 0], c: 'cactus' }, { g: box(0.45, 0.2, 0.2).geometry, p: [-0.35, 1.7, 0], c: 'cactus' }, { g: cyl(0.14, 0.14, 0.6, 8), p: [-0.52, 2.0, 0], c: 'cactus' }] },
  };
  if (T.snowCap) {
    K.pine.parts.push({ g: tiers([[1.62, 1.0, 0.5, 0], [2.3, 0.78, 0.48, 0.4], [2.92, 0.55, 0.45, 0.9], [3.55, 0.3, 0.38, 0.2]], 1), p: [0, 0, 0], c: 'snow' });
    K.dead.parts.push({ g: box(0.22, 0.06, 0.22).geometry, p: [0, 2.42, 0], c: 'snow' });
  }
  return K;
}
const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).offsetHSL(R(-0.02, 0.02), 0, 0).getHexString();
const treeColor = (key) => key === 'leafB' ? shade(pick(rnd() < 0.5 ? T.leaf2 : T.leaf), R(0.68, 0.85)) : ({ trunk: '#5b3b24', birch: '#e8e4da', deadwood: '#6b5440', snow: '#f4f8fb', cactusTop: '#e6d86a', palmTrunk: '#7a6a4a', palmFruit: '#c0501e' }[key] ||
  (key === 'palmLeaf' ? pick(T.snowCap ? ['#4a6a4a', '#55705a'] : TK === 'wasteland' ? ['#6a7a3a', '#5e6e34', '#7a8040'] : ['#3f7a2a', '#4c8a30', '#5a9636']) : null) ||
  pick({ leaf: T.leaf, leaf2: T.leaf2, birchLeaf: T.birchLeaf, cactus: T.cactus || T.leaf }[key]));
const partMatrix = p => new THREE.Matrix4().compose(new V3(...p.p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(p.r || [0, 0, 0]))), new V3(1, 1, 1));
function makeTreeGroup(t) {
  const g = new THREE.Group();
  treeInst[t.type].kind.parts.forEach((p, i) => { const m = new THREE.Mesh(p.g, lam(t.cols[i])); m.applyMatrix4(partMatrix(p)); m.castShadow = true; g.add(m); });
  g.position.set(t.x, t.y, t.z); g.rotation.y = t.rot; g.scale.setScalar(t.s); world.add(g); return g;
}
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
function hideTree(t) { for (const im of treeInst[t.type].meshes) { im.setMatrixAt(t.idx, ZERO); im.instanceMatrix.needsUpdate = true; } }

function disposeWorld() {
  const geos = new Set(), mats = new Set();
  world.traverse(o => { if (o.geometry) geos.add(o.geometry); if (o.material) [].concat(o.material).forEach(m => mats.add(m)); });
  geos.forEach(g => g.dispose()); mats.forEach(m => { m.map?.dispose(); m.dispose(); });
  world.clear();
}

function buildWorld(key) {
  TK = key; T = THEMES[key];
  disposeWorld();
  WIRES = []; BLDS = []; colliders = []; blockers = []; solids = []; debs = []; treesA = []; treeInst = {}; puddles = []; precip = null;
  seed = 7;
  // cahaya & langit
  hemi.color.set(T.sky); hemi.groundColor.set(T.gnd); hemi.intensity = T.hemiI;
  sun.color.set(T.sun); sun.intensity = T.sunI;
  scene.background.set(T.bg);
  scene.fog = T.fog ? new THREE.Fog(T.fog, 72, 128) : null;
  // material
  const stoneTex = ctex(16, 16, g => { g.fillStyle = T.stone; g.fillRect(0, 0, 16, 16); g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < 16; y += 4) { g.fillRect(0, y, 16, 1); for (let x = (y / 4) % 2 ? 0 : 4; x < 16; x += 8) g.fillRect(x, y, 1, 4); } g.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 20; i++) g.fillRect(R(0, 16) | 0, R(0, 16) | 0, 2, 1); }, [3, 3]);
  const wallTex = ctex(32, 32, (g) => {
    g.fillStyle = T.wall; g.fillRect(0, 0, 32, 32);
    g.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 40; i++) g.fillRect(R(0, 32) | 0, R(0, 32) | 0, 1, 1);
    g.fillStyle = '#5a3822';
    g.fillRect(0, 0, 32, 3); g.fillRect(0, 29, 32, 3); g.fillRect(0, 0, 3, 32); g.fillRect(29, 0, 3, 32); g.fillRect(0, 14, 32, 3);
    for (let i = 0; i < 12; i++) { g.fillRect(3 + i, 15 - i, 2, 2); g.fillRect(27 - i, 15 - i, 2, 2); }
  }, [2, 1]);
  const roofTex = ctex(16, 16, (g) => {
    g.fillStyle = T.roof; g.fillRect(0, 0, 16, 16);
    g.fillStyle = 'rgba(0,0,0,.25)';
    for (let y = 3; y < 16; y += 4) g.fillRect(0, y, 16, 1);
    for (let y = 0; y < 16; y += 4) for (let x = (y / 4) % 2 ? 2 : 6; x < 16; x += 8) g.fillRect(x, y, 1, 3);
  }, [6, 4]);
  const barnTex = ctex(16, 16, g => { g.fillStyle = T.barn; g.fillRect(0, 0, 16, 16); g.fillStyle = 'rgba(0,0,0,.2)'; for (let x = 0; x < 16; x += 3) g.fillRect(x, 0, 1, 16); }, [4, 2]);
  MAT = {
    wood: lam('#5a3822'), darkWood: lam('#3f2717'), stone: new THREE.MeshLambertMaterial({ map: stoneTex }), stoneL: lam('#9a9aa2'), ruin: new THREE.MeshLambertMaterial({ map: stoneTex }),
    roof: new THREE.MeshLambertMaterial({ map: roofTex }), wall: new THREE.MeshLambertMaterial({ map: wallTex }), gable: lam(T.wall, { side: THREE.DoubleSide }),
    barn: new THREE.MeshLambertMaterial({ map: barnTex }), barnGable: lam(T.barn, { side: THREE.DoubleSide }), barnRoof: lam('#4f4642'),
    snow: lam('#f4f8fb'), glass: lam('#a9d0e0'), trim: lam('#f2ede2'), dark: lam('#2a2422'), steel: lam(T.snowCap ? '#7d8691' : '#8a929c'), insul: lam('#5c7a8c'),
  };

  // tanah
  const SIZE = 250, SEG = 330;
  const groundTex = ctex(32, 32, (g, w, h) => {   // detail abu-abu: helai, kerikil, retakan (warna dari vertex)
    noise(g, w, h, '#e4e4e4', ['#dadada', '#efefef', '#d2d2d2', '#e9e9e9'], 260);
    for (let i = 0; i < 46; i++) { g.fillStyle = pick(['#c4c4c4', '#f6f6f6', '#cdcdcd']); const x = R(0, w) | 0, y = R(0, h) | 0; g.fillRect(x, y, 1, rnd() < 0.6 ? 2 : 1); }
    for (let i = 0; i < 8; i++) { g.fillStyle = '#b8b8b8'; g.fillRect(R(0, w) | 0, R(0, h) | 0, 2, 1); g.fillStyle = '#fafafa'; g.fillRect(R(0, w) | 0, R(0, h) | 0, 1, 1); }
  }, [SIZE / 3.6, SIZE / 3.6]);
  if (!CLOUD.tex) { CLOUD.tex = ctex(64, 64, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = (vnoise(x / 9, y / 9) * 0.65 + vnoise(x / 4.5 + 9, y / 4.5) * 0.35), i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v * 255; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }, [1, 1]); CLOUD.tex.magFilter = CLOUD.tex.minFilter = THREE.LinearFilter; CLOUD.tex.colorSpace = THREE.NoColorSpace; }
  GRIME.moss.value.set(T.snowCap ? '#e8eef4' : T.grass).lerp(new THREE.Color(T.snowCap ? '#ffffff' : '#3e4a22'), 0.45); GRIME.mud.value.set(T.snowCap ? '#6a6458' : T.dirt).multiplyScalar(0.62);
  CLOUD.k.value = T.weather === 'rain' ? 0.12 : T.snowCap ? 0.22 : 0.3;
  const gg = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG); gg.rotateX(-Math.PI / 2);
  {
    const pos = gg.attributes.position, cols = new Float32Array(pos.count * 3);
    const patchC = new THREE.Color(T.dirt).multiplyScalar(0.82), mossC = new THREE.Color(T.grass).multiplyScalar(0.62).lerp(new THREE.Color(T.snowCap ? '#c8d4e4' : '#4a5a2a'), 0.35), rockC = new THREE.Color(T.rock).multiplyScalar(0.85), sandC = new THREE.Color(T.sand), grass = new THREE.Color(T.grass), dirt = new THREE.Color(T.dirt), rutC = new THREE.Color(T.rut), rampC = new THREE.Color(T.ramp), c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), h = heightAt(x, z);
      pos.setY(i, h);
      const { th, w } = trackW(x, z), f = flat(x, z);
      c.copy(grass).multiplyScalar(clamp(0.92 + 0.035 * h, 0.82, 1.05));
      // bercak organik: lumut gelap, rumput kering & tanah terbuka bertepi tak beraturan
      const n1 = fbm(x * 0.09, z * 0.09), n2 = fbm(x * 0.21 + 40, z * 0.21 - 17);
      c.multiplyScalar(0.84 + 0.3 * n1);
      if (n2 > 0.6) c.lerp(patchC, ss(0.6, 0.68, n2) * 0.75);
      else if (n2 < 0.33) c.lerp(mossC, ss(0.33, 0.25, n2) * 0.55);
      const rut = Math.abs(Math.abs(Math.hypot(x, z) - TR(th)) - 1.1) < 0.28 ? 1 : 0;
      c.lerp(rut ? rutC : dirt, w * f);
      let rp = 0; for (const r0 of RAMPS) rp = Math.max(rp, ramp(angDiff(th, r0) * TR(th)) / RH);
      if (rp > 0.02) c.lerp(rampC, w * f * (0.35 + 0.5 * rp));
      const mh = massH(x, z); if (mh > 0.3) c.lerp(rockC, ss(0.3, 3.5, mh) * (1 - 0.55 * ss(14, 18, mh)));
      const rd = riverD(x, z); if (rd < 6) c.lerp(sandC, ss(6, 3.6, rd));
      cols.set([c.r, c.g, c.b], i * 3);
    }
    gg.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    gg.computeVertexNormals();
  }
  const ground = new THREE.Mesh(gg, cloudify(new THREE.MeshLambertMaterial({ map: groundTex, vertexColors: true })));
  ground.receiveShadow = true; world.add(ground);

  // bangunan
  for (const L of LAYOUT) {
    colliders.push({ x: L.x, z: L.z, r: L.size });
    if (L.type === 'massif' || L.type === 'hill' || L.type === 'palms') { colliders.pop(); colliders.push({ x: L.x, z: L.z, r: L.type === 'massif' ? L.size : L.type === 'palms' ? L.size : 4 }); continue; }
    const n0 = world.children.length, bl0 = blockers.length, so0 = solids.length, de0 = debs.length;
    // dunia sudah kiamat: rumah, kabin & lumbung tinggal reruntuhan hangus
    if (L.type === 'house' || L.type === 'cabin' || L.type === 'barn') ruinedHouseB(L, L.type === 'barn' ? { w: 7, d: 5, wall: MAT.barn } : L.type === 'house' ? { w: 5, d: 4, wall: MAT.wall } : { w: 4, d: 3.4, wall: MAT.wall });
    else if (L.type === 'mbg') signRuin(L, 'mbg');
    else if (L.type === 'kopdes') signRuin(L, 'kopdes');
    else if (L.type === 'ruins') ruinsB(L);
    else if (L.type === 'watch') watchB(L);
    else if (L.type === 'tower') towerB(L);
    else if (L.type === 'pylon') pylonB(L);
    if (BLD_HP[L.type]) { // bangunan yang bisa ditabrak sampai runtuh
      const loose = new Set(debs.slice(de0).map(d => d.o));
      const B = { L, hp: BLD_HP[L.type], cd: 0, dead: false, objs: world.children.slice(n0).filter(o => !loose.has(o) && !o.userData.keep), bl: blockers.slice(bl0), so: solids.slice(so0) };
      B.bl.forEach(b => b.bld = B); B.so.forEach(c => c.bld = B); BLDS.push(B);
    }
    if (L.type === 'barn') { // jerami & peti di depan lumbung
      for (let i = 0; i < 3; i++) { const x = L.x + R(-3.5, 3.5), z = L.z + 4.2 + R(0, 1.5), m = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.1, 10), lam(T.snowCap ? '#d8cfae' : '#e0c060')); m.rotation.set(0, R(0, 6), Math.PI / 2); m.position.set(x, heightAt(x, z) + 0.55, z); addDeb(m, 0.6, 0.6, '#e0c060'); }
      for (let i = 0; i < 2; i++) { const x = L.x - 4.6, z = L.z + R(-2, 2), m = box(0.7, 0.7, 0.7, MAT.wood); m.position.set(x, heightAt(x, z) + 0.35, z); addDeb(m, 0.45, 0.5, '#8a5a32'); }
    }
    if (L.type === 'house' || L.type === 'cabin') for (let i = 0; i < 2; i++) {
      const x = L.x - 2.2 - i * 0.65, z = L.z + 2.5, b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.75, 10), lam('#8a5a32'));
      b.position.set(x, heightAt(x, z) + 0.375, z); addDeb(b, 0.36, 0.8, '#8a5a32');
    }
  }
  if (PYLONS.length > 1) cables();

  // ladang gandum + pagar
  {
    const n = 2400, base = [], mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.8, 0.05).translate(0, 0.4, 0), new THREE.MeshLambertMaterial(), n);
    for (let i = 0; i < n; i++) {
      const w = { x: R(F.x0 + 0.3, F.x1 - 0.3), z: R(F.z0 + 0.3, F.z1 - 0.3), s: R(0.7, 1.25), f: 0, dx: 0, dz: 0 }; base.push(w);
      mesh.setColorAt(i, col.set(pick(T.wheat)));
      dummy.position.set(w.x, 0, w.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, w.s, 1); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    }
    dummy.scale.set(1, 1, 1); mesh.castShadow = mesh.receiveShadow = true; world.add(mesh); WH = { mesh, base };
    const soil = new THREE.Mesh(new THREE.PlaneGeometry(F.x1 - F.x0, F.z1 - F.z0), lam(T.snowCap ? '#cfd6dc' : '#7b5a35'));
    soil.rotation.x = -Math.PI / 2; soil.position.set((F.x0 + F.x1) / 2, 0.01, (F.z0 + F.z1) / 2); soil.receiveShadow = true; world.add(soil);
    const fenceLine = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0), nn = Math.round(len / 1.2), a = Math.atan2(z1 - z0, x1 - x0);
      for (let i = 0; i <= nn; i++) { const p = box(0.12, 0.8, 0.12, MAT.wood); p.position.set(x0 + (x1 - x0) * i / nn, 0.4, z0 + (z1 - z0) * i / nn); addDeb(p, 0.3, 0.35, '#8a5a32'); }
      for (let i = 0; i < nn; i++) for (const y of [0.35, 0.65]) { const r = box(len / nn, 0.07, 0.06, MAT.wood); r.position.set(x0 + (x1 - x0) * (i + 0.5) / nn, y, z0 + (z1 - z0) * (i + 0.5) / nn); r.rotation.y = -a; addDeb(r, 0.45, 0.25, '#8a5a32'); }
    };
    fenceLine(F.x0 - 0.2, F.z0 - 0.2, F.x1 + 0.2, F.z0 - 0.2); fenceLine(F.x1 + 0.2, F.z0 - 0.2, F.x1 + 0.2, F.z1 + 0.2);
    fenceLine(F.x0 - 0.2, F.z1 + 0.2, F.x1 + 0.2, F.z1 + 0.2); fenceLine(F.x0 - 0.2, F.z0 - 0.2, F.x0 - 0.2, F.z1 + 0.2);
  }
  // sungai: pita air yang mengikuti alur, tekstur arus bergerak
  {
    const pts = [], idx = [], uvs = [], HW = 3.3;
    let n = 0;
    for (let x = -LIM - 12; x <= LIM + 12; x += 1.2, n++) {
      const z = RIV.rz(x), k = 1 / Math.hypot(1, RIV.rzp(x)), nx = -RIV.rzp(x) * k, nz = k, y = heightAt(x, z) + riverDepth(x, z) * 0.45;
      pts.push(x - nx * HW, y, z - nz * HW, x + nx * HW, y, z + nz * HW); uvs.push(x / 6, 0, x / 6, 1);
      if (n) { const a = (n - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const tex = ctex(16, 16, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 16, 16); g.fillStyle = 'rgba(255,255,255,.0)'; g.fillStyle = '#d8e8ee'; for (let i = 0; i < 9; i++) g.fillRect((i * 7) % 16, (i * 5) % 16, 3 + (i % 3), 1); }, [1, 1]);
    RIVM = new THREE.MeshLambertMaterial({ color: T.ice ? '#cfe6f0' : T.water, map: tex, transparent: true, opacity: T.ice ? 0.95 : 0.86 });
    const m = new THREE.Mesh(geo, RIVM); m.receiveShadow = true; world.add(m);
  }
  // kolam (es di suasana salju)
  {
    const sand = new THREE.Mesh(new THREE.CircleGeometry(P.r + 0.45, 18), lam(T.sand)); sand.rotation.x = -Math.PI / 2; sand.position.set(P.x, 0.015, P.z); world.add(sand);
    const water = new THREE.Mesh(new THREE.CircleGeometry(P.r, 18), lam(T.water)); water.rotation.x = -Math.PI / 2; water.position.set(P.x, 0.03, P.z); water.receiveShadow = true; world.add(water);
  }
  // genangan air (hujan)
  if (T.puddles) for (let i = 0; i < 60 && puddles.length < 22; i++) {
    const th = R(-Math.PI, Math.PI); if (RAMPS.some(r0 => Math.abs(angDiff(th, r0)) < 0.2)) continue;
    const rr = TR(th) + R(-1.6, 1.6), x = rr * Math.cos(th), z = rr * Math.sin(th), r = R(1, 1.9);
    let y = -9; for (const [ox, oz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) y = Math.max(y, heightAt(x + ox, z + oz));
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 12), lam('#56707d')); m.rotation.x = -Math.PI / 2; m.position.set(x, y + 0.03, z); m.receiveShadow = true; world.add(m);
    puddles.push({ x, z, r });
  }

  // tiang bendera di samping ramp
  for (const r0 of RAMPS) {
    const a = r0 - 0.06, tr = TR(a);
    for (const side of [-1, 1]) {
      const rr = tr + side * 4.6, x = rr * Math.cos(a), z = rr * Math.sin(a), y = heightAt(x, z);
      const pg = new THREE.Group(); pg.position.set(x, y + 0.7, z);
      pg.add(box(0.12, 1.4, 0.12, lam('#f2f2ee')));
      const flag = box(0.04, 0.35, 0.5, lam('#e0412f')); flag.position.set(0, 0.55, 0.25); pg.add(flag);
      addDeb(pg, 0.35, 0.3, '#f2f2ee');
    }
  }

  // pohon (instanced) — posisi diacak, jenis mengikuti suasana
  const nearStuff = (x, z, m) => trackW(x, z).w > 0.02 || flat(x, z) < 0.98 || Math.max(Math.abs(x), Math.abs(z)) > LIM || riverD(x, z) < 4 + m ||
    colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + m);
  const kinds = treeKinds(), types = [...new Set([...Object.keys(T.trees), 'palm', 'pine'])];
  const chooseType = () => { let u = rnd(); for (const k of types) { u -= T.trees[k]; if (u <= 0) return k; } return types[0]; };
  const plan = [];
  for (let tries = 0; tries < 9000 && plan.length < 820; tries++) {
    const x = R(-LIM, LIM), z = R(-LIM, LIM);
    if (nearStuff(x, z, 1.8)) continue;
    // kelompokkan jadi hutan: peluang lebih besar di zona tertentu
    if (Math.sin(x * 0.05 + 2) * Math.cos(z * 0.045) < -0.35 && rnd() < 0.7) continue;
    const type = chooseType(), s = R(0.8, 1.45);
    plan.push({ type, x, z, s, rot: R(0, 6.28) }); colliders.push({ x, z, r: kinds[type].r * s + 0.6 });
  }
  // kebun sawit: baris rapi
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const x = PALM.x + i * 3.8 + (j % 2) * 1.9 + R(-0.3, 0.3), z = PALM.z + j * 3.4 + R(-0.3, 0.3);
    if (trackW(x, z).w > 0.02 || riverD(x, z) < 5 || Math.max(Math.abs(x), Math.abs(z)) > LIM - 2) continue;
    plan.push({ type: 'palm', x, z, s: R(0.9, 1.2), rot: R(0, 6.28) });
  }
  // sawit & pinus di bukit, pinus di puncak gunung
  for (let i = 0; i < 14; i++) { const a = R(0, 6.28), r = R(5, 15), x = HILL.x + Math.cos(a) * r, z = HILL.z + Math.sin(a) * r; if (!nearStuff(x, z, 0.5) || Math.hypot(x - HILL.x, z - HILL.z) > 4.5) plan.push({ type: i % 3 ? 'palm' : 'pine', x, z, s: R(0.9, 1.25), rot: R(0, 6.28) }); }
  for (let i = 0, n = 0; i < 300 && n < 26; i++) { const x = MASS.x + R(-22, 22), z = MASS.z + R(-22, 22); if (massH(x, z) > 12) { plan.push({ type: rnd() < 0.7 ? 'pine' : 'palm', x, z, s: R(0.9, 1.4), rot: R(0, 6.28) }); n++; } }
  for (const type of types) {
    const list = plan.filter(p => p.type === type), kind = kinds[type];
    const meshes = kind.parts.map(p => { const leafy = /leaf|Leaf|snow/.test(p.c); const mat = new THREE.MeshLambertMaterial({ flatShading: true }); if (leafy) windify(mat, 'tree', p.c === 'palmLeaf' ? 1.6 : 1); const im = new THREE.InstancedMesh(p.g, mat, Math.max(1, list.length)); im.castShadow = im.receiveShadow = true; im.count = list.length; world.add(im); return im; });
    treeInst[type] = { kind, meshes };
    const mt = new THREE.Matrix4(), pm = kind.parts.map(partMatrix);
    list.forEach((p, idx) => {
      const y = heightAt(p.x, p.z) - 0.1;
      mt.compose(new V3(p.x, y, p.z), new THREE.Quaternion().setFromAxisAngle(UPV, p.rot), new V3(p.s, p.s, p.s));
      const cols = kind.parts.map(q => treeColor(q.c));
      kind.parts.forEach((q, i) => { meshes[i].setMatrixAt(idx, new THREE.Matrix4().multiplyMatrices(mt, pm[i])); meshes[i].setColorAt(idx, col.set(cols[i])); });
      treesA.push({ type, idx, x: p.x, y, z: p.z, s: p.s, rot: p.rot, r: kind.r * p.s, cols, st: 0, ang: 0, av: 0, axis: new V3(), g: null, q0: null });
    });
  }
  // semak & batu (bisa terlempar)
  const bushGeo = new THREE.IcosahedronGeometry(0.55, 0), rockGeo = new THREE.DodecahedronGeometry(0.35, 0);
  const bushMats = T.bush.map(c => lam(c)), rockMat = lam(T.rock), snowMat = MAT.snow;
  for (let i = 0; i < 700 && debs.length < 600; i++) {
    const x = R(-LIM, LIM), z = R(-LIM, LIM); if (nearStuff(x, z, 0.6)) continue;
    const rock = rnd() < (T.trees.cactus ? 0.65 : 0.5), s = rock ? R(0.6, T.trees.cactus ? 2.0 : 1.4) : R(0.7, 1.4);
    const m = new THREE.Mesh(rock ? rockGeo : bushGeo, rock ? rockMat : pick(bushMats));
    m.scale.set(s, s * (rock ? 0.6 : 0.8), s); m.position.set(x, heightAt(x, z) + (rock ? 0.08 : 0.3 * s), z); m.rotation.y = R(0, 6);
    if (rock && T.snowCap) { const cap = new THREE.Mesh(rockGeo, snowMat); cap.scale.set(0.85, 0.35, 0.85); cap.position.y = 0.22; m.add(cap); }
    addDeb(m, (rock ? 0.3 : 0.45) * s, rock ? 0.9 * s : 0.4 * s, rock ? T.rock : T.bush[0]);
  }
  // rumput & bunga kecil
  // rumput rapat: rumpun helai yang bergoyang tertiup angin & tersibak saat dilindas
  const tN = Math.round(42000 * (matchMedia('(pointer: coarse)').matches ? 0.6 : 1) * Math.max(T.tufts, T.snowCap ? 0.25 : 0));
  if (tN) {
    const pos = [], colA = [];
    for (let k = 0; k < 11; k++) {   // helai = segitiga dua arah (tanpa DoubleSide supaya sisi belakang tidak gelap)
      const a = R(0, 6.28), r = R(0, 0.3), bx = Math.cos(a) * r, bz = Math.sin(a) * r, hgt = R(0.3, 0.72), lean = R(-0.2, 0.2), w = 0.07, ry = R(0, 3.14);
      const cx = Math.cos(ry) * w, cz = Math.sin(ry) * w, tx = bx + lean, tz = bz + lean * 0.5, t = 0.9 + rnd() * 0.35;
      pos.push(bx - cx, 0, bz - cz, bx + cx, 0, bz + cz, tx, hgt, tz, bx + cx, 0, bz + cz, bx - cx, 0, bz - cz, tx, hgt, tz);
      for (let q = 0; q < 2; q++) colA.push(0.55, 0.55, 0.55, 0.55, 0.55, 0.55, t, t, t);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(colA, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    const gm = windify(new THREE.MeshLambertMaterial({ vertexColors: true }), 'grass');
    // dibagi per petak 8×8 supaya yang di luar layar tidak digambar (frustum culling)
    const CH = 8, cw = (2 * LIM + 2) / CH, cells = Array.from({ length: CH * CH }, () => []);
    const base = new THREE.Color(T.tuft), dry = new THREE.Color(T.snowCap ? '#a89a7a' : TK === 'desert' ? '#c8a868' : '#b8a860'), lush = new THREE.Color(T.grass).lerp(base, 0.5);
    let n = 0;
    for (let tries = 0; n < tN && tries < tN * 6; tries++) {
      const x = R(-LIM, LIM), z = R(-LIM, LIM), dn = fbm(x * 0.07 + 3, z * 0.07 + 8);
      if (rnd() > (dn > 0.52 ? 1 : dn > 0.42 ? 0.45 : 0.1)) continue;   // padang rumput lebat di beberapa area
      if (trackW(x, z).w > 0.22 || (x > F.x0 && x < F.x1 && z > F.z0 && z < F.z1) || Math.hypot(x - P.x, z - P.z) < P.r + 0.5 || riverD(x, z) < 3.2 || massH(x, z) > 6) continue;
      if (blockers.some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1)) continue;
      const sc = dn > 0.52 ? R(1.0, 1.7) : R(0.6, 1.1);
      dummy.position.set(x, heightAt(x, z) - 0.02, z); dummy.rotation.set(0, R(0, 6.28), 0); dummy.scale.set(sc, sc * R(0.8, 1.25), sc); dummy.updateMatrix();
      const ci = clamp(Math.floor((x + LIM + 1) / cw), 0, CH - 1) + clamp(Math.floor((z + LIM + 1) / cw), 0, CH - 1) * CH;
      cells[ci].push([dummy.matrix.clone(), col.copy(base).lerp(rnd() < 0.3 ? dry : lush, R(0, 0.7)).multiplyScalar(R(0.85, 1.12)).clone()]); n++;
    }
    dummy.scale.set(1, 1, 1);
    for (const list of cells) {
      if (!list.length) continue;
      const im = new THREE.InstancedMesh(geo, gm, list.length); im.receiveShadow = true;
      list.forEach(([m, c], i) => { im.setMatrixAt(i, m); im.setColorAt(i, c); });
      im.computeBoundingSphere(); im.boundingSphere.radius += 1.5; world.add(im);
    }
  }
  const fN = Math.round(1600 * T.flowers);
  if (fN) {
    const flowers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), new THREE.MeshLambertMaterial(), fN);
    for (let i = 0; i < fN; i++) {
      let x, z; do { x = R(-LIM, LIM); z = R(-LIM, LIM); } while (trackW(x, z).w > 0.3);
      dummy.position.set(x, heightAt(x, z) + 0.1, z); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); flowers.setMatrixAt(i, dummy.matrix);
      flowers.setColorAt(i, col.set(pick(['#f4f1e8', '#f2a5c0', '#f7d64a', '#c9a7f0'])));
    }
    world.add(flowers);
  }
  // cuaca: salju turun / hujan
  if (T.weather) {
    const rain = T.weather === 'rain', n = rain ? 1500 : 1700;
    const geo = rain ? new THREE.BoxGeometry(0.03, 0.9, 0.03) : new THREE.BoxGeometry(0.1, 0.1, 0.1);
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: rain ? '#c9d8e6' : '#ffffff', transparent: rain, opacity: rain ? 0.7 : 1 }), n);
    mesh.frustumCulled = false; world.add(mesh);
    const d = Array.from({ length: n }, () => ({ x: R(-36, 36), y: R(0, 24), z: R(-36, 36), ph: R(0, 6.28) }));
    precip = { mesh, d, rain };
  }
  world.traverse(o => { if (o.isMesh && o !== ground && !o.isInstancedMesh) { o.castShadow = true; o.receiveShadow = true; } });
  drawMiniBase();
}

// ================= peta mini =================
const mini = document.getElementById('mini'), mctx = mini.getContext('2d'), miniBase = document.createElement('canvas');
const MS = 150; mini.width = miniBase.width = MS * 2; mini.height = miniBase.height = MS * 2;
const toMini = (x, z) => [(x / (LIM + 12) * 0.5 + 0.5) * MS * 2, (z / (LIM + 12) * 0.5 + 0.5) * MS * 2];
function drawMiniBase() {
  const g = miniBase.getContext('2d'), S2 = MS * 2;
  g.clearRect(0, 0, S2, S2);
  g.fillStyle = T.grass; g.beginPath(); g.arc(S2 / 2, S2 / 2, S2 / 2, 0, 7); g.fill();
  g.strokeStyle = T.dirt; g.lineWidth = 9; g.beginPath();
  for (let i = 0; i <= 160; i++) { const th = i / 160 * Math.PI * 2 - Math.PI, [x, y] = toMini(TR(th) * Math.cos(th), TR(th) * Math.sin(th)); i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
  g.fillStyle = '#e0412f'; for (const r0 of RAMPS) { const [x, y] = toMini(TR(r0) * Math.cos(r0), TR(r0) * Math.sin(r0)); g.fillRect(x - 4, y - 4, 8, 8); }
  g.strokeStyle = 'rgba(40,40,46,.55)'; g.lineWidth = 2; g.beginPath(); PYLONS.forEach((p, i) => { const [x, y] = toMini(p.x, p.z); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
  // sungai, gunung, bukit, kebun sawit
  g.strokeStyle = T.water; g.lineWidth = 6; g.beginPath(); for (let x = -LIM - 12; x <= LIM + 12; x += 4) { const [mx, my] = toMini(x, RIV.rz(x)); x > -LIM - 12 ? g.lineTo(mx, my) : g.moveTo(mx, my); } g.stroke();
  { const [mx, my] = toMini(MASS.x, MASS.z); g.fillStyle = '#7a746c'; g.beginPath(); g.arc(mx, my, 24 / (LIM + 12) * MS, 0, 7); g.fill(); }
  { const [mx, my] = toMini(HILL.x, HILL.z); g.fillStyle = 'rgba(70,90,40,.6)'; g.beginPath(); g.arc(mx, my, 14 / (LIM + 12) * MS, 0, 7); g.fill(); }
  { const [mx, my] = toMini(PALM.x, PALM.z); g.fillStyle = 'rgba(50,110,40,.7)'; g.fillRect(mx - 12, my - 12, 24, 24); }
  for (const L of LAYOUT) {
    if (L.type === 'massif' || L.type === 'hill' || L.type === 'palms') continue;
    const [x, y] = toMini(L.x, L.z);
    g.fillStyle = L.type === 'mbg' ? '#1f5fa8' : L.type === 'kopdes' ? '#c62828' : L.type === 'pond' ? T.water : L.type === 'field' ? '#e3c25c' : L.type === 'pylon' ? '#3a3a40' : '#5a3822';
    const s = L.type === 'pylon' ? 4 : L.type === 'tower' || L.type === 'watch' ? 7 : 9;
    g.fillRect(x - s / 2, y - s / 2, s, s);
  }
}
function drawMini() {
  const S2 = MS * 2;
  mctx.clearRect(0, 0, S2, S2);
  mctx.save();
  mctx.translate(S2 / 2, S2 / 2);
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  mctx.rotate(-Math.PI / 2 - Math.atan2(fz, fx));   // arah depan kamera = atas peta
  mctx.translate(-S2 / 2, -S2 / 2);
  mctx.beginPath(); mctx.arc(S2 / 2, S2 / 2, S2 / 2 - 1, 0, 7); mctx.clip();
  mctx.drawImage(miniBase, 0, 0);
  miniDots(mctx);
  const [cx, cy] = toMini(S.x, S.z);
  mctx.translate(cx, cy); mctx.rotate(Math.atan2(Math.cos(S.hd), Math.sin(S.hd)));
  mctx.fillStyle = '#ffffff'; mctx.strokeStyle = '#1a1a1a'; mctx.lineWidth = 3;
  mctx.beginPath(); mctx.moveTo(11, 0); mctx.lineTo(-7, 7); mctx.lineTo(-3, 0); mctx.lineTo(-7, -7); mctx.closePath(); mctx.stroke(); mctx.fill();
  mctx.restore();
}

