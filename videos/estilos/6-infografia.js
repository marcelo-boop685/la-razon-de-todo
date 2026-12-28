  // ===== 6. INFOGRAFÍA: diseño limpio, iconos, mapa, barras y pictogramas =====
  const NV = "#14213d", OR = "#fca311", RD = "#e63946", GN = "#2a9d8f", BG = "#f5f3ee";
  function icMom(x, y, s, col) { C(x, y - 56 * s, 26 * s, col, 0); c.beginPath(); c.moveTo(x - 30 * s, y + 50 * s); c.quadraticCurveTo(x - 34 * s, y - 24 * s, x, y - 24 * s); c.quadraticCurveTo(x + 46 * s, y - 20 * s, x + 30 * s, y + 50 * s); c.closePath(); c.fillStyle = col; c.fill(); }
  function icHosp(x, y, s, col) { RT(x - 90 * s, y - 70 * s, 180 * s, 140 * s, col, 0); RT(x - 18 * s, y - 50 * s, 36 * s, 90 * s, "#fff", 0); RT(x - 45 * s, y - 23 * s, 90 * s, 36 * s, "#fff", 0); PL([x - 110 * s, y - 70 * s, x, y - 130 * s, x + 110 * s, y - 70 * s], col, 0); }
  function card(x, y, w, h, k) { c.save(); c.globalAlpha = k; c.shadowColor = "rgba(20,33,61,0.15)"; c.shadowBlur = 40; c.shadowOffsetY = 14; RR(x, y + (1 - k) * 60, w, h, 36, "#fff", 0); c.restore(); }
  const lbl = (s, x, y, sz, col, k, al) => { c.save(); c.globalAlpha = k == null ? 1 : k; TX(s, x, y, sz, col || NV, { w: 800, al: al }); c.restore(); };
  const wipe = (t0, t) => { const k = eo(t0, t0 + 0.35, t); if (k < 1) { RT(0, 0, WD, HT, BG, 0); } return k; };
  const SH = [
    [0, (t) => { RT(0, 0, WD, HT, BG, 0); card(120, 360, 840, 760, eo(0, 0.4, t)); lbl("AÑO", 540, 470, 46, "#8d99ae", eo(0.1, 0.5, t));
      lbl(String(Math.round(mix(1800, 1846, eo(0.1, 1.3, t)))), 540, 660, 220, NV, eo(0.1, 0.4, t)); RR(240, 820, 600 * eo(0.4, 1.4, t), 16, 8, OR, 0); lbl("Viena · Austria", 540, 960, 56, "#8d99ae", eo(0.8, 1.2, t)); }],
    [ESTE, (t) => { RT(0, 0, WD, HT, BG, 0); card(120, 300, 840, 700, eo(ESTE, ESTE + 0.3, t)); const k = spring(HOSP - 0.2, t, 14, 0.15); c.save(); c.translate(540, 650); c.scale(clamp(k, 0, 1.1), clamp(k, 0, 1.1)); icHosp(0, 0, 1.6, NV); c.restore();
      lbl("Hospital General de Viena", 540, 900, 50, NV, eo(HOSP, HOSP + 0.4, t));
      const k2 = eo(NADIE, NADIE + 0.4, t); card(120, 1060, 840, 240, k2); lbl("✗  Nadie quería dar a luz ahí", 540, 1180, 50, RD, k2); }],
    [VIENA, (t) => { RT(0, 0, WD, HT, BG, 0); lbl("2 SALAS DE PARTOS", 540, 330, 72, NV, eo(VIENA, VIENA + 0.3, t));
      for (let i = 0; i < 2; i++) { const k = eo(DOS + i * 0.25, DOS + i * 0.25 + 0.4, t); const x = 120 + i * 440; card(x, 460, 400, 820, k); c.save(); c.globalAlpha = k; C(x + 200, 640, 100, i ? GN : NV, 0); TX(String(i + 1), x + 200, 648, 120, "#fff");
        lbl(i ? "Parteras" : "Doctores", x + 200, 850, 56, NV, k); lbl(i ? "Sala 2" : "Sala 1", x + 200, 930, 40, "#8d99ae", k); c.restore(); } }],
    [ENLA, (t) => { RT(0, 0, WD, HT, BG, 0); card(100, 300, 880, 1020, eo(ENLA, ENLA + 0.3, t)); lbl("SALA DE PARTERAS", 540, 400, 58, GN, eo(ENLA, ENLA + 0.3, t));
      for (let i = 0; i < 25; i++) { const k = eo(CASI + i * 0.03, CASI + i * 0.03 + 0.25, t); c.save(); c.globalAlpha = k; icMom(220 + (i % 5) * 160, 560 + Math.floor(i / 5) * 150, 0.9, i === 12 && t > BIEN ? "#cfd5de" : GN); c.restore(); }
      const k = eo(BIEN, BIEN + 0.4, t); lbl("≈ 4% de muertes", 540, 1420, 70, GN, k); RR(240, 1490, 600, 26, 13, "#e3e7ee", 0); RR(240, 1490, 600 * 0.04 * k, 26, 13, GN, 0); }],
    [PERO, (t) => { RT(0, 0, WD, HT, BG, 0); card(100, 300, 880, 1020, eo(PERO, PERO + 0.3, t)); lbl("SALA DE DOCTORES", 540, 400, 58, NV, eo(PERO, PERO + 0.3, t));
      for (let i = 0; i < 10; i++) { const k = eo(DOCT + i * 0.05, DOCT + i * 0.05 + 0.25, t); const red = i === 9 && t > DIEZ - 0.05; c.save(); c.globalAlpha = k; c.translate(170 + (i % 5) * 185, 650 + Math.floor(i / 5) * 290); if (red) { const s = 1 + 0.3 * Math.max(0, 1 - (t - DIEZ) * 3); c.scale(s, s); } icMom(0, 0, 1.4, red ? RD : NV); c.restore(); }
      const k = eo(UNA, UNA + 0.4, t); lbl("1 de cada 10 moría", 540, 1430, 74, RD, k); RR(240, 1500, 600, 26, 13, "#e3e7ee", 0); RR(240, 1500, 600 * 0.1 * k, 26, 13, RD, 0); }],
  ];
  run(SH, null);
