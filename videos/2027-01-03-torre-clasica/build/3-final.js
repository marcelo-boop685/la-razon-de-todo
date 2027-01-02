  // ---------- subtitulos de la serie: 1 o 2 palabras al centro, blanco con borde negro, clave en amarillo ----------
  const quita = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const CLAVE = new Set("elevador cae piso 3 2 1 puertas oscuro cientos apagado nico torre sigue foto maximo 10000 abajo salio rata cable cuarto caja nombres robo seguidores palancas arriba prende celulares sotano jalas tu todos".split(" "));
  const GR = []; { let i = 0; GUION.NF.forEach((n) => { let cur = []; for (let k = 0; k < n; k++, i++) { const w = GUION.W[i]; cur.push(w); if (k === n - 1 || /[,.:?!…]$/.test(w.t) || cur.length === 2 || (cur.length === 1 && w.t.length >= 9)) { GR.push(cur); cur = []; } } }); }
  function subs(t) { let g = -1; GR.forEach((q, i) => { if (t >= q[0].s - 0.03) g = i; }); if (g < 0) return; const q = GR[g], fin = Math.min(q[q.length - 1].e + 0.55, GR[g + 1] ? GR[g + 1][0].s - 0.03 : 1e9); if (t > fin) return; const txt = q.map((w) => w.t).join(" "), sz = txt.length >= 15 ? 68 : 78, k = 0.82 + 0.18 * clamp(spring(q[0].s - 0.03, t, 24, 0.06), 0, 1.25);
    c.save(); c.translate(540, 1330); c.scale(k, k); c.font = "900 " + sz + "px " + FONT; c.textAlign = "left"; c.textBaseline = "middle"; const esp = c.measureText(" ").width, an = q.map((w) => c.measureText(w.t).width); let x = -(an.reduce((a, b) => a + b, 0) + esp * (q.length - 1)) / 2; c.lineJoin = "round"; const xs = an.map((a) => { const r = x; x += a + esp; return r; }); c.save(); c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 16; c.shadowOffsetY = 8; c.strokeStyle = "#1a1210"; c.lineWidth = 18; q.forEach((w, i) => c.strokeText(w.t, xs[i], 0)); c.restore(); q.forEach((w, i) => { c.fillStyle = (/^[AB]:$/.test(w.t) || CLAVE.has(quita(w.t))) ? "#ffd43b" : "#fff"; c.fillText(w.t, xs[i], 0); }); c.restore(); }

  function renderAt(real) {
    const t = aMontaje(real); TT = t; window.__lastT = real;
    let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    seed = 99; c.save(); SH[k][1](t, t - SH[k][0]); c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.08; c.drawImage(grain, 0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "soft-light"; c.fillStyle = LG(0, 0, 0, HT, ["rgba(255,200,120,0.45)", "rgba(255,170,90,0.25)", "rgba(120,60,140,0.25)"]); c.fillRect(0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "screen"; c.fillStyle = RG(300, 120, 30, 1100, ["rgba(255,225,170,0.16)", "rgba(255,225,170,0)"]); if (!(t > 5.78 && t < 6.8)) c.fillRect(0, 0, WD, HT); c.restore();
    for (const [a, b, r, p] of DUST) { const x = ((a * WD + t * 18 * (0.5 + p)) % (WD + 40)) - 20, y = ((b * HT - t * 26 * (0.4 + p)) % HT + HT) % HT; c.globalAlpha = 0.18 + 0.22 * Math.abs(Math.sin(t * 1.3 + p * 9)); C(x, y, r, "#fff4dc", 0); }
    c.globalAlpha = 1; c.fillStyle = RG(540, 900, 560, 1300, ["rgba(30,12,4,0)", "rgba(30,12,4,0.42)"]); c.fillRect(0, 0, WD, HT);
    subs(real);
  }
  window.__renderAt = renderAt;
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
  renderAt(0);
})();
