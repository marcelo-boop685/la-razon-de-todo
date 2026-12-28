  // ===== 9. STICKMAN EN CUADERNO: muñequitos de pluma azul en hoja rayada, líneas que "hierven", etiquetas a mano =====
  const PEN = "#1f3fbf", RED2 = "#e0362f";
  const B = () => Math.floor(TT * 8); // las líneas tiemblan 8 veces por segundo
  const pen = (pts, k, lw, col) => drawPath(pts, k, lw || 7, col || PEN, { jit: 4, js: B() * 3 });
  function paper() { RT(0, 0, WD, HT, "#fbfaf4", 0); for (let y = 300; y < HT; y += 70) LN(0, y, WD, y, 3, "rgba(80,140,220,0.35)"); LN(130, 0, 130, HT, 4, "rgba(230,80,80,0.5)");
    for (let i = 0; i < 6; i++) C(60, 260 + i * 290, 20, "#e9e6dc", 3); }
  function hand(s, x, y, size, k, col, rot) { c.save(); c.translate(x, y); c.rotate(rot || -0.03); c.globalAlpha = clamp(k * 3, 0, 1); c.font = "700 " + size + 'px "Comic Sans MS", "Comic Neue", "Nunito", sans-serif'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = col || PEN; const n = Math.ceil(s.length * clamp(k, 0, 1)); c.fillText(s.slice(0, n), 0, 0); c.restore(); }
  const st = (x, y, s, k, o) => stickP(x, y, s, k, 7, (o && o.col) || PEN, Object.assign({ jit: 4, js: B() * 3 }, o));
  function arrow(x1, y1, x2, y2, k, col) { pen([x1, y1, x2, y2], k, 6, col); if (k > 0.9) { const a = Math.atan2(y2 - y1, x2 - x1); pen([x2 - Math.cos(a - 0.5) * 40, y2 - Math.sin(a - 0.5) * 40, x2, y2, x2 - Math.cos(a + 0.5) * 40, y2 - Math.sin(a + 0.5) * 40], 1, 6, col); } }
  const dr = (t, a, d) => lin(a, a + (d || 0.7), t);
  const SH = [
    [0, (t) => { paper(); hand("1846", 560, 560, 230, dr(t, 0.1, 0.5)); pen([330, 690, 790, 680], dr(t, 0.6, 0.4), 9, RED2); hand("Viena, Austria", 560, 800, 70, dr(t, 0.9, 0.6)); }],
    [ESTE, (t) => { paper(); const k = dr(t, ESTE, 1.0);
      pen(rectPts(260, 620, 600, 520), k); pen([220, 630, 560, 430, 900, 630], k - 0.3); for (let i = 0; i < 4; i++) pen(rectPts(310 + i * 135, 690, 70, 90), k * 2 - 1 - i * 0.1); pen(rectPts(510, 960, 100, 180), k * 2 - 1.1);
      hand("hospital", 860, 420, 64, dr(t, HOSP, 0.4), PEN, 0.08); arrow(820, 460, 760, 560, dr(t, HOSP + 0.2, 0.3));
      if (t > NADIE) { st(380, 1420, 1.0, dr(t, NADIE, 0.6), { belly: true, sad: true }); hand("¡nadie quería ir!", 700, 1300, 62, dr(t, QUERIA, 0.5), RED2, -0.06); arrow(620, 1340, 470, 1390, dr(t, QUERIA + 0.3, 0.3), RED2); } }],
    [VIENA, (t) => { paper(); hand("2 salas de partos", 560, 400, 80, dr(t, VIENA, 0.6));
      for (let i = 0; i < 2; i++) { const x = 180 + i * 430; pen(rectPts(x, 600, 330, 700), dr(t, DOS + i * 0.25, 0.6)); hand(i ? "sala 2" : "sala 1", x + 165, 560, 56, dr(t, DOS + i * 0.25, 0.3), i ? "#1d8a4a" : RED2); }
      if (t > PARTOS) { st(345, 1200, 0.9, dr(t, PARTOS, 0.6), { hat: true }); st(775, 1200, 0.9, dr(t, PARTOS + 0.2, 0.6), { bun: true, col: "#1d8a4a" }); } }],
    [ENLA, (t) => { paper(); hand("las parteras", 560, 400, 84, dr(t, PARTE - 0.2, 0.5), "#1d8a4a");
      st(260, 1150, 1.0, dr(t, ENLA, 0.6), { bun: true, col: "#1d8a4a" }); for (let i = 0; i < 3; i++) st(520 + i * 180, 1150, 0.9, dr(t, CASI + i * 0.2, 0.6), { belly: true, arms: [-70, -170, 70, -170] });
      if (t > BIEN - 0.1) { pen([380, 1300, 500, 1410, 760, 1180], dr(t, BIEN - 0.1, 0.4), 16, "#1d8a4a"); hand("¡bien!", 860, 1380, 80, dr(t, BIEN, 0.3), "#1d8a4a"); } }],
    [PERO, (t) => { paper(); hand("los doctores", 560, 400, 84, dr(t, PERO, 0.5), RED2);
      for (let i = 0; i < 10; i++) { const x = 220 + (i % 5) * 170, y = 860 + Math.floor(i / 5) * 400; st(x, y, 0.7, dr(t, DOCT + i * 0.05, 0.5), { belly: true, sad: i === 7 && t > DIEZ }); }
      if (t > DIEZ - 0.05) { const x = 220 + 2 * 170, y = 1260; pen(circPts(x, y - 60, 140, 0, TAU * 1.1, 40), dr(t, DIEZ - 0.05, 0.35), 9, RED2); }
      hand("1 de cada 10", 560, 1730, 96, dr(t, UNA, 0.5), RED2, -0.04); }],
  ];
  run(SH, (t) => { c.globalCompositeOperation = "multiply"; c.globalAlpha = 0.08; c.drawImage(grain, 0, 0, WD, HT); });
