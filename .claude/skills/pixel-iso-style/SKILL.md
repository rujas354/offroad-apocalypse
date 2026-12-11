---
name: pixel-iso-style
description: Build browser games and scenes in the "Offroad Zombie" look, an isometric low-resolution 3D pixel-art style made with Three.js. It uses an orthographic camera at a 50° pitch, renders at reduced resolution with nearest-neighbour upscaling, snaps the camera to the texel grid, uses flat-shaded chunky box models with soft shadows, offers a bright GPU ASCII mode, selectable themes or atmospheres, a wooden pixel HUD in Pixelify Sans, mobile joystick and buttons, and synthesized Web Audio SFX. Use it whenever the user wants a game, prototype, scene, character or vehicle "in the style of my game", "like Offroad Zombie / offroad-apocalypse", pixel-art isometric, voxel-ish low-poly pixel look, or an ASCII-art game view, even if they do not name this skill.
---

# Pixel isometric style (Offroad Zombie look)

This skill reproduces the visual and technical style of the user's game **Offroad Zombie** (repo `rujas354/offroad-apocalypse`).
Start from the template in `template/` rather than from scratch. It already contains the camera, the pixel, ASCII and smooth render
modes, themes, the HUD, touch controls and the SFX engine.

## Quick start

1. Copy `template/` into the new project folder (keep the `src/` structure).
2. Run `npm install`, then `npm run build`. This bundles `src/*.js` with esbuild into `game.js`, an IIFE with Three.js inlined.
3. Serve the folder (`npx http-server .`) or publish `index.html` and `game.js` together as an artifact. Use relative paths only.
4. Replace the demo content in `src/scene.js` (the walking survivor, props and pickups) with the new game. Keep `src/engine.js`
   mostly untouched, because it owns the look.

## The look, the rules that make it

Read `references/style-guide.md` before designing models, colours or UI. The essentials:

- **Camera**: `OrthographicCamera`, pitch 50°, yaw 45° (rotate in 90° steps with Q/E), `viewH` ≈ 22 world units.
  The camera follows a target with damping and a little look-ahead.
- **Pixel look**: render at `canvas size / PIX` (PIX 2 by default, slider 1.5–5) with `setPixelRatio(1)`, and set CSS `image-rendering: pixelated`.
  **Snap the camera to the texel grid** every frame (see `placeCamera`), otherwise edges shimmer.
- **Shading**: `MeshLambertMaterial({ flatShading: true })`, a hemisphere light plus one directional sun with PCF shadows
  (2048 map, ±28 frustum that follows the target). No outlines and no post bloom.
- **Models**: built in code from boxes, cylinders, cones and icosahedrons with no textures, except tiny 16×16 canvas textures
  with `NearestFilter` for bricks, roof tiles or crates. Details are small boxes (lights, rivets, rust patches). People have
  **adult proportions** of about 1.7 units tall, legs about 45% of height and a small head, never chibi.
- **Colour**: bright, warm, readable, never dark or gloomy, even for horror themes. Every theme defines sky, ground, grass, dirt,
  dust, fog and foliage colours. Unlit `MeshBasicMaterial` is only for lights, eyes and glowing pickups.
- **Terrain**: an analytic `heightAt(x, z)` (layered sines) feeds the ground mesh, which uses vertex colours over a subtle grey noise texture.
- **Juice**: cube dust particles that grow and then shrink, camera shake, squash on landing, debris that flies and tumbles,
  splat decals, and pop-up text.
- **ASCII mode**: the scene renders into a cols×rows render target, then a fullscreen shader picks glyphs from a canvas atlas by
  hue, saturation and lightness on a light background. It stays bright and is never dark-themed.
- **HUD**: wooden panels (`--wood #4a2f1e`, 3px ink border, inset highlight), Pixelify Sans, gold numbers. Speed or stats go
  top-left with the minimap under them. Fullscreen and ⚙ buttons go top-right. **Pop-ups (combo, drift) go top-centre.
  Hints, toasts and warnings go bottom-centre.** Never place text over the player.
- **Mobile**: landscape, a floating joystick on the left 55% of the screen, round buttons bottom-right, a rotate-phone overlay
  in portrait, 44px minimum touch targets, and safe-area insets.
- **Sound**: everything is synthesized with Web Audio (`src/sfx.js`), with no audio files. Start the context on the first user gesture.
  Provide a mute toggle and a volume slider, saved in localStorage.

## Working conventions

- UI text language: ask or follow the user. Their games so far use Indonesian in-game text and English repo docs.
- Keep everything in one bundle, `game.js`, plus `index.html`, so it works as a claude.ai artifact and on GitHub Pages.
- Expose small test hooks (`window.__state`) and verify with Playwright and Chromium
  (`--use-angle=swiftshader --enable-unsafe-swiftshader`). Take screenshots in pixel, ASCII and smooth modes and on a phone in landscape.
- Do not copy existing commercial games' characters, names or art. The style is the user's own.
