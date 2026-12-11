
// ================= mobil: tiga model, dipilih di pengaturan =================
// cat mobil: mengkilap halus (Standard + pantulan lingkungan), tidak berlebihan
const shiny = (color, rough = 0.36, metal = 0.25) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: true });
const C = {
  black: shiny('#26282c', 0.5, 0.15), trim: shiny('#3c4046', 0.45, 0.3), glass: shiny('#2e4c60', 0.06, 0.55), chrome: shiny('#c9ccd1', 0.18, 0.9), tire: lam('#1d1e20'), rim: shiny('#8f949b', 0.3, 0.75),
  jerry: lam('#4f6b3a'), bag: lam('#a48a5f'), rust: lam('#8a4a26'), plate: shiny('#5b605c', 0.55, 0.5), pipe: shiny('#2f3235', 0.45, 0.6), blade: shiny('#e3e7e9', 0.15, 0.95),
  redCan: lam('#a3301f'), wood: lam('#6b4429'), drumB: lam('#3d5a78'), drumR: lam('#8e3a26'), sand: lam('#a89870'),
  head: new THREE.MeshBasicMaterial({ color: '#fff4b8' }), tail: new THREE.MeshBasicMaterial({ color: '#e0302b' }), amber: new THREE.MeshBasicMaterial({ color: '#ffb23a' }),
};
const car = new THREE.Group(); scene.add(car); car.rotation.order = 'YXZ';
const body = new THREE.Group(); car.add(body);
let cur = new THREE.Group(); body.add(cur);
const bp = (w, h, d, m, x, y, z, rx = 0) => { const b = box(w, h, d, m); b.position.set(x, y, z); b.rotation.x = rx; cur.add(b); return b; };
const at = (g, m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
const cyl = (rt, rb, h, n, m) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, n), m);

// roda bersama (posisinya diatur ulang tiap model)
const WR = 0.47, WHEELS = [[0.96, 1.26], [-0.96, 1.26], [0.96, -1.26], [-0.96, -1.26]];
const wheels = WHEELS.map(([x, z], i) => {
  const piv = new THREE.Group(); piv.position.set(x, WR, z); car.add(piv);
  const spin = new THREE.Group(); piv.add(spin);
  const t = cyl(WR - 0.04, WR - 0.04, 0.38, 14, C.tire); t.rotation.z = Math.PI / 2; spin.add(t);
  for (let k = 0; k < 14; k++) {
    const a = k / 14 * Math.PI * 2, kb = box(0.4, 0.09, 0.13, C.tire);
    kb.position.set(0, Math.cos(a) * (WR - 0.03), Math.sin(a) * (WR - 0.03)); kb.rotation.x = -a; spin.add(kb);
  }
  const rimM = shiny('#8f949b', 0.3, 0.75);
  const rim = cyl(0.26, 0.26, 0.4, 8, rimM); rim.rotation.z = Math.PI / 2; spin.add(rim);
  spin.add(box(0.42, 0.08, 0.08, C.trim));
  return { piv, spin, x, z, front: i < 2, off: 0, rimM };
});
// senjata yang menempel di roda (dibuat sekali)
const W = { spike: null, saw: null, blade: null, armor: null, wheel: [], saws: [] };
const WON = { spike: 0, saw: 0, blade: 0, wheel: 0, armor: 0 };
for (const w of wheels) {
  const sx = Math.sign(w.x), g = new THREE.Group(); g.visible = false; w.spin.add(g); W.wheel.push(g);
  at(g, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.6, 4), C.blade), sx * 0.5, 0, 0, 0, 0, -sx * Math.PI / 2);
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; at(g, box(0.04, 0.5, 0.1, C.blade), sx * 0.24, Math.cos(a) * 0.36, Math.sin(a) * 0.36, -a); }
}

// ---------- model 1: jip offroad (model awal) ----------
const JM = { paint: shiny('#e2672e'), paintD: shiny('#b9501f'), stripe: shiny('#f3ead2', 0.4, 0.1) };
function jeepM() {
  bp(1.5, 0.18, 3.4, C.black, 0, 0.58, 0);
  bp(1.8, 0.52, 3.7, JM.paint, 0, 0.95, 0);
  bp(1.82, 0.08, 3.0, JM.stripe, 0, 1.06, -0.1);
  bp(1.25, 0.07, 1.1, JM.paintD, 0, 1.24, 1.25);
  bp(1.7, 0.62, 1.95, JM.paint, 0, 1.52, -0.38);
  bp(1.74, 0.06, 2.0, JM.paintD, 0, 1.86, -0.38);
  bp(1.72, 0.36, 1.55, C.glass, 0, 1.56, -0.38);
  for (const z of [-1.3, -0.45, 0.5]) bp(1.74, 0.4, 0.09, JM.paint, 0, 1.56, z);
  bp(1.52, 0.44, 0.05, C.glass, 0, 1.56, 0.6, -0.28);
  bp(1.5, 0.36, 0.05, C.glass, 0, 1.56, -1.37);
  for (const s of [1, -1]) {
    for (const z of [1.25, -1.25]) { bp(0.14, 0.24, 1.15, C.black, s * 0.93, 0.98, z); bp(0.28, 0.07, 1.15, C.black, s * 0.85, 1.19, z); }
    bp(0.12, 0.08, 1.4, C.black, s * 0.96, 0.62, -0.05);
    bp(0.05, 0.42, 0.03, JM.paintD, s * 0.905, 0.98, -0.15);
    bp(0.05, 0.04, 0.16, C.chrome, s * 0.91, 1.12, -0.35);
    bp(0.14, 0.11, 0.07, C.black, s * 0.97, 1.42, 0.5);
    bp(0.26, 0.18, 0.05, C.head, s * 0.62, 1.04, 1.87);
    bp(0.1, 0.07, 0.05, C.amber, s * 0.84, 0.9, 1.87);
    bp(0.14, 0.26, 0.04, C.tail, s * 0.8, 1.04, -1.87);
    bp(0.07, 0.47, 0.07, C.black, s * 0.52, 0.98, 2.02);
    bp(0.2, 0.22, 0.04, C.black, s * 0.75, 0.6, -1.6);
    bp(0.05, 0.05, 1.85, C.black, s * 0.76, 1.95, -0.38);
    bp(0.02, 0.14, 0.38, C.rust, s * 0.905, 0.82, -1.3); bp(0.02, 0.1, 0.25, C.rust, s * 0.905, 1.12, 1.4);  // karat
    bp(0.05, 0.3, 1.0, C.plate, s * 0.925, 0.98, 0.0);                                                         // pelat las di pintu
  }
  bp(1.0, 0.28, 0.04, C.trim, 0, 1.0, 1.86);
  for (const x of [-0.3, -0.1, 0.1, 0.3]) bp(0.04, 0.24, 0.05, C.chrome, x, 1.0, 1.875);
  bp(1.95, 0.22, 0.26, C.black, 0, 0.74, 1.92);
  bp(1.15, 0.07, 0.07, C.black, 0, 1.21, 2.02);
  bp(1.2, 0.08, 0.5, C.trim, 0, 0.5, 1.5);
  bp(1.95, 0.2, 0.2, C.black, 0, 0.74, -1.92);
  for (const z of [0.3, -0.38, -1.05]) bp(1.55, 0.04, 0.05, C.black, 0, 1.97, z);
  bp(1.3, 0.13, 0.13, C.black, 0, 2.03, 0.5);
  roofLamps([-0.45, -0.15, 0.15, 0.45], 2.05, 0.56);
  bp(0.34, 0.27, 0.5, C.jerry, 0.4, 2.12, -0.75); bp(0.34, 0.27, 0.3, C.redCan, 0.4, 2.12, -1.2);
  bp(0.6, 0.22, 0.45, C.bag, -0.3, 2.1, -0.6);
  bp(0.1, 0.78, 0.1, C.black, 0.92, 1.55, 0.62); bp(0.14, 0.1, 0.22, C.black, 0.92, 1.95, 0.66);
  bp(0.4, 0.04, 0.3, C.rust, 0.35, 1.25, 1.5);
  for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) bp(0.04, 0.48, 0.04, C.pipe, x, 1.56, 0.66, -0.28); // teralis kaca depan
  bp(1.55, 0.04, 0.04, C.pipe, 0, 1.6, 0.67);
  const sp = cyl(0.4, 0.4, 0.22, 14, C.tire); sp.rotation.x = Math.PI / 2; sp.position.set(0, 1.25, -2.05); cur.add(sp);
  const sr = cyl(0.23, 0.23, 0.24, 10, C.rim); sr.rotation.x = Math.PI / 2; sr.position.copy(sp.position); cur.add(sr);
  return { wheels: [0.95, 1.25], f: 2.05, r: -2.0, hw: 0.97, by: 0.78, win: { x: 0.88, y: 1.5, z: -0.38, l: 1.7 }, hood: { y: 1.3, z: 1.25, w: 1.4, l: 1.1 }, rim: '#8f949b', roof: 2.1 };
}

// ---------- model 2: pikap tua ----------
const PM = { paint: shiny('#5f8a86'), paintD: shiny('#4a6f6b'), cream: shiny('#e8dfc8', 0.4, 0.1) };
function pickupM() {
  bp(1.5, 0.18, 4.4, C.black, 0, 0.58, -0.05);
  bp(1.78, 0.5, 1.55, PM.paint, 0, 0.95, 1.4);            // kap mesin
  bp(1.3, 0.05, 1.3, PM.paintD, 0, 1.22, 1.4);
  bp(1.8, 0.55, 1.35, PM.paint, 0, 0.97, -0.02);           // kabin bawah
  bp(1.66, 0.58, 1.15, PM.cream, 0, 1.52, -0.08);          // kabin atas
  bp(1.7, 0.07, 1.22, PM.cream, 0, 1.83, -0.08);
  bp(1.68, 0.34, 0.9, C.glass, 0, 1.55, -0.08);
  bp(1.5, 0.46, 0.05, C.glass, 0, 1.52, 0.55, -0.3);
  bp(1.45, 0.3, 0.05, C.glass, 0, 1.56, -0.67);
  bp(1.7, 0.1, 1.85, PM.paintD, 0, 0.82, -1.6);            // lantai bak
  for (const s of [1, -1]) {
    bp(0.08, 0.45, 1.85, PM.paint, s * 0.86, 1.1, -1.6);   // dinding bak
    bp(0.1, 0.05, 1.85, PM.cream, s * 0.86, 1.34, -1.6);
    bp(0.16, 0.28, 1.0, C.black, s * 0.9, 0.98, 1.4); bp(0.16, 0.28, 1.0, C.black, s * 0.9, 0.98, -1.4); // spatbor
    bp(0.24, 0.16, 0.05, C.head, s * 0.6, 1.02, 2.18);
    bp(0.12, 0.24, 0.04, C.tail, s * 0.78, 1.1, -2.54);
    bp(0.14, 0.11, 0.07, C.chrome, s * 0.95, 1.42, 0.45);
    bp(0.02, 0.18, 0.5, C.rust, s * 0.905, 0.85, 1.6); bp(0.02, 0.15, 0.6, C.rust, s * 0.905, 1.0, -1.9);
    bp(0.05, 0.32, 1.1, C.plate, s * 0.925, 0.98, -0.02);
    bp(0.06, 0.95, 0.06, C.pipe, s * 0.72, 1.85, -0.78);   // roll bar
  }
  bp(1.5, 0.06, 0.06, C.pipe, 0, 2.3, -0.78);
  roofLamps([-0.45, -0.15, 0.15, 0.45], 2.38, -0.72);
  bp(1.7, 0.45, 0.08, PM.paint, 0, 1.1, -2.5);              // pintu bak
  bp(1.7, 0.45, 0.06, PM.paint, 0, 1.1, -0.7);
  bp(1.25, 0.32, 0.04, C.chrome, 0, 1.0, 2.16);             // gril krom
  for (const y of [0.9, 1.0, 1.1]) bp(1.2, 0.03, 0.05, C.trim, 0, y, 2.18);
  bp(1.95, 0.18, 0.18, C.chrome, 0, 0.72, 2.24); bp(1.85, 0.16, 0.16, C.chrome, 0, 0.72, -2.58);
  for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) bp(0.04, 0.5, 0.04, C.pipe, x, 1.52, 0.6, -0.3);
  // muatan di bak
  for (const [x, z, m] of [[-0.4, -1.2, C.drumR], [0.4, -1.25, C.drumB]]) { const d = cyl(0.3, 0.3, 0.75, 10, m); d.position.set(x, 1.25, z); cur.add(d); bp(0.62, 0.04, 0.62, C.trim, x, 1.45, z); }
  bp(0.55, 0.22, 0.35, C.sand, -0.35, 0.98, -2.05); bp(0.55, 0.22, 0.35, C.sand, 0.3, 0.98, -2.1); bp(0.5, 0.2, 0.32, C.sand, 0, 1.18, -2.08);
  const sp = cyl(0.4, 0.4, 0.22, 14, C.tire); sp.rotation.z = Math.PI / 2; sp.position.set(0.66, 1.3, -1.95); sp.rotation.y = 0.2; cur.add(sp);
  return { wheels: [0.97, 1.42], f: 2.3, r: -2.6, hw: 0.97, by: 0.78, win: { x: 0.86, y: 1.5, z: -0.08, l: 1.0 }, hood: { y: 1.27, z: 1.45, w: 1.4, l: 1.2 }, rim: '#d2c7a8', roof: 1.86 };
}

// ---------- model 3: truk baja bersudut ----------
const TM = { steel: shiny('#a2a69f', 0.32, 0.7), steelD: shiny('#868b85', 0.38, 0.7), glassDS: new THREE.MeshStandardMaterial({ color: '#1f262d', roughness: 0.06, metalness: 0.6, flatShading: true, side: THREE.DoubleSide }), glass: shiny('#1f262d', 0.06, 0.6) };
function truckM() {
  const NOSE = [2.12, 1.0], PEAK = [0.05, 1.95], TAIL = [-2.12, 1.22], BW = 1.86;
  const roofY = z => z >= PEAK[0] ? PEAK[1] + (NOSE[1] - PEAK[1]) * (z - PEAK[0]) / (NOSE[0] - PEAK[0]) : PEAK[1] + (TAIL[1] - PEAK[1]) * (z - PEAK[0]) / (TAIL[0] - PEAK[0]);
  const prof = new THREE.Shape();
  prof.moveTo(2.02, 0.62); prof.lineTo(NOSE[0], 0.8); prof.lineTo(...NOSE); prof.lineTo(...PEAK); prof.lineTo(...TAIL); prof.lineTo(-2.12, 0.62); prof.closePath();
  const shellGeo = new THREE.ExtrudeGeometry(prof, { depth: BW, bevelEnabled: false });
  shellGeo.translate(0, 0, -BW / 2); shellGeo.rotateY(-Math.PI / 2);
  cur.add(new THREE.Mesh(shellGeo, TM.steel));
  const slab = (z0, z1, w, m, off = 0.012, th = 0.03, x = 0) => {
    const y0 = roofY(z0), y1 = roofY(z1), len = Math.hypot(z1 - z0, y1 - y0);
    const [zf, yf, zb, yb] = z0 > z1 ? [z0, y0, z1, y1] : [z1, y1, z0, y0];
    const b = box(w, th, len, m); b.position.set(x, (y0 + y1) / 2 + off, (z0 + z1) / 2); b.rotation.x = Math.atan2(yb - yf, zf - zb); cur.add(b); return b;
  };
  slab(1.3, 0.12, 1.7, TM.glass); slab(-0.05, -0.85, 1.6, TM.glass); slab(-0.95, -2.05, 1.7, TM.steelD, 0.01, 0.02);
  for (const s of [1, -1]) {
    const w = new THREE.Shape(); w.moveTo(1.22, 1.3); w.lineTo(1.22, roofY(1.22) - 0.07); w.lineTo(PEAK[0], PEAK[1] - 0.08); w.lineTo(-0.85, roofY(-0.85) - 0.07); w.lineTo(-0.85, 1.3); w.closePath();
    const wm = new THREE.Mesh(new THREE.ShapeGeometry(w), TM.glassDS); wm.rotation.y = -Math.PI / 2; wm.position.x = s * (BW / 2 + 0.006); cur.add(wm);
    bp(0.02, 0.025, 2.6, TM.steelD, s * (BW / 2 + 0.008), 1.28, 0.2);
    for (const z of [1.3, -1.3]) { bp(0.12, 0.16, 1.3, C.black, s * (BW / 2 + 0.03), 1.0, z); bp(0.12, 0.3, 0.16, C.black, s * (BW / 2 + 0.03), 0.84, z + 0.62); bp(0.12, 0.3, 0.16, C.black, s * (BW / 2 + 0.03), 0.84, z - 0.62); }
    bp(0.02, 0.16, 0.42, C.rust, s * (BW / 2 + 0.012), 0.8, -1.75);
    bp(0.05, 0.34, 1.75, C.plate, s * (BW / 2 + 0.035), 1.02, 0.15);
    for (const z of [-0.6, -0.1, 0.4, 0.9]) for (const y of [0.9, 1.14]) bp(0.03, 0.05, 0.05, C.pipe, s * (BW / 2 + 0.065), y, z);
    bp(0.08, 0.62, 0.08, C.pipe, s * 0.6, 0.78, 2.28);
  }
  bp(BW + 0.06, 0.16, 4.15, C.trim, 0, 0.66, 0);
  bp(BW + 0.02, 0.04, 0.04, C.head, 0, 0.99, NOSE[0] + 0.01);
  bp(BW + 0.02, 0.06, 0.04, C.tail, 0, 1.18, TAIL[0] - 0.01);
  bp(1.3, 0.18, 0.05, C.trim, 0, 0.72, 2.1); bp(BW, 0.14, 0.05, C.trim, 0, 0.72, -2.13); bp(1.2, 0.08, 0.6, C.trim, 0, 0.55, 1.6);
  slab(1.98, 1.62, 0.38, C.rust, 0.016, 0.02, 0.45); slab(1.85, 1.5, 0.22, C.rust, 0.016, 0.02, -0.5);
  for (const x of [-0.66, -0.33, 0, 0.33, 0.66]) slab(1.28, 0.16, 0.05, C.pipe, 0.08, 0.05, x);
  slab(0.78, 0.7, 1.62, C.pipe, 0.08, 0.05);
  bp(1.5, 0.1, 0.18, C.pipe, 0, 2.03, 0.02); roofLamps([-0.55, -0.18, 0.18, 0.55], 2.09, 0.14);
  bp(1.5, 0.08, 0.08, C.pipe, 0, 1.07, 2.3); bp(1.7, 0.09, 0.09, C.pipe, 0, 0.6, 2.32);
  const bed = new THREE.Group(); bed.position.set(0, roofY(-1.5) + 0.03, -1.5); bed.rotation.x = -Math.atan2(PEAK[1] - TAIL[1], PEAK[0] - TAIL[0]); cur.add(bed);
  at(bed, cyl(0.4, 0.4, 0.22, 12, C.tire), 0.35, 0.11, -0.05); at(bed, cyl(0.2, 0.2, 0.24, 6, C.rim), 0.35, 0.12, -0.05);
  at(bed, box(0.18, 0.42, 0.3, C.redCan), -0.52, 0.21, 0.3); at(bed, box(0.18, 0.42, 0.3, C.jerry), -0.52, 0.21, -0.05); at(bed, box(0.5, 0.3, 0.38, C.wood), -0.42, 0.15, -0.5);
  return { wheels: [1.0, 1.3], f: 2.3, r: -2.15, hw: 1.0, by: 0.72, win: { x: BW / 2 + 0.04, y: 1.46, z: 0.2, l: 1.75 }, hood: { y: 1.2, z: 1.7, w: 1.55, l: 0.75, rx: Math.atan2(PEAK[1] - NOSE[1], NOSE[0] - PEAK[0]) }, rim: '#d2d5d9', roof: 2.1 };
}

// ---------- model 4: mobil polisi (sedan hitam-putih + lampu rotator) ----------
const POL = { white: shiny('#eef0ee', 0.3, 0.15), black: shiny('#1f2226', 0.3, 0.3), blackD: shiny('#16181b', 0.28, 0.35), gold: shiny('#e2b23a', 0.25, 0.9),
  red: new THREE.MeshBasicMaterial({ color: '#ff2a2a' }), blue: new THREE.MeshBasicMaterial({ color: '#2a6bff' }) };
const SIREN = { on: false, t: 0, red: POL.red, blue: POL.blue };
function policeM() {
  bp(1.5, 0.18, 4.1, C.black, 0, 0.56, 0);
  bp(1.84, 0.5, 4.3, POL.white, 0, 0.92, 0);               // badan putih
  bp(1.86, 0.5, 1.25, POL.black, 0, 0.92, 1.55);            // moncong hitam
  bp(1.86, 0.5, 0.95, POL.black, 0, 0.92, -1.7);            // bokong hitam
  bp(1.6, 0.06, 1.2, POL.blackD, 0, 1.2, 1.5);              // kap
  bp(1.6, 0.06, 0.85, POL.blackD, 0, 1.2, -1.68);           // bagasi
  bp(1.66, 0.52, 1.95, POL.white, 0, 1.42, -0.2);           // kabin
  bp(1.7, 0.06, 1.6, POL.white, 0, 1.71, -0.25);
  bp(1.68, 0.34, 1.75, C.glass, 0, 1.43, -0.2);
  bp(1.5, 0.42, 0.05, C.glass, 0, 1.42, 0.82, -0.55);
  bp(1.5, 0.38, 0.05, C.glass, 0, 1.42, -1.2, 0.5);
  for (const z of [0.25, -0.65]) bp(1.7, 0.36, 0.08, POL.white, 0, 1.43, z);
  for (const s of [1, -1]) {
    bp(0.04, 0.2, 0.2, POL.gold, s * 0.925, 0.98, 0.15);    // lencana di pintu
    bp(0.02, 0.06, 2.2, POL.black, s * 0.93, 0.78, -0.1);   // lis bawah
    for (const z of [1.38, -1.38]) bp(0.14, 0.2, 1.05, C.black, s * 0.92, 0.9, z);
    bp(0.3, 0.14, 0.05, C.head, s * 0.6, 1.0, 2.16);
    bp(0.1, 0.06, 0.05, C.amber, s * 0.82, 0.88, 2.16);
    bp(0.24, 0.18, 0.04, C.tail, s * 0.7, 1.02, -2.16);
    bp(0.14, 0.1, 0.07, C.black, s * 0.95, 1.34, 0.6);
    bp(0.02, 0.12, 0.4, C.rust, s * 0.925, 0.82, -1.5);
    bp(0.05, 0.28, 1.2, C.plate, s * 0.94, 1.08, -0.1);     // pelat las
  }
  // lampu rotator di atap: merah kiri, biru kanan
  bp(1.35, 0.08, 0.32, POL.black, 0, 1.78, -0.15);
  bp(0.55, 0.16, 0.28, POL.red, 0.36, 1.89, -0.15); bp(0.55, 0.16, 0.28, POL.blue, -0.36, 1.89, -0.15);
  bp(0.14, 0.12, 0.26, C.chrome, 0, 1.88, -0.15);
  for (const x of [-0.6, 0.6]) bp(0.13, 0.1, 0.05, C.head, x, 1.86, 0.03);     // lampu sorot atap
  // tameng dorong (push bar) di depan
  bp(1.4, 0.1, 0.1, C.pipe, 0, 0.7, 2.32); bp(1.4, 0.1, 0.1, C.pipe, 0, 1.06, 2.32);
  for (const x of [-0.6, 0.6]) bp(0.1, 0.5, 0.1, C.pipe, x, 0.88, 2.32);
  for (const x of [-0.25, 0.25]) bp(0.08, 0.36, 0.08, C.pipe, x, 0.88, 2.33);
  bp(1.1, 0.24, 0.04, C.trim, 0, 0.98, 2.16);
  bp(1.9, 0.18, 0.16, C.black, 0, 0.7, -2.2);
  bp(0.08, 0.7, 0.08, C.pipe, 0.75, 1.4, -1.9);             // antena
  for (const x of [-0.55, -0.27, 0, 0.27, 0.55]) bp(0.04, 0.38, 0.04, C.pipe, x, 1.42, 0.86, -0.55);
  bp(0.6, 0.22, 0.4, C.bag, -0.35, 1.32, -1.65); bp(0.3, 0.26, 0.45, C.jerry, 0.4, 1.36, -1.65);
  return { wheels: [0.95, 1.35], f: 2.3, r: -2.25, hw: 0.95, by: 0.76, win: { x: 0.86, y: 1.42, z: -0.2, l: 1.8 }, hood: { y: 1.24, z: 1.5, w: 1.5, l: 1.1 }, rim: '#b8bcc2', police: true, roof: 1.95 };
}

// ---------- senjata tajam, mengikuti ukuran tiap model ----------
function buildWeapons(M) {
  W.saws = [];
  for (const k of ['spike', 'saw', 'blade', 'armor']) { W[k] = new THREE.Group(); W[k].visible = !!WON[k]; cur.add(W[k]); }
  const f = M.f, hw = M.hw;
  at(W.spike, box(1.75, 0.46, 0.08, C.plate), 0, 0.8, f + 0.08);
  [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].forEach((x, i) => at(W.spike, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.5, 4), C.blade), x, i % 2 ? 0.68 : 0.92, f + 0.34, Math.PI / 2));
  for (const s of [1, -1]) {
    at(W.saw, box(0.08, 0.08, 0.6, C.pipe), s * 0.62, 0.55, f + 0.15);
    const sg = new THREE.Group(); sg.position.set(s * 0.62, 0.5, f + 0.48); W.saw.add(sg); W.saws.push(sg);
    sg.add(cyl(0.4, 0.4, 0.035, 16, C.blade)); sg.add(cyl(0.1, 0.1, 0.09, 6, C.pipe));
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; at(sg, box(0.12, 0.03, 0.07, C.blade), Math.cos(a) * 0.43, 0, Math.sin(a) * 0.43, 0, -a + 0.5); }
    for (const z of [-0.9, 0.1, 1.0]) at(W.blade, box(0.36, 0.05, 0.06, C.pipe), s * (hw + 0.13), M.by, z);
    at(W.blade, box(0.035, 0.14, 2.6, C.blade), s * (hw + 0.3), M.by, 0.05);
    for (let z = -1.1; z <= 1.25; z += 0.39) at(W.blade, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.34, 4), C.blade), s * (hw + 0.45), M.by, z, 0, 0, -s * Math.PI / 2);
    at(W.armor, box(0.04, 0.3, M.win.l, C.plate), s * (M.win.x + 0.03), M.win.y, M.win.z);
    for (const z of [-0.45, 0, 0.45]) at(W.armor, box(0.03, 0.05, 0.05, C.pipe), s * (M.win.x + 0.06), M.win.y + 0.05, M.win.z + z * M.win.l / 1.2);
  }
  at(W.armor, box(M.hood.w, 0.05, M.hood.l, C.plate), 0, M.hood.y + 0.04, M.hood.z, M.hood.rx || 0);
  at(W.armor, box(1.7, 0.42, 0.06, C.plate), 0, 0.95, M.r - 0.06);
}
const CARS = { jeep: { n: 'Jip', build: jeepM }, pickup: { n: 'Pikap', build: pickupM }, truck: { n: 'Truk Baja', build: truckM }, police: { n: 'Polisi', build: policeM } };
let CK = 'jeep';
try { const s = localStorage.getItem('zombie-car'); if (CARS[s]) CK = s; } catch (_) { /* abaikan */ }
let CM = null;
// lampu atap: 4 lampu bulat yang jelas bentuknya
const LENS = new THREE.MeshBasicMaterial({ color: '#6f6d66' });
function roofLamps(xs, y, z) { // rumah lampu gelap + lensa bulat (menyala di malam hari)
  for (const x of xs) {
    const h = cyl(0.12, 0.12, 0.14, 12, C.trim); h.rotation.x = Math.PI / 2; h.position.set(x, y, z); cur.add(h);
    const l = cyl(0.09, 0.09, 0.02, 12, LENS); l.rotation.x = Math.PI / 2; l.position.set(x, y, z + 0.075); cur.add(l);
  }
}
function buildCar(key) {
  CK = key;
  body.remove(cur); cur.traverse(o => { if (o.geometry && o.geometry !== undefined) o.geometry.dispose(); });
  cur = new THREE.Group(); body.add(cur);
  CM = CARS[key].build();
  if (!CM.police) SIREN.on = false;
  buildWeapons(CM);
  const [wx, wz] = CM.wheels;
  WHEELS.forEach((p, i) => { p[0] = i % 2 ? -wx : wx; p[1] = i < 2 ? wz : -wz; wheels[i].x = p[0]; wheels[i].z = p[1]; wheels[i].piv.position.set(p[0], WR, p[1]); wheels[i].rimM.color.set(CM.rim); });
  car.traverse(o => { if (o.isMesh && !o.userData.ns) { o.castShadow = true; o.receiveShadow = true; } });
  car.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (!(m.roughness < 0.1)) grimify(m, true, 0.9); });
}
function setWeapon(k, on) { WON[k] = on ? 1 : 0; if (k === 'wheel') W.wheel.forEach(g => g.visible = !!on); else W[k].visible = !!on; }
buildCar(CK);
