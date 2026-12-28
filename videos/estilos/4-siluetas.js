  // ===== 4. SILUETAS: cielos de color y figuras negras a contraluz, franjas de cine =====
  const sil = (fn) => layer(fn, "brightness(0)");
  function skyG(cols, sun) { RT(0, 0, WD, HT, LG(0, 0, 0, HT, cols), 0); if (sun) { C(sun[0], sun[1], sun[2], RG(sun[0], sun[1], 0, sun[2], ["rgba(255,250,220,1)", "rgba(255,240,200,0.9)", "rgba(255,200,140,0)"]), 0); } }
  function bars(k) { const h = 210 * k; RT(0, 0, WD, h, "#000", 0); RT(0, HT - h, WD, h, "#000", 0); }
  const S = (o) => Object.assign({ shade: false }, o);
  const SH = [
    [0, (t) => { const k = eo(0, 2, t); cam(540, mix(1100, 960, k), mix(1.25, 1.0, k)); skyG(["#1b1440", "#6a2c70", "#f08a4b", "#ffd38a"], [540, 1200, 330]);
      sil(() => { RT(-900, 1500, 2900, 900, "#000", 0); RT(60, 640, 960, 880, "#000", 0); PL([20, 650, 540, 410, 1060, 650], "#000", 0); for (const x of [90, 330, 750, 990]) RT(x - 18, 620, 36, 900, "#000", 0); });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) if ((i * 3 + r * 5) % 4) RR(110 + i * 150, 720 + r * 180, 90, 130, [45, 45, 6, 6], "rgba(255,200,110,0.9)", 0); screen(); sTX("Viena, 1846", 540, 330, 66, "rgba(255,235,200," + eo(0.3, 1.2, t) + ")", { it: true, ls: 6 }); bars(1); }],
    [NADIE, (t) => { const u = t - NADIE; cam(540, 1000, mix(1.0, 1.08, u / 2)); skyG(["#0f1030", "#2b2a6e", "#6a5aa8"], [760, 640, 260]);
      sil(() => { RT(-900, 1560, 2900, 900, "#000", 0); mom(S({ x: 420, y: 1560, s: 1.5, eyes: "dot" })); }); screen();
      c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 40; i++) sparkle(hash(i) * WD, hash(i + 9) * 900, 5, 0.5 + 0.5 * Math.sin(t * 3 + i)); c.restore(); bars(1); }],
    [VIENA, (t) => { const k = eo(VIENA, ENLA, t); cam(mix(480, 600, k), 960, 1.0); skyG(["#2a0f2e", "#8a2f4d", "#f07a45"], [540, 900, 280]);
      sil(() => { RT(-900, 1500, 2900, 900, "#000", 0); RR(160, 620, 340, 880, [170, 170, 0, 0], "#000", 0); RR(580, 620, 340, 880, [170, 170, 0, 0], "#000", 0); RT(100, 560, 880, 60, "#000", 0); });
      // interior iluminado de las dos puertas
      c.save(); c.globalAlpha = eo(DOS, DOS + 0.5, t); RR(200, 700, 260, 800, [130, 130, 0, 0], LG(0, 700, 0, 1500, ["#ffe7a8", "#f3a85a"]), 0); RR(620, 700, 260, 800, [130, 130, 0, 0], LG(0, 700, 0, 1500, ["#ffe7a8", "#f3a85a"]), 0); c.restore();
      sil(() => { mom(S({ x: 330, y: 1500, s: 0.9 })); mom(S({ x: 750, y: 1500, s: 0.9, flip: true })); }); screen(); bars(1); }],
    [ENLA, (t) => { const k = eo(ENLA, PERO, t); cam(540, 960, mix(1.05, 1.0, k)); skyG(["#2c4a6b", "#7fb2b0", "#f4e3b0"], [540, 1050, 340]);
      sil(() => { RT(-900, 1500, 2900, 900, "#000", 0); midw(S({ x: 260, y: 1500, s: 1.2 })); for (let i = 0; i < 3; i++) mom(S({ x: 520 + i * 200, y: 1500, s: 1.0, ph: i, arms: [[2.6, 0.2], [0.3, 0.1]] })); });
      screen(); sTX("las parteras", 540, 330, 70, "rgba(255,248,225," + eo(PARTE, PARTE + 0.5, t) + ")", { it: true, ls: 4 }); bars(1); }],
    [PERO, (t) => { const k = eo(PERO, 15, t); cam(540, 960, mix(1.0, 1.12, k), t > DIEZ ? 6 : 0); skyG(["#120607", "#5c0d13", "#c0282d"], [540, 1100, 300]);
      sil(() => { RT(-900, 1500, 2900, 900, "#000", 0); for (let i = 0; i < 4; i++) doc(S({ x: 160 + i * 250, y: 1500, s: 1.05, flip: i > 1 })); });
      screen(); sTX("1 de cada 10", 540, 330, 92, "rgba(255,235,225," + eo(UNA, UNA + 0.4, t) + ")", { it: true, ls: 2 }); bars(1); flash(DIEZ, t, 0.3, "rgba(255,40,40,"); }],
  ];
  run(SH, (t) => { c.fillStyle = RG(540, 960, 500, 1200, ["rgba(0,0,0,0)", "rgba(0,0,0,0.45)"]); c.fillRect(0, 0, WD, HT); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.08; c.drawImage(grain, 0, 0, WD, HT); });
