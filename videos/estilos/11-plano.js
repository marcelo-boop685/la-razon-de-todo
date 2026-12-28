  // ===== 11. PLANO AZUL (blueprint): dibujo técnico, cotas, cuadrícula, todo se traza en blanco =====
  const WH = "rgba(235,245,255,0.95)", BL = "#123d8a";
  function grid() { RT(0, 0, WD, HT, RG(540, 900, 200, 1400, ["#1c58b8", "#123d8a", "#0b2a63"]), 0); for (let x = 0; x < WD; x += 40) LN(x, 0, x, HT, x % 200 ? 1 : 2.5, "rgba(255,255,255,0.12)"); for (let y = 0; y < HT; y += 40) LN(0, y, WD, y, y % 200 ? 1 : 2.5, "rgba(255,255,255,0.12)"); }
  const ln = (pts, k, lw) => drawPath(pts, k, lw || 4, WH, { glow: "rgba(180,220,255,0.6)", gb: 8 });
  const mono = (s, x, y, size, k, al, col) => { c.save(); c.globalAlpha = clamp(k, 0, 1); c.font = "700 " + size + 'px "Courier New", monospace'; c.textAlign = al || "center"; c.textBaseline = "middle"; c.fillStyle = col || WH; c.fillText(s, x, y); c.restore(); };
  function dim(x1, y, x2, label, k) { ln([x1, y, x2, y], k, 2); ln([x1, y - 16, x1, y + 16], k, 2); ln([x2, y - 16, x2, y + 16], k, 2); mono(label, (x1 + x2) / 2, y - 28, 30, k * 2 - 1); }
  function titleBlock(t) { const k = eo(0, 0.6, t); c.save(); c.globalAlpha = k; RT(600, 1700, 440, 170, "rgba(0,0,0,0.15)", 3); c.strokeStyle = WH; c.strokeRect(600, 1700, 440, 170); LN(600, 1760, 1040, 1760, 2, WH); c.restore();
    mono("HOSPITAL GENERAL", 820, 1730, 28, k); mono("VIENA · 1846", 820, 1795, 28, k); mono("HOJA 1/1", 820, 1840, 22, k); }
  function bedTop(x, y, k) { ln(rectPts(x, y, 70, 140), k, 3); ln(rectPts(x + 10, y + 8, 50, 30), k * 2 - 1, 2); }
  function person(x, y, k, col) { drawPath(circPts(x, y, 22), k, 4, col || WH, { glow: col || WH, gb: 10 }); }
  const dr = (t, a, d) => lin(a, a + (d || 0.8), t);
  const SH = [
    [0, (t) => { grid(); mono("PLANO Nº 1846", 540, 415, 70, dr(t, 0.1, 0.4)); const k = dr(t, 0.3, 1.4);
      ln(rectPts(190, 600, 700, 600), k); ln([150, 610, 540, 400, 930, 610], k - 0.3); for (let i = 0; i < 4; i++) ln(rectPts(240 + i * 160, 680, 90, 120), k * 2 - 1 - i * 0.1); ln(rectPts(490, 1000, 100, 200), k * 2 - 1.1);
      dim(190, 1270, 890, "120 m", dr(t, 1.1, 0.6)); titleBlock(t); }],
    [ESTE, (t) => { grid(); mono("VISTA EN PLANTA", 540, 415, 60, dr(t, ESTE, 0.4)); const k = dr(t, ESTE, 1.0);
      ln(rectPts(140, 480, 800, 1000), k, 6); ln([540, 480, 540, 1480], k * 1.5 - 0.5, 4); mono("SALA 1", 340, 540, 40, dr(t, HOSP, 0.4)); mono("SALA 2", 740, 540, 40, dr(t, HOSP + 0.2, 0.4));
      for (let i = 0; i < 4; i++) { bedTop(200 + (i % 2) * 150, 640 + Math.floor(i / 2) * 260, dr(t, HOSP + i * 0.1, 0.5)); bedTop(600 + (i % 2) * 150, 640 + Math.floor(i / 2) * 260, dr(t, HOSP + 0.2 + i * 0.1, 0.5)); }
      if (t > NADIE) { c.save(); c.globalAlpha = 0.3 + 0.2 * Math.sin(t * 8); RT(146, 486, 388, 988, "#ff5a5a", 0); c.restore(); mono("⚠ ZONA DE RIESGO", 340, 1560, 44, dr(t, NADIE, 0.4), "left", "#ffd0d0"); } titleBlock(t); }],
    [VIENA, (t) => { grid(); mono("2 SALAS DE PARTOS", 540, 415, 64, dr(t, VIENA, 0.4)); const k = dr(t, VIENA, 0.6);
      ln(rectPts(140, 480, 800, 1000), 1, 6); ln([540, 480, 540, 1480], 1, 4);
      mono("SALA 1 · DOCTORES", 340, 540, 34, dr(t, DOS, 0.4)); mono("SALA 2 · PARTERAS", 740, 540, 34, dr(t, DOS + 0.3, 0.4));
      for (let i = 0; i < 6; i++) { person(220 + (i % 3) * 110, 800 + Math.floor(i / 3) * 300, dr(t, PARTOS + i * 0.05, 0.4), "#ffb0b0"); person(620 + (i % 3) * 110, 800 + Math.floor(i / 3) * 300, dr(t, PARTOS + 0.2 + i * 0.05, 0.4), "#b0ffd0"); } titleBlock(t); }],
    [ENLA, (t) => { grid(); const z = eo(ENLA, ENLA + 0.6, t); c.save(); c.translate(mix(0, -422, z), mix(0, -374, z)); c.scale(mix(1, 1.3, z), mix(1, 1.3, z));
      ln(rectPts(540, 480, 400, 1000), 1, 3); for (let i = 0; i < 6; i++) person(620 + (i % 3) * 110, 800 + Math.floor(i / 3) * 300, 1, "#b0ffd0"); c.restore();
      mono("SALA 2 · PARTERAS", 540, 415, 56, 1); mono("MORTALIDAD ≈ 4 %", 540, 1640, 60, dr(t, BIEN - 0.2, 0.4), "center", "#b0ffd0"); titleBlock(t); }],
    [PERO, (t) => { grid(); const z = eo(PERO, PERO + 0.6, t); c.save(); c.translate(mix(-422, 98, z), -374); c.scale(1.3, 1.3); ln(rectPts(140, 480, 800, 1000), 1, 3); for (let i = 0; i < 6; i++) person(620 + (i % 3) * 110, 800 + Math.floor(i / 3) * 300, 1, "#b0ffd0");
      for (let i = 0; i < 6; i++) person(220 + (i % 3) * 110, 800 + Math.floor(i / 3) * 300, 1, i === 4 && t > DIEZ ? "#ff5a5a" : "#ffb0b0"); c.restore();
      mono("SALA 1 · DOCTORES", 540, 415, 56, 1); if (t > UNA) { mono("MORTALIDAD ≈ 10 %", 540, 1640, 60, dr(t, UNA, 0.4), "center", "#ffb0b0"); mono("1 / 10", 540, 1440, 90, dr(t, DIEZ, 0.3), "center", "#ff8080"); } titleBlock(t); }],
  ];
  run(SH, (t) => { c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.1; c.drawImage(grain, 0, 0, WD, HT); });
