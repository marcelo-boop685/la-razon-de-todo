  // ===== 3. PAPEL RECORTADO: todo es cartulina con sombra, se mueve a saltitos (stop-motion, 10 cuadros por segundo) =====
  const q = (t) => Math.floor(t * 10) / 10; // tiempo "a saltos"
  const wob = (t, i) => (hash(Math.floor(t * 10) + i * 13) - 0.5) * 0.025;
  function rough(pts, col, sd) { c.beginPath(); for (let i = 0; i < pts.length; i += 2) { const x0 = pts[i], y0 = pts[i + 1], x1 = pts[(i + 2) % pts.length], y1 = pts[(i + 3) % pts.length]; const n = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 40));
      for (let j = 0; j < n; j++) { const f = j / n; c.lineTo(mix(x0, x1, f) + (hash(sd + i * 7 + j) - 0.5) * 7, mix(y0, y1, f) + (hash(sd + i * 11 + j + 3) - 0.5) * 7); } } c.closePath(); c.fillStyle = col; c.fill(); }
  const rR = (x, y, w, h, col, sd) => rough([x, y, x + w, y, x + w, y + h, x, y + h], col, sd || 1);
  function cut(fn, depth) { layer(fn, "drop-shadow(0 " + (depth || 14) + "px 0 rgba(60,35,15,0.35))"); }
  function paperBG(col) { RT(0, 0, WD, HT, col, 0); c.save(); c.globalCompositeOperation = "multiply"; c.globalAlpha = 0.25; c.drawImage(grain, 0, 0, WD, HT); c.restore();
    c.save(); c.globalAlpha = 0.12; for (let i = 0; i < 14; i++) LN(0, hash(i) * HT, WD, hash(i) * HT + 30, 2, "#5a3a1a"); c.restore(); }
  const P = (o) => Object.assign({ shade: false, still: true, noBlink: true }, o);
  function sway(x, y, t, i, fn) { c.save(); c.translate(x, y); c.rotate(wob(t, i)); c.translate(-x, -y); fn(); c.restore(); }
  const SH = [
    [0, (t) => { const tq = q(t); TT = tq; paperBG("#e8d3ad");
      cut(() => { rR(-20, 1300, 1120, 700, "#7d8f5a", 3); rR(-20, 0, 1120, 1300, "#2d3a6b", 4); for (let i = 0; i < 9; i++) star(hash(i) * 1000 + 40, hash(i + 4) * 600 + 100, 16, "#f6e6a8", 0); C(800, 300, 90, "#f6e6a8", 0); }, 6);
      cut(() => { sway(540, 900, tq, 1, () => { const k = eo(0.1, 0.8, tq); c.save(); c.translate(0, (1 - k) * 900);
        rR(200, 620, 680, 680, "#d8b48a", 5); rough([160, 630, 540, 400, 920, 630], "#a14a35", 6); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) rR(260 + i * 150, 690 + r * 180, 90, 120, (r + i) % 3 ? "#f7d27a" : "#3c2f52", 20 + r * 4 + i); rR(480, 1120, 120, 180, "#5a3426", 40); c.restore(); }); });
      cut(() => { const k = spring(0.3, tq, 12, 0.2); c.save(); c.translate(540, 260); c.rotate(-0.06 + wob(tq, 2)); c.scale(clamp(k, 0, 1.2), clamp(k, 0, 1.2)); rR(-250, -90, 500, 180, "#f2f0e8", 9); TX("1846", 0, 8, 130, "#a14a35"); c.restore(); }); }],
    [NADIE, (t) => { const tq = q(t); TT = tq; paperBG("#d9c4e6");
      cut(() => { rR(-20, 1350, 1120, 600, "#9a7bb0", 2); });
      cut(() => { sway(540, 1340, tq, 3, () => { const k = eo(NADIE, NADIE + 0.6, tq); mom(P({ x: mix(-200, 540, k), y: 1340, s: 1.6, eyes: "big", mouth: "frown", tears: true })); }); });
      cut(() => { c.save(); c.translate(540, 330); c.rotate(0.05 + wob(tq, 5)); const k = spring(QUERIA, tq, 12, 0.2); c.scale(clamp(k, 0, 1.2), clamp(k, 0, 1.2)); rR(-330, -90, 660, 180, "#c8332c", 11); TX("¡AHÍ NO!", 0, 8, 110, "#fff"); c.restore(); }); }],
    [VIENA, (t) => { const tq = q(t); TT = tq; paperBG("#f0e2c4");
      cut(() => { rR(60, 300, 960, 1250, "#e9c28a", 12); });
      for (let i = 0; i < 2; i++) cut(() => { const k = eo(DOS + i * 0.3, DOS + i * 0.3 + 0.5, tq); c.save(); c.translate(i ? 760 : 320, 960 + (1 - k) * 1300); c.rotate(wob(tq, 8 + i));
        rough([-170, 450, -170, -250, -120, -360, 0, -400, 120, -360, 170, -250, 170, 450], i ? "#6fae7e" : "#4b4f7a", 30 + i); TX(i ? "SALA 2" : "SALA 1", 0, -240, 58, "#fff"); c.restore(); }); }],
    [ENLA, (t) => { const tq = q(t); TT = tq; paperBG("#cfe7cf");
      cut(() => { rR(-20, 1350, 1120, 600, "#8fc29a", 2); c.save(); c.translate(540, 330); c.rotate(-0.04); rR(-300, -80, 600, 160, "#2f6b45", 13); TX("PARTERAS", 0, 8, 90, "#fff"); c.restore(); });
      cut(() => { midw(P({ x: 300, y: 1340, s: 1.2, eyes: "dot", mouth: "smile" })); for (let i = 0; i < 3; i++) { const k = eo(CASI + i * 0.3, CASI + i * 0.3 + 0.4, tq); if (k > 0) mom(P({ x: 560 + i * 190, y: 1360 + (1 - k) * 700, s: 0.95, eyes: "happy", mouth: "smile", ph: i })); } });
      cut(() => { const k = spring(BIEN, tq, 12, 0.2); c.save(); c.translate(820, 640); c.rotate(0.1); c.scale(clamp(k, 0, 1.2), clamp(k, 0, 1.2)); C(0, 0, 110, "#3ddc84", 0); TX("✓", 0, 10, 140, "#fff"); c.restore(); }); }],
    [PERO, (t) => { const tq = q(t); TT = tq; paperBG("#3a2f3f");
      cut(() => { rR(-20, 1350, 1120, 600, "#241c28", 2); c.save(); c.translate(540, 330); c.rotate(0.04); rR(-310, -80, 620, 160, "#c8332c", 14); TX("DOCTORES", 0, 8, 90, "#fff"); c.restore(); });
      cut(() => { for (let i = 0; i < 3; i++) doc(P({ x: 230 + i * 310, y: 1360, s: 1.1, eyes: "dot", mouth: "line", flip: i === 2 })); });
      if (tq >= UNA) cut(() => { const k = spring(UNA, tq, 12, 0.18); c.save(); c.translate(540, 760); c.rotate(-0.05 + wob(tq, 20)); c.scale(clamp(k, 0, 1.2), clamp(k, 0, 1.2)); rR(-380, -150, 760, 300, "#f2f0e8", 21); TX("1 de cada", 0, -50, 80, "#3a2f3f"); TX("10", 0, 60, 150, "#c8332c"); c.restore(); }, 20); }],
  ];
  run(SH, (t) => { c.globalCompositeOperation = "soft-light"; c.fillStyle = "rgba(255,220,170,0.25)"; c.fillRect(0, 0, WD, HT); });
