
  // ================= SUBTÍTULOS (iguales a los de Juliane y la cuerda) =================
  const FR0 = []; { let i = 0; for (const n of GUION.NF) { FR0.push(GUION.W.slice(i, i + n)); i += n; } }
  function subs(t) { for (let i = 0; i < FR0.length; i++) { const g = FR0[i], a = g[0].s - 0.03, end = Math.min(g[g.length - 1].e + 0.55, i + 1 < FR0.length ? FR0[i + 1][0].s - 0.04 : 99); if (t < a || t > end) continue; c.font = "700 62px Montserrat"; const sp = 18, ws = g.map((x) => c.measureText(x.t).width), tot = ws.reduce((p, q) => p + q, 0) + sp * (g.length - 1); let x = 540 - tot / 2; c.textBaseline = "middle"; c.textAlign = "left"; let n = 0; g.forEach((z, j) => { if (t >= z.s - 0.03) n = j; }); g.forEach((z, j) => { const tj = z.s - 0.03, al = lin(tj - 0.02, tj + 0.1, t); if (al > 0) { c.globalAlpha = al; c.shadowColor = "rgba(0,0,10,0.9)"; c.shadowBlur = 22; c.shadowOffsetY = 3; c.fillStyle = j === n ? "#ffffff" : "rgba(214,222,242,0.82)"; c.fillText(z.t, x, 395 + (1 - al) * 10); c.fillText(z.t, x, 395 + (1 - al) * 10); } x += ws[j] + sp; }); c.globalAlpha = 1; c.shadowBlur = 0; c.shadowOffsetY = 0; c.shadowColor = "transparent"; } }
  // [segundo, escena, oscuridad extra]
  const PL2 = [[0, elev, 0], [4.6, negro, 0], [5.0, puertas, 0], [7.5, gente, 0], [11.2, nicoS, 0], [13.2, torre, 0], [16.7, foto, 0], [18.35, pent, 0], [20.25, foto2, 0], [22.8, rataS, 0], [24.65, cableS, 0], [26.95, cuarto, 0], [28.7, caja, 0], [31.95, robo, 0], [35.8, palancas, 0], [37.3, arriba, 0], [39.4, prende, 0], [41.85, soloS, 0], [44, ab, 0]];
  function aMontaje(t) { const V = TIEMPO.V; for (let i = 1; i < V.length; i++) if (t <= V[i][0]) return mix(V[i - 1][1], V[i][1], lin(V[i - 1][0], V[i][0], t)); return V[V.length - 1][1]; }
  function escena(t) { let q = PL2[0]; for (const x of PL2) if (t >= x[0]) q = x; c.save(); q[1](t - q[0]); c.restore(); }
  function renderAt(t) { window.__lastT = t; c = c0; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.shadowBlur = 0; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); const m = aMontaje(t); escena(m);
    if (m < 4.6 || m > 5) { const fr = Math.round(t * 30); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.1; c.drawImage(grain, -((fr * 97) % 200), -((fr * 53) % 300), W * 1.3, H * 1.3); c.restore(); }
    subs(t); }
  window.__renderAt = renderAt; window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0)); renderAt(0);
})();
