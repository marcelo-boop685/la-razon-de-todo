  // ================= ESCENAS =================
  const A = (p, af) => at(p, af);
  const ESTE = A("este"), NADIE = A("nadie"), BEBE = A("bebe"), VIENA = A("en", 5.6), DOS = A("dos"), ENLA = A("en", 8.1), PARTE = A("parteras"), CASI = A("casi"), BIEN = A("bien"),
    PERO = A("pero"), DOCT = A("doctores"), MORIA = A("moria"), DIEZ = A("diez"), LAS = A("las", 14.8), SUPL = A("suplicaban"), AHI = A("ahi"), UN = A("un", 17), IGNAZ = A("ignaz"), NOENT = A("no", 19), HASTA = A("hasta"),
    CORTA = A("corta"), BIST = A("bisturi"), MIENTRAS = A("mientras"), CADAVER = A("cadaver"), MUERE = A("muere"), FIEBRE = A("fiebre"), MAMAS2 = A("mamas", 25), YENT = A("y", 26.5), VE = A("ve"), LOSDOC = A("los", 27.8),
    CADAVERES = A("cadaveres"), DIRECTO = A("directo"), PARTOS2 = A("partos", 29.9), SIN = A("sin", 30.5), MANOS1 = A("manos", 31), LES = A("les"), SIMPLE = A("simple"), LAVENSE = A("lavense"), CLORO = A("cloro"),
    MUERTES = A("muertes"), BAJAN = A("bajan"), CIEN = A("cien"), PERO2 = A("pero", 38), OFENDEN = A("ofenden"), INSIN = A("insinuas"), MATAMOS = A("matamos"), SEBURLAN = A("se", 42.3), SACAN = A("sacan"), HOSP2 = A("hospital", 43.9),
    ANOS = A("anos"), ENCERR = A("encerrado"), MANIC = A("manicomio"), DONDE2 = A("donde", 47.4), HERIDA = A("herida"), INFECT = A("infectada"), LOQUE = A("lo", 49.4), GERMW = A("germenes"), BICHOS = A("bichos"),
    VIAJAN = A("viajan"), MANOS2 = A("manos", 54), PORESO = A("por", 55.3), TOCARTE = A("tocarte"), TODOS = A("todos", 57), SELAVAN = A("se", 58.5), LAVAN = A("lavan");
  const bump = (t0, t, d) => 1 + 0.06 * Math.exp(-Math.max(0, t - t0) / (d || 0.25)) * (t >= t0 ? 1 : 0);
  const SH = [
    // 1846 — el hospital
    [0, (t) => { const k = eio(0, ESTE + 1.4, t); cam(540, mix(860, 1000, k), mix(1.55, 1.0, k)); bg(t, { spot: [540, 1050, 950] }); cam(540, mix(860, 1000, k), mix(1.55, 1.0, k)); hospital(t, { door: 0.2 }); dust(t);
      screen(); const yr = Math.round(mix(1700, 1846, eo(0.15, 1.5, t))); uiTag(540, 1600, "Viena, Austria", String(yr), pop(0.15, t), { bs: 84 }); }],
    [ESTE, (t) => { const u = t - ESTE; cam(540, mix(1000, 1180, eo(ESTE, NADIE, t)), mix(1.0, 1.5, eio(ESTE, NADIE, t))); bg(t, { spot: [540, 1150, 900] }); cam(540, mix(1000, 1180, eo(ESTE, NADIE, t)), mix(1.0, 1.5, eio(ESTE, NADIE, t))); hospital(t, { door: mix(0.2, 0.7, eo(ESTE, NADIE, t)) }); dust(t); }],
    // cuna vacía
    [NADIE, (t) => { const k = eo(NADIE, VIENA, t); cam(540, 1040, mix(1.15, 1.0, k)); bg(t, { spot: [540, 900, 800], sa: 0.36 }); cam(540, 1040, mix(1.15, 1.0, k)); cradle(t, 540, 1150, 1.15); dust(t);
      screen(); if (t > BEBE - 0.1) { c.save(); c.globalAlpha = eo(BEBE - 0.1, BEBE + 0.2, t) * 0.9; LN(380, 1550, 700, 1550, 0, "#0000"); c.restore(); uiTag(540, 1580, "nacimientos", "✕  0 quieren ir", pop(BEBE - 0.1, t), { bs: 46, col: "#ff8a7a" }); } }],
    // dos salas (plano desde arriba)
    [VIENA, (t) => { const k = eio(VIENA, ENLA, t); const z = mix(0.78, 0.9, k); cam(540, 1000, z); bg(t, { spot: [540, 1000, 1000], sa: 0.25 }); cam(540, 1000, z);
      roomTop(80, 560, 420, 860, t, { beds: 6 }); roomTop(580, 560, 420, 860, t, { beds: 6, floor: ["#5e5546", "#3e382e"] }); dust(t, { a: 0.5 });
      screen(); uiTag(306, 470, "", "Sala 1", pop(DOS, t), { bs: 50 }); uiTag(774, 470, "", "Sala 2", pop(DOS + 0.25, t), { bs: 50 }); }],
    // parteras: velas encendidas
    [ENLA, (t) => { const k = eo(ENLA, PERO, t); cam(540, 1080, mix(1.08, 1.0, k)); bg(t, { spot: [540, 1150, 950], sa: 0.38 }); cam(540, 1080, mix(1.08, 1.0, k));
      for (let i = 0; i < 10; i++) { const x = 160 + (i % 5) * 190, y = 1060 + Math.floor(i / 5) * 360; const on = t > CASI + i * 0.06 - 0.6; if (on) candle(x, y, 0.95, t); } dust(t);
      screen(); uiTag(540, 560, "sala 2", "Parteras", pop(PARTE - 0.1, t), { bs: 64 }); if (t > BIEN - 0.1) uiTag(540, 1790, "", "✓ casi todas bien", pop(BIEN - 0.1, t), { bs: 44, col: "#9dffb5" }); }],
    // doctores: una de cada diez se apaga
    [PERO, (t) => { const k = eo(PERO, LAS, t); cam(540, 1080, mix(1.0, 1.1, k), t > DIEZ && t < DIEZ + 0.4 ? 8 : 0); bg(t, { spot: [540, 1150, 950], sa: t > DIEZ ? 0.22 : 0.32, tint: t > DIEZ ? "255,110,80" : WARM }); cam(540, 1080, mix(1.0, 1.1, k), t > DIEZ && t < DIEZ + 0.4 ? 8 : 0);
      for (let i = 0; i < 10; i++) { const x = 160 + (i % 5) * 190, y = 1060 + Math.floor(i / 5) * 360; candle(x, y, 0.95, t, i === 7 ? { outAt: DIEZ } : {}); } dust(t);
      screen(); uiTag(540, 560, "sala 1", "Doctores", pop(DOCT - 0.1, t), { bs: 64 }); if (t > MORIA) uiTag(540, 1790, "mueren", "1 / 10", pop(DIEZ - 0.05, t), { bs: 64, col: "#ff8a7a" }); }],
    // mamá suplicando frente a la puerta
    [LAS, (t) => { const k = eo(LAS, UN, t); cam(540, mix(1050, 980, k), mix(1.0, 1.12, k)); bg(t, { spot: [540, 800, 900], sa: 0.18 }); cam(540, mix(1050, 980, k), mix(1.0, 1.12, k));
      door(390, 660, 300, 560, mix(0.25, 0.5, k), t, { sign: "SALA 1" }); silhouette(540, 1380, 1.25, { kind: "woman", rim: "255,200,140", ly: -700, fill: "#171210" }); dust(t, { a: 0.6 }); }],
    // Semmelweis en su escritorio (de espaldas)
    [UN, (t) => { const k = eo(UN, HASTA, t); cam(540, mix(1050, 1000, k), mix(1.05, 1.15, k)); bg(t, { spot: [700, 800, 800], sa: 0.3 }); cam(540, mix(1050, 1000, k), mix(1.05, 1.15, k));
      RR(-200, 980, 1480, 900, 0, LG(0, 980, 0, 1400, ["#3a2618", "#1c120c"])); lamp(860, 1030, 1.0, t); ledger(460, 1110, 1.0, t, eo(NOENT - 0.6, HASTA, t)); silhouette(470, 1640, 1.3, { kind: "man", rim: "255,180,110", lx: 300, ly: -700 }); dust(t);
      screen(); uiTag(540, 560, "médico · 28 años", "Ignaz Semmelweis", pop(IGNAZ - 0.1, t), { bs: 52 }); }],
    // el bisturí corta
    [HASTA, (t) => { const k = eio(HASTA, MIENTRAS, t); cam(540, 960, mix(1.25, 1.0, k)); bg(t, { spot: [540, 960, 800], sa: 0.3 }); cam(540, 960, mix(1.25, 1.0, k));
      handTop(560, 1300, 1.6, 0.0, { col: "#c9a688", sleeve: "#2a2522" }); const sk = eo(CORTA, CORTA + 0.35, t); scalpel(mix(1100, 640, sk), mix(620, 720, sk), 0.95, 2.6);
      if (t > CORTA + 0.3) { const dk = clamp((t - CORTA - 0.3) / 1.0, 0, 1); drop(612, 760 + dk * 380, 20 * clamp(dk * 3, 0.3, 1)); glow(612, 770, 60, 0.5, REDC); LN(585, 760, 640, 752, 6, "#b51d16"); } dust(t, { a: 0.5 }); }],
    // la mesa con el cadáver
    [MIENTRAS, (t) => { const k = eo(MIENTRAS, MUERE, t); cam(540, 980, mix(0.9, 1.0, k)); bg(t, { spot: [540, 900, 900], sa: 0.3, tint: COLD }); cam(540, 980, mix(0.9, 1.0, k));
      slab(540, 1030, 1.0, t); glow(540, 900, 500, 0.25, COLD); dust(t, { tint: COLD, a: 0.5 }); screen(); uiTag(540, 560, "1847", "autopsia", pop(CADAVER - 0.1, t), { bs: 54 }); }],
    // fiebre: termómetro sube y una vela se apaga
    [MUERE, (t) => { const k = eo(MUERE, YENT, t); cam(540, 960, mix(1.0, 1.06, k)); bg(t, { spot: [540, 900, 800], sa: 0.3, tint: "255,120,90" }); cam(540, 960, mix(1.0, 1.06, k));
      thermometer(400, 1050, 1.0, eo(FIEBRE - 0.4, MAMAS2, t)); candle(800, 1500, 1.0, t, { outAt: MUERE + 0.15 }); dust(t); screen(); if (t > FIEBRE) uiTag(780, 820, "la misma", "fiebre", pop(FIEBRE, t), { bs: 56, col: "#ff8a7a" }); }],
    // lo ve: el camino de los cadáveres a los partos
    [YENT, (t) => { const k = eio(YENT, MANOS1 + 0.2, t); const cy = mix(700, 1300, eio(CADAVERES - 0.3, PARTOS2 + 0.3, t)); const z = mix(0.85, 0.95, k); cam(540, cy, z); bg(t, { spot: [540, 960, 1100], sa: 0.22 }); cam(540, cy, z);
      roomTop(220, 260, 640, 520, t, { beds: 2, floor: ["#4b5560", "#2e353c"], sheet: "#dfe3e7", light: COLD }); roomTop(220, 1520, 640, 640, t, { beds: 4 });
      RR(470, 800, 140, 700, 0, "#2a2320"); const n = 14, pk = eo(LOSDOC, PARTOS2 + 0.4, t);
      for (let i = 0; i < n; i++) { const f = i / (n - 1); if (pk * 1.05 < f) break; const x = 540 + (i % 2 ? 28 : -28), y = 640 + f * 1000; shoe(x, y, 0, 0.9); if (t > SIN - 0.2) germDot(x + 10, y, 5, t, i, eo(SIN - 0.2, SIN + 0.3, t)); }
      dust(t, { a: 0.4 }); screen(); uiTag(540, 560, "", "cadáveres", pop(CADAVERES - 0.1, t) * (1 - eo(DIRECTO + 0.2, DIRECTO + 0.4, t)), { bs: 50 }); if (t > PARTOS2 - 0.1) uiTag(540, 560, "", "partos", pop(PARTOS2 - 0.1, t), { bs: 50 });
      if (t > SIN) uiTag(540, 1790, "", "sin lavarse las manos", pop(SIN, t), { bs: 44, col: "#9dffb5" }); }],
    // las manos con gérmenes
    [MANOS1 - 0.05, (t) => { cam(540, 960, mix(1.0, 1.15, eo(MANOS1, LES, t))); bg(t, { spot: [540, 960, 800], sa: 0.3 }); cam(540, 960, mix(1.0, 1.15, eo(MANOS1, LES, t)));
      handTop(540, 1020, 1.9, 0, { col: "#c9a688", sleeve: "#1d1a19" }); for (let i = 0; i < 26; i++) germDot(400 + hash(i) * 280, 640 + hash(i + 3) * 520, 6, t, i, eo(MANOS1, MANOS1 + 0.3, t)); dust(t); }],
    // lávense las manos con cloro
    [LES, (t) => { const k = eo(LES, MUERTES, t); cam(540, 1050, mix(1.05, 1.0, k)); bg(t, { spot: [540, 1100, 900], sa: 0.3 }); cam(540, 1050, mix(1.05, 1.0, k));
      basin(540, 1280, 1.15, t, { green: 1 - eo(CLORO, CLORO + 0.6, t) }); const bk = eo(LAVENSE - 0.2, LAVENSE + 0.3, t); bottle(mix(1100, 760, bk), 800, 1.0, mix(0, -1.9, eo(LAVENSE + 0.2, CLORO, t)), t);
      if (t > CLORO - 0.2) stream(610, 820, 560, 1270, 18, t); dust(t); screen(); uiTag(540, 560, "", "algo muy simple", pop(SIMPLE - 0.1, t), { bs: 50 }); }],
    // muertes bajan: 100 velas
    [MUERTES, (t) => { const k = eio(MUERTES, CIEN, t); const z = mix(1.0, 0.62, k); cam(540, 1000, z); bg(t, { spot: [540, 1000, 1100], sa: 0.38 }); cam(540, 1000, z);
      for (let i = 0; i < 100; i++) { const gx = i % 10, gy = Math.floor(i / 10); const x = 540 + (gx - 4.5) * 135, y = 520 + gy * 165; const show = gy === 4 || t > BAJAN + (Math.abs(gy - 4) * 0.08); if (!show) continue; candle(x, y + 90, 0.5, t, i === 47 ? { outAt: 0 } : {}); }
      dust(t); screen(); uiTag(540, 1760, "mueren", t > CIEN - 0.1 ? "1 / 100" : "1 / 10", pop(MUERTES, t) * bump(CIEN - 0.1, t), { bs: 66, col: t > CIEN - 0.1 ? "#9dffb5" : "#ff8a7a" }); }],
    // los doctores se ofenden
    [PERO2, (t) => { const k = eo(PERO2, SEBURLAN, t); const sh = t > MATAMOS - 0.05 && t < MATAMOS + 0.5 ? 10 : 0; cam(540, 1080, mix(1.0, 1.16, k), sh); bg(t, { spot: [540, 800, 1000], sa: 0.3, tint: "255,90,60" }); cam(540, 1080, mix(1.0, 1.16, k), sh);
      for (const [x, s, h] of [[230, 1.0, 1], [540, 1.12, 1], [850, 1.0, 1]]) silhouette(x, 1420, s, { kind: "man", hat: h, rim: "255,120,90", ly: -650, fill: "#160e0d" }); dust(t, { tint: "255,120,90" });
      screen(); if (t > INSIN - 0.1) uiTag(540, 620, "", "¿nosotros?", pop(INSIN - 0.1, t), { bs: 62, col: "#ff8a7a" }); }],
    // lo sacan del hospital: la puerta se cierra
    [SEBURLAN, (t) => { const k = 1 - eo(SACAN, HOSP2 + 0.25, t); cam(540, 1000, mix(1.0, 1.08, eo(SEBURLAN, ANOS, t)), t > HOSP2 + 0.2 && t < HOSP2 + 0.5 ? 10 : 0); bg(t, { spot: [540, 900, 800], sa: 0.15 * (0.3 + k) }); cam(540, 1000, mix(1.0, 1.08, eo(SEBURLAN, ANOS, t)));
      door(340, 480, 400, 820, k, t, {}); silhouette(540, 1560, 0.85, { kind: "man", rim: "255,180,110", ly: -900 }); dust(t, { a: 0.4 }); }],
    // años después: calendario
    [ANOS, (t) => { cam(540, 960, mix(1.0, 1.05, eo(ANOS, ENCERR, t))); bg(t, { spot: [540, 960, 800], sa: 0.25 }); cam(540, 960, mix(1.0, 1.05, eo(ANOS, ENCERR, t)));
      const n = Math.floor(clamp((t - ANOS) / (ENCERR - ANOS + 0.2), 0, 1) * 16); const yrs = 1849 + n; c.save(); const bb = 1 + 0.04 * Math.exp(-(((t - ANOS) * 10) % 1) * 6); c.translate(540, 1000); c.scale(bb, bb); c.translate(-540, -1000); calendar(540, 1000, 1.3, String(Math.min(1865, yrs)), "", 0); c.restore(); dust(t); }],
    // manicomio: ventana con barrotes y vela
    [ENCERR, (t) => { const k = eo(ENCERR, LOQUE, t); cam(540, 1000, mix(1.12, 1.0, k)); bg(t, { spot: [700, 700, 900], sa: 0.22, tint: COLD, base: "#07080b" }); cam(540, 1000, mix(1.12, 1.0, k));
      cellWindow(640, 720, 1.1, t); c.save(); c.globalAlpha = 0.12; P([480, 900, 800, 900, 1000, 1900, 200, 1900]); F("#c8d8ff"); c.restore(); candle(330, 1500, 1.1, t, { outAt: INFECT + 0.35 }); dust(t, { tint: COLD, a: 0.5 });
      screen(); uiTag(540, 1720, "1865", "manicomio", pop(MANIC - 0.1, t), { bs: 56 }); }],
    // gérmenes: microscopio
    [LOQUE, (t) => { const k = eo(LOQUE, VIAJAN, t); cam(540, 980, mix(0.95, 1.08, k)); bg(t, { spot: [540, 980, 800], sa: 0.22, tint: GERM }); cam(540, 980, mix(0.95, 1.08, k));
      lens(540, 1000, 420, t, eo(GERMW - 0.3, GERMW + 0.8, t)); brackets(540, 1000, 960, 960, "rgba(255,120,90,0.9)", eo(GERMW, GERMW + 0.3, t)); dust(t, { tint: GERM, a: 0.4 });
      screen(); if (t > BICHOS - 0.1) uiTag(540, 1620, "tamaño", "0.001 mm", pop(BICHOS - 0.1, t), { bs: 54, col: "#9dffb5" }); }],
    // viajan en tus manos
    [VIAJAN - 0.05, (t) => { cam(540, 1000, mix(1.0, 1.12, eo(VIAJAN, PORESO, t))); bg(t, { spot: [540, 960, 800], sa: 0.28 }); cam(540, 1000, mix(1.0, 1.12, eo(VIAJAN, PORESO, t)));
      handTop(540, 1060, 1.9, 0.05, { col: "#c9a688", sleeve: "#1d1a19" }); for (let i = 0; i < 18; i++) { const f = ((t - VIAJAN) * 0.35 + hash(i)) % 1; const x = 420 + hash(i + 4) * 240, y = mix(1500, 640, f); germDot(x, y, 6, t, i, Math.sin(f * PI)); } dust(t); }],
    // hoy: doctor de espaldas en el lavabo
    [PORESO, (t) => { const k = eo(PORESO, SELAVAN, t); cam(540, 1000, mix(1.0, 1.1, k)); bg(t, { spot: [540, 900, 1000], sa: 0.3, tint: COLD, base: "#0a0d10" }); cam(540, 1000, mix(1.0, 1.1, k));
      sink(540, 1080, 1.0, t, t > TODOS); silhouette(540, 1700, 1.15, { kind: "man", rim: "170,210,255", ly: -900, fill: "#0d1114" }); dust(t, { tint: COLD, a: 0.5 }); screen(); uiTag(540, 560, "", "hoy", pop(A("hoy") - 0.1, t), { bs: 60 }); }],
    // se lavan las manos
    [SELAVAN - 0.05, (t) => { const k = eo(SELAVAN, END, t); cam(540, 1000, mix(1.12, 1.0, k)); bg(t, { spot: [540, 1000, 900], sa: 0.34, tint: COLD, base: "#0a0d10" }); cam(540, 1000, mix(1.12, 1.0, k));
      sink(540, 1250, 1.05, t, true); const w = Math.sin(t * 9) * 30; handTop(430 + w, 1180, 1.1, 0.7, { col: "#d8b89a", sleeve: "#2f8a98" }); handTop(650 - w, 1180, 1.1, -0.7, { col: "#d8b89a", sleeve: "#2f8a98" });
      for (let i = 0; i < 16; i++) { const f = ((t * 0.5 + hash(i)) % 1); c.save(); c.globalAlpha = 0.7 * (1 - f); EL(440 + hash(i + 2) * 200, 1150 - f * 300, 10 + hash(i) * 14, 10 + hash(i) * 14); ST(3, "#e9f6ff"); c.restore(); }
      dust(t, { tint: COLD, a: 0.5 }); screen(); uiTag(540, 560, "", "✓", pop(LAVAN, t), { bs: 80, col: "#9dffb5" }); }],
  ];
  SH.sort((a, b) => a[0] - b[0]);
  function renderAt(t) {
    TT = t; window.__lastT = t; let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    c.save(); SH[k][1](t, t - SH[k][0]); c.restore(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    finish(t); captions(t);
    // corte: pequeño destello al cambiar de toma
    const since = t - SH[k][0]; if (k > 0 && since < 0.12) { c.fillStyle = "rgba(255,235,210," + (0.12 * (1 - since / 0.12)) + ")"; c.fillRect(0, 0, WD, HT); }
  }
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
  renderAt(0);
})();
