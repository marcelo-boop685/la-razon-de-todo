  // ===== 1. TIPOGRAFÍA CINÉTICA: las palabras SON la animación (sin subtítulos aparte) =====
  const BGS = ["#111111", "#f2c230", "#1d3fbf", "#f4efe6", "#c81e2c"], FG = ["#fff", "#111", "#fff", "#111", "#fff"], HI = ["#f2c230", "#c81e2c", "#f2c230", "#1d3fbf", "#111"];
  const BIG = { "1846,": 1, "hospital": 1, "nadie": 1, "bebé.": 1, "Viena": 1, "dos": 1, "parteras,": 1, "bien.": 1, "doctores,": 1, "diez.": 1 };
  function phrase(t, p) {
    const [a, b] = PHR[p]; const ws = wordsIn(a, b); const fgc = FG[p], hic = HI[p];
    RT(0, 0, WD, HT, BGS[p], 0);
    // franjas diagonales de fondo que se mueven
    c.save(); c.globalAlpha = 0.07; for (let i = -4; i < 12; i++) { c.save(); c.translate(i * 180 + ((t * 60) % 180), 0); c.rotate(0.35); RT(0, -400, 70, 2800, fgc, 0); c.restore(); } c.restore();
    // reparte en renglones: palabra grande sola, chicas de a 2-3
    const lines = []; let cur = [];
    for (const [i] of ws) { const w = RAW[i]; if (BIG[w]) { if (cur.length) lines.push(cur); lines.push([i]); cur = []; } else { cur.push(i); if (cur.length >= 3) { lines.push(cur); cur = []; } } }
    if (cur.length) lines.push(cur);
    const sizes = lines.map((l) => (l.length === 1 && BIG[RAW[l[0]]] ? 190 : 104));
    let tot = sizes.reduce((s, x) => s + x * 1.08, 0); let y = 960 - tot / 2;
    // la cámara sigue a la línea activa
    let act = 0; lines.forEach((l, j) => { if (WS[l[0]][1] <= t) act = j; });
    let yAct = 960 - tot / 2; for (let j = 0; j < act; j++) yAct += sizes[j] * 1.08; yAct += sizes[act] * 0.54;
    const camY = tot > 1300 ? mix(0, yAct - 960, 1) : 0;
    lines.forEach((l, j) => {
      const sz = sizes[j]; const cy = y + sz * 0.54 - camY; y += sz * 1.08;
      c.font = "900 " + sz + "px " + FONT; const widths = l.map((i) => c.measureText(RAW[i].toUpperCase().replace(/[,.]/g, "")).width); const gap = sz * 0.28;
      let x = 540 - (widths.reduce((s, x) => s + x, 0) + gap * (l.length - 1)) / 2;
      l.forEach((i, q) => {
        const s0 = WS[i][1]; const w = RAW[i].toUpperCase().replace(/[,.]/g, ""); const big = sz > 150;
        if (t < s0 - 0.04) { x += widths[q] + gap; return; }
        const k = spring(s0 - 0.04, t, 17, 0.1), on = t < (WS[i + 1] ? WS[i + 1][1] : 99);
        c.save(); c.translate(x + widths[q] / 2, cy); c.rotate((1 - clamp(k, 0, 1)) * (q % 2 ? 0.25 : -0.25)); c.scale(clamp(k, 0, 1.25), clamp(k, 0, 1.25));
        if (big) { c.save(); c.globalAlpha = 0.9; RR(-widths[q] / 2 - 30, -sz * 0.56, widths[q] + 60, sz * 1.08, 18, hic, 0); c.restore(); TX(w, 0, sz * 0.05, sz, ["#111", "#fff", "#111", "#fff", "#fff"][p]); }
        else TX(w, 0, sz * 0.05, sz, on ? hic : fgc);
        c.restore(); x += widths[q] + gap;
      });
    });
  }
  const SH = [
    [0, (t) => { RT(0, 0, WD, HT, "#111", 0); const k = eo(0.1, 1.6, t); const n = Math.round(mix(1700, 1846, k));
      c.save(); c.translate(540, 900); const s = 1 + 0.15 * spring(1.6, t, 14, 0.15); c.scale(s, s); TX(String(n), 0, 0, 330, "#f2c230"); c.restore();
      TX("VIENA", 540, 1180, 70, "rgba(255,255,255," + eo(0.8, 1.3, t) + ")", { w: 800 }); LN(300, 1100, mix(300, 780, eo(0.5, 1.5, t)), 1100, 10, "#fff"); }],
    [ESTE, (t) => phrase(t, 1)], [VIENA, (t) => phrase(t, 2)], [ENLA, (t) => phrase(t, 3)],
    [PERO, (t) => { phrase(t, 4); }],
    [UNA, (t) => { const flick = DIEZ + 0.05; RT(0, 0, WD, HT, t > flick ? "#c81e2c" : "#111", 0);
      TX("1 DE CADA", 540, 520, 120, "#fff"); const k = spring(DIEZ - 0.05, t, 15, 0.12); c.save(); c.translate(540, 820); c.scale(clamp(k, 0, 1.3), clamp(k, 0, 1.3)); TX("10", 0, 0, 380, t > flick ? "#111" : "#f2c230"); c.restore();
      for (let i = 0; i < 10; i++) { const x = 150 + (i % 5) * 195, y = 1250 + Math.floor(i / 5) * 230, a = eo(UNA + i * 0.05, UNA + i * 0.05 + 0.2, t);
        c.save(); c.globalAlpha = a; const col = i === 6 && t > flick ? "#111" : "#fff"; C(x, y - 60, 38, col, 0); RR(x - 42, y - 15, 84, 110, 38, col, 0); c.restore(); }
      if (t > flick) { LN(150 + 195 - 70, 1480 - 120, 150 + 195 + 70, 1480 + 40, 14, "#fff"); LN(150 + 195 + 70, 1480 - 120, 150 + 195 - 70, 1480 + 40, 14, "#fff"); } }],
  ];
  run(SH, (t) => { c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.06; c.drawImage(grain, 0, 0, WD, HT); });
