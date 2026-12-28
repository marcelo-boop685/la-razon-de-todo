  // ===== 7. DOCUMENTAL DE ARCHIVO: fotos viejas en sepia, zoom lento, texto de máquina de escribir, periódico =====
  const SEP = "sepia(1) contrast(1.15) brightness(0.92) saturate(0.8)";
  function photo(fn, t, t0, o) { o = o || {}; const u = t - t0, z = mix(o.z0 || 1.0, o.z1 || 1.12, clamp(u / 3.5, 0, 1));
    RT(0, 0, WD, HT, "#1b1712", 0);
    c.save(); c.translate(540, 900); c.rotate(o.rot || -0.015); RT(-470, -640, 940, 1280, "#efe6d2", 0); c.beginPath(); c.rect(-430, -600, 860, 1100); c.clip();
    c.translate(-430, -600); c.scale(860 / 1080, 1100 / 1920 * 1.2); layer(() => { cam(o.cx || 540, o.cy || 960, z); fn(); screen(); }, SEP);
    c.restore(); c.save(); c.translate(540, 900); c.rotate(o.rot || -0.015); if (o.cap) sTX(o.cap, 0, 570, 40, "#4a3b28", { it: true }); c.restore(); }
  function typed(s, x, y, size, t0, t, col) { const n = Math.floor(clamp((t - t0) / 0.06, 0, s.length)); c.font = "700 " + size + 'px "Courier New", monospace'; c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = col || "#f3ead2"; c.fillText(s.slice(0, n) + ((Math.floor(t * 3) % 2 && n < s.length + 1) ? "▌" : ""), x, y); }
  const SH = [
    [0, (t) => { photo(() => hospital(t), t, 0, { cx: 540, cy: 1000, z0: 1.15, z1: 1.0, cap: "Hospital General, Viena" }); RT(0, 0, WD, 230, "rgba(0,0,0,0.75)", 0); typed("VIENA, 1846", 70, 130, 70, 0.2, t); }],
    [NADIE, (t) => { photo(() => { ward(t, { dark: true }); mom({ x: 540, y: 1500, s: 1.5, eyes: "big", mouth: "frown", tears: true }); }, t, NADIE, { rot: 0.02, cy: 1100, cap: "Sala de partos, 1846" }); }],
    [VIENA, (t) => { photo(() => { ward(t, {}); for (let i = 0; i < 3; i++) bed(200 + i * 340, 1320, 0.8, { ph: i }); }, t, VIENA, { rot: -0.02, z0: 1.0, z1: 1.15, cx: 540, cy: 1000, cap: "Una de las dos salas" });
      RT(0, 0, WD, 230, "rgba(0,0,0,0.75)", 0); typed("DOS SALAS DE PARTOS", 70, 130, 58, DOS - 0.2, t); }],
    [ENLA, (t) => { photo(() => { ward(t, {}); midw({ x: 300, y: 1500, s: 1.3, eyes: "dot", mouth: "smile" }); mom({ x: 720, y: 1500, s: 1.2, eyes: "happy", mouth: "smile" }); }, t, ENLA, { rot: 0.015, z0: 1.12, z1: 1.0, cy: 1100, cap: "Sala 2 · atendida por parteras" }); }],
    [PERO, (t) => { RT(0, 0, WD, HT, "#1b1712", 0); const k = eo(PERO, PERO + 0.6, t); c.save(); c.translate(540, 940); c.rotate(mix(0.5, -0.03, k)); const s = mix(2.5, 1, k); c.scale(s, s);
      RT(-440, -650, 880, 1300, "#e9dfc6", 0); sTX("EL DIARIO DE VIENA", 0, -560, 58, "#2a2218", { w: 900 }); LN(-400, -510, 400, -510, 5, "#2a2218"); LN(-400, -495, 400, -495, 2, "#2a2218");
      sTX("MUEREN MADRES EN", 0, -400, 64, "#2a2218", { w: 900 }); sTX("LA SALA DE DOCTORES", 0, -320, 64, "#2a2218", { w: 900 });
      c.save(); c.beginPath(); c.rect(-400, -250, 800, 520); c.clip(); c.translate(-400, -250); c.scale(800 / 1080, 520 / 1000); layer(() => { cam(540, 1150, 1.1); ward(t, { dark: true }); for (let i = 0; i < 3; i++) doc({ x: 240 + i * 300, y: 1500, s: 1.1, flip: i === 2 }); screen(); }, SEP); c.restore();
      for (let i = 0; i < 8; i++) RT(-400, 320 + i * 34, 380 - (i % 3) * 40, 12, "rgba(42,34,24,0.45)", 0); for (let i = 0; i < 8; i++) RT(20, 320 + i * 34, 380 - (i % 2) * 60, 12, "rgba(42,34,24,0.45)", 0);
      c.restore(); if (t > UNA) { RT(0, 1480, WD, 200, "rgba(0,0,0,0.8)", 0); typed("1 DE CADA 10 MORÍA", 90, 1580, 64, UNA, t, "#ff8a7a"); } }],
  ];
  run(SH, (t) => { // película vieja: parpadeo, rayas, polvo, viñeta
    c.fillStyle = "rgba(40,25,10," + (0.06 + 0.05 * hash(Math.floor(t * 24))) + ")"; c.fillRect(0, 0, WD, HT);
    const f = Math.floor(t * 24); for (let i = 0; i < 2; i++) if (hash(f * 3 + i) > 0.55) LN(hash(f + i * 9) * WD, 0, hash(f + i * 9) * WD + 6, HT, 2, "rgba(255,250,230,0.25)");
    for (let i = 0; i < 6; i++) if (hash(f * 7 + i) > 0.6) C(hash(f * 5 + i) * WD, hash(f * 11 + i) * HT, 2 + hash(i + f) * 4, "rgba(20,15,10,0.5)", 0);
    c.fillStyle = RG(540, 900, 400, 1150, ["rgba(0,0,0,0)", "rgba(0,0,0,0.7)"]); c.fillRect(0, 0, WD, HT); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.18; c.drawImage(grain, 0, 0, WD, HT); });
