  // ===== 5. CÓMIC: viñetas con borde grueso, tramado de puntos, globos y onomatopeyas =====
  function halftone(x, y, w, h, col, r) { c.save(); c.fillStyle = col; for (let yy = y; yy < y + h; yy += 22) for (let xx = x + ((yy / 22) % 2) * 11; xx < x + w; xx += 22) { c.beginPath(); c.arc(xx, yy, r || 4, 0, TAU); c.fill(); } c.restore(); }
  function panel(x, y, w, h, k, dir, fn, bg) { if (k <= 0) return; const dx = (1 - k) * (dir === "l" ? -1200 : dir === "r" ? 1200 : 0), dy = (1 - k) * (dir === "d" ? 1400 : 0);
    c.save(); c.translate(dx, dy); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); RT(x, y, w, h, bg || "#fff", 0); halftone(x, y, w, h, "rgba(0,0,0,0.08)", 4); c.translate(x, y); fn(w, h); c.restore();
    c.lineWidth = 12; c.strokeStyle = "#111"; c.strokeRect(x, y, w, h); c.restore(); }
  function caption(s, x, y, size) { c.font = "900 " + size + "px " + FONT; const w = c.measureText(s).width + 40; RT(x, y, w, size * 1.5, "#ffe14d", 7); TX(s, x + w / 2, y + size * 0.78, size, "#111"); }
  function bubble(s, x, y, size, tx, ty) { c.font = "900 " + size + "px " + FONT; const w = c.measureText(s).width + 70, h = size * 1.8; PL([x - 30, y + h / 2 - 10, tx, ty, x + 40, y + h / 2 - 10], "#fff", 7); E(x, y, w / 2, h / 2, "#fff", 7); RT(x - 40, y + h / 2 - 20, 70, 16, "#fff", 0); TX(s, x, y + 4, size, "#111"); }
  function burst(x, y, r, col, rot) { c.beginPath(); for (let i = 0; i < 28; i++) { const a = rot + i / 28 * TAU, rr = i % 2 ? r * 0.68 : r * (1 + 0.12 * hash(i)); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); fs(col, 10); }
  function inner(fn, sx, sy, s) { c.save(); c.translate(sx, sy); c.scale(s, s); fn(); c.restore(); }
  const page = () => { RT(0, 0, WD, HT, "#f4f1e8", 0); };
  const SH = [
    [0, (t) => { page(); panel(40, 120, 1000, 1680, eo(0, 0.4, t), "d", (w, h) => { inner(() => hospital(t), -40, 120, 1.05); }, "#0b1430"); caption("VIENA, 1846", 70, 150, 64); }],
    [ESTE, (t) => { page();
      panel(40, 120, 1000, 760, eo(ESTE, ESTE + 0.3, t), "l", (w, h) => { inner(() => hospital(t), -330, -560, 1.55); });
      caption("EL HOSPITAL GENERAL", 70, 150, 52);
      panel(40, 920, 1000, 880, eo(NADIE - 0.2, NADIE + 0.1, t), "r", (w, h) => { RT(0, 0, w, h, LG(0, 0, 0, h, ["#ffb3c7", "#f78fa7"]), 0); speedLines(500, 520, 0.6, "rgba(255,255,255,0.7)");
        inner(() => mom({ x: 0, y: 0, s: 1.9, eyes: "big", mouth: "open", mo: 0.8, tears: true, brow: -0.6 }), 330, 1100, 1); });
      if (t > QUERIA) bubble("¡AHÍ NO!", 690, 1080, 74, 460, 1300); }],
    [VIENA, (t) => { page();
      panel(40, 120, 1000, 420, eo(VIENA, VIENA + 0.3, t), "d", (w, h) => { RT(0, 0, w, h, "#2b3a66", 0); TX("2 SALAS DE PARTOS", w / 2, h / 2, 82, "#fff", { st: 10 }); });
      panel(40, 580, 480, 1220, eo(DOS, DOS + 0.3, t), "l", (w, h) => { ward(t, { dark: true }); inner(() => doc({ x: 0, y: 0, s: 1.3, eyes: "dot", mouth: "line" }), 240, 1180, 1); caption("SALA 1", 20, 30, 56); });
      panel(560, 580, 480, 1220, eo(PARTOS - 0.2, PARTOS + 0.1, t), "r", (w, h) => { inner(() => ward(t, {}), -100, 0, 1); inner(() => midw({ x: 0, y: 0, s: 1.3, eyes: "dot", mouth: "smile" }), 240, 1180, 1); caption("SALA 2", 20, 30, 56); }); }],
    [ENLA, (t) => { page();
      panel(40, 120, 1000, 1680, eo(ENLA, ENLA + 0.3, t), "d", (w, h) => { inner(() => ward(t, {}), 0, 0, 1);
        inner(() => midw({ x: 0, y: 0, s: 1.2, eyes: "dot", mouth: "smile" }), 220, 1500, 1); for (let i = 0; i < 3; i++) inner(() => mom({ x: 0, y: 0, s: 1.0, eyes: "happy", mouth: "smile", ph: i }), 480 + i * 200, 1540, 1); });
      caption("SALA DE LAS PARTERAS", 70, 150, 56);
      if (t > BIEN - 0.1) { const k = clamp(spring(BIEN - 0.1, t, 15, 0.12), 0, 1.2); c.save(); c.translate(760, 650); c.scale(k, k); burst(0, 0, 210, "#3ddc84", 0.2); TX("¡BIEN!", 0, 10, 90, "#fff", { st: 12 }); c.restore(); } }],
    [PERO, (t) => { page();
      panel(40, 120, 1000, 1680, eo(PERO, PERO + 0.3, t), "l", (w, h) => { ward(t, { dark: true }); for (let i = 0; i < 3; i++) inner(() => doc({ x: 0, y: 0, s: 1.25, eyes: "dot", mouth: "line", flip: i === 2, brow: 0.5 }), 220 + i * 280, 1560, 1); }, "#2b2638");
      caption("SALA DE LOS DOCTORES", 70, 150, 56);
      if (t > DIEZ - 0.08) { const k = clamp(spring(DIEZ - 0.08, t, 15, 0.12), 0, 1.25); c.save(); c.translate(540, 720); c.rotate(-0.08); c.scale(k, k); burst(0, 0, 400, "#e8383d", 0); TX("1 DE CADA", 0, -70, 80, "#fff", { st: 12 }); TX("10", 0, 80, 200, "#ffe14d", { st: 16 }); c.restore(); } }],
  ];
  run(SH, null);
