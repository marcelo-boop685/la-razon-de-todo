  // ================== AYUDAS NUEVAS (parte 3) ==================
  const RUST = "#8a5a3a";
  // interior del elevador viejo, mirando hacia sus puertas
  function oldElev(t, o) {
    o = o || {};
    const bulbOn = o.flick === false ? true : !((t * 2.3) % 1 < 0.08 || (t * 3.7 + 0.4) % 1 < 0.05);
    c.fillStyle = LG(0, 0, 0, 1920, ["#4a4a3e", "#2e2e26"]); c.fillRect(-1500, -1500, 4100, 5000);
    // paredes laterales en perspectiva
    PL([-400, -300, 160, 260, 160, 1500, -400, 2300], "#3a3a30", 7); PL([1480, -300, 920, 260, 920, 1500, 1480, 2300], "#34342b", 7);
    PL([-400, -300, 1480, -300, 920, 260, 160, 260], "#2a2a22", 7);
    PL([160, 1500, 920, 1500, 1480, 2300, -400, 2300], LG(0, 1500, 0, 2300, ["#3a3026", "#1e1812"]), 7);
    for (let k = 0; k < 6; k++) LN(mix(160, -400, k / 5), mix(1500, 2300, k / 5), mix(920, 1480, k / 5), mix(1500, 2300, k / 5), 3, "rgba(0,0,0,0.3)");
    RT(160, 260, 760, 1240, "#44443a", 7);
    // remaches y óxido
    for (let i = 0; i < 9; i++) { C(190 + i * 88, 290, 7, "#6b6b5c", 3); C(190 + i * 88, 1470, 7, "#6b6b5c", 3); }
    for (const [x, y, rx, ry] of [[240, 420, 60, 30], [880, 1200, 50, 80], [-200, 900, 90, 140], [1250, 700, 70, 120], [500, 300, 90, 20], [1180, 1700, 120, 60]]) { c.save(); c.globalAlpha = 0.55; E(x, y, rx, ry, RUST, 0); E(x + 10, y + 6, rx * 0.5, ry * 0.5, "#a8683a", 0); c.restore(); }
    // display de piso sobre las puertas
    RR(400, 300, 280, 120, 14, "#141410", 6); TX(o.disp == null ? "???" : String(o.disp), 540, 362, o.dsz || 76, o.dcol || "#ff8a2a");
    // puertas (se abren hacia los lados)
    const op = o.open || 0, dx = 300 * op;
    c.save(); c.beginPath(); c.rect(240, 460, 600, 1040); c.clip();
    RT(240, 460, 600, 1040, "#050505", 0); if (o.behind) o.behind();
    for (const sd of [-1, 1]) { const x0 = sd < 0 ? 240 - dx : 540 + dx; RT(x0, 460, 300, 1040, LG(x0, 0, x0 + 300, 0, ["#6e6e60", "#56564a"]), 7);
      // rendija con los pisos que pasan
      RT(x0 + 120, 640, 60, 520, "#0b0b09", 5);
      if (o.pass) { c.save(); c.beginPath(); c.rect(x0 + 120, 640, 60, 520); c.clip(); for (let k = -2; k < 8; k++) { const y = 640 + (((k * 260 + o.pass) % 1560) + 1560) % 1560 - 260; RT(x0 + 120, y, 60, 40, "#c9a75a", 0); RT(x0 + 120, y + 40, 60, 14, "#3a2a18", 0); } c.restore(); }
      for (const [x, y] of [[x0 + 40, 520], [x0 + 230, 1400]]) { c.save(); c.globalAlpha = 0.5; E(x, y, 40, 26, RUST, 0); c.restore(); } }
    c.restore(); RT(240, 460, 600, 1040, null, 8);
    // panel con UN solo botón
    PL([960, 820, 1060, 790, 1060, 1110, 960, 1100], "#5a5a4c", 6); const press = o.press || 0;
    if (o.lit) { c.save(); c.globalAlpha = 0.6; c.fillStyle = RG(1010, 950, 4, 120, ["rgba(255,80,60,0.9)", "rgba(255,80,60,0)"]); c.fillRect(880, 830, 260, 260); c.restore(); }
    E(1010, 950, 34 - press * 6, 38 - press * 6, o.lit ? "#ff4a3a" : "#8a2a22", 6);
    // foco que parpadea
    LN(540, -300, 540, 120, 5); C(540, 150, 36, bulbOn ? "#fff1a0" : "#77745e", 6);
    if (bulbOn) { c.save(); c.globalAlpha = 0.18; PL([500, 170, 580, 170, 1100, 1900, -20, 1900], "#fff4c0", 0); c.restore(); }
    return bulbOn;
  }
  // gente del sótano (gris, celular apagado)
  const CROWD = []; for (let i = 0; i < 60; i++) CROWD.push([rnd(), rnd(), rnd(), Math.floor(rnd() * 5)]);
  const GREYS = ["#6f7480", "#7d7a86", "#5f6a6e", "#86808a", "#6a6458"];
  const HAIRS = ["side", "bun", "curly", "side", "bun"];
  function deadPhone(H, R) { const [x, y] = H[1]; c.save(); c.translate(x - 0.12 * R, y - 0.3 * R); c.rotate(-0.15); RR(-0.17 * R, -0.3 * R, 0.34 * R, 0.6 * R, 0.06 * R, "#0b0b0d", Math.max(2, R * 0.05)); c.restore(); }
  function basement(t, o) {
    o = o || {};
    c.fillStyle = LG(0, -600, 0, 1300, ["#1a1d1c", "#2c302c"]); c.fillRect(-3000, -3000, 8000, 8000);
    for (let x = -3000; x < 5000; x += 160) for (let y = -600; y < 1300; y += 80) RT(x + ((y / 80) % 2) * 80, y, 156, 76, ((x + y) / 80) % 3 ? "#262a27" : "#2a2e2a", 0);
    RT(-3000, 1300, 8000, 3000, LG(0, 1300, 0, 2200, ["#2a2a26", "#141412"]), 6);
    // tubos
    LN(-3000, -380, 5000, -380, 40, "#1a1a16"); LN(-3000, -380, 5000, -380, 24, "#5a4a3a"); LN(-3000, -250, 5000, -250, 18, "#1a1a16"); LN(-3000, -250, 5000, -250, 8, "#4a5a5a");
    for (const x of [-800, 300, 1400, 2500]) { LN(x, -380, x, -200, 4); C(x, -170, 30, "#c9c4a0", 5); c.save(); c.globalAlpha = 0.12; PL([x - 30, -140, x + 30, -140, x + 600, 1900, x - 600, 1900], "#e8e0b0", 0); c.restore(); }
    // multitud
    const n = o.n == null ? 60 : o.n;
    const order = CROWD.slice(0, n).map((p, i) => [p, i]).sort((a, b) => a[0][1] - b[0][1]);
    for (const [[a, b, ph, k], i] of order) {
      const y = 1350 + b * 700, s = 0.55 + b * 0.55, x = -900 + a * 3000;
      if (o.gap && Math.abs(x - o.gap[0]) < o.gap[1]) continue;
      guy({ x: x, y: y, s: s, body: GREYS[k], hair: HAIRS[k], hc: "#4a4648", eyes: "lid", lid: 0.12, mouth: i % 3 ? "line" : "frown", look: [0, 0.6], ph: ph * 6, tint: "rgba(60,70,80,0.35)",
        arms: [[0.3, 0.1], [0.7, 1.3]], hold: deadPhone, shade: true });
    }
    c.save(); c.globalAlpha = 0.35; c.fillStyle = "#0a1210"; c.fillRect(-3000, -3000, 8000, 8000); c.restore();
  }
  // foto vieja de Máximo joven
  function photo(cx, cy, s, rot, k) {
    c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s);
    RR(-250, -320, 500, 600, 8, "#e8dcc0", 6);
    c.save(); c.beginPath(); c.rect(-215, -285, 430, 450); c.clip();
    c.fillStyle = "#2a2e2a"; c.fillRect(-300, -400, 600, 700); for (let i = 0; i < 6; i++) RT(-300 + i * 110, -300, 100, 40, "#323632", 0);
    for (const [x, y, sc] of [[-150, 120, 0.42], [150, 110, 0.4]]) guy({ x: x, y: y, s: sc, body: "#777", hair: "side", eyes: "lid", lid: 0.1, mouth: "line", arms: [[0.3, 0.1], [0.7, 1.3]], hold: deadPhone, still: true });
    maxi({ x: 0, y: 170, s: 0.62, robe: false, shades: false, body: "#8c867a", shoe: INK, pants: "#4a4640", eyes: "lid", lid: 0.1, mouth: "frown", look: [0, 0.5], arms: [[0.3, 0.1], [0.7, 1.3]], hold: deadPhone, still: true });
    c.globalCompositeOperation = "saturation"; c.fillStyle = "hsl(0,0%,50%)"; c.fillRect(-300, -400, 600, 700);
    c.globalCompositeOperation = "multiply"; c.fillStyle = "rgba(196,150,90,0.85)"; c.fillRect(-300, -400, 600, 700);
    c.globalCompositeOperation = "source-over"; c.fillStyle = RG(0, -60, 100, 380, ["rgba(0,0,0,0)", "rgba(40,20,0,0.55)"]); c.fillRect(-300, -400, 600, 700);
    c.restore(); RT(-215, -285, 430, 450, null, 5);
    TX("SÓTANO · HACE 20 AÑOS", 0, 225, 30, "#5a4a3a", { w: 800 });
    PL([150, -320, 250, -320, 250, -220], "rgba(0,0,0,0.12)", 0); LN(120, -300, 60, 40, 2, "rgba(120,90,60,0.6)"); LN(60, 40, 90, 160, 2, "rgba(120,90,60,0.6)");
    for (const [x, y, r] of [[-230, -300, -0.6], [230, -300, 0.6]]) { c.save(); c.translate(x, y); c.rotate(r); RT(-50, -18, 100, 36, "rgba(240,230,190,0.75)", 2); c.restore(); }
    if (k) { c.save(); c.globalAlpha = k; c.beginPath(); c.arc(0, -40, 120, 0, TAU); stroke(10, "#ff4a5a"); c.restore(); }
    c.restore();
  }
  const noSignal = (x, y, sz) => { for (let i = 0; i < 4; i++) RR(x - 1.5 * sz + i * sz, y - (i + 1) * sz * 0.7, sz * 0.7, (i + 1) * sz * 0.7, 4, "rgba(255,255,255,0.25)", 3); LN(x - 1.8 * sz, y - 3.2 * sz, x + 2 * sz, y + 0.3 * sz, 10, "#ff4a5a"); };

  // ================== TOMAS ==================
  const Lk = (t0, t1, t) => eio(t0, t1, t);
  const SH = [
    // 0. gancho: la puerta negra se abre…
    [0, (t, u) => { const op = eio(0.05, DETRAS0 - 0.15, t);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#050505"; c.fillRect(0, 0, WD, HT); cam(560, 980, mix(1.12, 1.25, t / DETRAS0));
      RT(120, 120, 840, 1700, "#0b0b0d", 8); RR(220, 260, 640, 240, 20, "#c0182a", 7); TX("PROHIBIDO PASAR", 540, 340, 60, "#fff"); TX("PISO ???", 540, 430, 60, "#ffd23f");
      const gw = 840 * op; c.fillStyle = LG(120, 0, 120 + gw, 0, ["#cfd8c0", "#6a7a60"]); c.fillRect(120, 120, gw, 1700); c.save(); c.globalAlpha = 0.6 * op; c.fillStyle = RG(540, 900, 10, 900, ["rgba(200,255,200,0.6)", "rgba(200,255,200,0)"]); c.fillRect(-600, 0, 2400, 1920); c.restore();
      const reach = eo(0, 0.8, t), hx = mix(1250, 870, reach), hy = mix(1400, 1010, reach); C(840 + (hx - 870) * 0, 1000, 46, GOLD, 7);
      LN(1300, 1700, hx, hy, 26); LN(1300, 1700, hx, hy, 14, "#e8842c"); C(hx, hy, 44, SKIN, 7);
      screen(); tagBox("PARTE 3", 540, 1600, 60, GOLD, INK, { k: pop(0.1, t), rot: -0.04 }); }],
    // …y detrás no había ningún piso
    [DETRAS0 - 0.1, (t, u) => { cam(540, 900, mix(1.25, 1.0, eo(DETRAS0, SOLO0, t)), t < DETRAS0 + 0.3 ? 6 : 0);
      oldElev(t, { disp: "???", dcol: "#ff4a5a", open: 1 - eo(SOLO0 - 0.4, SOLO0 + 0.2, t) * 0 }); 
      nico({ x: 540, y: 1760, s: 1.05, eyes: "wide", mouth: "o", look: [0, -0.6], arms: [[0.4, 0.2], [0.4, 0.2]], tint: "rgba(80,90,60,0.25)" });
      screen(); tagBox("¿Y EL PISO?", 540, 1500, 70, "#fff", INK, { k: pop(DETRAS0 + 0.4, t), rot: 0.04 });
      if (t > VIEJO0 - 0.1) tagBox("ELEVADOR VIEJO", 540, 1330, 56, RUST, "#fff", { k: pop(VIEJO0 - 0.1, t), rot: -0.04 }); }],
    // un solo botón
    [BOTON0 - 0.5, (t, u) => { cam(1010, 950, mix(3.2, 3.6, u / 1.2)); oldElev(t, { lit: Math.sin(t * 8) > 0 });
      screen(); tagBox("1 SOLO BOTÓN", 540, 1550, 66, "#ff4a3a", "#fff", { k: pop(BOTON0 - 0.1, t), rot: 0.03 }); }],
    // 1. resumen: la torre y la regla
    [TORRE1 - 0.15, (t, u) => { const k = Lk(TORRE1 - 0.15, EMP1 - 0.2, t); cam(540, mix(-300, -2400, k), mix(0.45, 1.6, k * k)); TT_CAM.y = 0; towerLow(t);
      screen(); if (t > DEP1 - 0.2) tagBox("1 SEGUIDOR = 1 PISO", 540, 420, 66, "#fff", INK, { k: pop(DEP1 - 0.2, t), rot: -0.03 }); }],
    [EMP1 - 0.2, (t, u) => { cam(600, mix(1180, 1220, u / 2), 1.3); room(t, { on: true });
      nico({ x: 480, y: 1430, s: 1.1, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.05, mouth: "frown", brow: -0.4, arms: [[0.35, -0.1], [0.35, -0.1]] });
      if (t > RATA1 - 0.2) manager({ x: 820, y: 1340, s: 1.05, flip: true, bob: Math.sin(t * 6) * 0.03 });
      screen(); tagBox("PISO 1", 540, 360, 74, "#e8383d", "#fff", { k: pop(EMP1, t), rot: 0.03 });
      if (t > RATA1 - 0.1) tagBox("MÁNAGER", 760, 560, 56, GOLD, INK, { k: pop(RATA1, t), rot: 0.05 }); }],
    // 2. ustedes lo subieron al 279… y hoy va en el 396
    [UST2 - 0.15, (t, u) => { const k1 = eio(UST2, NUEVE2 + 0.1, t), k2 = eio(HOY2, SEIS2 + 0.1, t); const fl = Math.round(t < HOY2 ? 1 + 278 * k1 : 279 + 117 * k2);
      const kk = (k1 + k2) / 2, cy = 1500 - kk * 7000, moving = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1), done = t > SEIS2 + 0.1;
      cam(600, cy - 330, mix(1.25, 1.45, u / 4.5), (t > NUEVE2 + 0.1 && t < NUEVE2 + 0.35) || (done && t < SEIS2 + 0.4) ? 10 : 0);
      lobby(t, cy, { rope: false, bands: bands(cy), inside: (y) => { nico({ x: 540, y: y, s: 0.95, eyes: done ? "happy" : "wide", mouth: done ? "grin" : "open", mo: 0.6, arms: [[2.6, 0.2], [2.6, 0.2]], legs: [-0.15, 0.15] }); manager({ x: 720, y: y - 45, s: 0.8, flip: true }); } });
      if (moving) { screen(); c.fillStyle = "rgba(255,255,255,0.3)"; for (let i = 0; i < 14; i++) c.fillRect((i * 83) % 1080, 1920 - ((t * 3000 + i * 377) % 2400), 8, 260); }
      screen(); const big = fl === 279 || done; tagBox("PISO " + fl, 540, 360, big ? 104 : 92, done ? "#3ddc84" : big ? GOLD : "#fff", INK, { rot: -0.03, k: 1 + 0.2 * (1 - lin(done ? SEIS2 + 0.1 : NUEVE2 + 0.1, (done ? SEIS2 : NUEVE2) + 0.5, t)) * (t > NUEVE2 + 0.1 ? 1 : 0) });
      if (t > HOY2 - 0.1) tagBox("HOY", 540, 520, 50, "#3ddc84", INK, { k: pop(HOY2 - 0.1, t), rot: 0.04 });
      for (let i = 0; i < 10; i++) { const p = (t * 0.9 + i * 0.1) % 1; if (moving) { c.save(); c.globalAlpha = Math.sin(p * PI); TX("+1", 120 + ((i * 211) % 840), 1700 - p * 900, 54, "#3ddc84", { st: 10 }); c.restore(); } } }],
    // 3. Nico apretó el botón… el elevador bajó y bajó
    [APR3 - 0.1, (t, u) => { const press = t > APR3 + 0.35 && t < APR3 + 0.6 ? 1 : 0; cam(780, 1150, 1.45); oldElev(t, { disp: 396, lit: t > APR3 + 0.4, press: press });
      const reach = eo(APR3, APR3 + 0.4, t);
      nico({ x: 640, y: 1640, s: 1.1, eyes: "lid", lid: 0.1, mouth: "line", brow: -0.3, look: [1, -0.2], arms: [[0.3, 0.1], [mix(0.3, 2.0, reach), mix(0.1, 0.3, reach)]] });
      manager({ x: 380, y: 1560, s: 0.85, bob: Math.sin(t * 7) * 0.03 }); }],
    [ELEV3 - 0.1, (t, u) => { const k = eio(ELEV3, MAS3 - 0.05, t), deep = t > MAS3 - 0.05; const sh = 4 + 10 * (t > BAJO3 && t < BAJO3 + 0.3 ? 1 : 0) + 10 * (t > BAJO3B && t < BAJO3B + 0.3 ? 1 : 0) + (deep ? 8 : 0);
      const fl = deep ? -Math.min(99, Math.round(1 + (t - MAS3) * 30)) : Math.max(0, Math.round(396 * Math.pow(1 - k, 1.3)));
      cam(540, 1050, mix(0.95, 1.1, u / 5), sh);
      oldElev(t, { disp: deep && Math.sin(t * 40) > 0.3 ? "-??" : fl, dcol: fl <= 0 ? "#ff4a5a" : "#ff8a2a", lit: true, pass: -(t - ELEV3) * 2600 * (1 + k), dsz: 70 });
      nico({ x: 640, y: 1720, s: 1.0, eyes: "wide", mouth: deep ? "teeth" : "o", brow: -0.6, look: [-0.2, -1], arms: [[0.6, -0.4], [0.6, -0.4]], sweat: deep ? (t * 2) % 1 : 0 });
      manager({ x: 360, y: 1640, s: 0.8, bob: Math.sin(t * 30) * 0.04 });
      if (deep) { screen(); c.fillStyle = "rgba(0,0,0," + 0.35 * lin(MAS3, MAS3 + 1, t) + ")"; c.fillRect(0, 0, WD, HT); }
      screen(); if (t > BAJO3 - 0.1) TX("bajó...", 220, 700, 64, "#fff", { st: 12, k: pop(BAJO3, t) });
      if (t > BAJO3B - 0.1) TX("y bajó...", 820, 900, 64, "#fff", { st: 12 });
      if (deep) tagBox("MÁS ABAJO DEL PISO 1", 540, 1560, 56, "#ff4a5a", "#fff", { k: pop(MAS3, t), rot: -0.03 }); }],
    // 4. la rata se le pegó a la pierna: aquí no hay señal
    [RATA4 - 0.1, (t, u) => { cam(560, 1450, mix(1.5, 1.65, u / 3.8), 3); const bulb = oldElev(t, { disp: "-??", dcol: "#ff4a5a", lit: true });
      nico({ x: 560, y: 1760, s: 1.2, eyes: "wide", mouth: "line", brow: -0.5, look: [-0.5, 0.6], arms: [[0.3, 0.1], [0.3, 0.1]] });
      manager({ x: 470, y: 1720, s: 0.95, rot: 0.3 + Math.sin(t * 40) * 0.05 });
      if (!bulb) { screen(); c.fillStyle = "rgba(0,0,0,0.5)"; c.fillRect(0, 0, WD, HT); }
      screen(); if (t > AQUI4 - 0.1) { c.save(); const k = pop(AQUI4 - 0.1, t); c.translate(540, 520); c.scale(k, k); RR(-210, -130, 420, 230, 30, "rgba(15,15,18,0.92)", 6); noSignal(-40, 60, 46); TX("SIN SEÑAL", 0, 75, 40, "#ff4a5a", { w: 900 }); c.restore(); }
      if (t > NADIE4 - 0.1) tagBox("0 SEGUIDORES", 540, 820, 66, "#fff", INK, { k: pop(NADIE4 - 0.1, t), rot: 0.04 }); }],
    // 5. las puertas se abrieron a un sótano lleno de gente
    [PUER5 - 0.1, (t, u) => { const op = eio(PUER5, SOT5, t); cam(540, mix(1000, 980, u), mix(1.0, 1.05, u / 2), 2);
      oldElev(t, { disp: "S", dcol: "#ff4a5a", open: op, lit: true, behind: () => { c.save(); c.translate(540, 980); c.scale(0.5, 0.5); c.translate(-540, -1500); basement(t, { n: 30 }); c.restore(); } });
      nico({ x: 640, y: 1740, s: 1.05, flip: true, eyes: "wide", mouth: "o", look: [0, -0.4], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); if (t > SOT5 - 0.1) tagBox("SÓTANO", 540, 330, 82, "#9aa8a0", INK, { k: pop(SOT5 - 0.1, t), rot: -0.04 }); }],
    [CIEN5 - 0.15, (t, u) => { const z = mix(1.1, 0.55, eio(CIEN5 - 0.15, TODOS5, t)); cam(600, 1400, z); basement(t, {});
      screen(); tagBox("CIENTOS", 540, 330, 82, "#fff", INK, { k: pop(CIEN5, t), rot: 0.03 }); }],
    [TODOS5 - 0.1, (t, u) => { cam(600, 1420, mix(1.6, 2.2, eo(TODOS5, APAG5 + 0.5, t))); basement(t, {});
      screen(); if (t > APAG5 - 0.1) { const k = pop(APAG5 - 0.1, t); c.save(); c.translate(540, 560); c.scale(k, k); RR(-120, -200, 240, 400, 34, "#0b0b0d", 8); RR(-60, -30, 110, 56, 8, null, 6); stroke(6, "#ff4a5a"); RT(54, -12, 10, 20, "#ff4a5a", 0); RT(-52, -22, 18, 40, "#ff4a5a", 0); c.restore();
        tagBox("CELULAR APAGADO", 540, 860, 56, "#ff4a5a", "#fff", { k: k, rot: -0.03 }); } }],
    // 6. "son los que dejaron de publicar", le susurró una señora
    [SON6 - 0.1, (t, u) => { cam(560, 1300, mix(1.55, 1.65, u / 2)); basement(t, { gap: [560, 500] });
      nico({ x: 760, y: 1640, s: 1.05, flip: true, eyes: "wide", mouth: "o", look: [-1, 0], arms: [[0.3, 0.1], [0.3, 0.1]] });
      guy({ x: 360, y: 1660, s: 1.0, body: "#8a7f9a", hair: "bun", hc: "#d6d6de", eyes: "lid", lid: 0.15, mouth: t > SUSU6 - 0.5 ? "o" : "line", look: [1, 0], hy: 0.1, arms: [[0.3, 0.1], [1.9, 1.2]], hold: deadPhone, tint: "rgba(60,70,80,0.2)", ph: 2 });
      screen(); tagBox("DEJARON DE PUBLICAR", 540, 360, 58, "#fff", INK, { k: pop(SON6 + 0.3, t), rot: -0.03 }); if (t > SUSU6 - 0.1) TX("psst...", 300, 640, 56, "#fff", { st: 10 }); }],
    // "la torre los fue bajando, piso por piso"
    [TORRE6 - 0.1, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); board(t); cam(540, 960, 1.0);
      const fls = ["50", "40", "30", "20", "10", "1", "S"]; const top = 260, gap = 220;
      for (let i = 0; i < fls.length; i++) { const y = top + i * gap; RR(300, y, 480, 170, 16, i === fls.length - 1 ? "#2a3a34" : "#3a5a8a", 6); TX(fls[i] === "S" ? "SÓTANO" : "PISO " + fls[i], 440, y + 88, 44, "#fff", { al: "left" }); }
      const prog = lin(TORRE6, HASTA6 + 0.3, t) * (fls.length - 1); const step = Math.floor(prog), fr = prog - step, hop = Math.sin(fr * PI) * 60;
      const gy = top + (step + sm(0.5, 1, fr)) * gap + 130;
      guy({ x: 720, y: gy - hop, s: 0.55, body: GREYS[1], hair: "side", eyes: "lid", lid: 0.12, mouth: "frown", arms: [[0.3, 0.1], [0.7, 1.3]], hold: deadPhone });
      for (let i = 0; i < 6; i++) { const y = top + i * gap + 180; c.save(); c.globalAlpha = 0.6; PL([850, y, 890, y, 890, y + 30, 910, y + 30, 870, y + 60, 830, y + 30, 850, y + 30], "#ff4a5a", 3); c.restore(); }
      screen(); tagBox("PISO POR PISO", 540, 1800, 56, GOLD, INK, { k: pop(PISO6 - 0.1, t), rot: -0.03 }); }],
    [HASTA6 - 0.05, (t, u) => { cam(600, 1400, mix(0.62, 0.68, u)); basement(t, {}); screen(); tagBox("...HASTA AQUÍ", 540, 330, 74, "#9aa8a0", INK, { k: pop(HASTA6, t), rot: 0.03 }); }],
    // 7. en la pared, una foto vieja: Máximo joven, aquí mismo
    [PARED7 - 0.3, (t, u) => { const k = eio(FOTO7 - 0.3, ERA7 - 0.1, t); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#262a27"; c.fillRect(0, 0, WD, HT);
      cam(540, mix(1100, 900, k), mix(0.8, 1.35, k)); for (let x = -1000; x < 2200; x += 160) for (let y = -200; y < 2400; y += 80) RT(x + ((y / 80) % 2) * 80, y, 156, 76, ((x + y) / 80) % 3 ? "#2e322e" : "#323632", 0);
      photo(540, 900, 1.0, -0.04, 0);
      if (k < 0.6) nico({ x: 260, y: 1900, s: 1.3, eyes: "big", mouth: "line", look: [1, -0.6], arms: [[0.3, 0.1], [0.3, 0.1]], flip: false });
      screen(); if (t > FOTO7 - 0.1) tagBox("UNA FOTO VIEJA", 540, 1650, 60, "#e8dcc0", INK, { k: pop(FOTO7 - 0.1, t), rot: -0.03 }); }],
    [ERA7 - 0.1, (t, u) => { const k = eio(ERA7 - 0.1, JOVEN7 + 0.3, t); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#262a27"; c.fillRect(0, 0, WD, HT);
      cam(540, mix(900, 860, k), mix(1.35, 2.4, k)); photo(540, 900, 1.0, -0.04, eo(ERA7, ERA7 + 0.4, t));
      screen(); tagBox("¿MÁXIMO?", 540, 330, 86, GOLD, INK, { k: pop(ERA7, t), rot: -0.04 });
      if (t > JOVEN7 - 0.1) tagBox("JOVEN", 540, 1600, 66, "#fff", INK, { k: pop(JOVEN7 - 0.1, t), rot: 0.04 }); }],
    [APAG7 - 0.1, (t, u) => { cam(540, 1500, 1.4, t > MISMO7 && t < MISMO7 + 0.4 ? 12 : 0); basement(t, { gap: [540, 400] });
      nico({ x: 540, y: 1780, s: 1.3, eyes: "wide", mouth: t > MISMO7 ? "teeth" : "o", brow: -0.7, look: [0, -0.3], arms: t > MISMO7 ? [[0.5, -2.2], [0.5, -2.2]] : [[0.3, 0.1], [0.3, 0.1]], sweat: (t * 2) % 1 });
      screen(); if (t > MISMO7 - 0.1) tagBox("¡EN ESTE SÓTANO!", 540, 360, 70, "#ff4a5a", "#fff", { k: pop(MISMO7 - 0.1, t), rot: -0.03 }); }],
    // 8. la regla sigue igual (tarjeta de seguir en el overlay)
    [REGLA8 - 0.15, (t, u) => { cam(600, 1050, 1.0); const up = t > SUBE8 + 0.4;
      lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 540, y: cy, s: 0.95, eyes: up ? "happy" : "big", mouth: up ? "grin" : "smile", arms: up ? [[2.6, 0.3], [2.6, 0.3]] : [[0.3, 0.1], [0.3, 0.1]], legs: [-0.12, 0.12] }); manager({ x: 720, y: cy - 45, s: 0.8, flip: true }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX(up ? "397" : "396", 600, 625, 86, "#ffd23f"); if (up) { c.save(); c.globalAlpha = 1 - lin(SUBE8 + 0.4, SUBE8 + 1.2, t); C(600, 620, 120 * (1 + lin(SUBE8 + 0.4, SUBE8 + 1.2, t)), "rgba(255,220,80,0.4)", 0); c.restore(); } } });
      screen(); if (up) tagBox("+1 PISO", 540, 300, 80, "#3ddc84", INK, { k: pop(SUBE8 + 0.4, t), rot: -0.05 }); }],
    // 9. en el próximo video: qué hizo Máximo para salir
    [PROX9 - 0.1, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#1a1c1a"; c.fillRect(0, 0, WD, HT);
      cam(540, 900, mix(1.6, 2.3, eio(PROX9, END, t)), 1); photo(540, 900, 1.0, -0.04, 0);
      if (t > DESC9) { screen(); c.fillStyle = "rgba(0,0,0," + 0.4 * lin(DESC9, SALIR9, t) + ")"; c.fillRect(0, 0, WD, HT); }
      screen(); if (t > DESC9 - 0.1) tagBox("¿CÓMO SALIÓ?", 540, 1580, 78, GOLD, INK, { k: pop(DESC9 - 0.1, t), rot: -0.03 });
      if (t > SALIR9 + 0.3) tagBox("PARTE 4: EL FINAL", 540, 330, 62, "#fff", INK, { k: pop(SALIR9 + 0.3, t), rot: 0.03 }); }],
  ];
