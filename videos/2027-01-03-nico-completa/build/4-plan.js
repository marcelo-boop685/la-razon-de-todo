  // ================== PLAN: que toma va en cada segundo ==================
  // [inicio, capitulo, [[segundo nuevo, segundo del capitulo], ...], adorno]   o   [inicio, escena nueva]
  const PLAN = [
    [0, C4, [[0, 0], [1.45, 1.19]]], [1.45, C4, [[1.45, 1.2], [1.83, 1.62], [2.27, 2.03], [2.85, 2.43], [3.25, 2.79]]], [3.25, C4, [[3.25, 2.8], [4.35, 4.19]]],
    [4.35, N.congela], [6.05, C1, [[6.05, 3.6], [7.85, 5.39]], antes], [7.85, C1, [[7.85, 5.41], [8.68, 6.2]], (t) => { screen(); tagBox("PISO 1", 300, 340, 92, ROJO, "#fff", { k: pop(7.95, t), rot: 0.03 }); }],
    [8.68, C1, [[8.68, 23.5], [10.45, 25.6], [10.85, 25.67]]], [10.85, C3, [[10.85, 8.16], [13.2, 11.2]]], [13.2, C1, [[13.2, 49.5], [14.35, 50.75]]], [14.35, C2, [[14.35, 7.15], [15.6, 8.36]]],
    [15.6, C1, [[15.6, 6.25], [17.25, 7.9]]], [17.25, C1, [[17.25, 8.52], [18.2, 9.45]]], [18.2, C1, [[18.2, 9.47], [19.2, 10.5]]], [19.2, C1, [[19.2, 9.9], [20.35, 11.28], [20.75, 11.68]]], [20.75, C1, [[20.75, 11.69], [21.3, 12.13], [21.75, 12.6]]], [21.75, C1, [[21.75, 12.93], [22.53, 13.55]]],
    [22.53, C1, [[22.53, 18.51], [25.05, 21.22], [25.5, 21.7]]], [25.5, C1, [[25.5, 21.83], [26.64, 22.95], [27.2, 23.45]]],
    [27.2, C1, [[27.2, 33.05], [28.67, 34.5], [29.2, 35.05]]], [29.2, C1, [[29.2, 35.48], [30.2, 36.4]]], [30.2, C1, [[30.2, 36.27], [31.1, 37.1]]], [31.1, C1, [[31.1, 36.76], [32.05, 37.6]]], [32.05, C1, [[32.05, 38.6], [33.4, 40.3], [34.05, 41]]],
    [34.05, C1, [[34.05, 41.5], [35.1, 42.6], [35.8, 43.3]]], [35.8, C1, [[35.8, 43.55], [36.9, 45.1]], binoc], [36.9, C1, [[36.9, 45.26], [37.85, 46.2]]], [37.85, C1, [[37.85, 46.35], [38.5, 46.8], [39.1, 47.28], [40.3, 48.55]]], [40.3, C1, [[40.3, 48.64], [41.2, 49.5]]],
    [41.2, N.sigue], [43.3, C4, [[43.3, 11.97], [45.3, 14.1]]], [45.3, N.sube400],
    [48.05, C2, [[48.05, 18.9], [49.03, 20.38], [49.6, 20.94]]], [49.6, C2, [[49.6, 20.91], [50.15, 21.5]]], [50.15, C2, [[50.15, 21.88], [50.85, 22.6]]], [50.85, C2, [[50.85, 22.75], [52.25, 24.1]]], [52.25, C2, [[52.25, 24.22], [53.6, 25.55]]],
    [53.6, C2, [[53.6, 45.24], [55.3, 47.45]]], [55.3, C2, [[55.3, 48.44], [55.74, 48.95], [56.1, 49.4]]], [56.1, C2, [[56.1, 47.69], [56.9, 48.05], [57.45, 48.6]]], [57.45, C2, [[57.45, 50.13], [58.07, 50.45], [59.35, 51.5]]],
    [59.35, C3, [[59.35, 0], [60.85, 2.2]]], [60.85, C3, [[60.85, 2.22], [61.55, 2.95], [62.2, 5.3], [62.55, 5.65]]], [62.55, C3, [[62.55, 6.8], [63.18, 7.2], [63.7, 7.7]]], [63.7, C3, [[63.7, 19.2], [64.3, 19.68], [64.95, 20.35]]],
    [64.95, C4, [[64.95, 0], [66.3, 1.19]]], [66.3, C4, [[66.3, 2.8], [66.98, 3.14], [67.9, 4.19]]], [67.9, C4, [[67.9, 4.23], [68.25, 4.55]]], [68.25, C4, [[68.25, 4.59], [69.3, 5.5], [69.6, 5.77]]], [69.6, C4, [[69.6, 5.79], [70.45, 6.72]]], [70.45, C4, [[70.45, 6.81], [71.7, 7.97]]], [71.7, C4, [[71.7, 7.99], [72.6, 8.75], [73.35, 9.45]]],
    [73.35, C3, [[73.35, 35.24], [74.45, 35.65], [75.27, 37.1], [76.25, 38.1]]], [76.25, C3, [[76.25, 38.34], [77.6, 39.53], [78.5, 40.34]]], [78.5, C3, [[78.5, 40.37], [79.3, 41.2]]],
    [79.3, C3, [[79.3, 41.5], [80.75, 43.1], [81.45, 43.8]]], [81.45, C3, [[81.45, 43.88], [82.4, 44.66]]], [82.4, C4, [[82.4, 17.73], [83.1, 17.98], [83.95, 18.8]]], [83.95, C4, [[83.95, 18.83], [85.35, 20.09]]],
    [85.35, C4, [[85.35, 20.11], [87, 21.6]]], [87, C4, [[87, 21.63], [88.6, 23.46]]], [88.6, C4, [[88.6, 23.49], [89.8, 25.1]]], [89.8, C4, [[89.8, 23.4], [91.1, 21.75]]], [91.1, C4, [[91.1, 25.13], [91.79, 25.32], [93, 25.64], [93.95, 26.2], [94.4, 26.34]]], [94.4, C4, [[94.4, 26.36], [95.8, 27.94]]], [95.8, C4, [[95.8, 27.96], [97.1, 29.47]]], [97.1, C4, [[97.1, 29.49], [99.05, 31.4]]],
    [99.05, C4, [[99.05, 31.43], [100.15, 32.02], [100.75, 32.64]]], [100.75, C4, [[100.75, 32.67], [101.25, 32.94], [102.7, 33.63]], imagina], [102.7, C4, [[102.7, 33.65], [103.6, 34.55]], imagina], [103.6, C4, [[103.6, 34.57], [104.15, 34.86], [105, 35.55], [106.15, 36.84]], imagina], [106.15, C4, [[106.15, 36.86], [106.9, 37.78], [107.9, 38.7]], imagina],
    [107.9, N.mira], [109.1, N.gente], [110.2, N.jala], [111.5, C4, [[111.5, 34.87], [112.3, 35.55], [112.85, 36.3]]], [112.85, N.suben], [115.1, C4, [[115.1, 36.86], [117.55, 38.65]]],
    [117.55, N.suena], [118.95, N.cuenta], [122.05, N.vecinos], [123.2, N.cuentan], [124.9, N.prende], [126.1, N.sube10mil], [128.75, C4, [[128.75, 33.73], [129.6, 34.55]]],
    [129.6, N.cruce], [132.3, N.maquina], [133.5, N.caeMax], [134.25, C4, [[134.25, 4.23], [134.55, 4.52]]], [134.55, N.mareado], [135.1, N.maxSolo], [136.75, N.msgNico],
    [138.85, N.noEra], [140.05, N.regalo], [143.45, N.maxUno], [145.55, N.final],
  ];
  const TOMA = PLAN.map(([a, src, m, ad], i) => { if (typeof src === "function") return [a, (t) => src(t, t - a)]; let k = 0; src.forEach((s, j) => { if (Math.max(m[0][1], 0) >= s[0]) k = j; }); if (m.length > 1 && m[1][1] < m[0][1]) { k = 0; src.forEach((s, j) => { if (m[m.length - 1][1] >= s[0]) k = j; }); }
    return [a, (t) => { let o = m[m.length - 1][1] + (t - m[m.length - 1][0]); for (let j = 1; j < m.length; j++) if (t <= m[j][0]) { o = mix(m[j - 1][1], m[j][1], lin(m[j - 1][0], m[j][0], t)); break; } TT = o; src[k][1](o, o - src[k][0]); if (ad) { TT = t; ad(t, t - a); } }]; });

  // ---------- subtitulos de la serie: 1 o 2 palabras al centro, blanco con borde negro, clave en amarillo ----------
  const quita = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const CLAVE = new Set("elevador cae cayo 3 tres 2 1 uno nico 10000 5000 400 100 10 sigue peor fria parpadea rata seguidores escaleras oreja maximo alberca helipuerto oro binoculares rie nubes ratita gente piso manager caliente ventana verdad negra plano prohibido pasar abrio viejo boton apreto bajando sotano cientos apagado sin torre aqui foto salir cable cuarto caja tocar nombres solo robo todos palancas sube devolvia segunda celulares prendieron celular seguidor otro eran contaron prendio bajaba robados mensaje regalo siguio empezara harias sigues dejas".split(" "));
  const GR = []; { let i = 0; GUION.NF.forEach((n) => { let cur = []; for (let k = 0; k < n; k++, i++) { const w = GUION.W[i]; w.t = w.t.replace(/"/g, ""); cur.push(w); if (k === n - 1 || /[,.:?!…]$/.test(w.t) || cur.length === 2 || (cur.length === 1 && w.t.length >= 9)) { GR.push(cur); cur = []; } } }); }
  function subs(t) { let g = -1; GR.forEach((q, i) => { if (t >= q[0].s - 0.03) g = i; }); if (g < 0) return; const q = GR[g], fin = Math.min(q[q.length - 1].e + 0.4, GR[g + 1] ? GR[g + 1][0].s - 0.03 : 1e9); if (t > fin) return; const txt = q.map((w) => w.t).join(" "), sz = txt.length >= 15 ? 68 : 78, k = 0.82 + 0.18 * clamp(spring(q[0].s - 0.03, t, 24, 0.06), 0, 1.25);
    c.save(); c.translate(540, 1330); c.scale(k, k); c.font = "900 " + sz + "px " + FONT; c.textAlign = "left"; c.textBaseline = "middle"; const esp = c.measureText(" ").width, an = q.map((w) => c.measureText(w.t).width); let x = -(an.reduce((a, b) => a + b, 0) + esp * (q.length - 1)) / 2; c.lineJoin = "round"; const xs = an.map((a) => { const r = x; x += a + esp; return r; }); c.save(); c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 16; c.shadowOffsetY = 8; c.strokeStyle = "#1a1210"; c.lineWidth = 18; q.forEach((w, i) => c.strokeText(w.t, xs[i], 0)); c.restore(); q.forEach((w, i) => { c.fillStyle = (/^[AB]:$/.test(w.t) || CLAVE.has(quita(w.t))) ? "#ffd43b" : "#fff"; c.fillText(w.t, xs[i], 0); }); c.restore(); }

  function renderAt(t) {
    TT = t; window.__lastT = t;
    let k = 0; for (let i = 0; i < TOMA.length; i++) if (t >= TOMA[i][0]) k = i;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    seed = 99; c.save(); TOMA[k][1](t); c.restore(); const ojos = t >= 69.6 && t < 70.45;
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.08; c.drawImage(grain, 0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "soft-light"; c.fillStyle = LG(0, 0, 0, HT, ["rgba(255,200,120,0.45)", "rgba(255,170,90,0.25)", "rgba(120,60,140,0.25)"]); c.fillRect(0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "screen"; c.fillStyle = RG(300, 120, 30, 1100, ["rgba(255,225,170,0.16)", "rgba(255,225,170,0)"]); if (!ojos) c.fillRect(0, 0, WD, HT); c.restore();
    for (const [a, b, r, p] of DUST) { const x = ((a * WD + t * 18 * (0.5 + p)) % (WD + 40)) - 20, y = ((b * HT - t * 26 * (0.4 + p)) % HT + HT) % HT; c.globalAlpha = 0.18 + 0.22 * Math.abs(Math.sin(t * 1.3 + p * 9)); C(x, y, r, "#fff4dc", 0); }
    c.globalAlpha = 1; c.fillStyle = RG(540, 900, 560, 1300, ["rgba(30,12,4,0)", "rgba(30,12,4,0.42)"]); c.fillRect(0, 0, WD, HT);
    subs(t);
  }
  window.__renderAt = renderAt;
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
  renderAt(0);
})();
