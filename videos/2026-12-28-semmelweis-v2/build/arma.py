"""Semmelweis v2: arma index.html + compositions/s1.html (canvas) + efectos de sonido (sin música)."""
import json, pathlib, re, unicodedata, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parent
def norm(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
W = json.loads((ROOT / "assets" / "words.json").read_text())
WN = [[norm(w["text"]), w["start"]] for w in W]
RAW = [[w["text"], w["start"], w["end"]] for w in W]
TOTAL = round(W[-1]["end"] + 1.4, 2)
def at(p, after=0):
    for k, s in WN:
        if s >= after - 0.01 and k.startswith(p): return s
    raise SystemExit("sin palabra " + p)
KEYW = ["1846", "hospital", "bebe", "viena", "parteras", "doctores", "diez", "suplicaban", "semmelweis", "bisturi", "cadaver", "fiebre", "cadaveres", "cloro", "cien", "ofenden", "matamos", "manicomio", "infectada", "germenes", "lavan"]
KEYS = [i for i, (k, s) in enumerate(WN) if k in KEYW] + [i for i, (k, s) in enumerate(WN) if k == "manos" and s > 30 and s < 32]
js = "".join((HERE / f).read_text() for f in ["lib.js", "objetos.js", "escenas.js"])
js = js.replace("__TIMES__", json.dumps({"w": WN, "raw": RAW, "total": TOTAL}, ensure_ascii=False)).replace("__KEYS__", json.dumps(KEYS))
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-size:20px"><span style="font-family:Poppins;font-weight:500">Poppins áé</span><span style="font-family:Poppins;font-weight:700">Poppins áé ✓✕</span><span style="font-family:'JetBrains Mono';font-weight:700">0123</span></div>
  </div>
  <script>
{js}
    window.__timelines = window.__timelines || {{}};
    const tl = gsap.timeline({{ paused: true }}); tl.set({{}}, {{}}, {TOTAL}); window.__timelines["s1"] = tl;
  </script>
</template>
""")
# efectos: (momento, archivo, volumen)
FX = json.loads((HERE / "fx.json").read_text()) if (HERE / "fx.json").exists() else []
def resolve(t):
    if isinstance(t, (int, float)): return float(t)
    m = re.match(r"([a-z0-9]+)(?:@([0-9.]+))?([+-][0-9.]+)?$", t); w, af, off = m.group(1), float(m.group(2) or 0), float(m.group(3) or 0)
    return at(w, af) + off
SFX = ROOT / "assets" / "sfx"
LEN = {p.stem: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout) for p in SFX.glob("*.wav")}
lanes, lines = {}, []
for n, (t, s, v) in enumerate(sorted(((resolve(a), b, c) for a, b, c in FX), key=lambda x: x[0])):
    if s not in LEN: print("falta", s); continue
    t = max(0, t); ln = 5
    while lanes.get(ln, -1) > t: ln += 1
    d = round(min(LEN[s], TOTAL - t), 2); lanes[ln] = t + d
    lines.append(f'      <audio id="fx{n:02d}" src="assets/sfx/{s}.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')
(ROOT / "index.html").write_text(f"""<!doctype html>
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>* {{ margin: 0; padding: 0; box-sizing: border-box; }} html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }}</style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
      <div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="{W[-1]['end'] + 0.3:.2f}" data-track-index="4" data-volume="1"></audio>
{chr(10).join(lines)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      const tl = gsap.timeline({{ paused: true }}); tl.set({{}}, {{}}, {TOTAL}); window.__timelines["main"] = tl;
    </script>
  </body>
</html>
""")
print("ok TOTAL", TOTAL, len(lines), "efectos", len(KEYS), "claves")
