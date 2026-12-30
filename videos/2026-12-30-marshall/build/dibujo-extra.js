  // ================== ayudas compartidas (30-dic) ==================
  const blur = (px) => { c.filter = px ? "blur(" + px + "px)" : "none"; };
  const RED = "#e8383d", GRN = "#7fd14a", OK = "#3ddc84";
  const bg = (cols) => { c.fillStyle = LG(0, 0, 0, 1920, cols); c.fillRect(-4000, -4000, 9000, 9000); };
  const tag = (s, t0, t, bgc, fg, sz, rot, y) => { if (t < t0) return; screen(); tagBox(s, 540, y || 330, sz || 84, bgc || GOLD, fg || INK, { k: pop(t0, t), rot: rot == null ? -0.03 : rot }); };
  function head(x, y, R, o) { const lw = Math.max(3, R * 0.075); C(x, y, R, SKIN, lw);
    c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); c.fillStyle = "rgba(105,105,130,0.20)"; c.beginPath(); c.arc(x, y, R * 1.05, 0, TAU); c.arc(x - 0.22 * R, y - 0.2 * R, R * 0.98, 0, TAU, true); c.fill(); if (o.tint) { c.fillStyle = o.tint; c.fillRect(x - R, y - R, 2 * R, 2 * R); } c.restore(); C(x, y, R, null, lw);
    face(o, x, y, R, lw); hairs(o.hair, x, y, R, lw, o);
    if (o.brow == null && !["closed", "happy", "squint", "spiral"].includes(o.eyes)) for (const sd of [-1, 1]) { const bx = x + sd * 0.34 * R, by = y - 0.41 * R - (o.eyes === "wide" ? 0.07 * R : 0); c.beginPath(); c.moveTo(bx - 0.15 * R, by + 0.03 * R); c.quadraticCurveTo(bx, by - 0.06 * R, bx + 0.15 * R, by + 0.03 * R); stroke(lw * 1.1); } }
  function bust(x, y, R, o) { // hombros + cabeza grande (primer plano)
    const lw = Math.max(3, R * 0.075); c.beginPath(); c.moveTo(x - 1.55 * R, y + 9 * R); c.lineTo(x - 1.55 * R, y + 3.4 * R); c.bezierCurveTo(x - 1.5 * R, y + 1.2 * R, x - 0.9 * R, y + 0.8 * R, x, y + 0.8 * R); c.bezierCurveTo(x + 0.9 * R, y + 0.8 * R, x + 1.5 * R, y + 1.2 * R, x + 1.55 * R, y + 3.4 * R); c.lineTo(x + 1.55 * R, y + 9 * R); c.closePath(); fs(o.body || "#f2a516", lw);
    if (o.coat) { PL([x - 0.42 * R, y + 0.88 * R, x, y + 2.1 * R, x + 0.42 * R, y + 0.88 * R], "#bcd7f2", lw * 0.7); PL([x - 0.09 * R, y + 1.05 * R, x + 0.09 * R, y + 1.05 * R, x + 0.13 * R, y + 1.8 * R, x, y + 2.05 * R, x - 0.13 * R, y + 1.8 * R], o.tie || "#c0304a", lw * 0.6); PL([x - 0.5 * R, y + 0.86 * R, x - 0.75 * R, y + 1.5 * R, x, y + 2.3 * R], null, lw * 0.8, true); PL([x + 0.5 * R, y + 0.86 * R, x + 0.75 * R, y + 1.5 * R, x, y + 2.3 * R], null, lw * 0.8, true); }
    head(x, y, R, o); }
  function spot(k, cx, cy) { screen(); c.fillStyle = RG(cx || 540, cy || 820, 260, 900, ["rgba(0,0,0,0)", "rgba(5,5,15," + 0.86 * k + ")"]); c.fillRect(0, 0, WD, HT); }
  function flash(t0, t, d, col) { const k = 1 - lin(t0, t0 + (d || 0.25), t); if (t >= t0 && k > 0) { screen(); c.fillStyle = (col || "rgba(255,255,255,") + 0.8 * k + ")"; c.fillRect(0, 0, WD, HT); } }
  function qmarks(x, y, t, n) { for (let i = 0; i < (n || 3); i++) { const k = (t * 0.8 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(k * PI); TX("?", x + (i - 1) * 130, y - k * 130, 140, "#fff", { st: 16 }); c.restore(); } }
  function fist(x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); RR(-r, -r * 0.8, r * 2, r * 1.6, r * 0.6, SKIN, r * 0.12); for (let i = 0; i < 3; i++) LN(-r * 0.9, -r * 0.35 + i * r * 0.4, -r * 0.1, -r * 0.35 + i * r * 0.4, r * 0.09); c.restore(); }
  function burst(x, y, r0, r1, n, col, lw, ph) { for (let i = 0; i < n; i++) { const a = i / n * TAU + (ph || 0); LN(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, lw || 12, col || "#fff"); } }
  function rays(x, y, cols, t) { for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * 0.12, b = a + TAU / 36; PL([x, y, x + Math.cos(a) * 2400, y + Math.sin(a) * 2400, x + Math.cos(b) * 2400, y + Math.sin(b) * 2400], cols, 0); } }
  function confetti(t, n) { for (let i = 0; i < (n || 46); i++) { const x = (i * 197) % 1080, y = ((i * 331 + t * (260 + (i % 5) * 60)) % 2100) - 90; c.save(); c.translate(x + Math.sin(t * 3 + i) * 24, y); c.rotate(t * 4 + i); RT(-11, -7, 22, 14, ["#ff5a6a", "#ffd23f", "#3ddc84", "#5aa0e8", "#b98af0"][i % 5], 0); c.restore(); } }
