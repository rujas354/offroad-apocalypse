# Style guide: Offroad Zombie look

## 1. Render pipeline (do not change lightly)

| Setting | Value |
| --- | --- |
| Camera | `OrthographicCamera`, pitch `50°`, yaw `45° + k·90°`, distance 80, near 0.1, far 300 |
| View height | `viewH = 22` world units (zoom range 12–40) |
| Pixel scale | `PIX = 2` (slider 1.5–5); renderer size `ceil(w/PIX) × ceil(h/PIX)`, `setPixelRatio(1)` |
| Upscale | CSS `image-rendering: pixelated` on the canvas |
| Snap | each frame, project the target onto the camera's right/up axes and round to texel size (`viewH / rtH`) |
| Shadows | `PCFShadowMap`, 2048², ortho shadow camera ±28, follows the target with the sun offset `T.sunDir` |
| Lights | `HemisphereLight(sky, ground, 1.2)` + `DirectionalLight(sun, 2.0–2.8)` |
| Materials | `MeshLambertMaterial({ flatShading: true })`; textures 16×16 canvas, `NearestFilter`, no mipmaps, sRGB |
| Fog | linear `Fog(color, 72, 128)` only on hazy themes |
| Modes | `pixel` (default), `ascii` (GPU glyph shader), `smooth` (full-res 3D) |

## 2. Theme palettes

Each theme object: `bg, sky, gnd, hemiI, sun, sunI, sunDir, grass, dirt, rut, dust, leaf[], bush[], rock, water, roof, wall, stone, fog?, weather?`.

| Theme | bg | grass | dirt | dust | foliage | notes |
| --- | --- | --- | --- | --- | --- | --- |
| Wasteland (Kiamat) | `#8d8a6a` | `#8c8a5c` | `#8f7a5c` | `#a8957a` | `#45553a #6a6a3a` | fog `#aaa58c`, dead trees, rust |
| Normal | `#5f9440` | `#6aa646` | `#b48d5c` | `#d8c49a` | `#2f6b3a #3f8a3c` | flowers, wheat |
| Snow | `#dfe8ef` | `#eef3f7` | `#c9d3dc` | `#ffffff` | `#2c5a40` + white caps | falling snow, ice |
| Desert | `#e6c88f` | `#e2c387` | `#c99a5e` | `#e8cf98` | cactus `#5f8f4a` | strong sun |
| Rain | `#53654f` | `#557f40` | `#77583a` | `#6b5134` | `#25553a` | rain streaks, puddles, fog |
| Sunset | `#c98a5a` | `#7f9a42` | `#b8875a` | `#e0b88a` | `#d9822b #c4532a` | low sun `[-26, 11, 12]` |

Accent colours: gold `#f3d36b`, orange `#e2672e`, blood/danger `#7c1a12`, steel `#a2a69f`, plate `#5b605c`, pipe `#2f3235`, blade `#e3e7e9`, rust `#8a4a26`.

## 3. Modelling rules

- Units: 1 unit ≈ 1.3 m. A car is about 4.2 long, 1.9 wide and 2 tall. A person is about 1.7 tall.
- Build with `box(w, h, d, mat)` helpers. Add 5–15% small details: lights (`MeshBasicMaterial`), handles, rivets, rust patches,
  roof racks, jerry cans and spare tyres.
- Person (instanced-friendly): legs 0.17×0.72×0.2 pivot at the hip y=0.74; torso 0.46×0.58×0.27; head 0.3³; arms
  0.13×0.56×0.13 pivot at the shoulder. Walk cycle: legs `±sin(ph)·0.55`, arms swing in opposition, torso leans 0.1.
- Trees: pine (3 stacked cones), round (icosahedron clusters), birch, dead (branch cylinders) and cactus. Use `InstancedMesh` per part.
- Big counts (trees, zombies, grass tufts, particles) are always `InstancedMesh` with `setColorAt` for variation.
- Static buildings: merge per material (`mergeGeometries`) after building them from many boxes.

## 4. Motion and feel

- Cars: arcade physics that split velocity into forward and lateral parts. Lateral grip is 4–6 normally and 0.9 with the handbrake (drift).
  Gravity is 15, which gives floaty, natural jumps. The pitch follows the trajectory in the air, and a spring suspension handles landings.
- Everything small reacts: rocks fly, trees topple with pendulum acceleration, wheat flattens, and water splashes.
- Particles: cube dust, life 0.8–1.7 s, size 0.3–0.65, `scale = s·(0.55 + 1.1·min(1, 3u))·(1−u²)`.
- Camera shake on impacts is a 0–1 value that decays 2.5/s and offsets the target by up to 0.15.

## 5. HUD tokens (CSS)

```css
:root{--wood:#4a2f1e;--wood2:#6b4429;--cream:#f7f2e6;--ink:#2a1a10;--acc:#e2672e;--gold:#f3d36b}
.panel{background:var(--wood);border:3px solid var(--ink);box-shadow:inset 0 0 0 2px var(--wood2),0 4px 0 rgba(0,0,0,.25)}
button{background:#8a5a32;border:2px solid var(--ink);box-shadow:inset 0 -3px 0 rgba(0,0,0,.25);min-height:44px}
button[aria-pressed=true]{background:var(--gold);color:var(--ink)}
```

Fonts: `Pixelify Sans` 500/700 for the UI and `JetBrains Mono` 600 for the ASCII atlas, both from Google Fonts.

Layout: dash at top-left, minimap under it, fullscreen and ⚙ at top-right, pop-ups at top-centre, toasts and warnings at bottom-centre, joystick on the left, action buttons at bottom-right.

## 6. Sound recipes (Web Audio, `src/sfx.js`)

- `tone(f0, f1, dur, type, gain)`: an oscillator with an exponential pitch glide.
- `burst(dur, filterType, freq, gain, q, f1)`: filtered white noise.
- Engine: sawtooth plus square an octave down → lowpass → a tremolo LFO at rpm/4. Gears follow speed thresholds `[6, 11, 16, 21]`.
- Electric vehicle: sine plus triangle at 1.5×, a whine of 150 Hz × (1 + 4.5·rpm).
- Impact: `tone(150→45, .2, sine)` + `burst(.18, bandpass 650→250)`.
- Pickup: a triangle arpeggio `[523, 659, 784, 1047]` at 70 ms steps.
- Zombie groan: sawtooth 70–120 Hz through two bandpass formants (450–750, 1000–1400 Hz, Q 6–8), swelling over 0.6–1.1 s.
- Ambience: lowpass noise for wind, highpass noise for rain, and a bandpass noise murmur for crowds.
