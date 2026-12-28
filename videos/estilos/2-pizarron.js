  // ===== 2. PIZARRÓN: todo se dibuja con gis, línea por línea =====
  const CH = "rgba(245,245,235,0.92)";
  function chalkPath(pts, k, lw, col) { // dibuja una fracción k del trazo, con temblor de gis
    if (k <= 0) return; let L = 0; const seg = []; for (let i = 2; i < pts.length; i += 2) { const d = Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]); seg.push(d); L += d; }
    let rem = L * clamp(k, 0, 1); c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (let i = 2, j = 0; i < pts.length; i += 2, j++) { const f = Math.min(1, rem / seg[j]); const x = mix(pts[i - 2], pts[i], f), y = mix(pts[i - 1], pts[i + 1], f); c.lineTo(x + (hash(i) - 0.5) * 3, y + (hash(i + 7) - 0.5) * 3); rem -= seg[j]; if (rem <= 0) break; }
    c.save(); c.shadowColor = "rgba(255,255,255,0.35)"; c.shadowBlur = 6; stroke(lw || 9, col || CH); c.restore();
    c.save(); c.globalAlpha = 0.35; c.setLineDash([3, 9]); stroke((lw || 9) * 1.5, col || CH); c.restore();
  }
  const rectP = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h, x, y];
  const circP = (x, y, r, a0, a1) => { const p = []; a0 = a0 || 0; a1 = a1 == null ? TAU : a1; for (let i = 0; i <= 36; i++) { const a = mix(a0, a1, i / 36); p.push(x + Math.cos(a) * r, y + Math.sin(a) * r); } return p; };
  function chalkTX(s, x, y, size, k, col) { c.save(); c.globalAlpha = clamp(k, 0, 1); c.font = "800 " + size + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = col || CH; c.shadowColor = "rgba(255,255,255,0.4)"; c.shadowBlur = 5; c.fillText(s, x, y); c.restore(); }
  function stick(x, y, s, k, o) { o = o || {}; c.save(); c.translate(x, y); c.scale(s, s); const col = o.col;
    chalkPath(circP(0, -150, 42), k * 2, 8, col); chalkPath([0, -108, 0, 10], k * 2 - 0.5, 8, col); chalkPath([-60, -60, 0, -80, 60, -60], k * 2 - 0.8, 8, col); chalkPath([-45, 110, 0, 10, 45, 110], k * 2 - 1, 8, col);
    if (o.belly) chalkPath(circP(25, -30, 38, -1.6, 1.6), k * 2 - 1, 7, col); if (o.sad && k > 0.7) chalkPath(circP(0, -125, 14, 1.15 * PI, 1.85 * PI), 1, 5, col); else if (k > 0.7) chalkPath(circP(0, -150, 18, 0.2 * PI, 0.8 * PI), 1, 5, col);
    c.restore(); }
  function board(t) { RT(0, 0, WD, HT, RG(540, 800, 200, 1300, ["#2f5b45", "#1f3d2f", "#152a21"]), 0);
    c.save(); c.globalAlpha = 0.08; for (let i = 0; i < 30; i++) { E(hash(i) * WD, hash(i + 3) * HT, 200 + hash(i + 5) * 200, 40, "#fff", 0, hash(i + 9)); } c.restore();
    RT(0, 0, WD, 46, "#6b4a2b", 0); RT(0, HT - 46, WD, 46, "#6b4a2b", 0); }
  const dr = (t, a, d) => lin(a, a + (d || 0.8), t);
  const SH = [
    [0, (t) => { board(t); chalkTX("1846", 540, 520, 260, dr(t, 0.15, 0.5)); chalkPath([260, 680, 820, 680], dr(t, 0.5, 0.6), 10, "rgba(242,194,48,0.95)"); chalkTX("Viena, Austria", 540, 790, 70, dr(t, 0.9, 0.5)); }],
    [ESTE, (t) => { board(t); const k = dr(t, ESTE, 1.1);
      chalkPath(rectP(220, 560, 640, 560), k); chalkPath([180, 570, 540, 380, 900, 570], k - 0.3); for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) chalkPath(rectP(270 + i * 145, 640 + r * 170, 80, 110), k * 2 - 1 - i * 0.1);
      chalkPath(rectP(490, 960, 100, 160), k * 2 - 1.2); chalkTX("HOSPITAL", 540, 500, 54, dr(t, HOSP, 0.4));
      if (t > NADIE) { chalkTX("NADIE QUIERE IR", 540, 1300, 74, dr(t, NADIE, 0.3), "rgba(255,120,110,0.95)"); chalkPath([170, 1360, 910, 1360], dr(t, QUERIA, 0.4), 8, "rgba(255,120,110,0.95)"); }
      if (t > BEBE - 0.1) { const b = dr(t, BEBE - 0.1, 0.6); chalkPath(circP(540, 1520, 50), b * 1.5); chalkPath(circP(540, 1620, 75, -PI, 0), b * 1.5 - 0.5); chalkPath([510, 1510, 520, 1510], b * 2 - 1, 7); chalkPath([560, 1510, 570, 1510], b * 2 - 1, 7); } }],
    [VIENA, (t) => { board(t); const k = dr(t, VIENA, 0.6); chalkTX("2 SALAS DE PARTOS", 540, 420, 78, k);
      for (let i = 0; i < 2; i++) { const x = 140 + i * 450; chalkPath(rectP(x, 620, 350, 620), dr(t, DOS + i * 0.25, 0.7)); chalkPath([x + 175, 620, x + 175, 1240], dr(t, PARTOS + i * 0.2, 0.5), 6); chalkTX(i ? "2" : "1", x + 175, 560, 90, dr(t, DOS + i * 0.25, 0.3), "rgba(242,194,48,0.95)"); } }],
    [ENLA, (t) => { board(t); chalkTX("PARTERAS", 540, 380, 96, dr(t, PARTE - 0.2, 0.4), "rgba(140,230,160,0.95)");
      for (let i = 0; i < 5; i++) stick(180 + i * 180, 1050, 1.0, dr(t, CASI + i * 0.15, 0.8), { belly: true, col: "rgba(245,245,235,0.92)" });
      const ck = dr(t, BIEN - 0.1, 0.4); chalkPath([380, 1380, 500, 1500, 740, 1240], ck, 20, "rgba(140,230,160,0.95)"); }],
    [PERO, (t) => { board(t); chalkTX("DOCTORES", 540, 380, 104, dr(t, DOCT - 0.25, 0.4), "rgba(255,120,110,0.95)");
      for (let i = 0; i < 10; i++) { const x = 150 + (i % 5) * 195, y = 820 + Math.floor(i / 5) * 360; stick(x, y, 0.75, dr(t, PERO + i * 0.06, 0.6), { belly: true, sad: i === 3 && t > DIEZ }); }
      if (t > DIEZ - 0.05) { const k = dr(t, DIEZ - 0.05, 0.3); chalkPath(circP(150 + 3 * 195, 760, 120), k * 1.3, 12, "rgba(255,90,80,0.95)"); chalkPath([150 + 3 * 195 - 90, 650, 150 + 3 * 195 + 90, 870], k * 2 - 1, 14, "rgba(255,90,80,0.95)"); }
      chalkTX("1 de cada 10", 540, 1600, 100, dr(t, UNA, 0.4), "rgba(242,194,48,0.95)"); }],
  ];
  run(SH, (t) => { c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.12; c.drawImage(grain, 0, 0, WD, HT); });
