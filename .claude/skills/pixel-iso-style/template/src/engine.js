// Engine: renderer, camera, pixel/ASCII/smooth modes, themes, terrain, dust, input, HUD helpers.
// This file owns "the look". Change game content in scene.js instead.
import * as THREE from 'three';
export { THREE };

// ---------- utils ----------
let seed = 7;
export const setSeed = s => { seed = s; };
export const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const R = (a, b) => a + rnd() * (b - a);
export const pick = a => a[Math.floor(rnd() * a.length)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const lam = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra });
export const glow = color => new THREE.MeshBasicMaterial({ color });
export const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
export const cyl = (rt, rb, h, n, m) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, n), m);
export const at = (g, m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
export function ctex(w, h, fn, rep) { // tiny pixel texture drawn on a canvas
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
export const dummy = new THREE.Object3D(), col = new THREE.Color();

// ---------- themes ----------
export const THEMES = {
  wasteland: { n: 'Kiamat', bg: '#8d8a6a', sky: '#ddd6bc', gnd: '#4a4436', hemiI: 1.2, sun: '#ffe2b8', sunI: 2.1, sunDir: [-14, 20, 8], grass: '#8c8a5c', dirt: '#8f7a5c', dust: '#a8957a', leaf: ['#45553a', '#3c4b33', '#4f5a3c'], rock: '#8a8580', fog: '#aaa58c' },
  normal: { n: 'Normal', bg: '#5f9440', sky: '#e4f3ff', gnd: '#4d6b30', hemiI: 1.25, sun: '#fff0d2', sunI: 2.4, sunDir: [-12, 22, 7], grass: '#6aa646', dirt: '#b48d5c', dust: '#d8c49a', leaf: ['#2f6b3a', '#3a7d43', '#3f8a3c'], rock: '#a3a3ae' },
  snow: { n: 'Salju', bg: '#dfe8ef', sky: '#eef6ff', gnd: '#9fb3c4', hemiI: 1.35, sun: '#ffffff', sunI: 1.9, sunDir: [-12, 22, 7], grass: '#eef3f7', dirt: '#c9d3dc', dust: '#ffffff', leaf: ['#2c5a40', '#335f47'], rock: '#8e98a8', fog: '#e9f0f5', snowCap: true },
  desert: { n: 'Gurun', bg: '#e6c88f', sky: '#fff1d6', gnd: '#b08a50', hemiI: 1.3, sun: '#fff0d0', sunI: 2.8, sunDir: [-10, 24, 6], grass: '#e2c387', dirt: '#c99a5e', dust: '#e8cf98', leaf: ['#5f8f4a', '#6a9a52'], rock: '#c98b5a' },
  sunset: { n: 'Senja', bg: '#c98a5a', sky: '#ffc9a0', gnd: '#4a3a40', hemiI: 1.1, sun: '#ffa860', sunI: 2.6, sunDir: [-26, 11, 12], grass: '#7f9a42', dirt: '#b8875a', dust: '#e0b88a', leaf: ['#d9822b', '#c4532a', '#3d5e34'], rock: '#a89a9a' },
};
export const theme = { key: 'wasteland', T: THEMES.wasteland };
try { const s = localStorage.getItem('pix-theme'); if (THEMES[s]) { theme.key = s; theme.T = THEMES[s]; } } catch (_) { /* ignore */ }

// ---------- renderer & scene ----------
export const canvas = document.getElementById('game');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
export const scene = new THREE.Scene(); scene.background = new THREE.Color();
export const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 300);
export const view = { PIX: 2, viewH: 22, yaw: Math.PI / 4, yawT: Math.PI / 4, mode: 'pixel', shake: 0 };
const PITCH = THREE.MathUtils.degToRad(50);
export const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2); scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 110 }); sun.shadow.bias = -0.0008;
scene.add(sun, sun.target);
export function applyTheme() {
  const T = theme.T;
  hemi.color.set(T.sky); hemi.groundColor.set(T.gnd); hemi.intensity = T.hemiI; sun.color.set(T.sun); sun.intensity = T.sunI;
  scene.background.set(T.bg); scene.fog = T.fog ? new THREE.Fog(T.fog, 72, 128) : null;
}

// ---------- terrain ----------
export const heightAt = (x, z) => 2.2 * Math.sin(x * 0.045 + 1) * Math.cos(z * 0.04 - 0.5) + 0.9 * Math.sin(x * 0.11 + z * 0.09) + 0.35 * Math.sin(x * 0.27 - z * 0.23);
export function makeGround(size = 200, seg = 220, colorAt = null) {
  const T = theme.T, g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, cols = new Float32Array(pos.count * 3), grass = new THREE.Color(T.grass), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = heightAt(x, z); pos.setY(i, h);
    c.copy(grass).multiplyScalar(clamp(0.92 + 0.035 * h, 0.82, 1.05)); if (colorAt) colorAt(x, z, c);
    cols.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals();
  const tex = ctex(16, 16, (q) => { q.fillStyle = '#f2f2f2'; q.fillRect(0, 0, 16, 16); for (let i = 0; i < 70; i++) { q.fillStyle = pick(['#e6e6e6', '#ffffff', '#dddddd']); q.fillRect(R(0, 16) | 0, R(0, 16) | 0, 1, 1); } }, [size / 2, size / 2]);
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex, vertexColors: true })); m.receiveShadow = true; return m;
}

// ---------- dust particles (cubes that grow then shrink) ----------
const DUSTN = 600;
const dust = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#ffffff'), DUSTN);
for (let i = 0; i < DUSTN; i++) dust.setColorAt(i, col.set('#ffffff'));
dust.frustumCulled = false; dust.castShadow = true; scene.add(dust);
const dp = Array.from({ length: DUSTN }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 1, max: 1, s: 0.3 })); let dI = 0;
export function puff(x, y, z, spread, n, up = 1, color = theme.T.dust, big = 1) {
  for (let i = 0; i < n; i++) {
    const p = dp[dI = (dI + 1) % DUSTN]; dust.setColorAt(dI, col.set(color).multiplyScalar(R(0.9, 1.05))); dust.instanceColor.needsUpdate = true;
    Object.assign(p, { x: x + R(-0.3, 0.3), y: y + 0.1, z: z + R(-0.3, 0.3), vx: R(-spread, spread), vy: R(0.4, 1.4) * up, vz: R(-spread, spread), life: 0, max: R(0.8, 1.7), s: R(0.3, 0.65) * big });
  }
}
export function updateDust(dt) {
  dp.forEach((p, i) => {
    if (p.life < p.max) { p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vx *= 0.95; p.vz *= 0.95; p.vy *= 0.96; }
    const u = p.life / p.max, k = p.life < p.max ? p.s * (0.55 + 1.1 * Math.min(1, u * 3)) * (1 - u * u) : 0;
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(u, u * 0.7, 0); dummy.scale.setScalar(k + 1e-4); dummy.updateMatrix(); dust.setMatrixAt(i, dummy.matrix);
  });
  dust.instanceMatrix.needsUpdate = true; dummy.scale.set(1, 1, 1);
}

// ---------- input: keyboard + floating joystick + buttons ----------
export const K = { up: 0, down: 0, left: 0, right: 0, act: 0, jx: 0, jy: 0 };
const KEYMAP = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', ' ': 'act' };
addEventListener('keydown', e => { if (e.target.closest?.('input')) return; const k = e.key.toLowerCase(); if (KEYMAP[k]) { K[KEYMAP[k]] = 1; e.preventDefault(); } if (k === 'q') rotateCam(-1); if (k === 'e') rotateCam(1); });
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (KEYMAP[k]) K[KEYMAP[k]] = 0; });
document.querySelectorAll('[data-k]').forEach(b => {
  const on = e => { e.preventDefault(); K[b.dataset.k] = 1; }, off = () => { K[b.dataset.k] = 0; };
  b.addEventListener('pointerdown', on); ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, off));
});
{
  const joy = document.getElementById('joy'), base = document.getElementById('jbase'), knob = document.getElementById('jknob'); let id = null, ox = 0, oy = 0;
  joy?.addEventListener('pointerdown', e => { id = e.pointerId; ox = e.clientX; oy = e.clientY; try { joy.setPointerCapture(id); } catch (_) { /* ignore */ } base.hidden = false; base.style.transform = `translate(${ox - 55}px,${oy - 55}px)`; document.querySelector('.jhint')?.remove(); });
  joy?.addEventListener('pointermove', e => { if (e.pointerId !== id) return; let dx = e.clientX - ox, dy = e.clientY - oy; const d = Math.hypot(dx, dy), m = 40; if (d > m) { dx *= m / d; dy *= m / d; } knob.style.transform = `translate(${dx}px,${dy}px)`; K.jx = dx / m; K.jy = dy / m; });
  const end = e => { if (e.pointerId !== id) return; id = null; base.hidden = true; knob.style.transform = ''; K.jx = K.jy = 0; };
  joy?.addEventListener('pointerup', end); joy?.addEventListener('pointercancel', end);
}
export function rotateCam(d) { view.yawT += d * Math.PI / 2; }
addEventListener('wheel', e => { view.viewH = clamp(view.viewH * (e.deltaY > 0 ? 1.1 : 0.9), 12, 40); resize(); }, { passive: true });

// ---------- HUD helpers ----------
const toast = document.getElementById('toast'); let toastT = 0;
export const say = msg => { toast.textContent = msg; toast.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => toast.hidden = true, 3500); };
const popEl = document.getElementById('pop'); let popT = 0;
export const pop = (msg, big) => { popEl.textContent = msg; popEl.classList.toggle('big', !!big); popEl.hidden = false; clearTimeout(popT); popT = setTimeout(() => popEl.hidden = true, 900); };
{ // fullscreen + settings panel + render modes + pixel slider + themes
  const fs = document.getElementById('fs'), fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  fs.onclick = async () => { try { if (fsEl()) return void await (document.exitFullscreen || document.webkitExitFullscreen).call(document); const el = document.documentElement; await (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' }); try { await screen.orientation?.lock?.('landscape'); } catch (_) { /* ignore */ } } catch (_) { say('Layar penuh ditolak browser. Buka di tab sendiri.'); } };
  document.addEventListener('fullscreenchange', () => { fs.textContent = fsEl() ? '✕' : '⛶'; });
  const gear = document.getElementById('gear'), panel = document.getElementById('settings');
  const setOpen = o => { panel.hidden = !o; gear.setAttribute('aria-expanded', o); };
  gear.onclick = () => setOpen(panel.hidden); document.getElementById('closeset').onclick = () => setOpen(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  const pixIn = document.getElementById('pixsize'), pixOut = document.getElementById('pixval');
  pixIn.oninput = () => { view.PIX = +pixIn.value; pixOut.textContent = view.PIX + '×'; resize(); };
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { view.mode = b.dataset.mode; document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)); pixIn.disabled = view.mode !== 'pixel'; resize(); });
  document.getElementById('rl').onclick = () => rotateCam(-1); document.getElementById('rr').onclick = () => rotateCam(1);
  document.getElementById('zi').onclick = () => { view.viewH = clamp(view.viewH * 0.85, 12, 40); resize(); };
  document.getElementById('zo').onclick = () => { view.viewH = clamp(view.viewH * 1.15, 12, 40); resize(); };
  document.getElementById('playanyway')?.addEventListener('click', () => document.body.classList.add('portrait-ok'));
}
export function themeButtons(onChange) {
  const row = document.getElementById('themes');
  row.innerHTML = Object.entries(THEMES).map(([k, t]) => `<button data-theme="${k}" aria-pressed="${k === theme.key}">${t.n}</button>`).join('');
  row.querySelectorAll('button').forEach(b => b.onclick = () => {
    theme.key = b.dataset.theme; theme.T = THEMES[theme.key];
    row.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    try { localStorage.setItem('pix-theme', theme.key); } catch (_) { /* ignore */ }
    applyTheme(); onChange();
  });
}

// ---------- size, camera follow + texel snap ----------
let rtW = 1, rtH = 1, cols = 1, rows = 1;
const CW = 6, CH = 10;
const rt = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: THREE.HalfFloatType });
export function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio, 2);
  cols = Math.ceil(w / CW); rows = Math.ceil(h / CH); rt.setSize(cols, rows); post.uniforms.grid.value.set(cols, rows);
  const px = view.mode === 'pixel' ? view.PIX : 1;
  if (px === 1) { renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); rtW = w * dpr; rtH = h * dpr; }
  else { renderer.setPixelRatio(1); renderer.setSize(Math.ceil(w / px), Math.ceil(h / px), false); rtW = Math.ceil(w / px); rtH = Math.ceil(h / px); }
  if (view.mode === 'ascii') { rtW = cols; rtH = rows; }
  const a = w / h; cam.top = view.viewH / 2; cam.bottom = -view.viewH / 2; cam.left = -view.viewH * a / 2; cam.right = view.viewH * a / 2; cam.updateProjectionMatrix();
}
const camT = new THREE.Vector3(), tgt = new THREE.Vector3(), rgt = new THREE.Vector3(), upv = new THREE.Vector3(), dir = new THREE.Vector3();
export function follow(x, y, z, vx, vz, dt, snapNow = false) {
  view.yaw = damp(view.yaw, view.yawT, 8, dt);
  if (snapNow) camT.set(x, y, z);
  camT.x = damp(camT.x, x + vx * 0.3, 4, dt); camT.z = damp(camT.z, z + vz * 0.3, 4, dt); camT.y = damp(camT.y, y, 3, dt);
  tgt.copy(camT); if (view.shake > 0) { tgt.x += R(-1, 1) * view.shake * 0.15; tgt.z += R(-1, 1) * view.shake * 0.15; view.shake = Math.max(0, view.shake - dt * 2.5); }
  dir.set(Math.sin(view.yaw) * Math.cos(PITCH), Math.sin(PITCH), Math.cos(view.yaw) * Math.cos(PITCH));
  cam.position.copy(tgt).addScaledVector(dir, 80); cam.lookAt(tgt); cam.updateMatrixWorld();
  if (view.mode !== 'smooth') { // snap to the texel grid → no shimmering
    const py = view.viewH / rtH, pxx = (cam.right - cam.left) / rtW;
    rgt.setFromMatrixColumn(cam.matrixWorld, 0); upv.setFromMatrixColumn(cam.matrixWorld, 1);
    const a = tgt.dot(rgt), b = tgt.dot(upv);
    cam.position.addScaledVector(rgt, Math.round(a / pxx) * pxx - a).addScaledVector(upv, Math.round(b / py) * py - b); cam.updateMatrixWorld();
  }
  const sd = theme.T.sunDir; sun.position.set(tgt.x + sd[0], tgt.y + sd[1], tgt.z + sd[2]); sun.target.position.copy(tgt);
}
// screen-relative movement: returns world-space direction for "up/right on screen"
export function screenDir(ix, iy) { const fx = -Math.sin(view.yaw), fz = -Math.cos(view.yaw); return [ix * -fz + iy * fx, ix * fx + iy * fz]; }

// ---------- bright ASCII mode (GPU) ----------
const SETS = [" ,.'\";:|", " .-~~==≈", " ..'!|/l", " .-=++#%", " .:-+*#@"];
const GW = 24, GH = 40, atlasCv = document.createElement('canvas'); atlasCv.width = GW * 8; atlasCv.height = GH * SETS.length;
const atlas = new THREE.CanvasTexture(atlasCv); atlas.minFilter = atlas.magFilter = THREE.LinearFilter; atlas.generateMipmaps = false;
function drawAtlas() { const g = atlasCv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, atlasCv.width, atlasCv.height); g.fillStyle = '#fff'; g.font = `700 ${GH * 0.8}px "JetBrains Mono", ui-monospace, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; SETS.forEach((s, r) => [...s].forEach((ch, c) => g.fillText(ch, c * GW + GW / 2, r * GH + GH / 2))); atlas.needsUpdate = true; }
drawAtlas(); document.fonts?.load('600 20px "JetBrains Mono"').then(drawAtlas).catch(() => {});
const post = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: rt.texture }, tAtlas: { value: atlas }, grid: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D tScene, tAtlas; uniform vec2 grid; varying vec2 vUv;
    vec3 hsl(vec3 c){ float mx=max(c.r,max(c.g,c.b)), mn=min(c.r,min(c.g,c.b)), l=(mx+mn)*.5, d=mx-mn; if(d<1e-4) return vec3(0.,0.,l);
      float s=d/(1.-abs(2.*l-1.)), h; if(mx==c.r) h=mod((c.g-c.b)/d,6.); else if(mx==c.g) h=(c.b-c.r)/d+2.; else h=(c.r-c.g)/d+4.; return vec3(mod(h*60.+360.,360.),s,l); }
    void main(){ vec2 g=vUv*grid, cell=floor(g), lc=fract(g);
      vec3 c=pow(clamp(texture2D(tScene,(cell+.5)/grid).rgb,0.,1.),vec3(1./2.2)); vec3 q=hsl(c);
      float set = q.y<.18 ? 4. : (q.x>=180.&&q.x<260.) ? 1. : (q.x>=75.&&q.x<180.) ? 0. : (q.x>=38.&&q.x<75.) ? ((q.y>.45&&q.z>.45)?2.:0.) : 3.;
      float lvl=min(7.,floor(clamp((.78-q.z)/.62,0.,1.)*8.));
      float a=texture2D(tAtlas,vec2((lvl+lc.x)/8.,1.-(set+1.-lc.y)/${SETS.length.toFixed(1)})).r;
      gl_FragColor=vec4(mix(c*.72+vec3(.25,.24,.22), c*.3, a),1.); }`,
  depthTest: false, depthWrite: false,
});
const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
new ResizeObserver(resize).observe(canvas);
export function render() {
  if (view.mode === 'ascii') { renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(postScene, postCam); }
  else { renderer.setRenderTarget(null); renderer.render(scene, cam); }
}
