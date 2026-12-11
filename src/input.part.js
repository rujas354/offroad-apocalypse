// ================= input =================
const isTouch = matchMedia('(pointer: coarse)').matches;
const K = { gas: 0, brake: 0, left: 0, right: 0, hb: 0, joy: 0, fire: 0, boost: 0, horn: 0 };
let autoGas = isTouch;
const KEYMAP = { arrowup: 'gas', w: 'gas', arrowdown: 'brake', s: 'brake', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', ' ': 'hb', f: 'fire', h: 'horn', shift: 'boost' };
window.__keys = K;
const edge = k => { if (k === 'fire') K.fireQ = 1; if (k === 'horn') K.hornQ = 1; };
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input')) return;
  const k = e.key.toLowerCase();
  if (KEYMAP[k]) { K[KEYMAP[k]] = 1; e.preventDefault(); if (!e.repeat) edge(KEYMAP[k]); }
  if (k === 'q') rotate(-1); if (k === 'e') rotate(1); if (k === 'r') resetCar();
});
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (KEYMAP[k]) K[KEYMAP[k]] = 0; });
addEventListener('blur', () => { for (const k in K) K[k] = 0; });
let triedLandscape = false;
async function goLandscape() {
  if (triedLandscape) return; triedLandscape = true;
  try { await document.documentElement.requestFullscreen?.(); await screen.orientation?.lock?.('landscape'); } catch (e) { /* tidak didukung: pakai petunjuk putar HP */ }
}
// tombol sentuh ala game mobile: tiap tombol bisa ditekan bersamaan (multi-touch)
document.querySelectorAll('[data-k]').forEach(b => {
  const k = b.dataset.k; let ids = new Set();
  const on = e => { e.preventDefault(); goLandscape(); ids.add(e.pointerId); try { b.setPointerCapture(e.pointerId); } catch (_) {} K[k] = 1; edge(k); b.setAttribute('aria-pressed', 'true'); };
  const off = e => { ids.delete(e.pointerId); if (ids.size) return; K[k] = 0; b.setAttribute('aria-pressed', 'false'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  b.addEventListener('contextmenu', e => e.preventDefault());
});
const autoBtn = document.getElementById('autobtn');
const syncAuto = () => { autoBtn?.setAttribute('aria-pressed', autoGas ? 'true' : 'false'); const c = document.getElementById('autogas'); if (c) c.checked = autoGas; };
autoBtn?.addEventListener('pointerdown', e => { e.preventDefault(); goLandscape(); autoGas = !autoGas; syncAuto(); say(autoGas ? '🅰 Gas otomatis NYALA' : '🅰 Gas otomatis mati — tahan ▲ untuk gas'); });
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
let PAUSED = false;
const setOpen = o => {
  panel.hidden = !o; gear.setAttribute('aria-expanded', o);
  PAUSED = o; document.body.classList.toggle('paused', o);
  if (o) for (const k in K) K[k] = 0;   // lepas semua tombol supaya mobil tidak melonjak saat lanjut
  document.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', 'false'));
};
gear.onclick = () => setOpen(panel.hidden);
document.getElementById('closeset').onclick = () => setOpen(false);
addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
const agIn = document.getElementById('autogas');
agIn.checked = autoGas; agIn.onchange = () => { autoGas = agIn.checked; syncAuto(); }; syncAuto();

// ================= render: piksel saja =================
// scene dirender kecil (± 640 piksel lebar, skala bulat terhadap piksel layar) lalu di-grade:
// tone map filmic, bayangan dingin / highlight hangat, bloom, vignette
let rtH = 1, rtW = 1;
const lowRT = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: THREE.HalfFloatType });
function resize() {
  // piksel game = kelipatan BULAT piksel layar asli → tajam, tidak ada piksel yang lebih lebar dari tetangganya
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = window.devicePixelRatio || 1, dw = w * dpr, dh = h * dpr;
  const P = Math.max(2, Math.round(Math.max(dw, dh * 1.25) / 640)); PIX = P / dpr;
  rtW = Math.ceil(dw / P); rtH = Math.ceil(dh / P);
  renderer.setPixelRatio(1); renderer.setSize(rtW, rtH, false); lowRT.setSize(rtW, rtH);
  grade.uniforms.texel.value.set(1 / rtW, 1 / rtH);
  const a = w / h; cam.top = viewH / 2; cam.bottom = -viewH / 2; cam.left = -viewH * a / 2; cam.right = viewH * a / 2; cam.updateProjectionMatrix();
}
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const grade = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: lowRT.texture }, texel: { value: new THREE.Vector2(1, 1) }, night: { value: 0 }, dusk: { value: 0 }, tilt: { value: 0.0 }, wet: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    uniform sampler2D tScene; uniform vec2 texel; uniform float night, dusk, tilt, wet; varying vec2 vUv;
    vec3 srgb(vec3 c){ c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    vec3 filmic(vec3 x){ x *= 0.92; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    vec3 tap(vec2 o){ return texture2D(tScene, vUv + o * texel).rgb; }
    void main(){
      vec3 c = tap(vec2(0.0));
      // tilt-shift: tepi atas & bawah sedikit kabur → kesan diorama miniatur
      float ty = smoothstep(0.30, 0.5, abs(vUv.y - 0.5)) * tilt;
      if (ty > 0.01) {
        vec3 b = (tap(vec2(1.5, 0.0)) + tap(vec2(-1.5, 0.0)) + tap(vec2(0.0, 1.5)) + tap(vec2(0.0, -1.5))
                + tap(vec2(1.1, 1.1)) + tap(vec2(-1.1, 1.1)) + tap(vec2(1.1, -1.1)) + tap(vec2(-1.1, -1.1))) * 0.125;
        c = mix(c, b, ty);
      }
      // bloom kecil: hanya bagian sangat terang (lampu, api, jendela)
      vec3 bl = vec3(0.0);
      // ambang tinggi di siang hari (tanah terang tidak ikut berpendar), malam: pendar lebar & lembut
      float th = mix(1.35, 0.7, night);
      for (int i = 0; i < 8; i++) { float a = float(i) * 0.785 + 0.39; vec2 d = vec2(cos(a), sin(a));
        bl += max(tap(d * 3.0) - th, 0.0) * 0.5 + max(tap(d * 7.0) - th, 0.0) * 0.35 + max(tap(d * 13.0) - th, 0.0) * 0.25; }
      c = c / (1.0 + max(c - 1.6, 0.0) * 0.5) + bl * (0.06 + night * 0.12);
      c = filmic(c);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // split toning: bayangan biru-ungu, highlight hangat (lebih kuat saat senja)
      vec3 cool = mix(vec3(0.10, 0.14, 0.32), vec3(0.06, 0.10, 0.30), night), warm = mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.55, 0.25), dusk);
      c += cool * pow(1.0 - l, 3.0) * (0.13 + night * 0.10);
      c = mix(c, c * warm * 1.25, smoothstep(0.45, 1.0, l) * (0.18 + dusk * 0.25) * (1.0 - night));
      c = mix(vec3(l), c, 0.86 - night * 0.18 - wet * 0.1);     // saturasi sedikit diredam
      c = (c - 0.5) * 1.12 + 0.5;
      vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * (0.75 + night * 0.6); // vignette
      gl_FragColor = vec4(srgb(c), 1.0);
    }`,
  depthTest: false, depthWrite: false,
});
const gradeScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
gradeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), grade));
const camRO = new ResizeObserver(resize); camRO.observe(canvas);
window.__zoom = v => { viewH = v; resize(); };

const camT = new THREE.Vector3(S.x, S.y, S.z), tgt = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), dir = new THREE.Vector3();
function placeCamera(dt) {
  camT.x = damp(camT.x, S.x + S.vx * 0.3, 4, dt); camT.z = damp(camT.z, S.z + S.vz * 0.3, 4, dt); camT.y = damp(camT.y, S.y, 3, dt);
  tgt.copy(camT);
  if (S.shake > 0) { tgt.x += R(-1, 1) * S.shake * 0.15; tgt.z += R(-1, 1) * S.shake * 0.15; }
  dir.set(Math.sin(yaw) * Math.cos(PITCH), Math.sin(PITCH), Math.cos(yaw) * Math.cos(PITCH));
  cam.position.copy(tgt).addScaledVector(dir, 80); cam.lookAt(tgt); cam.updateMatrixWorld();
  { // kunci ke grid piksel agar tidak berkilau
    const py = viewH / rtH, pxx = (cam.right - cam.left) / rtW;
    right.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
    const a = tgt.dot(right), b = tgt.dot(up);
    cam.position.addScaledVector(right, Math.round(a / pxx) * pxx - a).addScaledVector(up, Math.round(b / py) * py - b);
    cam.updateMatrixWorld();
  }
  sun.position.set(tgt.x + T.sunDir[0], tgt.y + T.sunDir[1], tgt.z + T.sunDir[2]); sun.target.position.copy(tgt);
}

function renderFrame() {
  if (typeof TIME !== 'undefined') { grade.uniforms.night.value = TIME.night; grade.uniforms.dusk.value = Math.max(0, 1 - Math.abs(TIME.night - 0.4) * 3) + (TK === 'sunset' ? 0.6 : 0); }
  grade.uniforms.wet.value = T.weather === 'rain' ? 1 : 0;
  renderer.setRenderTarget(lowRT); renderer.render(scene, cam);
  renderer.setRenderTarget(null); renderer.render(gradeScene, postCam);
}

