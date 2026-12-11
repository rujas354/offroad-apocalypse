// Synthesized sound (Web Audio, no audio files). Starts on the first user gesture.
let ac = null, master = null, noise = null, on = true, vol = 0.7;
try { const o = JSON.parse(localStorage.getItem('pix-sound') || 'null'); if (o) { on = !!o.on; vol = +o.vol; } } catch (_) { /* ignore */ }
const save = () => { try { localStorage.setItem('pix-sound', JSON.stringify({ on, vol })); } catch (_) { /* ignore */ } };
const rr = (a, b) => a + Math.random() * (b - a);
const last = {}; const gate = (k, s) => { const n = performance.now(); if (n - (last[k] || 0) < s * 1000) return false; last[k] = n; return true; };
function start() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = on ? vol : 0;
  const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  loops.forEach(f => f());
}
['pointerdown', 'keydown', 'touchstart'].forEach(e => addEventListener(e, start, { capture: true, passive: true }));
const loops = [];
export function tone(f0, f1, dur, type = 'sine', g = 0.3, delay = 0) {
  if (!ac || !on) return; const t = ac.currentTime + delay, o = ac.createOscillator(), gn = ac.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + 0.008); gn.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(gn); gn.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
export function burst(dur, type, f, g = 0.3, q = 1, f1 = 0, delay = 0) {
  if (!ac || !on) return; const t = ac.currentTime + delay, s = ac.createBufferSource(), b = ac.createBiquadFilter(), gn = ac.createGain();
  s.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; if (f1) b.frequency.exponentialRampToValueAtTime(f1, t + dur);
  gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + 0.005); gn.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  s.connect(b); b.connect(gn); gn.connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
// a continuous filtered-noise layer (wind, rain, crowd); returns a setter for its level
export function ambience(type, freq, q = 0.5) {
  let g = null; loops.push(() => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(); g = ac.createGain(); g.gain.value = 0; s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = freq; b.Q.value = q; s.connect(b); b.connect(g); g.connect(master); s.start(); });
  return v => { if (g) g.gain.setTargetAtTime(v, ac.currentTime, 0.3); };
}
export const SFX = {
  step() { if (gate('step', 0.28)) burst(0.05, 'lowpass', rr(500, 800), 0.12, 1); },
  hit() { tone(rr(130, 170), 45, 0.2, 'sine', 0.5); burst(0.18, 'bandpass', rr(500, 800), 0.4, 1.5, 250); },
  pick() { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.16, 'triangle', 0.15, i * 0.07)); },
  land() { if (gate('land', 0.15)) { burst(0.2, 'lowpass', 260, 0.4); tone(95, 40, 0.2, 'sine', 0.3); } },
  click() { tone(900, 700, 0.05, 'square', 0.05); },
  setOn(v) { on = v; save(); if (master) master.gain.setTargetAtTime(on ? vol : 0, ac.currentTime, 0.05); },
  setVol(v) { vol = v; save(); if (master && on) master.gain.setTargetAtTime(vol, ac.currentTime, 0.05); },
  get on() { return on; }, get vol() { return vol; },
};
{ // settings panel wiring
  const cb = document.getElementById('snd'), vr = document.getElementById('vol'), vo = document.getElementById('volval');
  const sync = () => { cb.checked = on; vr.value = vol; vr.disabled = !on; vo.textContent = Math.round(vol * 100) + '%'; };
  cb.onchange = () => { SFX.setOn(cb.checked); sync(); }; vr.oninput = () => { SFX.setVol(+vr.value); sync(); }; sync();
}
