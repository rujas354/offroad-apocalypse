// ================= input =================
const isTouch = matchMedia('(pointer: coarse)').matches;
const K = { gas: 0, brake: 0, left: 0, right: 0, hb: 0, joy: 0, fire: 0 };
let autoGas = isTouch;
const KEYMAP = { arrowup: 'gas', w: 'gas', arrowdown: 'brake', s: 'brake', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', ' ': 'hb', h: 'fire', f: 'fire' };
window.__keys = K;
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input')) return;
  const k = e.key.toLowerCase();
  if (KEYMAP[k]) { K[KEYMAP[k]] = 1; e.preventDefault(); if (KEYMAP[k] === 'fire' && !e.repeat) K.fireQ = 1; }
  if (k === 'v' && !e.repeat) toggleSiren();
  if (k === 'q') rotate(-1); if (k === 'e') rotate(1); if (k === 'r') resetCar();
});
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (KEYMAP[k]) K[KEYMAP[k]] = 0; });
addEventListener('blur', () => { for (const k in K) K[k] = 0; });
document.querySelectorAll('[data-k]').forEach(b => {
  const on = e => { e.preventDefault(); K[b.dataset.k] = 1; if (b.dataset.k === 'fire') K.fireQ = 1; b.setAttribute('aria-pressed', 'true'); };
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
  renderer.shadowMap.type = MODE === 'smooth' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap; renderer.shadowMap.needsUpdate = true;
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
  if (MODE === 'smooth') msaa.setSize(Math.round(w * dpr), Math.round(h * dpr));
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
  sun.position.set(tgt.x + T.sunDir[0], tgt.y + T.sunDir[1], tgt.z + T.sunDir[2]); sun.target.position.copy(tgt);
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
// mode 3D halus: render dengan MSAA 4× lalu sedikit color grading + vignette
const msaa = new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType });
const grade = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: msaa.texture }, night: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    uniform sampler2D tScene; uniform float night; varying vec2 vUv;
    vec3 srgb(vec3 c){ c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec3 c = srgb(texture2D(tScene, vUv).rgb);
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 1.12);                       // sedikit lebih jenuh
      c = (c - 0.5) * 1.06 + 0.5;                       // sedikit lebih kontras
      c += vec3(0.012, 0.006, -0.01) * (1.0 - night);   // hangat di siang hari
      vec2 d = vUv - 0.5; c *= 1.0 - dot(d, d) * (0.55 + night * 0.5); // vignette
      gl_FragColor = vec4(c, 1.0);
    }`,
  depthTest: false, depthWrite: false,
});
const gradeScene = new THREE.Scene(); gradeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), grade));
const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const camRO = new ResizeObserver(resize); camRO.observe(canvas);
function renderFrame() {
  if (MODE === 'ascii') {
    renderer.setRenderTarget(rt); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.render(postScene, postCam);
  } else if (MODE === 'smooth') {
    grade.uniforms.night.value = typeof TIME !== 'undefined' ? TIME.night : 0;
    renderer.setRenderTarget(msaa); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.render(gradeScene, postCam);
  } else { renderer.setRenderTarget(null); renderer.render(scene, cam); }
}

