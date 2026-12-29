  // ===================== "Di el COLOR, no la palabra" (efecto Stroop) =====================
  const PR = T.prueba, P0 = T.p0, PEND = T.pend;
  const TE = w("te", 8.36), NORMAL = w("normal", 9.72), TU = w("tu", 10.52), LEE = w("lee", 11.12), AUNQUE = w("aunque", 11.84);
  const PARA = w("para", 13.48), FRENAR = w("frenar", 14.96), LECTURA = w("lectura", 15.56), CUESTA = w("cuesta", 17.0);
  const LO = w("lo", 17.88), PSICO = w("psicologo", 18.48), Y1935 = w("1935", 19.16), HOY = w("hoy", 21.04), MEDIR = w("medir", 21.88), CONC = w("concentrado", 22.6);
  const CUANTAS = w("cuantas", 24.12), COMENTA = w("comenta", 25.32), NUMERO = w("numero", 25.8), PASASELO = w("pasaselo", 26.8), VOZ = w("voz", 28.4);
  const OTRA = w("otra", 29.32), MAS = w("mas", 30.36);
  const COL = { rojo: "#ff3b30", azul: "#3d8bff", verde: "#34c759", amarillo: "#ffd60a" };
  const BG = "#14111f";

  function bg(t, pulse) {
    screen(); c.fillStyle = BG; c.fillRect(0, 0, WD, HT);
    c.fillStyle = RG(540, 900, 100, 1100, ["rgba(70,60,120," + (0.35 + 0.15 * (pulse || 0)) + ")", "rgba(0,0,0,0)"]); c.fillRect(0, 0, WD, HT);
  }
  function bigWord(txt, ink, x, y, size, k, rot) {
    if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(k, k);
    c.font = "900 " + size + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle";
    c.lineJoin = "round"; c.lineWidth = size * 0.16; c.strokeStyle = "#0a0812"; c.strokeText(txt, 0, 6);
    c.fillStyle = ink; c.fillText(txt, 0, 0); c.restore();
  }
  // cuál palabra de la prueba va en t
  function cur(t) { let i = 0; while (i + 1 < PR.length && t >= PR[i + 1].start) i++; return i; }
  function heart(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-70, -20, -30, -70, 0, -35); c.bezierCurveTo(30, -70, 70, -20, 0, 30); c.fillStyle = col; c.fill(); c.restore(); }
  function brain(x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    const P = "#ff9fc3", D = "#d9709a";
    [[-120, -30, 110, 120], [-40, -90, 120, 90], [70, -70, 120, 100], [130, 30, 90, 90], [-90, 60, 110, 80], [20, 50, 120, 90]].forEach((b) => E(b[0], b[1], b[2], b[3], P, 7));
    E(0, 0, 230, 160, P, 0); [[-150, -20, -60, -60], [-40, -120, 20, -40], [60, -100, 120, -30], [-60, 40, 30, 90], [80, 40, 170, 10]].forEach((l) => { c.beginPath(); c.moveTo(l[0], l[1]); c.quadraticCurveTo((l[0] + l[2]) / 2 + 30, (l[1] + l[3]) / 2 - 30, l[2], l[3]); stroke(8, D); });
    c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(-20, 0, 10, 150); stroke(8, D);
    c.restore();
  }
  function lane(y, label, col, speed, t, blocked, x0, x1) {
    RR(x0, y - 60, x1 - x0, 120, 60, "rgba(255,255,255,0.08)", 4);
    TX(label, x0 + 120, y + 4, 50, col, { st: 10 });
    const L = x1 - x0 - 300, p = blocked ? Math.min(0.25, ((t * speed) % 1)) : (t * speed) % 1;
    for (let k = 0; k < 3; k++) { const u = (p + k / 3) % 1; if (blocked && u > 0.32) continue; const ax = x0 + 260 + u * L; PL([ax - 30, y - 26, ax + 20, y, ax - 30, y + 26], col, 4); }
  }

  const SH = [
    // 0 — la prueba: ROJO en azul desde el cuadro 0; luego 7 palabras cada vez más rápido
    [0, (t) => {
      const i = cur(t), it = PR[i], ts = it.start, nx = i + 1 < PR.length ? PR[i + 1].start : PEND;
      const beat = Math.max(0, punch(ts, t, 0.12, 20));
      bg(t, beat);
      cam(540, 960, 1 + 0.04 * beat + 0.03 * lin(0, PEND, t), i >= 5 ? 3 : 0);
      const k = i === 0 ? 1 + 0.02 * Math.sin(t * 5) : mix(1.6, 1, eo(ts, ts + 0.12, t));
      const size = it.palabra.length > 5 ? 165 : it.palabra.length > 4 ? 215 : 260;
      bigWord(it.palabra, COL[it.color], 540, 880, size, k, (i % 2 ? 0.03 : -0.03));
      screen();
      // barra de tiempo de cada palabra
      if (i > 0) { const u = lin(ts, nx, t); RR(140, 1060, 800, 26, 13, "rgba(255,255,255,0.12)", 0); RR(140, 1060, 800 * (1 - u), 26, 13, u > 0.7 ? "#ff3b30" : "#fff", 0); }
      // puntitos de avance
      for (let d = 0; d < PR.length; d++) C(540 + (d - 3.5) * 54, 1140, 14, d < i ? "#fff" : d === i ? GOLD : "rgba(255,255,255,0.2)", 0);
      // corazón que late más rápido
      const bpm = mix(1.4, 3.6, lin(P0, PEND, t)), hb = Math.pow(Math.max(0, Math.sin(t * bpm * PI)), 8);
      heart(960, 300, 0.9 + 0.25 * hb, "#ff3b30"); TX(i === 0 ? "" : (i) + "/7", 960, 372, 34, "rgba(255,255,255,0.7)");
      sign([["DI EL ", "#fff"], ["COLOR", GOLD], [". NO LEAS.", "#fff"]], 0, t, { y: 470, size: 70 });
      if (t >= P0 - 0.25 && t < P0 + 0.25) { const g = popk(P0 - 0.25, t); c.save(); c.translate(540, 1300); c.scale(g, g); TX("¡RÁPIDO!", 0, 0, 80, "#fff", { st: 14 }); c.restore(); }
    }],
    // 1 — ¿te trabaste? las respuestas para contar los errores
    [PEND, (t) => {
      bg(t, 0); cam(540, 960, 1);
      if (t < T.tb) { TX("¡ALTO!", 540, 900, 160, "#fff", { st: 14 }); return; }
      screen();
      sign([["¿TE ", "#fff"], ["TRABASTE", GOLD], ["?", "#fff"]], T.tb + 0.1, t, { y: 330 });
      for (let j = 1; j < PR.length; j++) {
        const col = (j - 1) % 2, row = Math.floor((j - 1) / 2), x = col ? 790 : 290, y = 560 + row * 175, k = popk(T.tb + 0.15 + j * 0.09, t);
        if (k <= 0) continue; c.save(); c.translate(x, y); c.scale(k, k);
        RR(-230, -70, 460, 140, 30, "rgba(255,255,255,0.07)", 0);
        bigWord(PR[j].palabra, COL[PR[j].color], -60, -6, PR[j].palabra.length > 5 ? 44 : 62, 1);
        TX("→", 90, -4, 50, "#fff"); C(175, -4, 34, COL[PR[j].color], 5);
        c.restore();
      }
      if (t > NORMAL - 0.1) { const k = popk(NORMAL - 0.1, t); c.save(); c.translate(540, 1500); c.scale(k, k); RR(-260, -55, 520, 110, 55, "#2fae5a", 6); TX("ES NORMAL ✓", 0, 3, 56, "#fff"); c.restore(); }
    }],
    // 2 — tu cerebro lee solo: dos carriles, LEER rápido y COLOR lento; se frena la lectura
    [TU - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1 + 0.03 * sm(TU, LO, t));
      brain(540, 560, 0.95 + 0.03 * Math.sin(t * 3));
      const brake = t >= FRENAR - 0.05;
      lane(980, "LEER", "#fff", 2.2, t, brake, 90, 990);
      lane(1130, "COLOR", GOLD, brake ? 1.1 : 0.45, t, false, 90, 990);
      if (brake) { const k = popk(FRENAR - 0.05, t); c.save(); c.translate(560, 980); c.scale(k, k); C(0, 0, 70, "#ff3b30", 8); RT(-42, -12, 84, 24, "#fff", 0); c.restore(); }
      sign([["LEER = ", "#fff"], ["AUTOMÁTICO", GOLD]], LEE - 0.1, t, { y: 300, size: 66 });
      if (t > CUESTA - 0.1) { const k = popk(CUESTA - 0.1, t); c.save(); c.translate(780, 420); c.scale(k, k); PL([0, -60, 30, 0, 0, 30, -30, 0], "#7fd3ff", 6); c.restore();
        c.save(); c.translate(230, 330); c.scale(k, k); TX("¡UF!", 0, 0, 70, "#fff", { st: 12 }); c.restore(); }
    }],
    // 3 — 1935: J. Ridley Stroop
    [LO - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1 + 0.05 * sm(LO, HOY, t));
      c.save(); c.translate(540, 900); c.rotate(-0.05);
      c.save(); c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 40; c.shadowOffsetY = 18; RT(-300, -400, 600, 800, "#efe6cf", 0); c.restore();
      TX("JOURNAL OF", 0, -320, 34, "#5a4a30"); TX("EXPERIMENTAL PSYCHOLOGY", 0, -275, 34, "#5a4a30"); LN(-250, -240, 250, -240, 4, "#5a4a30");
      TX("Studies of interference", 0, -190, 36, "#2a2118"); TX("in serial verbal reactions", 0, -145, 36, "#2a2118"); TX("J. RIDLEY STROOP", 0, -85, 40, "#2a2118");
      for (let r = 0; r < 9; r++) RT(-250, -20 + r * 42, 500 - (r % 3) * 60, 14, "rgba(90,74,48,0.35)", 0);
      c.restore();
      if (t > Y1935 - 0.05) { const k = popk(Y1935 - 0.05, t); screen(); cam(540, 960, 1); c.save(); c.translate(540, 470); c.scale(k, k); c.rotate(-0.08); TX("1935", 0, 0, 220, GOLD, { st: 18 }); c.restore(); }
      sign([["UN ", "#fff"], ["PSICÓLOGO", GOLD]], PSICO - 0.1, t, { y: 300, size: 64 });
    }],
    // 4 — hoy mide qué tan concentrado estás: medidor
    [HOY - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1);
      c.save(); c.translate(540, 900);
      const segs = ["#ff3b30", "#ff9500", "#ffd60a", "#34c759"];
      segs.forEach((col, s) => { c.beginPath(); c.arc(0, 0, 330, PI + s * PI / 4 + 0.02, PI + (s + 1) * PI / 4 - 0.02); stroke(70, col); });
      const a = PI + PI * mix(0.15, 0.85, eio(MEDIR - 0.1, CONC + 0.6, t)) + 0.04 * Math.sin(t * 13) * (t < CONC + 0.6 ? 1 : 0.3);
      LN(0, 0, Math.cos(a) * 280, Math.sin(a) * 280, 16, "#fff"); C(0, 0, 34, "#fff", 0);
      TX("DISTRAÍDO", -280, 80, 40, "#ff3b30"); TX("CONCENTRADO", 270, 80, 40, "#34c759");
      c.restore();
      sign([["MIDE TU ", "#fff"], ["CONCENTRACIÓN", GOLD]], MEDIR - 0.1, t, { y: 360, size: 60 });
    }],
    // 5 — ¿cuántas fallaste? ruleta de números + comenta
    [CUANTAS - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1);
      const spin = t < COMENTA ? (t * 14) : 14 * COMENTA;
      c.save(); c.beginPath(); c.rect(0, 600, WD, 520); c.clip(); for (let d = -2; d <= 2; d++) { const v = ((Math.floor(spin) + d) % 8 + 8) % 8; const fr = spin % 1; const y = 860 + (d - fr) * 190; const a = 1 - Math.min(1, Math.abs(d - fr) / 2.4);
        c.save(); c.globalAlpha = a; TX(String(v), 540, y, d === 0 ? 260 : 170, d === 0 ? GOLD : "#fff", { st: 14 }); c.restore(); } c.restore();
      RR(330, 740, 420, 240, 40, null, 0); c.save(); c.lineWidth = 8; c.strokeStyle = "rgba(255,255,255,0.5)"; c.strokeRect(330, 740, 420, 240); c.restore();
      sign([["¿CUÁNTAS ", "#fff"], ["FALLASTE", GOLD], ["?", "#fff"]], CUANTAS - 0.05, t, { y: 400 });
      if (t > COMENTA - 0.05) { const k = popk(COMENTA - 0.05, t) * (1 + 0.04 * Math.sin(t * 9)); c.save(); c.translate(540, 1480); c.scale(k, k); RR(-340, -70, 680, 140, 50, GOLD, 8); PL([-60, 66, -20, 66, -70, 120], GOLD, 6); RT(-62, 56, 44, 12, GOLD, 0); TX("COMENTA TU NÚMERO", 0, 4, 58, INK); c.restore(); }
    }],
    // 6 — pásaselo a alguien
    [PASASELO - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1);
      const ph = (x, y, rot, txt, ink) => { c.save(); c.translate(x, y); c.rotate(rot); RR(-150, -280, 300, 560, 40, "#1d1a2b", 8); RR(-125, -240, 250, 480, 22, "#000", 0); bigWord(txt, ink, 0, 0, txt.length > 5 ? 56 : 74, 1); c.restore(); };
      ph(290, 900, -0.1, "ROJO", COL.azul); ph(790, 900, 0.1, "VERDE", COL.rojo);
      const u = eio(PASASELO, PASASELO + 0.6, t); c.save(); c.globalAlpha = Math.min(1, u * 3);
      c.beginPath(); c.moveTo(400, 640); c.quadraticCurveTo(540, 470, 680, 640); stroke(16, GOLD); PL([660, 600, 720, 660, 640, 680], GOLD, 0); c.restore();
      sign([["PÁSASELO ", "#fff"], ["A ALGUIEN", GOLD]], PASASELO, t, { y: 340, size: 64 });
      if (t > VOZ - 0.2) { const k = popk(VOZ - 0.2, t); c.save(); c.translate(540, 1480); c.scale(k, k); TX("¡EN VOZ ALTA!", 0, 0, 64, "#fff", { st: 12 }); c.restore(); }
    }],
    // 7 — ¿otra vez? más rápido → palabras al flash y regreso al cuadro 0
    [OTRA - 0.12, (t) => {
      const fl = Math.floor((t - OTRA) / 0.11), any = t > MAS + 0.1;
      bg(t, any ? 1 : 0); cam(540, 960, 1 + (any ? 0.03 : 0), any ? 4 : 0);
      if (!any) { sign([["¿OTRA VEZ? ", "#fff"], ["MÁS RÁPIDO", GOLD]], OTRA - 0.05, t, { y: 470, size: 66 }); bigWord("?", "#fff", 540, 880, 300, popk(OTRA, t)); return; }
      const p = PR[1 + ((fl % 7) + 7) % 7]; bigWord(p.palabra, COL[p.color], 540, 880, p.palabra.length > 5 ? 165 : p.palabra.length > 4 ? 215 : 260, 1, (fl % 2 ? 0.04 : -0.04));
    }],
    // 8 — loop: igual que el cuadro 0
    [END - 0.22, (t) => { SH[0][1](0); }],
  ];

  function draw(t) {
    TT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, WD, HT);
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    c.save(); SH[i][1](t, t - SH[i][0]); c.restore();
    screen(); const ct = t - SH[i][0]; if (i > 1 && i < SH.length - 2 && ct < 0.034) { c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(0, 0, WD, HT); }
  }
  let last = -1; const render = (t) => { if (Math.abs(t - last) < 1e-6) return; last = t; draw(t); };
  window.__drawAt = render; render(0);
  window.addEventListener("hf-seek", (e) => render((e.detail && e.detail.time) || 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { last = -1; render(window.__lastT || 0); });
})();
