  const C1 = (() => {
  const T = {"f": [[0.15, 6.116], [6.296, 13.377], [13.557, 18.375], [18.555, 23.344], [23.524, 32.915], [33.095, 40.82], [41.0, 45.679], [45.859, 49.106], [49.519, 51.201], [51.381, 59.547], [59.727, 63.161]], "total": 64.8, "w": {"tu0": 1.137, "nico0": 3.624, "uno0": 5.852, "regadera1": 6.971, "foco1": 8.562, "rata1": 11.54, "seguidores1": 12.478, "elevador2": 14.975, "arriba2": 16.149, "voltea2": 17.718, "escaleras3": 20.085, "tres3": 21.318, "guardia3": 21.879, "bajo3": 22.435, "oreja3": 23.015, "diez4": 24.71, "cada4": 25.678, "tres4": 26.493, "ciento4": 27.782, "eiffel4": 30.282, "dejaste4": 31.552, "everest4": 32.465, "diez5": 34.699, "maximo5": 35.571, "alberca5": 36.362, "helipuerto5": 36.855, "chef5": 37.835, "oro5": 40.544, "binoculares6": 42.885, "busca6": 43.598, "rie6": 45.401, "mensaje7": 46.805, "saludos7": 47.283, "ratita7": 48.68, "salir10": 50.248, "entras11": 51.811, "tu11": 52.213, "regla11": 54.044, "sigue11": 55.418, "tiktok11": 56.685, "instagram11": 57.12, "youtube11": 57.818, "sube11": 58.307, "proximo12": 60.036, "llego12": 61.738}}; const S = T.f.map((f) => f[0]); const W = T.w; const END = T.total;
  const w = (k, d) => (W[k] != null ? W[k] : d);
  const TU0 = w("tu0", 1.14), NICO0 = w("nico0", 3.62), UNO0 = w("uno0", 5.85), PISO1 = UNO0 - 0.45;
  const FOCO = w("foco1", 8.56), RATA = w("rata1", 11.54), SEG1 = w("seguidores1", 12.48);
  const ARRIBA2 = w("arriba2", 16.15), VOLTEA = w("voltea2", 17.72);
  const ESC = w("escaleras3", 20.09), TRES3 = w("tres3", 21.32), GUARD = w("guardia3", 21.88), BAJO = w("bajo3", 22.43), OREJA = w("oreja3", 23.02);
  const DIEZ4 = w("diez4", 24.71), CADA4 = w("cada4", 25.68), TRESM = w("tres4", 26.49), CIENTO = w("ciento4", 27.78), EIFFEL = w("eiffel4", 29.96), DEJASTE = w("dejaste4", 31.55), EVEREST = w("everest4", 32.47);
  const DIEZ5 = w("diez5", 34.7), MAXIMO = w("maximo5", 35.57), ALBERCA = w("alberca5", 36.36), HELI = w("helipuerto5", 36.85), CHEF = w("chef5", 37.84), ORO = w("oro5", 40.54);
  const BINOC = w("binoculares6", 42.88), BUSCA = w("busca6", 43.6), RIE = w("rie6", 45.21);
  const MENS = w("mensaje7", 46.8), SALUD = w("saludos7", 47.28), RATITA = w("ratita7", 48.68);
  const NICO10 = S[8] - 0.4, ENTRAS = w("entras11", 71.12), TU11 = w("tu11", 71.52), REGLA = w("regla11", 73.35), SIGUE = w("sigue11", 74.73), SUBE = w("sube11", 77.62);
  const PROX = w("proximo12", 79.35), LLEGO12 = w("llego12", 81.05);

  const SH = [
    // 0. gancho: la torre que se pierde en las nubes
    [0, (t, u) => { cam(540, mix(-300, -650, Lk(0, TU0, t)), mix(0.43, 0.47, u / 1.2)); TT_CAM.y = 0; towerLow(t); }],
    // tu piso depende… sube hasta la corona
    [TU0, (t, u) => { const k = Lk(TU0, NICO0 - 0.2, t); cam(540, mix(-650, -2640, k), mix(0.47, 2.2, k * k)); towerLow(t);
      if (k > 0.85) { screen(); tagBox("PISO 10,000", 540, 520, 70, GOLD, INK, { k: pop(NICO0 - 0.6, t) }); } }],
    // …y Nico vive en el peor: bajada rápida a la ventana rota
    [NICO0, (t, u) => { const k = eio(NICO0, NICO0 + 0.55, t); const y = mix(-2640, rowY(0.5) - 95, k); const z = mix(2.2, 3.1, eo(NICO0 + 0.4, PISO1, t));
      cam(mix(540, mix(tX(rowY(0.5), -1), tX(rowY(0.5), 1), 2.5 / 9), k), y, k < 1 ? mix(0.6, 2.2, Math.abs(k - 0.5) * 2) * (k > 0.5 ? 1 : 0.8) : z); towerLow(t, { broken: true });
      if (k < 0.95 && k > 0.05) { screen(); c.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 12; i++) c.fillRect((i * 97) % 1080, 0, 10, 1920); } }],
    // el piso uno: Nico sentado en el colchón
    [PISO1, (t, u) => { cam(560, mix(1180, 1250, u / 1.2), mix(1.4, 1.55, u / 1.4)); const on = room(t, { on: true });
      nico({ x: 560, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.0, mouth: "frown", brow: -0.5, arms: [[0.35, -0.1], [0.35, -0.1]], look: [0, 0.5] }); }],
    // regadera solo echa agua fría
    [S[1] - 0.05, (t, u) => { cam(560, 1000, mix(1.05, 1.15, u / 2)); shower(t); const sh = Math.sin(t * 70) * 6;
      nico({ x: 560 + sh, y: 1700, s: 1.45, eyes: "wide", mouth: "teeth", brow: -0.7, tint: "rgba(120,190,255,0.35)", arms: [[0.5, -2.2], [0.5, -2.2]], sweat: (u * 2) % 1, still: true, noBlink: true, body: "#f2a516" });
      screen(); tagBox("AGUA FRÍA", 540, 360, 60, "#7cc8ff", INK, { k: pop(S[1] + 0.3, t), rot: -0.05 }); }],
    // el foco parpadea toda la noche
    [FOCO - 0.05, (t, u) => { cam(560, 600, 2.4, 2); const on = room(t); screen(); if (on) { TX("bzzz", 760, 600, 70, "#fff", { st: 12, w: 900 }); } darken(on, 0.5); }],
    [FOCO + 0.9, (t, u) => { cam(560, 1050, 1.25); const on = room(t);
      nico({ x: 560, y: 1430, s: 1.15, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.03, bags: true, mouth: "line", arms: [[0.2, 0], [0.2, 0]], look: [0.4, -1], noBlink: true });
      RR(300, 1330, 520, 150, 40, "#6e8fc9", 7); darken(on, 0.55); }],
    // …y su compañero de cuarto es una rata
    [S[1] + 3.6, (t, u) => { cam(mix(600, 690, Lk(S[1] + 3.6, RATA, t)), 1180, mix(1.25, 1.55, u / 1.6)); const on = room(t, { on: true });
      nico({ x: 470, y: 1430, s: 1.1, legL: 0.45, legs: [-0.9, 0.9], eyes: "big", mouth: "line", look: [1, 0], arms: [[0.2, 0], [0.2, 0]], noBlink: true });
      RR(300, 1330, 520, 150, 40, "#6e8fc9", 7);
      const pk = pop(RATA - 0.25, t); if (pk > 0) rata({ x: 760, y: 1310 + (1 - pk) * 120, s: 1.2, phone: true, shades: true }); }],
    // la rata con su celular
    [RATA + 0.15, (t, u) => { cam(760, 1230, mix(2.3, 2.5, u)); room(t, { on: true }); RR(240, 1288, 190, 74, 30, "#f6f1e4", 6); rata({ x: 760, y: 1310, s: 1.2, phone: true, shades: true, bob: Math.sin(t * 6) * 0.03 });
      screen(); tagBox("2,300 seguidores", 540, 470, 58, "#3ddc84", INK, { k: pop(SEG1 - 0.35, t), rot: 0.04 }); }],
    // tiene más seguidores que él
    [SEG1 + 0.45, (t, u) => { const half = (S[2] - (SEG1 + 0.45)) * 0.48; const k = eio(half - 0.15, half + 0.15, u);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = LG(0, 0, 0, 1920, ["#2b2f45", "#151827"]); c.fillRect(0, 0, WD, HT);
      cam(540 + k * 1100, 960, 1); phoneUI("rata", 540, 760, 0.95, u); phoneHands(540, 760, 0.95); phoneUI("nico", 1640, 760, 0.95, u - half); phoneHands(1640, 760, 0.95); }],
    // cada mañana ve pasar el elevador de vidrio
    [S[2] - 0.05, (t, u) => { cam(560, 1180, mix(1.0, 1.08, u / 2.5)); lobby(t, 1500, { inside: (cy) => { rich(0, 470, cy, 0.95); rich(1, 600, cy, 0.95); rich(2, 730, cy, 0.95); } });
      nico({ x: 190, y: 1760, s: 0.95, eyes: "big", mouth: "line", look: [1, -0.6], arms: [[0.3, 0.2], [0.6, 1.7]], hold: (H, R) => { const [x, y] = H[1]; RR(x - 0.15 * R, y - 0.35 * R, 0.3 * R, 0.34 * R, 0.05 * R, "#f4f4f4", 5); TX("☕", x, y - 0.18 * R, 0.2 * R, INK); } }); }],
    // hacia arriba, lleno de gente que ni lo voltea a ver
    [ARRIBA2, (t, u) => { const up = eio(ARRIBA2, S[3] - 0.1, t); const cy = 1500 - up * 1400; cam(600, cy - 330, 1.45); lobby(t, cy, { rope: false, inside: (y) => { const turn = sm(VOLTEA - 0.2, VOLTEA + 0.1, t);
        rich(0, 470, y, 0.95, [-turn, -0.5], { brow: turn * 0.4, rot: -0.04 * turn }); rich(1, 600, y, 0.95, [-turn, -0.6], { mouth: turn > 0.5 ? "frown" : "smirk" }); rich(2, 730, y, 0.95, [-turn, -0.5], { brow: turn * 0.4 }); } });
      screen(); if (t > VOLTEA - 0.1) TX("¡hmph!", 760, 560, 70, "#fff", { st: 12 }); }],
    // intentó subir por las escaleras
    [S[3] - 0.05, (t, u) => { const k = lin(S[3] - 0.05, GUARD - 0.1, t); const x = mix(150, 1700, eio(0, 1, k)); const y = stairY(x) + 0;
      cam(x + 150, y - 420, 0.95); stairs(t); const ph = t * 16;
      nico({ x: x, y: y, s: 0.95, legs: [Math.sin(ph) * 0.55, -Math.sin(ph) * 0.55], arms: [[0.5 + Math.sin(ph) * 0.6, -0.8], [0.5 - Math.sin(ph) * 0.6, -0.8]], eyes: "big", mouth: x > 1300 ? "open" : "smile", mo: 0.5, sweat: (t * 2) % 1, rot: 0.06 });
      if (t > TRES3 - 0.1) { screen(); tagBox("¡PISO 3!", 540, 520, 76, GOLD, INK, { k: pop(TRES3 - 0.1, t), rot: -0.05 }); } }],
    // …y el guardia lo bajó de la oreja
    [GUARD - 0.05, (t, u) => { const pull = sm(GUARD + 0.1, GUARD + 0.4, t); const dn = eio(BAJO, S[4] - 0.1, t); const x = mix(1780, 300, dn); const y = stairY(x);
      cam(mix(1880, 500, dn), y - 520 - pull * 30, mix(1.15, 0.95, dn), dn > 0 && dn < 1 ? 3 : 0); stairs(t);
      guy({ x: x + 210, y: y - (stairY(x + 210) - y) * -1 + 0, s: 1.2, body: "#1e2d55", hair: "cap", uniform: true, pants: "#1e2d55", mustache: "#2a1a12", eyes: "angry", brow: 0.7, mouth: "frown", arms: [[0.3, 0.1], [2.1 - pull * 0.2, 0.7]], legs: dn > 0 && dn < 1 ? [Math.sin(t * 14) * 0.4, -Math.sin(t * 14) * 0.4] : [-0.08, 0.08] });
      nico({ x: x, y: y - pull * 40 * (1 - dn) - (dn > 0 && dn < 1 ? 60 : 0), s: 0.95, ear: pull, eyes: pull > 0.3 ? "squint" : "wide", mouth: pull > 0.3 ? "open" : "o", mo: 0.6, arms: [[0.9, 0.5], [1.4, 1.0]], legs: dn > 0 && dn < 1 ? [0.6, 0.3] : [-0.08, 0.08], rot: -0.12 * pull, still: true });
      if (t > OREJA - 0.2) { screen(); TX("¡AY!", 300, 520, 110, "#fff", { st: 16 }); } }],
    // la torre tiene diez mil pisos
    [S[4] - 0.05, (t, u) => { const k = eio(S[4] + 0.2, CADA4 - 0.05, t); const H = 30000; const yc = mix(-600, -H, Math.pow(k, 2.2)); const z = mix(0.6, 0.6, k);
      TT_CAM.y = yc; sky(["#05081c", "#1a2a6a", "#3f7fd8", "#8cc6ff"], -H, 0); cam(540, yc, z);
      for (let i = 0; i < 30; i++) cloud(((i * 377) % 1600) - 300, -i * 1000 - 800, 260, null, 5); ground(0, z); houses(0, z, 12, -400); sideTower(540, 260, 0, -H, z);
      screen(); const fl = Math.max(1, Math.round(10000 * Math.pow(k, 2.2))); tagBox("PISO " + fl.toLocaleString("en-US"), 540, 430, 92, GOLD, INK, { rot: -0.03 }); }],
    // cada piso mide tres metros
    [CADA4, (t, u) => { cam(540, 1060, mix(1.0, 1.06, u / 2)); sky(["#5fa6ef", "#a9d4fb"], 0, 1920);
      RT(-200, 380, 1480, 1400, LG(0, 0, 1080, 0, ["#e2eef9", "#c6d9ec"]), 7); for (const y of [380, 1080, 1780]) RT(-200, y - 22, 1480, 44, "#9fb6cc", 6);
      for (const [x0, y0] of [[60, 450], [560, 450], [60, 1150], [560, 1150]]) RR(x0, y0, 420, 520, 10, "#3a6fae", 6);
      nico({ x: 270, y: 1758, s: 0.95, eyes: "dot", mouth: "smile", arms: [[0.2, 0.1], [0.2, 0.1]] });
      const a = eo(TRESM - 0.3, TRESM + 0.2, t); if (a > 0) { const y1 = mix(1780, 1080, a); LN(820, 1780, 820, y1, 10); PL([790, y1 + 40, 820, y1, 850, y1 + 40], INK, 0); PL([790, 1740, 820, 1780, 850, 1740], INK, 0); }
      screen(); tagBox("3 m", 840, 980, 86, GOLD, INK, { k: pop(TRESM - 0.1, t) }); }],
    // en el piso 110 ya estás a la altura de la Torre Eiffel
    [S[4] + 3.6, (t, u) => { const k = eio(S[4] + 3.6, EIFFEL + 0.1, t); const yc = mix(-500, -820, k), z = mix(1.25, 1.0, k); TT_CAM.y = yc;
      sky(["#4f97ea", "#a9d4fb"], -1500, 0); cam(560, yc, z); cloud(100, -1200, 160, null, 5); cloud(950, -950, 130, null, 5);
      ground(0, z); houses(0, z, 6, -300); houses(0, z, 3, 950); eiffel(330, 0, 330 * 3.0, z); sideTower(760, 220, 0, -3000, z);
      const ly = -330 * 3.0; if (t > CIENTO - 0.2) dashed(100, ly, 900, ly, 7, "#e8383d");
      if (t > CIENTO - 0.2) tagBox("PISO 110", 760, ly - 70, 54, GOLD, INK, { k: pop(CIENTO - 0.2, t) });
      if (t > EIFFEL - 0.3) tagBox("TORRE EIFFEL · 330 m", 330, ly + 200, 38, "#fff", INK, { k: pop(EIFFEL - 0.3, t) }); }],
    // en el piso 3,000 dejaste abajo al Everest
    [DEJASTE - 0.65, (t, u) => { const k = eio(DEJASTE - 0.65, EVEREST + 0.5, t); const z = 0.11, yc = mix(-4500, -8700, k); TT_CAM.y = yc;
      sky(["#16348a", "#3f7fd8", "#a9d4fb"], -14000, 0); cam(540, yc, z);
      for (let i = 0; i < 12; i++) cloud(-3000 + i * 900, -5200 + (i % 3) * 300, 500, null, 30); ground(0, z); mountains(0, z, -1200, 8849); sideTower(2200, 900, 0, -40000, z);
      for (let i = 0; i < 8; i++) cloud(-3500 + i * 1300, -2600 + (i % 2) * 200, 700, null, 40);
      dashed(-4000, -8849, 4000, -8849, 50, "#e8383d", [220, 140]); dashed(1600, -9000, 2800, -9000, 60, GOLD, [200, 120]);
      tagBox("EVEREST · 8,849 m", -1200, -9500, 320, "#fff", INK, { k: pop(EVEREST - 0.3, t) }); tagBox("PISO 3,000 · 9 km", 2200, -9700, 300, GOLD, INK, { k: pop(DEJASTE - 0.2, t) }); }],
    // hasta arriba, en el piso 10,000
    [S[5] - 0.05, (t, u) => { cam(540, mix(1000, 900, u / 2.5), mix(1.0, 1.15, u / 2.5)); sky(["#0f1640", "#26357a", "#7a62b0", "#f2a0b8"], 0, 1500);
      for (const [x, y, r, p] of STARS) { c.save(); c.globalAlpha = 0.4 + 0.5 * Math.sin(t * 2 + p); C(x, y, r, "#fff", 0); c.restore(); }
      RT(380, 760, 320, 1400, LG(380, 0, 700, 0, ["#e3eef9", "#b9cfe6"]), 7); for (let k = 0; k < 8; k++) for (let j = 0; j < 3; j++) RT(410 + j * 100, 820 + k * 120, 60, 70, "#ffd27a", 4);
      RT(360, 700, 360, 70, GOLD, 7); c.beginPath(); c.arc(540, 700, 170, PI, TAU); fs("rgba(190,230,255,0.75)", 7); LN(540, 530, 540, 430, 7); star(540, 420, 34, GOLD, 5, t);
      sparkle(620, 600, 60 + 20 * Math.sin(t * 6)); for (let i = 0; i < 8; i++) cloud(-150 + i * 190 + ((t * 10) % 190), 1500 + (i % 2) * 60, 190, ["#ffe1ec", "#f6b6cc", "#c890b8"], 0);
      screen(); tagBox("PISO 10,000", 540, 330, 80, GOLD, INK, { k: pop(DIEZ5 - 0.3, t), rot: -0.03 }); }],
    // vive Máximo
    [MAXIMO - 0.1, (t, u) => { cam(540, mix(1060, 1000, u / 1.2), mix(1.1, 1.25, u / 1.2)); pentBG(t);
      maxi({ x: 540, y: 1720, s: 1.45, arms: [[0.75, -1.9], [0.75, -1.9]], mouth: "smirk", sq: 1 + 0.05 * (1 - pop(MAXIMO - 0.1, t)) });
      screen(); for (let i = 0; i < 4; i++) sparkle(260 + i * 190, 620 + (i % 2) * 120, 40 * (0.5 + 0.5 * Math.sin(t * 5 + i)));
      tagBox("MÁXIMO", 540, 440, 76, "#fff", INK, { k: pop(MAXIMO, t), rot: 0.03 }); }],
    // alberca
    [ALBERCA - 0.1, (t, u) => { cam(540, 1250, 1.0); pentBG(t);
      RR(80, 1420, 920, 380, 50, "#e9e2d4", 8); RR(120, 1450, 840, 320, 40, LG(0, 1450, 0, 1770, ["#5fd8f2", "#1f9fd0"]), 7);
      for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = 150; x < 940; x += 20) c.lineTo(x, 1500 + i * 45 + Math.sin(x * 0.03 + t * 3 + i) * 6); stroke(4, "rgba(255,255,255,0.5)"); }
      const fy = 1590 + Math.sin(t * 2.5) * 10; E(560, fy, 170, 70, GOLD, 8); E(560, fy - 6, 80, 28, "#3fbde4", 7); sparkle(650, fy - 40, 40 * (0.6 + 0.4 * Math.sin(t * 7)));
      PL([900, 1420, 940, 1250, 980, 1420], "#2d8a4a", 6); PL([880, 1420, 860, 1290, 930, 1420], "#3aa35a", 6); }],
    // helipuerto
    [HELI - 0.1, (t, u) => { cam(560, 1150, mix(1.0, 1.08, u)); sky(["#0f1640", "#26357a", "#7a62b0", "#f2a0b8"], 0, 1500);
      for (let i = 0; i < 9; i++) cloud(-200 + i * 190, 1350 + (i % 2) * 50, 160, ["#ffe1ec", "#f6b6cc", "#c890b8"], 0);
      E(540, 1560, 520, 150, "#3b3f4e", 8); E(540, 1560, 380, 105, null, 14, 0); c.save(); c.strokeStyle = GOLD; c.lineWidth = 12; c.beginPath(); c.ellipse(540, 1560, 380, 105, 0, 0, TAU); c.stroke(); c.restore(); TX("H", 540, 1565, 130, GOLD, { st: 0 });
      const hy = 1300 + Math.sin(t * 2) * 8; PL([700, hy, 1000, hy - 30, 1010, hy - 70, 980, hy - 60, 720, hy - 40], "#e8383d", 7); E(560, hy - 40, 220, 130, "#e8383d", 8); E(500, hy - 60, 120, 80, "#9fd8ff", 7); RT(420, hy + 80, 300, 18, INK, 0); LN(480, hy + 60, 470, hy + 90, 8); LN(640, hy + 60, 650, hy + 90, 8);
      LN(560, hy - 170, 560, hy - 200, 10); const ra = t * 30; c.save(); c.globalAlpha = 0.7; E(560, hy - 200, 330 * Math.abs(Math.cos(ra)) + 40, 16, "#2a2a33", 0); c.restore(); }],
    // un chef que le sirve el desayuno en un plato de oro
    [CHEF - 0.3, (t, u) => { cam(560, mix(1080, 1180, Lk(ORO - 0.6, ORO + 0.2, t)), mix(1.0, 1.35, Lk(ORO - 0.6, ORO + 0.2, t))); pentBG(t);
      maxi({ x: 760, y: 1420, legL: 0.3, s: 1.05, eyes: "dot", arms: [[0.6, 0.6], [0.6, 0.6]], mouth: t > ORO - 0.1 ? "grin" : "smirk" });
      RR(300, 1300, 640, 40, 14, "#fff", 7); PL([360, 1340, 400, 1700, 840, 1700, 880, 1340], "#fff", 7); RT(560, 1700, 120, 20, GOLD2, 0);
      const lift = eo(ORO - 0.45, ORO - 0.05, t);
      E(620, 1300, 140, 26, GOLD, 7); sparkle(560, 1270, 50 * lift); sparkle(700, 1260, 40 * lift);
      if (lift > 0) { RR(560, 1240, 120, 30, 12, "#e2a24a", 5); RR(570, 1215, 100, 28, 12, "#e2a24a", 5); RT(605, 1200, 30, 16, "#ffe680", 4); }
      c.save(); c.translate(620 - lift * 60, 1295 - lift * 240); c.rotate(-lift * 0.5); c.beginPath(); c.arc(0, 0, 120, PI, TAU); fs(LG(-120, 0, 120, 0, ["#f4f6f9", "#aab3c0"]), 7); C(0, -125, 16, "#c8ced8", 5); c.restore();
      guy({ x: 330, y: 1720, s: 1.05, body: "#ffffff", hair: "chef", apron: true, pants: "#2a2a2a", mustache: "#3a2414", eyes: "happy", mouth: "smile", arms: [[0.4, 0.3], [1.35 + lift * 0.9, 0.6 - lift * 0.4]], shade: true, ph: 3 }); }],
    // saca sus binoculares
    [S[6] - 0.05, (t, u) => { const k = eo(BINOC - 0.3, BINOC + 0.2, t); cam(540, 1260, mix(1.25, 1.45, u / 1.6)); pentBG(t);
      maxi({ x: 540, y: 1780, s: 1.4, binoc: k > 0.7, mouth: "smirk", arms: [[mix(0.3, 2.6, k), mix(0.2, 0.9, k)], [mix(0.3, 2.6, k), mix(0.2, 0.9, k)]], hy: 0 }); }],
    // POV: busca a Nico allá abajo (máscara de binoculares en el overlay)
    [BUSCA - 0.05, (t, u) => { const k = eio(BUSCA - 0.05, RIE - 0.3, t); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#cfe2f3"; c.fillRect(0, 0, WD, HT);
      cam(540, 960, mix(1.0, 3.4, k * k)); const vx = 540, vy = 960;
      for (let i = 0; i < 4; i++) { const a = PI * (0.25 + i * 0.5); PL([vx, vy, vx + Math.cos(a - 0.4) * 2000, vy + Math.sin(a - 0.4) * 2000, vx + Math.cos(a + 0.4) * 2000, vy + Math.sin(a + 0.4) * 2000], i % 2 ? "#b9d0e8" : "#d9e7f5", 4); }
      for (let r = 40; r < 1500; r *= 1.18) { c.beginPath(); c.rect(vx - r, vy - r * 0.95, 2 * r, 1.9 * r); stroke(Math.max(1.5, r * 0.012), "#6f8fb5"); }
      for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = 0.85; cloud(vx + Math.cos(i * 1.1 + t * 0.3) * (500 - k * 300), vy + Math.sin(i * 1.7) * 600, 180 - k * 80, null, 0); c.restore(); }
      RT(vx - 26, vy - 22, 52, 44, "#3b3024", 3); guy({ x: vx, y: vy + 20, s: 0.13, body: "#f2a516", hair: "nico", hood: true, eyes: "dot", mouth: "line", arms: [[0.2, 0], [2.6 + Math.sin(t * 12) * 0.3, 0.3]] }); }],
    // …y se ríe
    [RIE - 0.15, (t, u) => { const sh = Math.sin(t * 22); cam(540, 1000, mix(1.6, 1.75, u / 1.5), 6); pentBG(t);
      maxi({ x: 540, y: 1860, s: 1.55, binoc: false, eyes: "squint", mouth: "laugh", mo: 0.85 + 0.15 * Math.abs(sh), tears: true, rot: sh * 0.03, hy: -0.05 * Math.abs(sh), arms: [[0.6, 1.7], [0.6, 1.7]], shades: false, still: true });
      screen(); c.save(); c.globalAlpha = eo(RIE, RIE + 0.2, t); TX("JA", 210, 520 + sh * 10, 110, "#fff", { st: 16 }); TX("JA", 840, 430 - sh * 10, 120, "#fff", { st: 16 }); TX("JA", 860, 720, 90, "#fff", { st: 14 }); c.restore(); }],
    // hoy le mandó un mensaje
    [S[7] - 0.05, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = LG(0, 0, 0, 1920, ["#8a5a34", "#3a2216"]); c.fillRect(0, 0, WD, HT);
      cam(540, 960, mix(1.0, 1.08, u / 2)); const ar = eo(MENS - 0.4, MENS - 0.1, t); phoneUI("msg", 540, 780 + (1 - ar) * 300, 0.95, t - SALUD + 0.15); phoneHands(540, 780 + (1 - ar) * 300, 0.95);
      if (t > MENS - 0.2 && t < SALUD) { screen(); tagBox("1 mensaje nuevo", 540, 260, 50, "#e8383d", "#fff", { k: pop(MENS - 0.2, t) }); } }],
    // ratita: Nico enojado, la rata se muere de risa
    [RATITA - 0.05, (t, u) => { cam(600, 1120, 1.45, 3); room(t, { on: true });
      nico({ x: 460, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "angry", brow: 0.8, mouth: "frown", tint: "rgba(255,80,60," + (0.25 * sm(RATITA, RATITA + 0.5, t)) + ")", arms: [[0.7, 1.3], [0.7, 1.3]], still: true,
        hold: (H, R) => { RR(-0.2 * R, -2.65 * R, 0.4 * R, 0.66 * R, 0.06 * R, "#1d1d26", 5); } });
      rata({ x: 820, y: 1330, s: 1.15, laugh: true, rot: Math.sin(t * 18) * 0.12, phone: false }); screen(); TX("JIJIJI", 820, 820, 70, "#fff", { st: 12 }); }],
    // él solo quiere salir del piso uno
    [S[8] - 0.05, (t, u) => { cam(380, mix(900, 820, u / 3), mix(1.2, 1.3, u / 3)); room(t, { on: true, sun: 1 });
      nico({ x: 330, y: 1460, s: 1.15, eyes: "big", look: [-0.2, -1], mouth: "line", arms: [[0.2, 0.1], [0.2, 0.1]], noBlink: true });
      const bk = pop(NICO10 + 1.2, t); if (bk > 0) { c.save(); c.translate(500, 400); c.scale(bk * 0.85, bk * 0.85); C(-160, 200, 22, "#fff", 5); C(-110, 140, 32, "#fff", 5); cloud(60, 0, 130, ["#fff", "#fff", "#eef2f8"], 6); TX("PISO 2", 60, 0, 50, INK); c.restore(); } }],
    // y aquí entras tú
    [S[9] - 0.05, (t, u) => { const k = eo(TU11 - 0.1, TU11 + 0.25, t); cam(mix(540, 600, k), mix(1300, 1220, k), mix(1.2, 1.55, k)); room(t, { on: true });
      nico({ x: 540, y: 1720, s: 1.35, eyes: "big", look: [k, 0.2], mouth: k > 0.5 ? "grin" : "smile", brow: 0.25, arms: [[0.25, 0.1], [mix(0.3, 1.75, k), mix(0.1, -0.2, k)]],
        hold: (H, R, lw) => { if (k > 0.3) { const [x, y] = H[1]; LN(x, y, x + 0.45 * R, y - 0.06 * R, lw * 1.3); C(x, y, 0.14 * R, INK, 0); } } });
      if (t > TU11) speedLines(800, 1000, 0.6 * (1 - lin(TU11, TU11 + 0.8, t)));
      screen(); if (t > TU11) tagBox("¡TÚ!", 780, 520, 120, GOLD, INK, { k: pop(TU11, t), rot: 0.06 }); }],
    // la regla: cada persona que sigue esta cuenta sube a Nico un piso (tarjeta de seguir en el overlay)
    [REGLA - 0.1, (t, u) => { cam(540, 1050, 1.0); lobby(t, 1500, { rope: false, inside: (cy) => {}, panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX("1", 600, 625, 90, "#ffd23f"); } });
      const jump = Math.max(0, Math.sin(lin(SIGUE + 0.1, SIGUE + 0.6, t) * PI)) * 60;
      nico({ x: 600, y: 1880 - jump, s: 1.05, eyes: "big", look: [0, -1], mouth: t > SIGUE + 0.1 ? "grin" : "smile", arms: t > SIGUE + 0.1 ? [[2.6, 0.2], [2.6, 0.2]] : [[0.3, 0.1], [0.3, 0.1]] }); }],
    // sube: el elevador marca 2
    [SUBE - 0.15, (t, u) => { cam(600, 900, 1.2); lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 600, y: cy, s: 0.95, eyes: "happy", mouth: "grin", arms: [[2.6, 0.3], [2.6, 0.3]], legs: [-0.15, 0.15] }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX(t > SUBE + 0.45 ? "2" : "1", 600, 625, 90, "#ffd23f"); if (t > SUBE + 0.45) { c.save(); c.globalAlpha = 1 - lin(SUBE + 0.45, SUBE + 1.2, t); C(600, 620, 120 * (1 + lin(SUBE + 0.45, SUBE + 1.2, t)), "rgba(255,220,80,0.4)", 0); c.restore(); } } });
      screen(); tagBox("+1 PISO", 540, 300, 80, "#3ddc84", INK, { k: pop(SUBE + 0.45, t), rot: -0.05 }); }],
    // en el próximo video te enseño a qué piso llegó…
    [S[10] - 0.05, (t, u) => { const cl = eio(PROX, LLEGO12 + 0.3, t); cam(600, 1000, mix(1.1, 1.3, u / 4)); lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 600, y: cy, s: 0.95, eyes: "big", mouth: "smile", arms: [[0.3, 0.1], [2.5 + Math.sin(t * 10) * 0.3, 0.3]] }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); const spin = t > LLEGO12 - 0.3; TX(spin ? (t > END - 1.4 ? "?" : String(2 + Math.floor((t * 14) % 97))) : "2", 600, 625, 90, "#ffd23f"); } });
      RT(372, 680, 228 * cl, 840, LG(372, 0, 600, 0, ["#f6d36b", "#b98820"]), 7); RT(828 - 228 * cl, 680, 228 * cl, 840, LG(600, 0, 828, 0, ["#b98820", "#f6d36b"]), 7);
      screen(); if (t > END - 1.4) tagBox("¿A QUÉ PISO LLEGARÁ?", 540, 1580, 62, GOLD, INK, { k: pop(END - 1.4, t) }); }],
  ];
  return SH; })();
  const C2 = (() => {
  const T = {"f": [[0.143, 3.509], [3.68, 13.958], [14.13, 18.142], [18.313, 20.779], [20.95, 27.572], [27.744, 38.57], [38.742, 43.935], [44.107, 51.876], [52.044, 57.352], [57.524, 59.255]], "total": 60.9, "w": {"uno0": 2.203, "hoy0": 2.533, "nico0": 3.281, "depende1": 4.753, "peor1": 7.448, "agua1": 8.47, "rata1": 9.605, "maximo1": 11.181, "dia2": 14.934, "ustedes2": 15.163, "nueve2": 17.825, "rata3": 18.472, "dice3": 19.637, "manager3": 20.46, "caliente4": 22.128, "foco4": 22.842, "ventana4": 24.463, "nico4": 25.665, "ciudad4": 27.241, "puerta5": 28.91, "raro5": 30.806, "nadie5": 31.325, "solo5": 33.049, "maullidos5": 34.239, "muchos5": 35.134, "vecinos5": 36.969, "cuarenta5": 37.915, "noche6": 38.935, "mensaje6": 39.879, "felicidades6": 40.856, "ratita6": 42.482, "desde6": 43.056, "contesto7": 44.723, "porque7": 45.335, "pasillo7": 46.175, "plano7": 48.083, "puerta7": 48.689, "negra7": 49.056, "prohibido7": 50.326, "piso7": 51.554, "regla8": 52.198, "cuenta8": 54.466, "tiktok8": 54.949, "instagram8": 55.286, "youtube8": 55.827, "sube8": 56.32, "proximo9": 57.786, "abre9": 58.577}}; const S = T.f.map((f) => f[0]); const W = T.w; const END = T.total;
  const w = (k, d) => (W[k] != null ? W[k] : d);
  const UNO0 = w("uno0", 2.2), HOY0 = w("hoy0", 2.53), NICO0 = w("nico0", 3.28);
  const DEP1 = w("depende1", 4.75), PEOR1 = w("peor1", 7.45), AGUA1 = w("agua1", 8.47), RATA1 = w("rata1", 9.6), MAX1 = w("maximo1", 11.18);
  const DIA2 = w("dia2", 14.93), UST2 = w("ustedes2", 15.16), NUEVE2 = w("nueve2", 17.82);
  const DICE3 = w("dice3", 19.64), MANA3 = w("manager3", 20.46);
  const CAL4 = w("caliente4", 22.13), FOCO4 = w("foco4", 22.84), VENT4 = w("ventana4", 24.46), NICO4 = w("nico4", 25.67), CIUD4 = w("ciudad4", 27.24);
  const PUER5 = w("puerta5", 28.91), RARO5 = w("raro5", 30.8), NADIE5 = w("nadie5", 31.33), SOLO5 = w("solo5", 33.05), MAU5 = w("maullidos5", 34.24), MUCH5 = w("muchos5", 35.13), VEC5 = w("vecinos5", 36.79), CUAR5 = w("cuarenta5", 37.92);
  const MENS6 = w("mensaje6", 39.88), FEL6 = w("felicidades6", 40.86), DESDE6 = w("desde6", 43.06);
  const CONT7 = w("contesto7", 44.72), PORQ7 = w("porque7", 45.33), PLANO7 = w("plano7", 48.08), PUER7 = w("puerta7", 48.69), NEGRA7 = w("negra7", 49.06), PROH7 = w("prohibido7", 50.33), PISO7 = w("piso7", 51.55);
  const REGLA8 = w("regla8", 52.2), CUENTA8 = w("cuenta8", 54.47), SUBE8 = w("sube8", 56.32);
  const PROX9 = w("proximo9", 57.79), ABRE9 = w("abre9", 58.58);
  const DIEZ5 = w("diez5", 34.7), MAXIMO = w("maximo5", 35.57), ALBERCA = w("alberca5", 36.36), HELI = w("helipuerto5", 36.85), CHEF = w("chef5", 37.84), ORO = w("oro5", 40.54);
  const BINOC = w("binoculares6", 42.88), BUSCA = w("busca6", 43.6), RIE = w("rie6", 45.21);
  const MENS = w("mensaje7", 46.8), SALUD = w("saludos7", 47.28), RATITA = w("ratita7", 48.68);
  const NICO10 = S[8] - 0.4, ENTRAS = w("entras11", 71.12), TU11 = w("tu11", 71.52), REGLA = w("regla11", 73.35), SIGUE = w("sigue11", 74.73), SUBE = w("sube11", 77.62);
  const PROX = w("proximo12", 79.35), LLEGO12 = w("llego12", 81.05);

  const SH = [
    // 0. gancho: el elevador cae a toda velocidad hasta el piso 1 y se abre para Nico
    [0, (t, u) => {
      const fall = lin(0, LAND, t), cy = t < LAND ? mix(-2600, 1500, fall * fall) : 1500 - 40 * Math.exp(-(t - LAND) * 7) * Math.abs(Math.sin((t - LAND) * 18));
      const op = eio(HOY0, HOY0 + 0.45, t), walk = eio(NICO0 - 0.1, NICO0 + 0.5, t);
      cam(600, mix(1000, 1120, eo(0, LAND, t)), mix(1.35, 1.0, eo(0, LAND + 0.3, t)), t > LAND && t < LAND + 0.35 ? 14 : 0);
      lobby(t, cy, { rope: false, inside: (y) => { if (t > HOY0) { /* cabina vacía */ } },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); const fl = t < LAND ? Math.max(1, Math.round(10000 * Math.pow(1 - fall, 1.6))) : 1; TX(fl.toLocaleString("en-US"), 600, 625, fl > 999 ? 60 : 90, "#ffd23f"); } });
      const dy = cy - 1500; RT(372, 680 + dy, 228 * (1 - op), 840, LG(372, 0, 600, 0, ["#f6d36b", "#b98820"]), 7); RT(828 - 228 * (1 - op), 680 + dy, 228 * (1 - op), 840, LG(600, 0, 828, 0, ["#b98820", "#f6d36b"]), 7);
      if (t < LAND) { screen(); c.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 14; i++) c.fillRect((i * 83) % 1080, ((t * 4000 + i * 377) % 2400) - 400, 8, 300); }
      else { const x = mix(190, 600, walk), y = mix(1760, 1500, walk); nico({ x: x, y: y, s: 0.95, eyes: op > 0.3 ? "wide" : "big", mouth: walk > 0.2 ? "grin" : op > 0.3 ? "o" : "line", look: [1, -0.4], arms: walk > 0 ? [[2.5, 0.2], [2.5, 0.2]] : [[0.3, 0.2], [0.6, 1.7]], legs: walk > 0 && walk < 1 ? [Math.sin(t * 16) * 0.4, -Math.sin(t * 16) * 0.4] : [-0.07, 0.07] }); }
      screen(); if (t > HOY0) tagBox("¡SE ABRIÓ!", 540, 330, 82, GOLD, INK, { k: pop(HOY0, t), rot: -0.04 }); }],
    // 1. en esta torre tu piso depende de cuánta gente te sigue
    [S[1] - 0.05, (t, u) => { const k = Lk(S[1], PEOR1 - 0.4, t); cam(540, mix(-300, -2400, k), mix(0.45, 1.6, k * k)); TT_CAM.y = 0; towerLow(t);
      screen(); if (t > DEP1 - 0.2) tagBox("1 SEGUIDOR = 1 PISO", 540, 420, 66, "#fff", INK, { k: pop(DEP1 - 0.2, t), rot: -0.03 }); }],
    // recap: el peor piso
    [PEOR1 - 0.3, (t, u) => { cam(560, mix(1180, 1240, u), mix(1.35, 1.5, u)); room(t, { on: true });
      nico({ x: 560, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.0, mouth: "frown", brow: -0.5, arms: [[0.35, -0.1], [0.35, -0.1]], look: [0, 0.5] });
      screen(); tagBox("PISO 1 · EL PEOR", 540, 360, 64, "#e8383d", "#fff", { k: pop(PEOR1 - 0.2, t), rot: 0.03 }); }],
    [AGUA1 - 0.1, (t, u) => { cam(560, 1000, mix(1.05, 1.15, u)); shower(t); const sh = Math.sin(t * 70) * 6;
      nico({ x: 560 + sh, y: 1700, s: 1.45, eyes: "wide", mouth: "teeth", brow: -0.7, tint: "rgba(120,190,255,0.35)", arms: [[0.5, -2.2], [0.5, -2.2]], still: true, noBlink: true, body: "#f2a516" });
      screen(); tagBox("AGUA FRÍA", 540, 360, 60, "#7cc8ff", INK, { k: pop(AGUA1, t), rot: -0.05 }); }],
    [RATA1 - 0.15, (t, u) => { cam(650, 1150, 1.45, 2); room(t, { on: true });
      nico({ x: 460, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "angry", brow: 0.8, mouth: "frown", arms: [[0.3, 0.1], [0.3, 0.1]] });
      rata({ x: 820, y: 1330, s: 1.15, laugh: true, rot: Math.sin(t * 18) * 0.12 }); screen(); TX("JIJIJI", 820, 820, 70, "#fff", { st: 12 }); }],
    [MAX1 - 0.1, (t, u) => { maxiLaugh(t, u); screen(); tagBox("PISO 10,000", 540, 330, 70, GOLD, INK, { k: pop(MAX1, t), rot: -0.03 }); }],
    // 2. pero en un solo día ustedes lo subieron hasta el piso 279
    [S[2] - 0.05, (t, u) => { const k = eio(UST2, NUEVE2 + 0.1, t); const cy = 1500 - k * 5600; const done = t > NUEVE2 + 0.1;
      cam(600, cy - 330, mix(1.25, 1.45, u / 4), done && t < NUEVE2 + 0.4 ? 10 : 0);
      lobby(t, cy, { rope: false, bands: bands(cy), inside: (y) => { nico({ x: 540, y: y, s: 0.95, eyes: done ? "happy" : "wide", mouth: done ? "grin" : "open", mo: 0.6, arms: [[2.6, 0.2], [2.6, 0.2]], legs: [-0.15, 0.15] }); manager({ x: 720, y: y - 45, s: 0.8, flip: true }); } });
      if (k > 0 && k < 1) { screen(); c.fillStyle = "rgba(255,255,255,0.3)"; for (let i = 0; i < 14; i++) c.fillRect((i * 83) % 1080, 1920 - ((t * 3000 + i * 377) % 2400), 8, 260); }
      screen(); if (t > DIA2 - 0.2) tagBox("EN 1 DÍA", 540, 520, 50, "#fff", INK, { k: pop(DIA2 - 0.2, t), rot: 0.04 });
      const fl = Math.round(1 + 278 * k); tagBox("PISO " + fl, 540, 360, done ? 104 : 92, done ? "#3ddc84" : GOLD, INK, { rot: -0.03, k: done ? 1 + 0.2 * (1 - lin(NUEVE2 + 0.1, NUEVE2 + 0.5, t)) : 1 });
      for (let i = 0; i < 10; i++) { const p = (t * 0.9 + i * 0.1) % 1; if (k > 0 && k < 1) { c.save(); c.globalAlpha = Math.sin(p * PI); TX("+1", 120 + ((i * 211) % 840), 1700 - p * 900, 54, "#3ddc84", { st: 10 }); c.restore(); } } }],
    // 3. la rata se vino con él: dice que ahora es su mánager
    [S[3] - 0.05, (t, u) => { cam(640, 1390, mix(1.75, 1.9, u / 2.4)); lobby(t, 1500, { rope: false, inside: (y) => {
        nico({ x: 500, y: y, s: 0.95, eyes: t > DICE3 ? "lid" : "big", lid: 0.05, mouth: "line", look: [1, 0], brow: t > DICE3 ? -0.3 : 0 });
        manager({ x: 720, y: y - 55, s: 1.1, flip: true, bob: Math.sin(t * 6) * 0.03 }); } });
      screen(); if (t > MANA3 - 0.15) tagBox("MÁNAGER", 760, 470, 80, GOLD, INK, { k: pop(MANA3 - 0.15, t), rot: 0.05 }); }],
    // 4. su nuevo piso: agua caliente, foco que no parpadea, ventana de verdad
    [S[4] - 0.05, (t, u) => { cam(mix(380, 540, u / 1.2), 980, mix(0.75, 0.7, u)); room2(t, {}); nico({ x: 640, y: 1460, s: 1.0, eyes: "big", mouth: "grin", look: [-0.6, -0.5], arms: [[2.4, 0.2], [2.4, 0.2]] });
      manager({ x: 820, y: 1410, s: 0.8, flip: true }); screen(); tagBox("PISO 400", 540, 330, 80, "#3ddc84", INK, { k: pop(S[4], t), rot: -0.03 }); }],
    [CAL4 - 0.25, (t, u) => { cam(560, 1000, mix(1.05, 1.12, u)); shower(t); c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = "rgba(255,200,160,0.35)"; c.fillRect(-600, -600, 2400, 2400); c.restore();
      nico({ x: 560, y: 1700, s: 1.45, eyes: "happy", mouth: "smile", blush: true, arms: [[0.5, -2.0], [0.5, -2.0]], noBlink: true, body: "#f2a516" }); steam(t, 560, 1100, 1);
      screen(); tagBox("AGUA CALIENTE ✓", 540, 360, 60, "#3ddc84", INK, { k: pop(CAL4 - 0.1, t), rot: -0.04 }); }],
    [FOCO4 - 0.1, (t, u) => { cam(1130, 520, mix(2.2, 2.4, u)); room2(t, {}); screen(); tagBox("NO PARPADEA ✓", 540, 360, 60, "#3ddc84", INK, { k: pop(FOCO4, t), rot: 0.04 }); }],
    [VENT4 - 0.25, (t, u) => { const k = eo(VENT4 - 0.25, NICO4 - 0.2, t); cam(540, mix(820, 900, k), mix(1.4, 0.95, k)); room2(t, { bed: false });
      screen(); tagBox("VENTANA DE VERDAD", 540, 360, 60, "#fff", INK, { k: pop(VENT4, t), rot: -0.03 }); }],
    [NICO4 - 0.1, (t, u) => { const n = sm(NICO4 + 0.3, CIUD4 + 0.1, t); cam(540, 900, mix(0.95, 1.02, u / 2)); room2(t, { bed: false, night: n });
      nico({ x: 540, y: 1460, s: 1.15, eyes: "happy", mouth: "smile", look: [0, -1], arms: [[0.2, 0.1], [0.2, 0.1]], legL: 0.45, legs: [-0.9, 0.9] });
      screen(); tagBox("⏰ 30 MIN", 540, 330, 68, "#fff", INK, { k: pop(NICO4 + 0.4, t), rot: 0.04 }); }],
    // 5. en la puerta de al lado vive alguien raro
    [S[5] - 0.05, (t, u) => { const k = eio(PUER5 - 0.3, RARO5 - 0.2, t); cam(mix(300, 1100, k), 1000, 0.9); hall(t, {});
      if (k < 0.5) nico({ x: 420, y: HALL_Y, s: 0.85, eyes: "big", mouth: "smile", look: [1, 0], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); if (t > RARO5 - 0.2) tagBox("¿ALGUIEN RARO?", 540, 330, 66, "#b98af0", INK, { k: pop(RARO5 - 0.2, t), rot: -0.04 }); }],
    [NADIE5 - 0.1, (t, u) => { cam(1100, mix(1060, 1000, u / 1.7), mix(1.2, 1.35, u / 1.7)); hall(t, { flick: true }); c.save(); c.globalAlpha = 0.4; for (const [a, b, r, p] of DUST) C(800 + a * 600, 600 + ((b * 900 + t * 40 * p) % 900), r * 1.6, "#e8e0c8", 0); c.restore();
      screen(); tagBox("AÑOS SIN SALIR", 540, 330, 66, "#fff", INK, { k: pop(NADIE5 + 0.2, t), rot: 0.03 }); }],
    [SOLO5 - 0.1, (t, u) => { const many = sm(MUCH5 - 0.1, MUCH5 + 0.4, t); cam(1100, HALL_Y - 40, mix(2.6, 3.0, u / 4), t > MAU5 ? 2 : 0); hall(t, { eyes: t > MAU5 - 0.1 ? Math.round(2 + many * 8) : 0 });
      screen(); c.fillStyle = "rgba(10,6,20,0.35)"; c.fillRect(0, 0, WD, HT);
      const M = [[MAU5, 260, 480, 90, -0.12], [MAU5 + 0.25, 790, 380, 76, 0.1], [MUCH5, 180, 760, 70, 0.08], [MUCH5 + 0.15, 860, 680, 96, -0.06], [MUCH5 + 0.3, 520, 300, 64, 0.04], [MUCH5 + 0.45, 330, 1000, 60, -0.1], [MUCH5 + 0.6, 800, 1000, 70, 0.12]];
      for (const [t0, x, y, s, r] of M) { const p = pop(t0, t); if (p > 0) { c.save(); c.translate(x, y + Math.sin(t * 8 + x) * 6); c.rotate(r); c.scale(p, p); TX("MIAU", 0, 0, s, "#fff", { st: s * 0.16 }); c.restore(); } } }],
    [VEC5 - 0.1, (t, u) => { cam(1100, 950, 0.62); const pk = eo(VEC5, VEC5 + 0.35, t);
      hall(t, { eyes: 10, d279: { open: (x, y0, dw, dh) => { nico({ x: x + 40 + (1 - pk) * 200, y: y0 + dh, s: 0.85, eyes: "wide", mouth: "o", look: [1, 0], rot: 0.12 }); } },
        d281: { open: (x, y0, dw, dh) => { guy({ x: x - 30 - (1 - pk) * 200, y: y0 + dh, s: 0.85, body: "#7ab0d8", hair: "bun", hc: "#c0c0c8", eyes: "big", mouth: "o", look: [-1, 0], rot: -0.12, ph: 2 }); } } });
      screen(); if (t > VEC5 + 0.3) { TX("psst...", 250, 560, 60, "#fff", { st: 10 }); }
      if (t > CUAR5 - 0.15) { const n = Math.min(40, Math.round(40 * eo(CUAR5 - 0.15, CUAR5 + 0.5, t))); tagBox(n + " GATOS 🐈", 540, 360, 80, GOLD, INK, { k: pop(CUAR5 - 0.15, t), rot: -0.04 }); } }],
    // 6. esa noche: otro mensaje de Máximo
    [S[6] - 0.05, (t, u) => { cam(1000, 1150, 1.15); room2(t, { night: 1 }); nico({ x: 1150, y: 1330, s: 1.0, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.03, mouth: "line", arms: [[0.7, 1.3], [0.7, 1.3]], hold: (H, R) => { RR(-0.2 * R, -2.65 * R, 0.4 * R, 0.66 * R, 0.06 * R, "#1d1d26", 5); } });
      if (t > MENS6 - 0.6) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20); C(1150, 1070, 60, "rgba(120,200,255,0.6)", 0); c.restore(); } }],
    [MENS6 - 0.25, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = LG(0, 0, 0, 1920, ["#1a1e3a", "#0a0c1a"]); c.fillRect(0, 0, WD, HT);
      cam(540, 960, mix(1.0, 1.06, u / 4)); const ar = eo(MENS6 - 0.25, MENS6 + 0.1, t); phoneMsg2(540, 780 + (1 - ar) * 300, 0.95, t); phoneHands(540, 780 + (1 - ar) * 300, 0.95);
      if (t < FEL6) { screen(); tagBox("1 mensaje nuevo", 540, 260, 50, "#e8383d", "#fff", { k: pop(MENS6 - 0.1, t) }); } }],
    // 7. Nico no le contestó…
    [S[7] - 0.05, (t, u) => { cam(560, 1180, mix(1.5, 1.7, u)); room2(t, { night: 1 });
      nico({ x: 560, y: 1500, s: 1.25, eyes: "lid", lid: 0.08, mouth: "line", brow: -0.4, look: [0.3, 0], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); tagBox("Visto ✓✓", 540, 400, 60, "#fff", INK, { k: pop(w("contesto7", 44.72) - 0.1, t), rot: 0.04 }); }],
    // …porque al final del pasillo encontró algo
    [PORQ7 - 0.1, (t, u) => { const k = eio(PORQ7 - 0.1, PLANO7 - 0.45, t); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(540, 900); const z = mix(1.0, 2.2, k); c.scale(z, z); c.translate(-540, -900 + Math.sin(t * 9) * 4 / z); corridor(t, k, { flick: true, red: 0.3 }); }],
    [PLANO7 - 0.4, (t, u) => { cam(540, 900, mix(1.0, 1.08, u)); blueprint(t); screen(); if (t > PLANO7 - 0.1) tagBox("NO ESTÁ EN EL PLANO", 540, 1580, 56, "#ff4a5a", "#fff", { k: pop(PLANO7, t), rot: -0.03 }); }],
    [PUER7 - 0.25, (t, u) => { const k = eio(PUER7 - 0.25, PROH7 - 0.2, t); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(540, 900); const z = mix(2.2, 4.2, k); c.scale(z, z); c.translate(-540, -835); corridor(t, 1, { red: 1 });
      screen(); if (t > NEGRA7 - 0.1) tagBox("PUERTA NEGRA", 540, 330, 66, INK, "#fff", { k: pop(NEGRA7 - 0.1, t), rot: 0.03 }); }],
    [PROH7 - 0.2, (t, u) => { const g = t > PISO7 - 0.05 ? 1 : 0; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#050505"; c.fillRect(0, 0, WD, HT);
      const pulse = 0.5 + 0.5 * Math.sin(t * 6); c.fillStyle = RG(540, 760, 20, 900, ["rgba(255,40,40," + (0.35 + 0.25 * pulse) + ")", "rgba(255,40,40,0)"]); c.fillRect(0, 0, WD, HT);
      cam(540, 860, mix(1.0, 1.08, u / 2), g ? 10 : 2); RR(150, 520, 780, 560, 30, "#c0182a", 10); RR(175, 545, 730, 510, 22, null, 6); stroke(6, "#fff");
      TX("PROHIBIDO", 540, 660, 104, "#fff"); TX("PASAR", 540, 780, 104, "#fff");
      if (t > PISO7 - 0.1) { const gx = g ? Math.sin(t * 90) * 12 : 0; TX("PISO ???", 540 + gx, 950, 96, "#ffd23f"); if (Math.sin(t * 37) > 0.6) { c.save(); c.globalAlpha = 0.6; TX("PISO ???", 540 - gx * 2, 950, 96, "#46e0ff"); c.restore(); } }
      C(820, 1500, 40, "#8a7a5a", 6); }],
    // 8. la regla sigue igual (tarjeta de seguir en el overlay)
    [REGLA8 - 0.15, (t, u) => { cam(600, 1050, 1.0); const up = t > SUBE8 + 0.4;
      lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 540, y: cy, s: 0.95, eyes: up ? "happy" : "big", mouth: up ? "grin" : "smile", arms: up ? [[2.6, 0.3], [2.6, 0.3]] : [[0.3, 0.1], [0.3, 0.1]], legs: [-0.12, 0.12] }); manager({ x: 720, y: cy - 45, s: 0.8, flip: true }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX(up ? "280" : "279", 600, 625, 86, "#ffd23f"); if (up) { c.save(); c.globalAlpha = 1 - lin(SUBE8 + 0.4, SUBE8 + 1.2, t); C(600, 620, 120 * (1 + lin(SUBE8 + 0.4, SUBE8 + 1.2, t)), "rgba(255,220,80,0.4)", 0); c.restore(); } } });
      screen(); if (up) tagBox("+1 PISO", 540, 300, 80, "#3ddc84", INK, { k: pop(SUBE8 + 0.4, t), rot: -0.05 }); }],
    // 9. en el próximo video, Nico abre esa puerta
    [S[9] - 0.05, (t, u) => { const op = eio(ABRE9 + 0.1, ABRE9 + 1.1, t), reach = eo(S[9], ABRE9, t);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#050505"; c.fillRect(0, 0, WD, HT); cam(560, 980, mix(1.0, 1.12, u / 3));
      RT(120, 120, 840, 1700, "#0b0b0d", 8); RR(220, 260, 640, 240, 20, "#c0182a", 7); TX("PROHIBIDO PASAR", 540, 340, 60, "#fff"); TX("PISO ???", 540, 430, 60, "#ffd23f");
      if (op > 0) { const gw = 90 * op; c.fillStyle = LG(130, 0, 130 + gw, 0, ["#d8fff0", "#46e0a0"]); c.fillRect(130, 130, gw, 1680); c.save(); c.globalAlpha = 0.5 * op; c.fillStyle = RG(130, 900, 10, 700, ["rgba(120,255,200,0.7)", "rgba(120,255,200,0)"]); c.fillRect(-600, 0, 1400, 1920); c.restore();
        if (t > ABRE9 + 0.7) for (const d of [-1, 1]) { E(130 + gw * 0.5 + d * 16, 880, 12, 8, "#ffe24a", 0); E(130 + gw * 0.5 + d * 16, 880, 3, 7, INK, 0); } }
      C(840, 1000, 46, GOLD, 7); C(840, 1000, 18, GOLD2, 0);
      const hx = mix(1250, 870, reach), hy = mix(1400, 1010, reach); LN(1300, 1700, hx, hy, 26); LN(1300, 1700, hx, hy, 14, "#e8842c"); C(hx, hy, 44, SKIN, 7);
      screen(); if (t > END - 1.6) tagBox("¿QUÉ HAY DETRÁS?", 540, 1580, 66, GOLD, INK, { k: pop(END - 1.6, t), rot: -0.03 }); }],
  ];
  return SH; })();
  const C3 = (() => {
  const T = {"f": [[0.15, 7.622], [7.802, 14.293], [14.473, 18.819], [18.999, 25.184], [25.364, 29.862], [30.042, 35.148], [35.328, 41.0], [41.18, 48.375], [48.555, 54.544], [54.724, 58.11]], "total": 59.7, "w": {"abrio0": 0.492, "detras0": 2.315, "solo0": 4.15, "viejo0": 5.376, "boton0": 7.259, "torre1": 8.3, "depende1": 9.26, "empezo1": 11.459, "rata1": 13.229, "ustedes2": 14.473, "nueve2": 16.509, "hoy2": 17.046, "cuatrocientos2": 18.134, "apreto3": 19.297, "elevador3": 20.617, "bajo3": 21.209, "bajo3b": 21.933, "siguio3": 22.743, "mas3": 23.819, "rata4": 25.526, "aqui4": 27.134, "nadie4": 29.016, "puertas5": 30.238, "sotano5": 31.438, "cientos5": 32.632, "todos5": 33.572, "apagado5": 34.701, "son6": 35.328, "susurro6": 37.233, "torre6": 38.432, "piso6": 39.631, "hasta6": 40.415, "pared7": 41.787, "foto7": 43.167, "era7": 43.972, "joven7": 44.778, "apagado7": 46.286, "mismo7": 47.442, "regla8": 48.725, "cuenta8": 51.179, "tiktok8": 51.741, "instagram8": 52.134, "youtube8": 52.764, "sube8": 53.206, "proximo9": 55.074, "descubre9": 56.129, "salir9": 57.755}}; const S = T.f.map((f) => f[0]); const W = T.w; const END = T.total;
  const w = (k, d) => (W[k] != null ? W[k] : d);
  // ===== parte 3: tiempos de palabras clave =====
  const ABRIO0 = w("abrio0", 0.5), DETRAS0 = w("detras0", 1.9), SOLO0 = w("solo0", 3.6), VIEJO0 = w("viejo0", 4.0), BOTON0 = w("boton0", 5.4);
  const TORRE1 = w("torre1", 6.6), DEP1 = w("depende1", 7.5), EMP1 = w("empezo1", 9.6), RATA1 = w("rata1", 11.2);
  const UST2 = w("ustedes2", 12.5), NUEVE2 = w("nueve2", 14.6), HOY2 = w("hoy2", 15.1), SEIS2 = w("cuatrocientos2", 16.7);
  const APR3 = w("apreto3", 17.6), ELEV3 = w("elevador3", 18.6), BAJO3 = w("bajo3", 19.4), BAJO3B = w("bajo3b", 20.3), SIG3 = w("siguio3", 21.0), MAS3 = w("mas3", 22.0);
  const RATA4 = w("rata4", 23.3), AQUI4 = w("aqui4", 25.0), NADIE4 = w("nadie4", 26.0);
  const PUER5 = w("puertas5", 27.3), SOT5 = w("sotano5", 28.6), CIEN5 = w("cientos5", 29.9), TODOS5 = w("todos5", 30.6), APAG5 = w("apagado5", 31.3);
  const SON6 = w("son6", 32.0), SUSU6 = w("susurro6", 34.0), TORRE6 = w("torre6", 35.2), PISO6 = w("piso6", 36.4), HASTA6 = w("hasta6", 37.2);
  const PARED7 = w("pared7", 38.6), FOTO7 = w("foto7", 39.6), ERA7 = w("era7", 40.6), JOVEN7 = w("joven7", 41.4), APAG7 = w("apagado7", 42.6), MISMO7 = w("mismo7", 43.8);
  const REGLA8 = w("regla8", 45.0), CUENTA8 = w("cuenta8", 47.0), SUBE8 = w("sube8", 49.3);
  const PROX9 = w("proximo9", 51.0), DESC9 = w("descubre9", 52.0), SALIR9 = w("salir9", 53.2);

  const SH = [
    // 0. gancho: la puerta negra se abre…
    [0, (t, u) => { const op = eio(0.05, DETRAS0 - 0.15, t);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#050505"; c.fillRect(0, 0, WD, HT); cam(560, 980, mix(1.12, 1.25, t / DETRAS0));
      RT(120, 120, 840, 1700, "#0b0b0d", 8); RR(220, 260, 640, 240, 20, "#c0182a", 7); TX("PROHIBIDO PASAR", 540, 340, 60, "#fff"); TX("PISO ???", 540, 430, 60, "#ffd23f");
      const gw = 840 * op; c.fillStyle = LG(120, 0, 120 + gw, 0, ["#cfd8c0", "#6a7a60"]); c.fillRect(120, 120, gw, 1700); c.save(); c.globalAlpha = 0.6 * op; c.fillStyle = RG(540, 900, 10, 900, ["rgba(200,255,200,0.6)", "rgba(200,255,200,0)"]); c.fillRect(-600, 0, 2400, 1920); c.restore();
      const reach = eo(0, 0.8, t), hx = mix(1250, 870, reach), hy = mix(1400, 1010, reach); C(840 + (hx - 870) * 0, 1000, 46, GOLD, 7);
      LN(1300, 1700, hx, hy, 26); LN(1300, 1700, hx, hy, 14, "#e8842c"); C(hx, hy, 44, SKIN, 7);
      screen();  }],
    // …y detrás no había ningún piso
    [DETRAS0 - 0.1, (t, u) => { cam(540, 820, mix(1.25, 1.0, eo(DETRAS0, SOLO0, t)), t < DETRAS0 + 0.3 ? 6 : 0);
      oldElev(t, { disp: "???", dcol: "#ff4a5a", open: 1 - eo(SOLO0 - 0.4, SOLO0 + 0.2, t) * 0 }); 
      nico({ x: 540, y: 1760, s: 1.05, eyes: "wide", mouth: "o", look: [0, -0.6], arms: [[0.4, 0.2], [0.4, 0.2]], tint: "rgba(80,90,60,0.25)" });
      screen(); tagBox("¿Y EL PISO?", 540, 330, 70, "#fff", INK, { k: pop(DETRAS0 + 0.4, t), rot: 0.04 });
      if (t > VIEJO0 - 0.1) tagBox("ELEVADOR VIEJO", 540, 480, 56, RUST, "#fff", { k: pop(VIEJO0 - 0.1, t), rot: -0.04 }); }],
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
    // 2. ustedes lo subieron al 279… y hoy va en el 400
    [UST2 - 0.15, (t, u) => { const k1 = eio(UST2, NUEVE2 + 0.1, t), k2 = eio(HOY2, SEIS2 + 0.1, t); const fl = Math.round(t < HOY2 ? 1 + 278 * k1 : 279 + 121 * k2);
      const kk = (k1 + k2) / 2, cy = 1500 - kk * 7000, moving = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1), done = t > SEIS2 + 0.1;
      cam(600, cy - 330, mix(1.25, 1.45, u / 4.5), (t > NUEVE2 + 0.1 && t < NUEVE2 + 0.35) || (done && t < SEIS2 + 0.4) ? 10 : 0);
      lobby(t, cy, { rope: false, bands: bands(cy), inside: (y) => { nico({ x: 540, y: y, s: 0.95, eyes: done ? "happy" : "wide", mouth: done ? "grin" : "open", mo: 0.6, arms: [[2.6, 0.2], [2.6, 0.2]], legs: [-0.15, 0.15] }); manager({ x: 720, y: y - 45, s: 0.8, flip: true }); } });
      if (moving) { screen(); c.fillStyle = "rgba(255,255,255,0.3)"; for (let i = 0; i < 14; i++) c.fillRect((i * 83) % 1080, 1920 - ((t * 3000 + i * 377) % 2400), 8, 260); }
      screen(); const big = fl === 279 || done; tagBox("PISO " + fl, 540, 360, big ? 104 : 92, done ? "#3ddc84" : big ? GOLD : "#fff", INK, { rot: -0.03, k: 1 + 0.2 * (1 - lin(done ? SEIS2 + 0.1 : NUEVE2 + 0.1, (done ? SEIS2 : NUEVE2) + 0.5, t)) * (t > NUEVE2 + 0.1 ? 1 : 0) });
      if (t > HOY2 - 0.1) tagBox("HOY", 540, 520, 50, "#3ddc84", INK, { k: pop(HOY2 - 0.1, t), rot: 0.04 });
      for (let i = 0; i < 10; i++) { const p = (t * 0.9 + i * 0.1) % 1; if (moving) { c.save(); c.globalAlpha = Math.sin(p * PI); TX("+1", 120 + ((i * 211) % 840), 1700 - p * 900, 54, "#3ddc84", { st: 10 }); c.restore(); } } }],
    // 3. Nico apretó el botón… el elevador bajó y bajó
    [APR3 - 0.1, (t, u) => { const press = t > APR3 + 0.35 && t < APR3 + 0.6 ? 1 : 0; cam(780, 1150, 1.45); oldElev(t, { disp: 400, lit: t > APR3 + 0.4, press: press });
      const reach = eo(APR3, APR3 + 0.4, t);
      nico({ x: 640, y: 1640, s: 1.1, eyes: "lid", lid: 0.1, mouth: "line", brow: -0.3, look: [1, -0.2], arms: [[0.3, 0.1], [mix(0.3, 2.0, reach), mix(0.1, 0.3, reach)]] });
      manager({ x: 380, y: 1560, s: 0.85, bob: Math.sin(t * 7) * 0.03 }); }],
    [ELEV3 - 0.1, (t, u) => { const k = eio(ELEV3, MAS3 - 0.05, t), deep = t > MAS3 - 0.05; const sh = 4 + 10 * (t > BAJO3 && t < BAJO3 + 0.3 ? 1 : 0) + 10 * (t > BAJO3B && t < BAJO3B + 0.3 ? 1 : 0) + (deep ? 8 : 0);
      const fl = deep ? -Math.min(99, Math.round(1 + (t - MAS3) * 30)) : Math.max(0, Math.round(400 * Math.pow(1 - k, 1.3)));
      cam(540, 900, mix(0.95, 1.1, u / 5), sh);
      oldElev(t, { disp: deep && Math.sin(t * 40) > 0.3 ? "-??" : fl, dcol: fl <= 0 ? "#ff4a5a" : "#ff8a2a", lit: true, pass: -(t - ELEV3) * 2600 * (1 + k), dsz: 70 });
      nico({ x: 640, y: 1720, s: 1.0, eyes: "wide", mouth: deep ? "teeth" : "o", brow: -0.6, look: [-0.2, -1], arms: [[0.6, -0.4], [0.6, -0.4]], sweat: deep ? (t * 2) % 1 : 0 });
      manager({ x: 360, y: 1640, s: 0.8, bob: Math.sin(t * 30) * 0.04 });
      if (deep) { screen(); c.fillStyle = "rgba(0,0,0," + 0.35 * lin(MAS3, MAS3 + 1, t) + ")"; c.fillRect(0, 0, WD, HT); }
      screen(); if (t > BAJO3 - 0.1) TX("bajó...", 220, 700, 64, "#fff", { st: 12, k: pop(BAJO3, t) });
      if (t > BAJO3B - 0.1) TX("y bajó...", 820, 900, 64, "#fff", { st: 12 });
      if (deep) tagBox("MÁS ABAJO DEL PISO 1", 540, 330, 56, "#ff4a5a", "#fff", { k: pop(MAS3, t), rot: -0.03 }); }],
    // 4. la rata se le pegó a la pierna: aquí no hay señal
    [RATA4 - 0.1, (t, u) => { cam(560, 1330, mix(1.5, 1.65, u / 3.8), 3); const bulb = oldElev(t, { disp: "-??", dcol: "#ff4a5a", lit: true });
      nico({ x: 560, y: 1760, s: 1.2, eyes: "wide", mouth: "line", brow: -0.5, look: [-0.5, 0.6], arms: [[0.3, 0.1], [0.3, 0.1]] });
      manager({ x: 470, y: 1720, s: 0.95, rot: 0.3 + Math.sin(t * 40) * 0.05 });
      if (!bulb) { screen(); c.fillStyle = "rgba(0,0,0,0.5)"; c.fillRect(0, 0, WD, HT); }
      screen(); if (t > AQUI4 - 0.1) { c.save(); const k = pop(AQUI4 - 0.1, t); c.translate(540, 330); c.scale(k, k); RR(-210, -130, 420, 230, 30, "rgba(15,15,18,0.92)", 6); noSignal(-40, 60, 46); TX("SIN SEÑAL", 0, 75, 40, "#ff4a5a", { w: 900 }); c.restore(); }
      if (t > NADIE4 - 0.1) tagBox("0 SEGUIDORES", 540, 560, 66, "#fff", INK, { k: pop(NADIE4 - 0.1, t), rot: 0.04 }); }],
    // 5. las puertas se abrieron a un sótano lleno de gente
    [PUER5 - 0.1, (t, u) => { const op = eio(PUER5, SOT5, t); cam(540, mix(860, 840, u), mix(1.0, 1.05, u / 2), 2);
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
      screen(); tagBox("SIN SEGUIDORES", 540, 360, 58, "#fff", INK, { k: pop(SON6 + 0.3, t), rot: -0.03 }); if (t > SUSU6 - 0.1) TX("psst...", 300, 640, 56, "#fff", { st: 10 }); }],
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
      if (t > JOVEN7 - 0.1) tagBox("JOVEN", 540, 1760, 66, "#fff", INK, { k: pop(JOVEN7 - 0.1, t), rot: 0.04 }); }],
    [APAG7 - 0.1, (t, u) => { cam(540, 1450, 1.15, t > MISMO7 && t < MISMO7 + 0.4 ? 12 : 0); basement(t, { gap: [540, 180] });
      nico({ x: 540, y: 1960, s: 1.3, eyes: "wide", mouth: t > MISMO7 ? "teeth" : "o", brow: -0.7, look: [0, -0.3], arms: t > MISMO7 ? [[0.5, -2.2], [0.5, -2.2]] : [[0.3, 0.1], [0.3, 0.1]], sweat: (t * 2) % 1 });
      screen(); if (t > MISMO7 - 0.1) tagBox("¡EN ESTE SÓTANO!", 540, 360, 70, "#ff4a5a", "#fff", { k: pop(MISMO7 - 0.1, t), rot: -0.03 }); }],
    // 8. la regla sigue igual (tarjeta de seguir en el overlay)
    [REGLA8 - 0.15, (t, u) => { cam(600, 1050, 1.0); const up = t > SUBE8 + 0.4;
      lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 540, y: cy, s: 0.95, eyes: up ? "happy" : "big", mouth: up ? "grin" : "smile", arms: up ? [[2.6, 0.3], [2.6, 0.3]] : [[0.3, 0.1], [0.3, 0.1]], legs: [-0.12, 0.12] }); manager({ x: 720, y: cy - 45, s: 0.8, flip: true }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX(up ? "401" : "400", 600, 625, 86, "#ffd23f"); if (up) { c.save(); c.globalAlpha = 1 - lin(SUBE8 + 0.4, SUBE8 + 1.2, t); C(600, 620, 120 * (1 + lin(SUBE8 + 0.4, SUBE8 + 1.2, t)), "rgba(255,220,80,0.4)", 0); c.restore(); } } });
      screen(); if (up) tagBox("+1 PISO", 540, 300, 80, "#3ddc84", INK, { k: pop(SUBE8 + 0.4, t), rot: -0.05 }); }],
    // 9. en el próximo video: qué hizo Máximo para salir
    [PROX9 - 0.1, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#1a1c1a"; c.fillRect(0, 0, WD, HT);
      cam(540, 900, mix(1.6, 2.3, eio(PROX9, END, t)), 1); photo(540, 900, 1.0, -0.04, 0);
      if (t > DESC9) { screen(); c.fillStyle = "rgba(0,0,0," + 0.4 * lin(DESC9, SALIR9, t) + ")"; c.fillRect(0, 0, WD, HT); }
      screen(); if (t > DESC9 - 0.1) tagBox("¿CÓMO SALIÓ?", 540, 1720, 78, GOLD, INK, { k: pop(DESC9 - 0.1, t), rot: -0.03 });
      if (t > SALIR9 + 0.3) tagBox("PARTE 4: EL FINAL", 540, 330, 62, "#fff", INK, { k: pop(SALIR9 + 0.3, t), rot: 0.03 }); }],
  ];
  return SH; })();
  // ================== AYUDAS DE ESTE EPISODIO ==================
  const aMontaje = (t) => { const V = TIEMPO.V; for (let i = 1; i < V.length; i++) if (t <= V[i][0]) return mix(V[i - 1][1], V[i][1], lin(V[i - 1][0], V[i][0], t)); return V[V.length - 1][1]; };
  const ROJO = "#e8383d", VERDE = "#3ddc84", AZUL = "#4aa8ff";
  const COLR = ["#f2a516", "#3a9ad9", "#d13a7a", "#2d9a72", "#8a5ad0"], PELOS = ["#7b4a2a", "#3a2418", "#2a1a14", "#e8c25a", "#a8502a"];
  function heart(x, y, s, col, lw, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); c.beginPath(); c.moveTo(0, 0.75); c.bezierCurveTo(-1.5, -0.3, -0.75, -1.15, 0, -0.4); c.bezierCurveTo(0.75, -1.15, 1.5, -0.3, 0, 0.75); c.closePath(); if (lw !== 0) stroke((lw || 6) * 2 / s); c.fillStyle = col || "#ff4d6d"; c.fill(); c.restore(); }
  function wire(p, lw) { const d = () => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length - 2; i += 2) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); c.lineTo(p[p.length - 2], p[p.length - 1]); }; lw = lw || 18; d(); stroke(lw + 12); d(); stroke(lw, "#e8383d"); d(); stroke(lw * 0.25, "#ffb0a8"); }
  function livePhone(H, R) { const [x, y] = H[1]; c.save(); c.translate(x - 0.12 * R, y - 0.3 * R); c.save(); c.globalAlpha = 0.8; c.fillStyle = RG(0, 0, 2, 0.95 * R, ["rgba(150,220,255,0.95)", "rgba(150,220,255,0)"]); c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); c.rotate(-0.15); RR(-0.2 * R, -0.34 * R, 0.4 * R, 0.68 * R, 0.06 * R, "#0b0b0d", Math.max(2, R * 0.05)); RR(-0.14 * R, -0.27 * R, 0.28 * R, 0.54 * R, 0.03 * R, "#8fe0ff", 0); c.restore(); }
  const GEN = []; { seed = 4242; for (let r = 0; r < 7; r++) for (let k = 0; k < 11; k++) GEN.push([-950 + k * 300 + (r % 2) * 150 + (rnd() - 0.5) * 90, 1330 + r * 105 + (rnd() - 0.5) * 30, Math.floor(rnd() * 5), rnd()]); }
  function pared(t, luz) {
    c.fillStyle = LG(0, -600, 0, 1300, luz ? ["#2c4a5e", "#4a7a8a"] : ["#1a1d1c", "#2c302c"]); c.fillRect(-3000, -3000, 8000, 8000);
    for (let x = -3000; x < 5000; x += 160) for (let y = -600; y < 1300; y += 80) RT(x + ((y / 80) % 2) * 80, y, 156, 76, luz ? (((x + y) / 80) % 3 ? "#3d6678" : "#446f80") : (((x + y) / 80) % 3 ? "#2b302d" : "#313632"), 0);
    RT(-3000, 1300, 8000, 3000, LG(0, 1300, 0, 2200, luz ? ["#4a6470", "#24343e"] : ["#33332e", "#161613"]), 6);
    LN(-3000, -380, 5000, -380, 40, "#1a1a16"); LN(-3000, -380, 5000, -380, 24, "#6a4f3a"); LN(-3000, 60, 5000, 60, 22, "#1a1a16"); LN(-3000, 60, 5000, 60, 11, "#4a6060");
  }
  // sotano lleno de gente; o.on(i,x,y) = 1 si su celular ya prendio
  function sotano(t, o) {
    o = o || {}; pared(t, o.luz);
    GEN.map((p, i) => [p, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, k, r], i]) => { if (o.gap && Math.abs(x - o.gap[0]) < o.gap[1] && y > (o.gap[2] || 0)) return; const on = o.on ? o.on(x, y, r) : 0, s = 0.5 + (y - 1330) / 630 * 0.55, sal = on ? Math.abs(Math.sin(t * 7 + r * 9)) * 46 * s : 0;
      guy(on ? { x, y: y + 60 - sal, s, body: COLR[k], hair: HAIRS[k], hc: PELOS[k], eyes: r > 0.5 ? "happy" : "big", mouth: r > 0.35 ? "grin" : "open", mo: 0.8, ph: r * 6, arms: r > 0.55 ? [[2.7, 0.1], [0.7, 1.3]] : [[0.3, 0.1], [0.7, 1.3]], hold: livePhone }
        : { x, y: y + 60, s, body: GREYS[k], hair: HAIRS[k], hc: "#4a4648", eyes: "lid", lid: 0.12, mouth: r > 0.6 ? "frown" : "line", look: [0, 0.6], ph: r * 6, tint: "rgba(60,70,80,0.3)", arms: [[0.3, 0.1], [0.7, 1.3]], hold: deadPhone }); });
    if (!o.luz) { c.save(); c.globalAlpha = o.osc == null ? 0.22 : o.osc; c.fillStyle = "#0a1210"; c.fillRect(-3000, -3000, 8000, 8000); c.restore(); }
  }
  // caja de metal con puerta; op = que tan abierta
  function cajaM(x, y, s, op) { c.save(); c.translate(x, y); c.scale(s, s); RR(-190, -240, 380, 480, 18, "#14161a", 9); if (op > 0) { RR(-170, -220, 340, 440, 10, "#fff1b0", 0); for (let i = 0; i < 9; i++) { RR(-150 + (i % 3) * 102, -200 + Math.floor(i / 3) * 140, 90, 118, 8, "#fffaf0", 4); heart(-105 + (i % 3) * 102, -140 + Math.floor(i / 3) * 140, 24, "#ff4d6d", 3); } }
    const w2 = 380 * Math.cos(op * PI * 0.62); PL([-190, -240, -190 + w2, -240 - 50 * op, -190 + w2, 240 + 50 * op, -190, 240], LG(-190, 0, 190, 0, ["#8a8f9a", "#5c616c"]), 9); if (w2 > 60) { c.save(); c.translate(-190 + w2 / 2, 0); c.scale(w2 / 380, 1); TX("NO", 0, -110, 110, "#ffd23f", { st: 16 }); TX("TOCAR", 0, 0, 92, "#ffd23f", { st: 16 }); RR(110, 60, 34, 120, 14, ROJO, 7); c.restore(); } c.restore(); }
  const flecha = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); PL([0, -70, 62, 0, 26, 0, 26, 66, -26, 66, -26, 0, -62, 0], "#ffd23f", 8); c.restore(); };
  const celIc = (x, y, s) => { for (const k of [-1, 1, 0]) { c.save(); c.translate(x + k * 56 * s, y + Math.abs(k) * 8 * s); c.rotate(k * 0.2); RR(-28 * s, -56 * s, 56 * s, 112 * s, 10 * s, "#14161a", 6 * s); RR(-20 * s, -44 * s, 40 * s, 86 * s, 5 * s, "#8fe0ff", 0); c.restore(); } };
  function palanca(x, y, s, baja, col, ic) { c.save(); c.translate(x, y); c.scale(s, s); RR(-170, -300, 340, 600, 26, LG(0, -300, 0, 300, ["#8a8f9a", "#585d68"]), 10); RR(-140, -272, 280, 180, 18, "#2b3a66", 6); ic(0, -182, 0.95); RR(-30, -60, 60, 320, 30, "#14161a", 6); const yy = mix(-20, 220, baja); LN(0, 100, 0, yy, 40); LN(0, 100, 0, yy, 24, "#d5dae2"); RR(-100, yy - 40, 200, 80, 40, col, 9); c.save(); c.globalAlpha = 0.5; RR(-74, yy - 26, 130, 16, 8, "#fff", 0); c.restore(); c.restore(); }
  function confeti(t, a) { c.save(); c.globalAlpha = a; for (let i = 0; i < 46; i++) { const x = (i * 197) % 1080, y = ((i * 331 + t * (380 + (i % 5) * 70)) % 2100) - 90; c.save(); c.translate(x + Math.sin(t * 3 + i) * 30, y); c.rotate(t * 4 + i); RT(-11, -7, 22, 14, [ROJO, GOLD, VERDE, AZUL, "#fff"][i % 5], 3); c.restore(); } c.restore(); }
  const gira = (t, n) => Math.sin(t * n) * 0.5;
  const panico = (t, o) => nico(Object.assign({ eyes: "wide", mouth: "open", mo: 1, brow: -0.7, arms: [[2.5 + gira(t, 21) * 0.5, 0.3], [2.5 - gira(t, 24) * 0.5, 0.3]], legs: [-0.5 + gira(t, 15), 0.5 + gira(t, 17)], sweat: (t * 2.5) % 1 }, o));
  const NOMS = "SOFÍA LUIS CAMILA DIEGO VALERIA JORGE ANDREA IVÁN LUCÍA PABLO RENATA HUGO XIMENA MATEO ELENA RAÚL NATALIA OMAR PAULA TOÑO CARLA BRUNO ABRIL SAÚL DANIELA ERICK REGINA MEMO KARLA BETO MARIANA CHAVA FERNANDA LALO ITZEL PACO".split(" ");
  const PNUM = ["SÓTANO", "1", "25", "100", "279", "400", "1,000", "2,500", "5,000", "7,500", "9,999", "10,000"];
  const PCOL = [["#2b302d", "#33382f"], ["#c99558", "#a5703f"], ["#7fb2d9", "#5f92bd"], ["#e9a68c", "#d08468"], ["#f6e6c4", "#e9cf9e"], ["#b79ad6", "#9576ba"], ["#8fd0a8", "#64ad82"], ["#f2c96a", "#dca63a"], ["#ef8fae", "#d56a90"], ["#8ec6e8", "#5c9cc8"], ["#d8b6f0", "#b189d6"], ["#26357a", "#5b56a0"]];

  // ================== TOMAS (segundos del montaje) ==================
  const C4 = [
    // el elevador se cae: Nico y la rata flotan adentro
    [0, (t, u) => { cam(540, 1000, mix(1.16, 1.02, eo(0, 0.5, t)), 20, 0.03 * Math.sin(t * 9)); oldElev(t, { disp: Math.max(4, 9 - Math.floor(t / 0.22)), dcol: "#ff4a5a", lit: true, pass: t * 5200, dsz: 92 });
      for (let i = 0; i < 5; i++) { c.save(); c.translate(250 + i * 150 + Math.sin(t * 4 + i) * 20, 1500 - ((t * 500 + i * 230) % 900)); c.rotate(t * 5 + i); RR(-20, -26, 40, 52, 4, "#fff", 4); c.restore(); }
      panico(t, { x: 450 + Math.sin(t * 8) * 16, y: 1290 - 130 * eo(0, 0.7, t) + Math.sin(t * 11) * 12, s: 1.5, rot: 0.13 * Math.sin(t * 6) }); manager({ x: 270, y: 1480 - 180 * eo(0, 0.8, t), s: 1.25, rot: t * 4.2 });
      screen(); TX("¡AAAH!", 800, 560 + Math.sin(t * 30) * 8, 100, "#fff", { st: 20 }); }],
    // piso 3, 2, 1… golpe de camara en cada numero
    [1.2, (t, u) => { const n = t < 2.0 ? 3 : t < 2.4 ? 2 : 1, tt = t < 1.6 ? 1.2 : t < 2.0 ? 1.6 : t < 2.4 ? 2.0 : 2.4, g = Math.exp(-(t - tt) * 8); cam(540, mix(560, 640, u / 1.6), 1.55 + 0.22 * g + 0.06 * u, 16 + 22 * g, (n % 2 ? 1 : -1) * 0.05); oldElev(t, { disp: t < 1.6 ? "4" : n, dcol: "#ff4a5a", lit: true, pass: t * 6400, dsz: 120 });
      panico(t, { x: 520 + Math.sin(t * 9) * 10, y: 1040 + Math.sin(t * 12) * 10, s: 1.35, rot: -0.1 * Math.sin(t * 7), look: [0, -1] });
      screen(); if (t >= 1.6) { const k = 1 + 0.6 * g; c.save(); c.translate(895, 840); c.rotate(0.12); c.scale(k, k); C(0, 0, 118, ROJO, 12); TX(String(n), 0, 8, 170, "#fff", { st: 16 }); c.restore(); } }],
    // no se detiene: corte del edificio, pasa el piso 1 y sigue por la tierra
    [2.8, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); const sc = mix(-900, 5200, Math.pow(lin(0, 1.42, u), 1.25)), Y = (y) => y - sc + 900; c.save(); c.translate(nz(t, 8, 1) * 14, nz(t, 9, 2) * 14);
      c.fillStyle = "#8f2a3a"; c.fillRect(-50, Y(-4000), 1200, 4000); for (let i = 0; i < 6; i++) { const y = Y(-700 * i); RT(-50, y - 46, 1200, 46, GOLD, 7); RR(60, y - 480, 190, 230, 12, "#6fb4e8", 8); RR(830, y - 480, 190, 230, 12, "#6fb4e8", 8); tagBox("PISO " + (i + 1), 150, y - 150, 46, "#fff", INK); }
      c.fillStyle = LG(0, Y(0), 0, Y(6500), ["#a5683a", "#7a4526", "#40241a", "#1a1210"]); c.fillRect(-50, Y(0), 1200, 9000); LN(-50, Y(0), 1150, Y(0), 14); RT(-50, Y(0), 1200, 60, "#62a958", 7);
      for (let i = 0; i < 34; i++) { const x = (i * 389) % 1080, y = Y(220 + i * 190); if (x > 220 && x < 860) continue; if (i % 5 === 0) { c.save(); c.translate(x, y); c.rotate(i); LN(-46, 0, 46, 0, 34); for (const k of [-1, 1]) { C(k * 52, -14, 17, "#f4ecd8", 6); C(k * 52, 14, 17, "#f4ecd8", 6); } LN(-46, 0, 46, 0, 20, "#f4ecd8"); c.restore(); } else E(x, y, 40 + (i % 3) * 22, 28 + (i % 4) * 8, i % 2 ? "#8a6a52" : "#6b4a38", 7, i); }
      RT(270, Y(-4000), 540, 12000, LG(270, 0, 810, 0, ["#0b0a0c", "#221d24", "#0b0a0c"]), 10); for (const x of [300, 780]) LN(x, Y(-4000), x, Y(8000), 12, "#6b6b5c");
      c.beginPath(); c.moveTo(540, 560); c.quadraticCurveTo(470 + Math.sin(t * 20) * 60, 440, 560 + Math.sin(t * 23) * 70, 330); stroke(18); stroke(8, "#b9b9a8"); RR(330, 560, 420, 640, 22, LG(330, 0, 750, 0, ["#8a8a78", "#56564a"]), 12); RT(330, 600, 420, 26, RUST, 0);
      c.save(); c.beginPath(); c.roundRect(374, 660, 332, 440, 14); c.fillStyle = "#fff1a0"; c.fill(); c.clip(); panico(t, { x: 560, y: 1150 - Math.abs(Math.sin(t * 9)) * 30, s: 0.95 }); manager({ x: 430, y: 760 + Math.sin(t * 14) * 20, s: 0.7, rot: t * 6 }); c.restore(); RR(374, 660, 332, 440, 14, null, 12);
      for (const k of [-1, 1]) for (let i = 0; i < 7; i++) { const a = (t * 5 + i / 7) % 1; star(540 + k * (222 + a * 90), 1180 - a * 520 + (i % 3) * 30, 20 * (1 - a) + 5, i % 2 ? "#ffd23f" : "#ff8a2a", 4, t * 9 + i, 4); }
      c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 16; i++) { const y = 1920 - ((t * 5200 + i * 311) % 2400); LN((i * 83) % 1080, y, (i * 83) % 1080, y + 300, 7, "rgba(255,255,255,0.55)"); } c.restore(); c.restore();
      if (sc > 0) tagBox("¡ESO YA ES TIERRA!", 540, 330, 62, ROJO, "#fff", { k: pop(2.8 + 0.55, t), rot: -0.04 }); }],
    // ¡pum!
    [4.22, (t, u) => { screen(); c.fillStyle = u < 0.06 ? "#fff" : "#120d14"; c.fillRect(0, 0, WD, HT); if (u >= 0.05) { const k = 1 + 0.5 * Math.exp(-u * 16); star(540, 900, 470 * k, ROJO, 16, 0.1, 12); star(540, 900, 360 * k, "#ffd23f", 12, 0.25, 12); TX("¡PUM!", 540, 910, 190 * k, "#fff", { st: 30 }); } }],
    // se abren las puertas
    [4.58, (t, u) => { const op = eio(4.8, 5.6, t); cam(540, 1330, mix(1.16, 1.28, u / 1.2), 5 * Math.exp(-u * 4)); oldElev(t, { disp: "-??", dcol: "#ff4a5a", lit: true, open: op, dsz: 84, behind: () => { RT(240, 460, 600, 1040, "#08070b", 0); for (let i = 0; i < 9; i++) { if ((t * 0.8 + i * 0.31) % 1.7 < 0.1) continue; const x = 300 + (i * 173) % 480, y = 880 + (i * 97) % 330; for (const k of [-1, 1]) { E(x + k * 15, y, 11, 13, "#e9f0e0", 0); C(x + k * 15, y + 3, 5, INK, 0); } } } });
      nico({ x: 620, y: 1660, s: 1.15, legL: 0.45, legs: [-0.95, 0.95], eyes: u < 0.7 ? "spiral" : "wide", mouth: u < 0.7 ? "wavy" : "o", stars: u < 0.9, look: [-0.3, -0.5], arms: [[0.5, 0.1], [0.5, 0.1]] }); manager({ x: 330, y: 1590, s: 1.1, rot: u < 0.75 ? PI * 0.97 : 0, bob: 0 });
      c.save(); c.globalAlpha = 0.8 * (1 - lin(0, 0.9, u)); for (const x of [180, 480, 800, 1000]) cloud(x, 1720 - u * 80, 120 + u * 90, ["#d9cdb8", "#bfae94", "#a08f78"], 0); c.restore(); }],
    // todo oscuro: solo se ven los ojos
    [5.78, (t, u) => { screen(); c.fillStyle = "#07060a"; c.fillRect(0, 0, WD, HT); const lk = u < 0.35 ? -1 : u < 0.62 ? 1 : 0, bl = (u > 0.3 && u < 0.38) || (u > 0.78 && u < 0.85); for (const k of [-1, 1]) { if (bl) LN(540 + k * 92 - 54, 860, 540 + k * 92 + 54, 860, 14, "#fff"); else { E(540 + k * 92, 860, 74, 90, "#fff", 0); C(540 + k * 92 + lk * 30, 868, 20, INK, 0); } if (!(u > 0.5 && u < 0.58)) { E(300 + k * 26, 1120, 20, 25, "#ffe9a0", 0); C(300 + k * 26 + lk * 7, 1122, 8, INK, 0); } }
      if (u > 0.45) TX("¿hola?", 780, 620, 64, "#fff", { k: 1 }); }],
    // cientos de personas
    [6.8, (t, u) => { const z = mix(1.5, 0.78, eio(6.8, 7.9, t)); cam(600, mix(1330, 1290, u), z); sotano(t, { osc: 0.12 }); c.save(); c.globalAlpha = 0.16; PL([540, 4200, -900, 300, 2000, 300], "#fff4c0", 0); c.restore();
      screen(); c.fillStyle = "rgba(255,255,255," + 0.9 * (1 - lin(0, 0.18, u)) + ")"; c.fillRect(0, 0, WD, HT); tagBox("¡CIENTOS!", 540, 400, 92, "#fff", INK, { k: pop(7.1, t), rot: 0.03 }); }],
    [7.98, (t, u) => { cam(640, 1560, mix(1.5, 1.85, u / 1.6)); sotano(t, { osc: 0.1 }); screen(); const k = pop(8.35, t); c.save(); c.translate(540, 480); c.scale(k, k); c.rotate(-0.06 + 0.05 * Math.sin(t * 20) * Math.exp(-(t - 8.4) * 3)); RR(-130, -215, 260, 430, 38, "#0b0b0d", 9); RR(-110, -180, 220, 350, 14, "#1d1d24", 0); RR(-60, -34, 110, 62, 8, null, 0); stroke(8, "#ff4a5a"); RT(54, -14, 12, 22, "#ff4a5a", 0); RT(-50, -24, 20, 42, "#ff4a5a", 0); c.restore(); if (t > 8.75) tagBox("0 % DE PILA", 540, 800, 66, ROJO, "#fff", { k: pop(8.75, t), rot: 0.04 }); }],
    // bueno… eso le paso a Nico
    [9.55, (t, u) => { cam(540, 1310, mix(1.34, 1.5, u / 1.7)); sotano(t, { gap: [540, 430, 1500], osc: 0.3 }); const sal = t > 10.5, w1 = 2.5 + 0.35 * Math.sin(t * 13);
      nico({ x: 590, y: 1730, s: 1.5, eyes: t < 10.15 ? "lid" : "big", lid: 0.02, mouth: t < 10.15 ? "line" : "wavy", look: [0, 0], noBlink: t < 10.1, arms: [[0.25, 0.1], sal ? [w1, 0.2] : [0.25, 0.1]] }); manager({ x: 300, y: 1690, s: 1.25, bob: Math.sin(t * 8) * 0.04 });
      screen(); tagBox("NICO", 760, 500, 84, GOLD, INK, { k: pop(10.6, t), rot: 0.06 }); if (t > 10.8) tagBox("SU MÁNAGER", 290, 1090, 46, "#fff", INK, { k: pop(10.8, t), rot: -0.05 }); }],
    // en su torre: cada seguidor = un piso
    [11.25, (t, u) => { const k = eio(11.25, 12.0, t); cam(540, mix(900, -1900, k), mix(0.7, 1.15, k)); towerLow(t); }],
    [11.97, (t, u) => { const Q = [12.35, 12.7, 13.0, 13.25, 13.45, 13.62, 13.77, 13.9, 14.02, 14.13]; let p = 0; Q.forEach((q) => p += eo(q, q + 0.2, t)); const n = Q.filter((q) => t > q).length, last = Q[n - 1] || 0, cy = 1500 - p * 330, g = n ? Math.exp(-(t - last) * 9) : 0; cam(600, cy - 330, 1.32, 5 * g);
      lobby(t, cy, { rope: false, bands: bands(cy), inside: (y) => { nico({ x: 550, y: y - 26 * g, s: 1.05, eyes: n ? "happy" : "big", mouth: n ? "grin" : "o", arms: n ? [[2.6, 0.2], [2.6, 0.2]] : [[0.3, 0.1], [0.3, 0.1]], legs: [-0.15, 0.15] }); manager({ x: 740, y: y - 45, s: 0.85, flip: true }); } });
      screen(); Q.forEach((q, i) => { const a = (t - q + 0.34) / 0.38; if (a < 0 || a > 1) return; const m = i % 2 ? 1 : -1, x = mix(540 + m * 620, 540 + m * 120, a), y = mix(1500 - (i % 3) * 260, 980, a) - 120 * Math.sin(a * PI); heart(x, y, 62, "#ff4d6d", 8, m * 0.25); TX("+1", x, y - 4, 44, "#fff", { st: 8 }); });
      tagBox("1 SEGUIDOR = 1 PISO", 540, 370, 66, "#fff", INK, { k: pop(12.1, t), rot: -0.03 }); if (n) tagBox("+" + n + (n > 1 ? " PISOS" : " PISO"), 540, 520, 76, VERDE, INK, { k: 1 + 0.25 * g, rot: 0.03 }); }],
    // la foto en la pared
    [14.42, (t, u) => { const k = eio(14.7, 15.8, t); cam(540, mix(1080, 960, k), mix(0.9, 1.22, k)); pared(t); c.save(); c.globalAlpha = 0.28; c.fillStyle = RG(560, 820, 60, 620, ["#fff4c0", "rgba(255,244,192,0)"]); c.fillRect(-300, 0, 1800, 1700); c.restore(); photo(600, 800, 0.98, -0.04, 0); nico({ x: 230, y: 1760, s: 1.35, eyes: "big", mouth: "o", look: [1, -0.8], arms: [[0.3, 0.1], [1.9, 0.5]] }); manager({ x: 820, y: 1690, s: 1.1, flip: true, bob: Math.sin(t * 6) * 0.03 }); screen(); tagBox("¿Y ESA FOTO?", 540, 320, 62, "#fff", INK, { k: pop(14.9, t), rot: -0.03 }); }],
    [15.9, (t, u) => { cam(560, 770, mix(1.5, 2.1, eo(0, 0.5, u))); pared(t); photo(560, 800, 1.0, -0.03, eo(0.1, 0.4, u)); screen(); tagBox("¡MÁXIMO!", 540, 360, 92, GOLD, INK, { k: pop(15.95, t), rot: -0.04 }); }],
    [16.48, (t, u) => { const sh = Math.sin(t * 22); cam(540, 1240, mix(1.25, 1.42, u / 1.4), 4); pentBG(t); maxi({ x: 540, y: 1830, s: 1.5, eyes: "squint", mouth: "laugh", mo: 0.85 + 0.15 * Math.abs(sh), rot: sh * 0.03, arms: [[0.6, 1.7], [2.3, 0.6]], still: true, hold: (H, R) => { const [x, y] = H[1]; PL([x - 0.28 * R, y - 0.55 * R, x + 0.28 * R, y - 0.55 * R, x, y - 0.1 * R], "#ffd9ec", 6); LN(x, y - 0.1 * R, x, y + 0.2 * R, 7); } });
      screen(); tagBox("PISO 10,000", 540, 330, 88, GOLD, INK, { k: pop(16.75, t), rot: 0.03 }); TX("JA", 190, 620 + sh * 10, 110, "#fff", { st: 18 }); TX("JA", 890, 560 - sh * 10, 120, "#fff", { st: 18 }); }],
    [17.72, (t, u) => { cam(560, 800, mix(1.9, 1.35, eo(0, 0.5, u)), 8 * Math.exp(-u * 5)); pared(t); photo(560, 800, 1.0, -0.03, 0); screen(); tagBox("¡EN EL SÓTANO!", 540, 350, 78, ROJO, "#fff", { k: pop(18.0, t), rot: -0.04 }); }],
    [18.82, (t, u) => { cam(540, 1180, mix(1.28, 1.42, u / 1.3)); pared(t); c.save(); c.globalAlpha = 0.9; photo(820, 560, 0.5, 0.08, 0); c.restore(); nico({ x: 560, y: 1720, s: 1.45, eyes: "big", mouth: "wavy", brow: -0.3, look: [0.8, -0.9], arms: [[0.25, 0.1], [2.1, -1.5]] }); manager({ x: 260, y: 1680, s: 1.15, bob: Math.sin(t * 5) * 0.05 });
      screen(); [[250, 640, 190, 0], [860, 560, 150, 0.14], [170, 380, 120, 0.26]].forEach(([x, y, s, d]) => { const k = pop(18.95 + d, t); c.save(); c.translate(x, y); c.scale(k, k); c.rotate(0.15 * Math.sin(t * 4 + d * 20)); TX("?", 0, 0, s, "#ffd23f", { st: 24 }); c.restore(); }); }],
    // la rata jala un cable
    [20.1, (t, u) => { const j = Math.max(0, Math.sin(u * 8)) * sm(0.15, 0.4, u); cam(560, 1330, mix(1.25, 1.42, u / 1.6), 4 * j); pared(t); cajaM(790, 900, 0.72, 0); wire([790, 1070, 800, 1300 - 30 * j, 700, 1480 - 70 * j, 560 - 60 * j, 1560 - 40 * j], 18); wire([790, 740, 800, 500, 780, 200, 790, -600], 18); manager({ x: 400 - 60 * j, y: 1610, s: 1.9, rot: -0.16 * j, bob: 0 }); nico({ x: 1010, y: 1800, s: 1.1, flip: true, eyes: "wide", mouth: "o", look: [0.8, 0], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); if (j > 0.5) TX("¡ÑIIIC!", 330, 800, 80, "#fff", { st: 18 }); tagBox("¿Y ESTE CABLE?", 340, 360, 54, "#fff", INK, { k: pop(20.6, t), rot: 0.03 }); }],
    // el cable sube piso por piso
    [21.62, (t, u) => { const p = 10.75 * (0.12 * lin(0, 1.85, u) + 0.88 * eio(-0.25, 1.95, u)), FH = 620; c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.translate(nz(t, 7, 3) * 7, 0); for (let n = Math.max(0, Math.floor(p) - 1); n <= Math.min(11, p + 2.5); n++) { const y = 1480 - (n - p) * FH; c.fillStyle = LG(0, y - FH, 0, y, PCOL[n]); c.fillRect(-40, y - FH, 1160, FH); for (let x = -40; x < 1100; x += 90) RT(x, y - FH, 34, FH, "rgba(0,0,0,0.06)", 0); RT(-40, y - 34, 1160, 40, "#6a4630", 8); if (n && n < 11) { RR(700, y - 480, 250, 230, 12, "#bfe3ff", 9); LN(825, y - 480, 825, y - 250, 7, "#fff"); const k = n % 5; guy({ x: 250, y: y - 34, s: 0.86, body: COLR[k], hair: ["side", "bun", "curly", "cap", "chef"][k], hc: PELOS[k], eyes: "wide", mouth: "o", look: [1, 0], arms: [[0.3, 0.1], [1.9, 0.3]], ph: n }); }
        tagBox(n ? "PISO " + PNUM[n] : "SÓTANO", 810, y - 130, 54, "#fff", INK, { rot: 0.03 }); }
      const q = []; for (let i = 0; i <= 16; i++) q.push(520 + Math.sin(i * 0.9 + p * 2.2) * 22, 1980 - i * 130); wire(q, 24); for (let i = 0; i < 6; i++) { const y = 1960 - ((t * 1500 + i * 360) % 2160); heart(520, y, 42, "#ff4d6d", 7, 0.2 * Math.sin(y)); } if (u > 0.5) { c.save(); c.globalAlpha = 0.5 * Math.sin(lin(0.4, 1.85, u) * PI); for (let i = 0; i < 12; i++) { const y = (t * 4200 + i * 331) % 2300 - 300; LN((i * 97) % 1080, y, (i * 97) % 1080, y + 260, 8, "#fff"); } c.restore(); } c.restore(); }],
    // el cuarto de Máximo: el cable alimenta su maquina
    [23.48, (t, u) => { cam(540, 1060, mix(1.1, 1.24, u / 1.7)); pentBG(t); wire([250, 2300, 240, 1900, 300, 1640, 290, 1380], 24); RR(110, 820, 400, 560, 30, LG(110, 0, 510, 0, ["#ffe08a", "#c9921c"]), 10); RR(150, 870, 320, 130, 16, "#14161a", 7); TX(Math.floor(9870 + lin(0, 1.4, u) * 130).toLocaleString("en-US"), 310, 940, 88, "#ffd23f"); heart(310, 1170, 110 * (1 + 0.1 * Math.sin(t * 12)), "#ff4d6d", 10); TX("SEGUIDORES", 310, 1315, 44, INK);
      maxi({ x: 760, y: 1740, s: 1.45, mouth: "smirk", legs: [-0.12, 0.12], arms: [[0.9, 1.6], [0.9, 1.6]], rot: 0.02 * Math.sin(t * 3) }); for (let i = 0; i < 6; i++) { const a = (t * 1.1 + i / 6) % 1; c.save(); c.globalAlpha = Math.sin(a * PI); heart(mix(430, 760, a), 1120 - Math.sin(a * PI) * 260, 36, "#ff4d6d", 6, a); c.restore(); }
      screen(); tagBox("PISO 10,000", 720, 400, 66, GOLD, INK, { k: pop(23.7, t), rot: 0.04 }); }],
    // Nico abre la caja
    [25.12, (t, u) => { const op = eio(25.65, 26.15, t); cam(600, 1120, mix(1.2, 1.5, eio(25.5, 26.5, t)), 3 * op); pared(t); c.save(); c.globalAlpha = 0.5 * op; c.translate(720, 960); c.rotate(t * 0.3); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); PL([0, 0, 120, 1100, -120, 1100], "#ffe98a", 0); } c.restore(); wire([720, 720, 730, 300, 710, -500], 18); cajaM(720, 960, 1.0, op); nico({ x: 330, y: 1740, s: 1.4, eyes: op > 0.4 ? "wide" : "big", mouth: op > 0.4 ? "open" : "line", mo: 0.8, look: [1, -0.5], arms: [[0.3, 0.1], [mix(1.9, 2.3, op), 0.1]] }); manager({ x: 600, y: 1690, s: 1.1, bob: Math.sin(t * 9) * 0.05 });
      screen(); tagBox("¡ESTÁ PROHIBIDO!", 540, 330, 58, ROJO, "#fff", { k: pop(25.3, t) * (t < 26.1 ? 1 : 0), rot: -0.03 }); }],
    [26.35, (t, u) => { screen(); c.fillStyle = LG(0, 0, 0, HT, ["#f6d98a", "#e0a848", "#a86a2c"]); c.fillRect(0, 0, WD, HT); const off = u * 420 + 900 * eio(0.3, 1.5, u); c.save(); c.translate(540, 960); c.rotate(-0.04); c.translate(-540, -960); const r0 = Math.floor((off - 200) / 150); for (let r = r0; r < r0 + 16; r++) for (let i = 0; i < 3; i++) { const k = (((r * 3 + i) % 36) + 36) % 36, x = 22 + i * 350, y = r * 150 - off, s = NOMS[k]; RR(x, y, 332, 130, 18, "#fffaf0", 7); heart(x + 48, y + 66, 27 * (1 + 0.14 * Math.sin(t * 10 + k)), "#ff4d6d", 5); TX(s, x + 88, y + 70, s.length > 7 ? 38 : 47, INK, { al: "left" }); } c.restore(); const e = eo(0.1, 0.5, u); nico({ x: 560, y: 2130 + 300 * (1 - e), s: 1.75, eyes: "wide", mouth: "o", look: [Math.sin(t * 9), -0.8], arms: [[2.4, 0.3], [2.4, 0.3]] }); manager({ x: 200, y: 1850 + 300 * (1 - e), s: 1.4 }); tagBox("MILES DE NOMBRES", 540, 330, 62, "#fff", INK, { k: pop(26.9, t), rot: 0.03 }); }],
    // Máximo no subió solo: está parado sobre la gente
    [27.95, (t, u) => { const k = eio(27.95, 29.1, t); cam(540, mix(1650, 560, k), mix(1.3, 1.02, k)); pentBG(t); RT(-800, 2100, 2700, 1200, "#d8d0c2", 0); for (let r = 0; r < 5; r++) for (let i = 0; i < 5 - r; i++) { const x = 540 + (i - (4 - r) / 2) * 200 + Math.sin(t * 3 + r) * 4 * r, j = (r * 3 + i) % 5; guy({ x, y: 1960 - r * 245, s: 0.66, legL: 0.5, body: GREYS[j], hair: HAIRS[j], hc: "#4a4648", eyes: "squint", mouth: "teeth", tint: "rgba(60,70,80,0.3)", arms: [[2.7, 0.1], [2.7, 0.1]], sweat: (t * 1.5 + i * 0.3) % 1 }); } maxi({ x: 540 + Math.sin(t * 3 + 5) * 20, y: 745, s: 1.0, mouth: "smirk", arms: [[0.9, 1.6], [2.2, 0.5]], rot: 0.03 * Math.sin(t * 4) }); }],
    [29.48, (t, u) => { const sh = Math.sin(t * 22); cam(540, 1060, mix(1.14, 1.24, u / 2), 14 * Math.exp(-u * 4) + 3); pentBG(t); for (let i = 0; i < 5; i++) guy({ x: 60 + i * 240, y: 2060, s: 0.95, body: GREYS[i], hair: HAIRS[i], hc: "#4a4648", eyes: "wide", mouth: "open", mo: 0.8, look: [0.3, -1], arms: [[2.6, 0.2], [2.6, 0.2]], tint: "rgba(60,70,80,0.25)", ph: i }); maxi({ x: 400, y: 1700, s: 1.5, eyes: "squint", shades: false, mouth: "laugh", mo: 0.85 + 0.15 * Math.abs(sh), rot: sh * 0.03, arms: [[0.6, 1.7], [1.5, 0.1]], still: true, brow: 0.7 });
      c.save(); c.translate(830, 1170); c.rotate(0.06 * Math.sin(t * 8)); const b = 1 + 0.06 * Math.sin(t * 14); c.scale(b, b); c.beginPath(); c.moveTo(-90, -170); c.bezierCurveTo(-280, 20, -210, 260, 0, 260); c.bezierCurveTo(210, 260, 280, 20, 90, -170); c.closePath(); fs(LG(-200, 0, 200, 0, ["#c29a62", "#8a6236"]), 11); PL([-80, -170, -150, -270, -60, -250, 0, -285, 60, -250, 150, -270, 80, -170], "#b98a52", 10); LN(-92, -168, 92, -168, 34); LN(-92, -168, 92, -168, 18, ROJO); heart(0, 40, 92, "#ff4d6d", 9); c.restore();
      for (let i = 0; i < 14; i++) { const a = (t * 1.25 + i / 14) % 1, x0 = (i * 251) % 1080; heart(mix(x0, 830, Math.pow(a, 0.8)), mix(1760, 960, a) - 150 * Math.sin(a * PI), 44 * (1 - 0.4 * a), "#ff4d6d", 6, a * 2 - 1); }
      screen(); c.fillStyle = "rgba(255,255,255," + 0.85 * (1 - lin(0, 0.16, u)) + ")"; c.fillRect(0, 0, WD, HT); tagBox("¡RATERO!", 540, 350, 110, ROJO, "#fff", { k: pop(29.75, t), rot: -0.05 }); TX("JA", 150, 640 + sh * 10, 100, "#fff", { st: 18 }); TX("JA", 700, 560 - sh * 10, 100, "#fff", { st: 18 }); }],
    // dos palancas
    [31.42, (t, u) => { cam(540, 1080, mix(1.08, 1.16, u / 1.3)); pared(t); const a = pop(31.6, t), b = pop(31.85, t); palanca(215, 900, 0.95 * a, 0, GOLD, flecha); palanca(865, 900, 0.95 * b, 0, AZUL, celIc); const lk = Math.sin(u * 7) > 0 ? 1 : -1; nico({ x: 540, y: 1760, s: 1.45, eyes: "big", mouth: "wavy", brow: -0.4, look: [lk, -0.5], noBlink: true, arms: [[0.3, 0.1], [0.3, 0.1]], sweat: (t * 1.8) % 1 }); manager({ x: 250, y: 1720, s: 1.1, bob: Math.sin(t * 7) * 0.04 }); screen(); tagBox("ELIGE UNA", 540, 320, 72, "#fff", INK, { k: pop(32.05, t), rot: -0.03 }); }],
    // una lo sube hasta arriba
    [32.66, (t, u) => { if (u < 0.28) { cam(215, 900, 1.9, 6); pared(t); palanca(215, 900, 0.95, eo(0.02, 0.2, u), GOLD, flecha); const yy = 900 + 0.95 * mix(-20, 220, eo(0.02, 0.2, u)); LN(560, 1500, 300, yy, 18); C(300, yy, 24, INK, 0); return; }
      const k = lin(0.28, 1.0, u), cy = 1500 - 5200 * k * k - 900 * k; cam(600, cy - 330, 1.3, 14); lobby(t, cy, { rope: false, bands: bands(cy), inside: (y) => { nico({ x: 550, y: y, s: 1.05, sq: 0.9, eyes: "wide", mouth: "grin", arms: [[2.7, 0.2], [2.7, 0.2]], legs: [-0.15, 0.15] }); manager({ x: 740, y: y - 45, s: 0.85, flip: true }); } }); screen(); c.save(); c.globalAlpha = 0.55; for (let i = 0; i < 16; i++) { const y = (t * 5200 + i * 311) % 2400 - 300; LN((i * 83) % 1080, y, (i * 83) % 1080, y + 300, 8, "#fff"); } c.restore(); tagBox("PISO " + Math.floor(mix(1, 9990, k * k)).toLocaleString("en-US"), 540, 380, 88, VERDE, INK, { rot: -0.03 }); }],
    [33.64, (t, u) => { cam(540, 1080, mix(1.32, 1.2, eo(0, 0.5, u)), 8 * Math.exp(-u * 6)); pentBG(t); const sal = Math.abs(Math.sin(t * 8)) * 60; nico({ x: 580, y: 1700 - sal, s: 1.5, shades: true, mouth: "grin", eyes: "dot", arms: [[2.6, 0.2], [2.6, 0.2]], legs: [-0.3, 0.3] }); manager({ x: 260, y: 1660 - Math.abs(Math.sin(t * 8 + 1)) * 40, s: 1.25 }); screen(); confeti(t, 1); tagBox("PISO 10,000", 540, 360, 96, GOLD, INK, { k: pop(33.72, t), rot: 0.03 }); }],
    // la otra prende todos los celulares
    [34.56, (t, u) => { if (u < 0.3) { cam(865, 900, 1.9, 6); pared(t); palanca(865, 900, 0.95, eo(0.02, 0.2, u), AZUL, celIc); const yy = 900 + 0.95 * mix(-20, 220, eo(0.02, 0.2, u)); LN(520, 1500, 790, yy, 18); C(790, yy, 24, INK, 0); return; }
      const fr = (x, y, r) => t > 34.92 + Math.hypot(x - 600, (y - 1700) * 1.2) / 1900 + r * 0.16; cam(620, mix(1560, 1330, eio(35.0, 36.0, t)), mix(1.5, 0.82, eio(35.0, 36.1, t))); sotano(t, { on: fr, luz: t > 35.35 }); screen(); if (t > 35.35) { c.save(); c.globalAlpha = 0.3 * (1 - lin(35.35, 35.7, t)); c.fillStyle = "#bfeaff"; c.fillRect(0, 0, WD, HT); c.restore(); } if (t > 35.6) { confeti(t, lin(35.6, 35.9, t)); tagBox("¡TODOS PRENDIDOS!", 540, 370, 68, VERDE, INK, { k: pop(35.7, t), rot: -0.03 }); } }],
    // pero el se queda
    [36.85, (t, u) => { cam(540, 1180, mix(1.5, 0.98, eio(36.9, 38.4, t))); pared(t); c.save(); c.globalAlpha = 0.3; PL([500, -300, 580, -300, 960, 1760, 120, 1760], "#fff0b8", 0); c.restore(); LN(540, -600, 540, -340, 6); C(540, -310, 34, "#fff1a0", 6); nico({ x: 560, y: 1640, s: 1.2, eyes: "lid", lid: 0.1, mouth: "frown", brow: -0.5, look: [0, 0.5], arms: [[0.12, 0.05], [0.12, 0.05]] }); manager({ x: 330, y: 1605, s: 1.05, bob: 0.06 }); for (let i = 0; i < 4; i++) { c.save(); c.translate(160 + i * 260, 1720 + (i % 2) * 60); c.rotate(i * 1.3); RR(-16, -28, 32, 56, 6, "#0b0b0d", 4); c.restore(); }
      screen(); c.fillStyle = RG(540, 1000, 300, 1200, ["rgba(0,0,0,0)", "rgba(4,6,12,0.8)"]); c.fillRect(0, 0, WD, HT); if (t > 37.75) tagBox("SÓTANO", 540, 360, 84, "#9aa8a0", INK, { k: pop(37.85, t), rot: -0.04 }); if (t > 37.2 && t < 38.7) TX("cri… cri…", 850, 760, 54, "#dfe8dc", { st: 12 }); }],
    // ¿cual jalas?
    [38.75, (t, u) => { const TA = aMontaje(GUION.W.find((w) => w.t === "A:").s), TBB = aMontaje(GUION.W.find((w) => w.t === "B:").s), a = sm(TA - 0.05, TA + 0.25, t) * (1 - sm(TBB - 0.05, TBB + 0.25, t)), b = sm(TBB - 0.05, TBB + 0.25, t), cut = 540 + 110 * (a - b), sl = 70;
      const lado = (izq) => { c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); if (izq) { c.moveTo(-10, -10); c.lineTo(cut + sl, -10); c.lineTo(cut - sl, H2); c.lineTo(-10, H2); } else { c.moveTo(cut + sl, -10); c.lineTo(WD + 10, -10); c.lineTo(WD + 10, H2); c.lineTo(cut - sl, H2); } c.closePath(); c.clip(); }, H2 = HT + 10;
      c.save(); lado(true); cam(810 - 50 * (a - b), 1130, 1.0); pentBG(t); nico({ x: 560, y: 1480 - Math.abs(Math.sin(t * 8)) * 70 * a, s: 1.12, shades: a > 0.5, mouth: a > 0.5 ? "grin" : "smile", eyes: "big", arms: a > 0.5 ? [[2.6, 0.2], [2.6, 0.2]] : [[0.3, 0.1], [0.3, 0.1]] }); if (b > 0) { screen(); c.fillStyle = "rgba(10,8,24," + 0.5 * b + ")"; c.fillRect(0, 0, WD, HT); } c.restore();
      c.save(); lado(false); cam(360 - 50 * (a - b), 1330, 0.95); sotano(t, { on: () => 1, luz: true }); if (a > 0) { screen(); c.fillStyle = "rgba(10,8,24," + 0.5 * a + ")"; c.fillRect(0, 0, WD, HT); } c.restore();
      screen(); LN(cut + sl, -20, cut - sl, HT + 20, 26); LN(cut + sl, -20, cut - sl, HT + 20, 12, "#fff"); const en = pop(38.85, t); palanca(215, 1640, 0.62 * en * (1 + 0.1 * a), a, GOLD, flecha); palanca(865, 1640, 0.62 * en * (1 + 0.1 * b), b, AZUL, celIc);
      [["A", 250, a, GOLD], ["B", 830, b, AZUL]].forEach(([l, x, k, col]) => { const s = en * (1 + 0.35 * k + 0.05 * k * Math.sin(t * 14)); c.save(); c.translate(x, 560); c.scale(s, s); c.rotate(-0.05); C(0, 0, 112, k > 0.3 ? col : "#fff", 13); TX(l, 0, 8, 150, k > 0.3 ? "#fff" : INK, k > 0.3 ? { st: 18 } : {}); c.restore(); }); if (t > 42.6) confeti(t, 0.0); }],
  ];
