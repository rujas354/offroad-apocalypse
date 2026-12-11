# Offroad Zombie

An **isometric pixel-art** driving game set in a zombie apocalypse, built with [Three.js](https://threejs.org).
Ram zombies, smash supply crates to collect sharp weapons for your car, and survive as long as you can.

**▶ Play:** https://rujas354.github.io/offroad-apocalypse/

## How to play

| Desktop | Mobile (landscape) |
| --- | --- |
| **↑ / W** throttle · **↓ / S** brake/reverse · **← →** steer | Auto throttle; drag on the left side of the screen to steer |
| **Space** drift · **H / F** fire ring (15 s cooldown) · **V** siren (Police car) | **🔥 Fire**, **🚨 Siren**, **Brake** and **Drift** buttons |
| **R** back to the track · **Q / E** rotate camera · **M** sound | ⚙ button for settings |

In ⚙ settings you can pick a **car** (Jeep, Pickup, Steel Truck, Police), an **atmosphere** (Wasteland, Normal, Snow, Desert, Rain, Sunset),
a **time of day** (Cycle, Day, Night), a render style (Pixel, ASCII, or smooth anti-aliased 3D with a light color grade) and the sound volume.
At night the headlights switch on by themselves. Car paint is softly glossy, with reflections that dim at night.

**Weapons** come from green supply crates or lie around ruins and towers: front spikes, spinning saws, side blades, wheel scythes and steel armor.
Zombies take **2–3 hits**: walkers and runners take 2, big brutes take 3. Each hit throws them through the air, and they get back up.
Weapons and higher speed hit harder, and running over a zombie lying on the ground also counts as a hit.
The **fire ring** sprays a circle of flame around the car that knocks zombies back and sets them burning.
A **survivor shelter** stands near the start. Five survivors on its walls and towers shoot zombies, but every shot uses ammo.
Zombie hordes attack the shelter from time to time, and each zombie hitting the wall lowers the shelter's health. If the shelter falls, you lose.
Supply missions keep it going: follow the yellow arrow to a supply drop, pick it up (it rides on your roof) and bring it back for ammo and repairs.
**Build the shelter up with wood.** Smashing a tree gives 5, 10 or 15 logs depending on its size, and the logs pile up on your car (up to 60).
Drive to the shelter to unload them into its store. Near the shelter a build panel appears: spend 100 logs on a **gun tower** (up to 4, each with a new shooter)
or on a **wall upgrade** (steel plates, then outward spikes: more max health and less damage taken). Keys: **B** tower, **U** wall.
Red **bombs** 💣 lie around the map and sometimes drop from crates. They blow up as soon as you pick them up and destroy every zombie nearby.
The **Police car** has a siren and red/blue flashing lights that light up the area, but the noise draws zombies from far away.
Drive slowly into zombies and they grab your car, so speed up or drift to throw them off.

## Run locally

```bash
npm install
npm run build   # builds game.js from src/
npm start       # open http://localhost:8080
```

## Code structure

- `index.html` — HUD, settings panel, touch controls
- `src/world.part.js` — terrain, atmospheres, buildings, trees, minimap
- `src/car.part.js` — four car models and their weapons
- `src/fx.part.js` — dust, skid marks, car state
- `src/input.part.js` — keyboard, joystick, camera, pixel/ASCII rendering
- `src/sfx.part.js` — all sound effects (synthesized with Web Audio, no audio files)
- `src/zom.part.js` — zombies (types, hits, knockdown and get-up), crates, items, health, game over
- `src/shelter.part.js` — survivor shelter, shooters, shelter health, supply missions
- `src/build.part.js` — wood from trees, logs on the car, gun towers and wall upgrades
- `src/fx2.part.js` — day/night lighting, headlights, glowing fire/spark particles, fire-ring skill
- `src/phys.part.js` — car physics and the main loop

`build.mjs` concatenates these parts (order matters) and bundles them with esbuild into `game.js`.

The game's in-game text is in Indonesian.

## Archive

`arsip/` holds earlier experiments: a pixel village, an office-worker sprite and the first offroad version.

## Reusable style skill

`.claude/skills/pixel-iso-style/` is a Claude skill that captures this game's look (camera, pixel/ASCII rendering, themes, HUD,
touch controls, synthesized SFX) plus a runnable starter template. Open a new Claude Code session with this repository attached,
or upload `pixel-iso-style.skill` in Claude's skill settings, and ask for a new game "in the pixel-iso style".
