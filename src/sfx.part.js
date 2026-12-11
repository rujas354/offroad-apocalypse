
// =====================================================================
// SUARA: semua disintesis dengan Web Audio (tanpa file audio)
// =====================================================================
const PROF = {
  jeep: { t1: 'sawtooth', t2: 'square', det: 8, base: 44, span: 1.5, lp: 420, vol: 0.09, burble: 0.35, gears: true, pops: true, horn: [440, 554] },
  pickup: { t1: 'square', t2: 'sawtooth', det: 0, base: 32, span: 1.35, lp: 300, vol: 0.11, burble: 0.6, gears: true, pops: true, horn: [311, 392] },
  police: { t1: 'sawtooth', t2: 'square', det: 4, base: 52, span: 1.6, lp: 520, vol: 0.08, burble: 0.2, gears: true, pops: true, horn: [370, 466] },
  truck: { t1: 'sine', t2: 'triangle', det: 0, base: 150, span: 4.5, lp: 2600, vol: 0.05, burble: 0, gears: false, pops: false, horn: [523, 659, 784] },
};
const SFX = (() => {
  let hordeN = 0;
  let ac = null, master = null, noiseBuf = null, on = true, vol = 0.7, verb = null, verbIn = null, grit = null;
  let gear = 1, lastGas = false, horde = null;
  let eng = null, rumble = null, skid = null, saw = null, wind = null, rain = null, siren = null;
  const last = {}; // pembatas supaya suara yang sama tidak menumpuk
  try { const o = JSON.parse(localStorage.getItem('zombie-sound') || 'null'); if (o) { on = !!o.on; vol = +o.vol; } } catch (_) { /* abaikan */ }
  const save = () => { try { localStorage.setItem('zombie-sound', JSON.stringify({ on, vol })); } catch (_) { /* abaikan */ } };
  const rr = (a, b) => a + Math.random() * (b - a);
  const gate = (k, gap) => { const n = performance.now(); if (n - (last[k] || 0) < gap * 1000) return false; last[k] = n; return true; };

  function noiseSrc() { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.loopStart = Math.random(); return s; }
  function filt(type, f, q = 1) { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }
  function gainN(v = 0) { const g = ac.createGain(); g.gain.value = v; return g; }
  // suara terus-menerus: sumber → filter → gain → master
  function loopChain(src, f) { const g = gainN(0); src.connect(f); f.connect(g); g.connect(master); src.start(); return { src, f, g }; }

  function start() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC();
    master = gainN(on ? vol : 0);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp); comp.connect(ac.destination);
    // ruang terbuka: gema pendek dari impuls buatan (dentuman terdengar 'di luar', bukan di kotak)
    verb = ac.createConvolver(); { const n = ac.sampleRate * 1.6, ir = ac.createBuffer(2, n, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.2) * (t < 0.01 ? t * 100 : 1); } } verb.buffer = ir; }
    verbIn = gainN(0.32); const vlp = filt('lowpass', 2800, 0.5); verbIn.connect(verb); verb.connect(vlp); vlp.connect(master);
    // distorsi halus untuk logam penyok & tulang patah
    grit = ac.createWaveShaper(); { const c = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; c[i] = Math.tanh(x * 3.2) * 0.8; } grit.curve = c; } grit.connect(master); grit.connect(verbIn);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // mesin: dua osilator kasar + filter lowpass
    const o1 = ac.createOscillator(), o2 = ac.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square'; o2.detune.value = -1200 + 8;
    const ef = filt('lowpass', 300, 2), eg = gainN(0), trem = gainN(1); o1.connect(ef); o2.connect(ef); ef.connect(trem); trem.connect(eg); eg.connect(master); o1.start(); o2.start();
    const lfo = ac.createOscillator(), ld = gainN(0); lfo.frequency.value = 20; lfo.connect(ld); ld.connect(trem.gain); lfo.start();   // getaran langkah piston
    eng = { o1, o2, f: ef, g: eg, lfo, ld, prof: '' };
    horde = loopChain(noiseSrc(), filt('bandpass', 380, 2.5));       // gumam gerombolan zombie
    const hl = ac.createOscillator(), hd = gainN(0); hl.frequency.value = 3.3; hl.connect(hd); hd.connect(horde.f.frequency); hd.gain.value = 120; hl.start();
    rumble = loopChain(noiseSrc(), filt('lowpass', 160, 0.7));      // gemuruh ban di tanah
    skid = loopChain(noiseSrc(), filt('bandpass', 900, 1.2));        // ban menyeret saat drift
    const so = ac.createOscillator(); so.type = 'sawtooth'; so.frequency.value = 700;
    saw = loopChain(so, filt('bandpass', 2200, 3));                  // dengung gergaji
    wind = loopChain(noiseSrc(), filt('lowpass', 420, 0.5));         // angin
    rain = loopChain(noiseSrc(), filt('highpass', 2600, 0.3));       // hujan
    const sv = ac.createOscillator(); sv.type = 'square'; sv.frequency.value = 900;   // sirene polisi: nada naik-turun
    siren = loopChain(sv, filt('lowpass', 2400, 0.8));
    const sl = ac.createOscillator(), sd = gainN(320); sl.type = 'triangle'; sl.frequency.value = 0.55; sl.connect(sd); sd.connect(sv.frequency); sl.start();
    const sv2 = ac.createOscillator(); sv2.type = 'sawtooth'; sv2.frequency.value = 903; sd.connect(sv2.frequency); const s2 = gainN(0.4); sv2.connect(s2); s2.connect(siren.f); sv2.start();
    siren.lfo = sl;
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, start, { capture: true, passive: true }));

  const set = (p, v, tc = 0.05) => p.setTargetAtTime(v, ac.currentTime, tc);
  // suara sekali bunyi
  function tone(f0, f1, dur, type = 'sine', g = 0.3, delay = 0) {
    if (!ac || !on) return;
    const t = ac.currentTime + delay, o = ac.createOscillator(), gn = gainN(0); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + 0.008); gn.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(gn); gn.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function burst(dur, type, f, g = 0.3, q = 1, f1 = 0, delay = 0) {
    if (!ac || !on) return;
    const t = ac.currentTime + delay, s = noiseSrc(), b = filt(type, f, q), gn = gainN(0);
    if (f1) b.frequency.exponentialRampToValueAtTime(f1, t + dur);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + 0.005); gn.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(b); b.connect(gn); gn.connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  function groanV(g, durO, pitch = 1) { // erangan zombie: nada rendah melalui filter formant
    if (!ac || !on) return;
    const t = ac.currentTime, dur = durO || rr(0.6, 1.1), o = ac.createOscillator(), b = filt('bandpass', rr(450, 750), 6), b2 = filt('bandpass', rr(1000, 1400), 8), gn = gainN(0);
    o.type = 'sawtooth'; const f = rr(55, 90) * pitch;
    o.frequency.setValueAtTime(f * 1.15, t); o.frequency.linearRampToValueAtTime(f * 0.8, t + dur);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + dur * 0.3); gn.gain.linearRampToValueAtTime(0, t + dur);
    const j = ac.createOscillator(), jd = gainN(rr(4, 9)); j.frequency.value = rr(9, 17); j.connect(jd); jd.connect(o.frequency); j.start(t); j.stop(t + dur + 0.05); // serak tak stabil
    o.connect(b); o.connect(b2); b.connect(gn); b2.connect(gn); out(gn, 0.5, true); o.start(t); o.stop(t + dur + 0.05);
    nz(dur, 'bandpass', rr(900, 1300), g * 0.35, 1.2, 500, 0, 0.4, false, dur * 0.3);   // napas busuk
  }


  // ---------- blok bangunan suara benturan yang 'nyata' (tanpa nada meluncur ala kartun) ----------
  const out = (gn, wet = 0.5, dirty = false) => { gn.connect(dirty ? grit : master); if (!dirty && wet > 0) { const w = gainN(wet); gn.connect(w); w.connect(verbIn); } };
  // derau tersaring dengan amplop serang cepat & luruh eksponensial
  function nz(dur, type, f, g, q = 1, f1 = 0, delay = 0, wet = 0.5, dirty = false, atk = 0.003) {
    if (!ac || !on) return;
    const t = ac.currentTime + delay, s = noiseSrc(), b = filt(type, f, q), gn = gainN(0);
    if (f1) b.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + atk); gn.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    s.connect(b); b.connect(gn); out(gn, wet, dirty); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }
  // resonansi benda (kayu/logam/tulang): mode tak harmonis yang dipukul derau
  function modal(fs, dur, g, q = 18, delay = 0, wet = 0.4) { for (const [f, k] of fs) nz(dur * k, 'bandpass', f * rr(0.96, 1.04), g * k, q, 0, delay, wet, false, 0.001); }
  // butiran: derak, retakan, puing berjatuhan
  function grains(n, span, f0, f1, g, delay = 0, q = 3, wet = 0.4) { for (let i = 0; i < n; i++) nz(rr(0.012, 0.04), 'bandpass', rr(f0, f1), g * rr(0.4, 1), q, 0, delay + Math.pow(Math.random(), 1.6) * span, wet); }
  // dentum berat di bawah 120 Hz (badan, tanah, beton)
  function thump(g, f = 110, dur = 0.35, delay = 0) { nz(dur, 'lowpass', f, g, 0.8, f * 0.5, delay, 0.25); }
  // cipratan basah: derau bergetar cepat
  function squelch(g, delay = 0, dur = 0.22) {
    if (!ac || !on) return;
    const t = ac.currentTime + delay, s = noiseSrc(), b = filt('bandpass', rr(700, 1100), 2.2), gn = gainN(0), am = ac.createOscillator(), ad = gainN(g * 0.6);
    b.frequency.setValueAtTime(rr(1300, 1800), t); b.frequency.exponentialRampToValueAtTime(rr(380, 520), t + dur);
    am.frequency.value = rr(28, 45); am.connect(ad); ad.connect(gn.gain);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + 0.006); gn.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    s.connect(b); b.connect(gn); out(gn, 0.3); s.start(t, Math.random()); s.stop(t + dur + 0.05); am.start(t); am.stop(t + dur + 0.05);
  }
  // erangan/gurgle basah: suara serak lewat formant + derau napas
  function gurgle(g, dur, pitch = 1, delay = 0) {
    if (!ac || !on) return;
    const t = ac.currentTime + delay, o = ac.createOscillator(), b = filt('bandpass', rr(380, 560) * pitch, 5), gn = gainN(0), j = ac.createOscillator(), jd = gainN(rr(8, 16));
    o.type = 'sawtooth'; o.frequency.setValueAtTime(rr(55, 80) * pitch, t); o.frequency.linearRampToValueAtTime(rr(38, 52) * pitch, t + dur);
    j.frequency.value = rr(14, 24); j.connect(jd); jd.connect(o.frequency);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g, t + 0.03); gn.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(b); b.connect(gn); out(gn, 0.45, true); o.start(t); j.start(t); o.stop(t + dur + 0.05); j.stop(t + dur + 0.05);
    nz(dur * 0.9, 'bandpass', 1500, g * 0.5, 1.5, 700, delay, 0.3);
  }
  return {
    get on() { return on; }, get vol() { return vol; },
    setOn(v) { on = v; save(); if (master) set(master.gain, on ? vol : 0); },
    setVol(v) { vol = v; save(); if (master && on) set(master.gain, vol); },
    // tiap frame: mesin, ban, gergaji, cuaca
    update(dt, sp, vl, gas, air, over) {
      if (!ac) return;
      const g = over ? 0 : 1, rev = sp / 26, P = PROF[CK];
      if (eng.prof !== CK) { eng.prof = CK; eng.o1.type = P.t1; eng.o2.type = P.t2; eng.o2.detune.value = P.det; set(eng.ld.gain, P.burble, 0.1); }
      let rpm;
      if (P.gears) { // transmisi sederhana: putaran naik lalu turun saat ganti gigi
        const G5 = [0, 6, 11, 16, 21, 99]; let ng = 1; while (ng < 5 && sp > G5[ng]) ng++;
        if (ng > gear && gas) { tone(P.base * 2, P.base, 0.09, 'square', 0.05); burst(0.06, 'bandpass', 700, 0.12, 2); }
        gear = ng; rpm = (sp - G5[ng - 1]) / (Math.min(G5[ng], 26) - G5[ng - 1] || 1);
      } else rpm = rev;
      rpm = Math.max(0, Math.min(1.1, rpm)) + (air > 0.1 && gas ? 0.35 : 0) + (gas ? 0.12 : 0);
      const fq = P.base * (1 + P.span * rpm) * (P.gears ? 1 + gear * 0.05 : 1);
      set(eng.o1.frequency, fq, 0.06); if (P.gears) set(eng.o2.frequency, fq * 0.5, 0.06); else set(eng.o2.frequency, fq * 1.5, 0.06);
      set(eng.lfo.frequency, fq * 0.25, 0.06);
      set(eng.f.frequency, P.lp * (0.8 + rpm * 1.6 + (gas ? 0.5 : 0)), 0.08);
      set(eng.g.gain, g * P.vol * (0.55 + rpm * 0.35 + (gas ? 0.3 : 0)), 0.08);
      if (P.pops && lastGas && !gas && sp > 9 && !over) { for (let k = 0; k < 3; k++) burst(0.05, 'lowpass', 600, 0.35, 1, 0, 0.05 + k * rr(0.07, 0.12)); } // letupan knalpot
      lastGas = gas;
      if (G.hp < 40 && sp > 3 && !over && gate('rattle', rr(0.35, 0.9))) { burst(0.05, 'bandpass', rr(1600, 2600), 0.12, 6); tone(rr(500, 800), 300, 0.06, 'square', 0.03); } // bodi berderak
      const drift = air > 0.1 ? 0 : Math.min(1, Math.max(0, Math.abs(vl) - 2) / 6);
      set(skid.g.gain, g * drift * 0.3, 0.05); set(rumble.g.gain, g * (air > 0.1 ? 0 : Math.min(0.35, sp * 0.016)) * (CK === 'truck' ? 0.7 : 1), 0.08); set(skid.f.frequency, T.powder ? 600 : 1100, 0.2);
      set(saw.g.gain, G.own.saw && !over ? 0.035 : 0, 0.1); set(saw.src.frequency, 650 + sp * 22, 0.1);
      const windy = T.weather === 'rain' ? 0.04 : 0.09;
      set(wind.g.gain, windy * (0.6 + 0.4 * Math.sin(performance.now() / 2300)), 0.6);
      set(rain.g.gain, T.weather === 'rain' ? 0.07 : 0, 0.5);
      set(horde.g.gain, over ? 0 : Math.min(0.16, hordeN * 0.012), 0.4);
      set(siren.g.gain, 0, 0.06);
    },
    kill(sp, sharp) { // tubuh tertabrak hancur: dentum daging + tulang patah + cipratan + gurgle sekarat
      if (!gate('kill', 0.05)) return; const k = Math.min(1, 0.55 + sp / 30);
      thump(0.9 * k, rr(95, 130), 0.3); nz(0.09, 'bandpass', rr(280, 420), 0.7 * k, 1.4, 0, 0, 0.3);
      grains(rr(3, 6) | 0, 0.05, 1800, 4200, 0.45 * k, 0.005, 6, 0.2);   // tulang retak
      squelch(0.5 * k, 0.02); if (Math.random() < 0.5) squelch(0.25 * k, rr(0.12, 0.2), 0.16); grains(5, 0.5, 600, 1400, 0.12, 0.15, 2.5, 0.2);   // tetesan
      if (Math.random() < 0.55) gurgle(0.09, rr(0.35, 0.6), rr(0.9, 1.2), 0.06);
      if (sharp) { nz(0.18, 'bandpass', rr(2600, 3600), 0.3, 4, 1800, 0, 0.2, true); grains(4, 0.08, 3000, 6000, 0.25, 0.01, 8); }
      if (sp > 15) nz(0.5, 'lowpass', 220, 0.35, 0.7, 70, 0.03, 0.5);
    },
    combo(n) { const k = Math.min(n, 12); thump(0.25 + k * 0.02, 60, 0.35); nz(0.35, 'bandpass', 180 + k * 10, 0.12, 4, 90, 0, 0.6); },
    crate() { thump(0.5, 140, 0.2); modal([[rr(300, 360), 1], [rr(700, 800), 0.5]], 0.2, 0.4, 10); grains(14, 0.35, 800, 3200, 0.25, 0.01, 3); },
    pick(type) {
      const notes = type === 'repair' ? [392, 523, 659] : [523, 659, 784, 1047];
      notes.forEach((f, i) => tone(f, f * 1.01, 0.16, 'triangle', 0.16, i * 0.07));
      if (type !== 'repair') { burst(0.25, 'highpass', 2500, 0.12, 0.7, 0, 0.25); tone(180, 120, 0.15, 'square', 0.1, 0.26); } // klang dipasang
    },
    claw() { if (!gate('claw', 0.22)) return; // cakar menggores logam/kaca
      nz(rr(0.12, 0.22), 'bandpass', rr(2400, 3400), 0.18, 7, rr(1500, 2000), 0, 0.3, true); nz(0.05, 'lowpass', 400, 0.2, 1, 0, 0, 0.2);
      if (Math.random() < 0.35) gurgle(0.07, 0.3, 1.1); },
    hordeSet(n) { hordeN = n; },
    snarl(dist) { if (!gate('snarl', 0.3)) return; const k = 0.22 * Math.max(0.3, 1 - dist / 20); const t0 = ac && ac.currentTime;
      if (!ac || !on) return; const o = ac.createOscillator(), b = filt('bandpass', 900, 3), gn = gainN(0); o.type = 'sawtooth';
      o.frequency.setValueAtTime(rr(170, 220), t0); o.frequency.linearRampToValueAtTime(rr(100, 130), t0 + 0.4);
      gn.gain.setValueAtTime(0, t0); gn.gain.linearRampToValueAtTime(k, t0 + 0.04); gn.gain.linearRampToValueAtTime(0, t0 + 0.45);
      o.connect(b); b.connect(gn); gn.connect(master); o.start(t0); o.stop(t0 + 0.5); burst(0.3, 'highpass', 2500, k * 0.4, 0.7); },
    shriek(dist) { if (!gate('shriek', 1.2) || !ac || !on) return; const t0 = ac.currentTime, k = 0.16 * Math.max(0.25, 1 - dist / 30);
      const o = ac.createOscillator(), b = filt('bandpass', 1800, 4), gn = gainN(0); o.type = 'sawtooth';
      o.frequency.setValueAtTime(rr(380, 460), t0); o.frequency.linearRampToValueAtTime(rr(600, 700), t0 + 0.25); o.frequency.linearRampToValueAtTime(rr(300, 360), t0 + 0.7);
      gn.gain.setValueAtTime(0, t0); gn.gain.linearRampToValueAtTime(k, t0 + 0.08); gn.gain.linearRampToValueAtTime(0, t0 + 0.75);
      o.connect(b); b.connect(gn); gn.connect(master); o.start(t0); o.stop(t0 + 0.8); },
    horn() { if (!gate('horn', 0.35)) return; const P = PROF[CK]; P.horn.forEach(f => { tone(f, f, 0.42, 'square', 0.07); tone(f * 1.005, f, 0.42, 'sawtooth', 0.04); }); },
    groan(dist) { if (!gate('groan', 0.55)) return; groanV(0.13 * Math.max(0.15, 1 - dist / 26)); },
    boom() { burst(1.4, 'lowpass', 900, 0.9, 0.7, 80); tone(90, 28, 1.2, 'sine', 0.7); burst(0.3, 'highpass', 1500, 0.3, 0.5, 0, 0.05); },
    land(imp) { if (!gate('land', 0.15)) return; const k = Math.min(1, imp / 10); thump(0.6 * k + 0.15, 85, 0.35);
      nz(0.2, 'bandpass', 600, 0.25 * k, 1, 200, 0.01, 0.3, true); grains(6, 0.3, 1200, 3500, 0.15 * k, 0.05, 5); nz(0.5, 'lowpass', 900, 0.15 * k, 0.6, 200, 0.02, 0.3); },
    crash(v) { if (!gate('crash', 0.2)) return; const k = Math.min(1, v / 14); // logam penyok: mode tak harmonis + derak kotor
      thump(0.7 * k + 0.1, 100, 0.3); nz(0.25, 'bandpass', rr(700, 1100), 0.5 * k, 1.2, 300, 0, 0.3, true);
      modal([[rr(330, 420), 1], [rr(910, 1050), 0.6], [rr(1750, 2050), 0.4], [rr(2900, 3300), 0.25]], 0.55, 0.22 * k, 30, 0.005, 0.5);
      grains(8, 0.35, 1500, 5000, 0.25 * k, 0.03, 5); },
    building(v) { if (!gate('bld', 0.2)) return; const k = Math.min(1, v / 14); // beton/bata: dentum berat, retakan, puing
      thump(1.0 * k + 0.2, 80, 0.55); nz(0.5, 'lowpass', 700, 0.5 * k, 0.7, 120, 0.01, 0.6);
      nz(0.06, 'highpass', 2000, 0.45 * k, 0.7, 0, 0, 0.5, true); grains(24, 0.9, 400, 2600, 0.3 * k, 0.04, 2.5, 0.5);
      nz(1.4, 'bandpass', 900, 0.08, 0.8, 400, 0.2, 0.7); },
    knock(m) { if (!gate('knock', 0.06)) return; // barang tertabrak / kayu dibongkar: ketukan kayu berongga
      const k = Math.min(0.55, 0.15 + m * 0.12); thump(k, m > 2 ? 90 : 150, 0.2);
      modal(m > 2 ? [[rr(110, 140), 1], [rr(260, 320), 0.6], [rr(600, 700), 0.3]] : [[rr(240, 300), 1], [rr(560, 680), 0.6], [rr(1200, 1400), 0.3]], 0.25, k, 12);
      grains(3, 0.12, 800, 2500, k * 0.4, 0.02); },
    tree() { // batang patah: ledak serat kayu + derak panjang + gemerisik daun
      thump(0.6, 140, 0.25); modal([[190, 1], [430, 0.6], [870, 0.35]], 0.35, 0.5, 14);
      nz(0.07, 'highpass', 1800, 0.55, 0.7, 0, 0, 0.4); grains(26, 0.9, 900, 3800, 0.32, 0.02, 4, 0.5);    // serat terkoyak
      nz(1.1, 'bandpass', 520, 0.12, 6, 260, 0.15, 0.5); nz(1.2, 'highpass', 4200, 0.14, 0.4, 2500, 0.1, 0.5); },
    // semburan api: whoosh menyapu + gemuruh rendah + derak
    fire() { burst(1.1, 'bandpass', 300, 0.7, 0.8, 2400); burst(1.8, 'lowpass', 500, 0.55, 0.6, 120, 0.05); tone(70, 38, 1.2, 'sawtooth', 0.18);
      for (let i = 0; i < 18; i++) burst(0.03, 'highpass', rr(2500, 5000), rr(0.08, 0.2), 1, 0, 0.2 + Math.random() * 2.2); },
    // ledakan bom: dentum dalam + retakan + gemuruh panjang + dering
    bomb() { tone(120, 26, 1.6, 'sine', 0.9); burst(0.5, 'lowpass', 1800, 0.9, 0.7, 90); burst(2.4, 'lowpass', 420, 0.6, 0.6, 60, 0.08);
      burst(0.12, 'highpass', 3000, 0.45, 0.6); tone(2400, 2350, 1.2, 'sine', 0.025, 0.1);
      for (let i = 0; i < 14; i++) burst(0.04, 'bandpass', rr(1500, 4000), rr(0.1, 0.25), 2, 0, 0.3 + Math.random() * 1.5); },
    shot(dist) { if (dist > 70 || !gate('shot', 0.045)) return; const k = Math.max(0.12, 1 - dist / 70);
      burst(0.06, 'highpass', 1800, 0.35 * k, 0.7); burst(0.14, 'lowpass', 700, 0.3 * k, 1, 200); tone(rr(150, 190), 60, 0.08, 'square', 0.08 * k); },
    alarm() { for (let i = 0; i < 3; i++) { tone(660, 660, 0.18, 'square', 0.06, i * 0.42); tone(880, 880, 0.18, 'square', 0.06, i * 0.42 + 0.2); } },
    deliver() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.14, i * 0.09)); burst(0.4, 'highpass', 4000, 0.08, 0.5, 0, 0.45); },
    wood() { // kayu dimuat ke bak: tumpukan balok saling beradu
      for (let i = 0; i < 3; i++) { const d = i * rr(0.08, 0.14); thump(0.35, 130, 0.18, d); modal([[rr(220, 280), 1], [rr(520, 620), 0.5], [rr(1150, 1350), 0.25]], 0.22, 0.32, 12, d); }
      grains(5, 0.4, 1000, 3000, 0.12, 0.05); },
    build() { for (let i = 0; i < 6; i++) { burst(0.05, 'bandpass', rr(500, 900), 0.4, 3, 0, i * 0.2); tone(rr(140, 200), 80, 0.08, 'square', 0.1, i * 0.2); } burst(0.8, 'lowpass', 400, 0.3, 0.7, 100, 1.2); },
    // bangunan runtuh: gemuruh berat + retakan beton + hujan puing
    collapse() { thump(1.2, 60, 1.4); nz(2.2, 'lowpass', 600, 0.7, 0.6, 60, 0, 0.8); nz(0.12, 'highpass', 1800, 0.5, 0.7, 0, 0, 0.5, true);
      modal([[rr(90, 120), 1], [rr(230, 280), 0.5]], 1.2, 0.3, 8, 0.05); grains(50, 2.0, 300, 3000, 0.3, 0.1, 2.5, 0.6); for (let i = 0; i < 4; i++) thump(0.4, 90, 0.4, 0.3 + i * rr(0.2, 0.45)); },
    boost() { burst(0.7, 'bandpass', 900, 0.45, 0.9, 2600); tone(90, 220, 0.6, 'sawtooth', 0.12); burst(0.15, 'lowpass', 300, 0.4, 1); },
    whoop(on) { tone(on ? 500 : 1300, on ? 1300 : 450, 0.35, 'square', 0.06); },
    ready() { tone(880, 880, 0.12, 'triangle', 0.14); tone(1320, 1320, 0.2, 'triangle', 0.12, 0.08); burst(0.25, 'bandpass', 1200, 0.1, 1, 3000, 0.02); },
    // zombie tertabrak tapi belum mati: dentum daging + erang
    zhit(type) { if (!gate('zhit', 0.07)) return; const big = type === 2; // tertabrak belum mati: dentum daging + rintihan serak
      thump(big ? 0.8 : 0.6, big ? 85 : 120, 0.26); nz(0.08, 'bandpass', big ? 260 : 380, 0.5, 1.5, 0, 0, 0.3); squelch(0.22, 0.01, 0.12);
      if (Math.random() < 0.4) grains(2, 0.03, 1800, 3500, 0.3, 0.01, 6);
      if (Math.random() < 0.7) gurgle(big ? 0.13 : 0.09, rr(0.3, 0.5), big ? 0.7 : 1.05, 0.05); },
    rise(type, dist) { if (!gate('rise', 0.35) || dist > 28) return; groanV(0.12 * Math.max(0.2, 1 - dist / 28), type === 2 ? 0.9 : 0.5, type === 2 ? 0.6 : 1); },
    thud(v) { if (!gate('thud', 0.15)) return; thump(0.85, 90, 0.5); nz(0.6, 'lowpass', 400, 0.3, 0.6, 90, 0.02, 0.6); grains(10, 0.5, 300, 1500, 0.15, 0.05, 2); },
    treeFall() { if (!gate('tfall', 0.2)) return; thump(1, 75, 0.7); nz(0.9, 'lowpass', 500, 0.45, 0.6, 90, 0.01, 0.7); modal([[150, 1], [340, 0.5]], 0.5, 0.3, 10, 0.01);
      grains(18, 0.7, 500, 2800, 0.18, 0.04, 3); nz(1.2, 'highpass', 3800, 0.16, 0.4, 2200, 0.02, 0.5); },
  };
})();

window.__SFX = SFX;
// pengaturan suara di panel ⚙
{
  const cb = document.getElementById('snd'), vr = document.getElementById('vol'), vo = document.getElementById('volval');
  const sync = () => { cb.checked = SFX.on; vr.value = SFX.vol; vr.disabled = !SFX.on; vo.textContent = Math.round(SFX.vol * 100) + '%'; };
  cb.onchange = () => { SFX.setOn(cb.checked); sync(); };
  vr.oninput = () => { SFX.setVol(+vr.value); sync(); };
  addEventListener('keydown', e => { if (e.key.toLowerCase() === 'm' && !(e.target.closest && e.target.closest('input'))) { SFX.setOn(!SFX.on); sync(); say(SFX.on ? 'Suara nyala' : 'Suara mati'); } });
  sync();
}
