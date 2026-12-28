  // ===== 12. NEÓN: letreros y figuras de luz sobre fondo oscuro, piso de rejilla en movimiento =====
  const PK = "#ff3fa4", CY = "#33e6ff", YL = "#ffe14d", GR = "#4dff88", RD3 = "#ff3b3b";
  const flick = (t, s) => (hash(Math.floor(t * 20) + s) > 0.93 ? 0.35 : 1);
  const neon = (pts, k, col, lw, t, s) => { c.save(); c.globalAlpha = flick(t || 0, s || 0); drawPath(pts, k, lw || 9, col, { glow: col, gb: 34, core: "rgba(255,255,255,0.85)" }); c.restore(); };
  function ntx(s, x, y, size, col, k, t, sd) { if (k <= 0) return; c.save(); c.globalAlpha = clamp(k, 0, 1) * flick(t || 0, sd || 3); c.font = "900 " + size + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = col; c.shadowBlur = 40; c.lineWidth = 6; c.strokeStyle = col; c.strokeText(s, x, y); c.shadowBlur = 16; c.fillStyle = "rgba(255,255,255,0.92)"; c.fillText(s, x, y); c.restore(); }
  function floor(t, col) { RT(0, 0, WD, HT, LG(0, 0, 0, HT, ["#07021a", "#14063a", "#2a0a4a"]), 0); const hz = 1180;
    c.save(); c.globalAlpha = 0.55; for (let i = -12; i <= 12; i++) LN(540 + i * 40, hz, 540 + i * 260, HT, 3, col || PK); for (let j = 0; j < 12; j++) { const f = ((j + (t * 1.5) % 1) / 12); const y = hz + Math.pow(f, 2.2) * (HT - hz); LN(0, y, WD, y, 3, col || PK); } c.restore();
    c.fillStyle = LG(0, hz - 200, 0, hz, ["rgba(255,63,164,0)", "rgba(255,63,164,0.25)"]); c.fillRect(0, hz - 200, WD, 200); }
  const st = (x, y, s, k, col, t, o) => { c.save(); c.globalAlpha = flick(t, x); stickP(x, y, s, k, 8, col, Object.assign({ glow: col, gb: 30, core: "rgba(255,255,255,0.8)" }, o)); c.restore(); };
  const dr = (t, a, d) => lin(a, a + (d || 0.6), t);
  const SH = [
    [0, (t) => { floor(t); ntx("1846", 540, 700, 280, YL, dr(t, 0.1, 0.3), t, 1); ntx("VIENA", 540, 940, 90, CY, dr(t, 0.8, 0.3), t, 2); }],
    [ESTE, (t) => { floor(t, CY); const k = dr(t, ESTE, 0.9);
      neon(rectPts(240, 560, 600, 560), k, CY, 9, t, 1); neon([200, 570, 540, 380, 880, 570], k - 0.3, CY, 9, t, 2); for (let i = 0; i < 4; i++) neon(rectPts(290 + i * 140, 640, 80, 110), k * 2 - 1 - i * 0.1, YL, 6, t, 3 + i);
      neon(rectPts(490, 960, 100, 160), k * 2 - 1.1, PK, 7, t, 9); ntx("HOSPITAL", 540, 470, 70, CY, dr(t, HOSP, 0.3), t, 4);
      if (t > NADIE) { c.save(); c.translate(540, 1290); c.rotate(-0.04); ntx("¡AHÍ NO!", 0, 0, 120, RD3, dr(t, QUERIA, 0.2), t, 7); c.restore(); } }],
    [VIENA, (t) => { floor(t); ntx("2 SALAS", 540, 400, 120, YL, dr(t, VIENA, 0.3), t, 1);
      for (let i = 0; i < 2; i++) { const x = 160 + i * 440, col = i ? GR : PK; neon([x, 1180, x, 700, x + 160, 560, x + 320, 700, x + 320, 1180], dr(t, DOS + i * 0.25, 0.6), col, 10, t, i); ntx(i ? "PARTERAS" : "DOCTORES", x + 160, 1270, 56, col, dr(t, PARTOS + i * 0.2, 0.3), t, i + 5);
        st(x + 160, 1110, 0.9, dr(t, PARTOS + i * 0.2, 0.6), col, t, i ? { bun: true } : { hat: true }); } }],
    [ENLA, (t) => { floor(t, GR); ntx("PARTERAS", 540, 400, 120, GR, dr(t, PARTE - 0.2, 0.3), t, 1);
      for (let i = 0; i < 4; i++) st(240 + i * 200, 1120, 1.0, dr(t, CASI + i * 0.15, 0.6), i ? PK : GR, t, i ? { belly: true, arms: [-70, -170, 70, -170] } : { bun: true });
      if (t > BIEN - 0.1) neon([360, 640, 480, 760, 740, 520], dr(t, BIEN - 0.1, 0.3), GR, 22, t, 9); }],
    [PERO, (t) => { floor(t, RD3); ntx("DOCTORES", 540, 400, 120, RD3, dr(t, DOCT - 0.3, 0.3), t, 1);
      for (let i = 0; i < 10; i++) { const x = 150 + (i % 5) * 195, y = 880 + Math.floor(i / 5) * 330; const off = i === 6 && t > DIEZ; c.save(); if (off) c.globalAlpha = 0.15; st(x, y, 0.7, dr(t, PERO + i * 0.05, 0.5), off ? "#555" : PK, t, { belly: true }); c.restore(); }
      ntx("1 DE CADA 10", 540, 1520, 110, YL, dr(t, UNA, 0.2), t, 8); }],
  ];
  run(SH, (t) => { c.fillStyle = RG(540, 960, 500, 1300, ["rgba(0,0,0,0)", "rgba(0,0,0,0.4)"]); c.fillRect(0, 0, WD, HT); });
