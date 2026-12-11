# Offroad Zombie

An **isometric pixel-art** driving game set in a zombie apocalypse, built with [Three.js](https://threejs.org).
Ram zombies, smash supply crates to collect sharp weapons for your car, and survive as long as you can.

**▶ Play:** https://rujas354.github.io/offroad-apocalypse/

## How to play

| Desktop | Mobile (landscape) |
| --- | --- |
| **↑ / W** throttle · **↓ / S** brake/reverse · **← →** steer · **Shift** speed boost | Round see-through icon buttons. Left: ▲ gas over ▼ brake, plus ⚡ boost and 💨 drift · Right: ◀ ▶ steer, plus **A** auto throttle |
| **Space** drift · **F** fire ring · **H** horn (lures zombies to you) | **🔥 Fire** and **📯 Horn** buttons on the right |
| **R** back to the track · **Q / E** rotate camera · **M** sound | ⚙ button for settings (pauses the game) |

In ⚙ settings you can pick a **car** (Jeep, Pickup, Steel Truck, Police), an **atmosphere** (Wasteland, Normal, Snow, Desert, Rain, Sunset),
a **time of day** (Cycle, Day, Night), and the sound volume.

**Look.** The game renders in pixel art only: the scene is drawn at about 640 px wide into a low-res target, with each game pixel a whole number of screen pixels so it stays crisp, then graded (filmic tone mapping, cool shadows and warm highlights, a soft bloom that only catches lights at night, vignette). Grass sways in the wind and parts around the car. Trees are irregular two-tone blobs that sway too. The ground has organic patches and drifting cloud shadows. Boxes have chamfered edges, zombies have hunched organic bodies with tapered limbs and lumpy heads, and night lights fall off softly and spread wide. Buildings show grime, water streaks and moss (snow on the snow map), and the car picks up mud on its lower body. Dust and pollen float by day, fireflies blink at night, and the camp bonfire smokes.
At night the headlights switch on by themselves. Car paint is softly glossy, with reflections that dim at night.

**Sound.** Everything is synthesized with Web Audio, with no pitch-sweep cartoon effects. Impacts are layered from filtered noise, resonant modes (wood, metal, concrete), crackle grains, a short open-air reverb and light distortion. A zombie hit is a meaty thump with bone cracks, a wet splatter and a dying gurgle. A tree snaps with tearing fibres and rustling leaves, then thuds when it falls. Metal crunches with inharmonic rings, buildings boom with falling debris, and loading wood clunks log on log. Zombie groans are hoarse and breathy.

**Wrecks.** Abandoned cars have faded paint with spreading rust and rust holes, dented panels, crushed fronts and roofs, broken windows, doors lying on the ground, bent hoods, hanging bumpers, and missing or flat tyres that make the body sag. The player cars' roof bars use four round lamps whose lenses light up at night.

**Weapons** come from green supply crates or lie around ruins and towers: front spikes, spinning saws, side blades, wheel scythes and steel armor.
Zombies take **2–3 hits**: walkers and runners take 2, big brutes take 3. Each hit throws them through the air, and they get back up.
Weapons and higher speed hit harder, and running over a zombie lying on the ground also counts as a hit.
The **fire ring** sprays a circle of flame around the car that knocks zombies back and sets them burning.
**The map** has a river (it slows the car down), a tall hill you can drive up, an oil-palm plantation, and a rocky mountain.
Every house is a burnt-out ruin; two ruined public buildings still carry their **MBG** and **Kopdes** name boards.
**The survivor shelter** sits in a canyon cut into the mountain, so only one straight **gate fence** across the canyon mouth has to be defended.
Torches, searchlights and a big bonfire mark it, and a floating tag above it shows its health, ammo, wood and upgrade levels.
Five survivors on the walkway and towers shoot zombies (longer range, zombies at the fence first), and every shot uses ammo.
Only attack waves and zombies close to the gate go for the fence. Brutes hurt it more than walkers, and the shelter slowly repairs itself when calm.
**Wooden spike traps** in front of the fence hurt every zombie standing in them, so the shelter keeps defending itself even without ammo.
A zombie attacking the fence dies from a single car hit, zombies cannot grab the car near the gate, the car slides smoothly along the fence and cliffs,
and the fire ring recharges in 8 s instead of 15 s near the gate.
Supply missions keep it going: follow the yellow arrow and **dashed yellow line** to a supply drop, pick it up (it rides on your roof) and bring it back for ammo and repairs.
**Build the shelter up with wood.** Smashing a tree gives 5, 10 or 15 logs depending on its size, and the logs pile up on your car (up to 60).
Drive up to the gate to unload them into its store. A build panel then appears: spend logs on a **gun tower** (100, up to 4, each with a new shooter),
a **fence upgrade** (100: steel plates, then outward spikes) or **spike traps** (60: iron tips, then a second row). Keys: **B** tower, **U** fence, **T** traps.
**Buildings can be rammed down.** A hard enough hit cracks a ruin and the next one brings it down in a cloud of dust and flying rubble (crushing nearby zombies), but every hit costs car health and the crash slows you down. Armor and the Steel Truck take less damage; front spikes or saws break walls faster.
The power line is wrecked: some pylons lean with arms torn off, others are snapped and folded to the ground, and broken cables hang down and spark.
Red **bombs** 💣 lie around the map and sometimes drop from crates. They blow up as soon as you pick them up and destroy every zombie nearby.
The **horn** makes every zombie within about 45 m chase you, which is handy for pulling a horde away from the fence.
**Speed boost** burns a nitro meter that refills on its own, with flames from the exhaust.
The **Police car** has red/blue rotator lights that always flash (silently) and light up the area.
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
- `src/input.part.js` — keyboard, touch buttons, camera, pixel rendering and color grade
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

`.claude/skills/pixel-iso-style/` is a Claude skill that captures this game's look (camera, pixel rendering and color grade, themes, HUD,
touch controls, synthesized SFX) plus a runnable starter template. Open a new Claude Code session with this repository attached,
or upload `pixel-iso-style.skill` in Claude's skill settings, and ask for a new game "in the pixel-iso style".
