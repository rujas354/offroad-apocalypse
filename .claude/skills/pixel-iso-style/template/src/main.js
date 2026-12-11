import { applyTheme, themeButtons, resize, follow, render, updateDust } from './engine.js';
import { buildWorld, update, P } from './scene.js';

applyTheme(); buildWorld(); themeButtons(buildWorld); resize();
let last = performance.now(), t = 0, first = true;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
  update(dt, t); updateDust(dt);
  follow(P.x, P.y, P.z, P.vx, P.vz, dt, first); first = false;
  render(); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
document.getElementById('loading')?.remove();
window.__state = P;
