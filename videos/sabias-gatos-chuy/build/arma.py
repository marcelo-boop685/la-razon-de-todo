"""Arma '¿Los gatos caen de pie?' (Don Chuy, Lalo y el Michi): s1 (dibujo en canvas), subs, index.html con voz + efectos."""
import json, pathlib, re, unicodedata, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
TOTAL = round(WORDS[-1]["end"] + 0.9, 1)
(ROOT / "build" / "total.json").write_text(json.dumps(TOTAL))


def clean(x):
    x = unicodedata.normalize("NFD", x.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))


# (nombre, quién, palabra, cuál de ellas)
KEYS = [("cae", "chuy", "cae", 0), ("parado", "chuy", "parado", 0), ("pura", "lalo", "pura", 0), ("suerte", "chuy", "suerte", 0), ("rompen", "chuy", "rompen", 0),
        ("trae", "chuy", "trae", 0), ("giroscopio", "chuy", "giroscopio", 0), ("oido", "chuy", "oido", 0), ("aunque", "chuy", "aunque", 0), ("cabeza", "chuy", "cabeza", 0),
        ("piso", "chuy", "piso", 0), ("primero", "chuy", "primero", 0), ("torso", "chuy", "torso", 0), ("cadera", "chuy", "cadera", 0), ("sin", "chuy", "sin", 0),
        ("nada", "chuy", "nada", 0), ("ysin", "lalo", "y", 0), ("igual", "chuy", "igual", 0), ("cola", "chuy", "cola", 0), ("acomoda", "chuy", "acomoda", 0),
        ("pero", "chuy", "pero", 0), ("ileso", "chuy", "ileso", 0), ("nueva", "chuy", "nueva", 0), ("ciento", "chuy", "ciento", 0), ("gatos", "chuy", "gatos", 0),
        ("edificios", "chuy", "edificios", 0), ("casi", "chuy", "casi", 0), ("vivieron", "chuy", "vivieron", 0), ("mayoria", "chuy", "mayoria", 0), ("golpeada", "chuy", "golpeada", 0),
        ("chale", "lalo", "chale", 0), ("puesto", "lalo", "puesto", 0), ("ponle", "chuy", "ponle", 0), ("malla", "chuy", "malla", 0), ("tacos", "chuy", "tacos", 0),
        ("michi", "chuy", "michi", 0), ("siguiente", "chuy", "siguiente", 0), ("animal", "chuy", "animal", 0), ("comenta", "chuy", "comenta", 0), ("a", "chuy", "a", 0),
        ("perro", "chuy", "perro", 0), ("b", "chuy", "b", 0), ("tiburon", "chuy", "tiburon", 0)]
W = {}
for name, who, word, nth in KEYS:
    hit = [x for x in WORDS if x["who"] == who and clean(x["text"]) == word]
    if len(hit) > nth: W[name] = round(hit[nth]["start"], 3)
    else: print("¡sin palabra!", name)
w = lambda k: W[k]

js = (ROOT / "build" / "dibujo.js").read_text().replace("__TIMES__", json.dumps({"total": TOTAL, "w": W, "words": [{"who": x["who"], "start": x["start"], "end": x["end"]} for x in WORDS]}))
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚ ¿? 0123</div>
  </div>
  <script>
{js}
    window.__timelines = window.__timelines || {{}};
    const tl = gsap.timeline({{ paused: true }});
    tl.set({{}}, {{}}, {TOTAL});
    window.__timelines["s1"] = tl;
  </script>
</template>
""")

# ---------- audio: sin música, ambiente de calle muy bajo + foley seco ----------
LEN = {p.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2)
       for p in (ROOT / "assets" / "sfx").glob("*.wav")}
FZ0 = 1.35
CORTES = [w("pura") - 0.15, w("trae") - 0.15, w("primero") - 0.15, w("ysin") - 0.1, w("pero") - 0.15, w("chale") - 0.15, w("ponle") - 0.1, w("siguiente") - 0.1]
WH = ["v_whsoft", "whoosh1", "v_whsand", "whoosh2"]
FX = [(c - 0.06, WH[i % 4], 0.35) for i, c in enumerate(CORTES)]
land1 = w("cae") + (0.35 + (2 * (1095 - 560) / 580) ** 0.5 - FZ0) / 0.62
FX += [(0.0, "chisporroteo", 0.25), (0.15, "lamina", 0.55), (0.42, "lamina2", 0.3), (0.5, "miau", 0.35),
       (FZ0, "v_sello", 0.6), (FZ0, "congela", 0.3), (w("cae") + 0.02, "v_whblade", 0.45), (land1 - 0.02, "aterriza", 0.7), (land1, "boing", 0.25),
       (w("pura") + 0.05, "v_pop", 0.35), (w("pura") + 0.2, "cuchillo", 0.35), (w("suerte") + 0.05, "v_pin", 0.35), (w("rompen") - 0.05, "v_pop", 0.35),
       (w("giroscopio") - 0.1, "pop1", 0.6), (w("giroscopio") - 0.1, "v_brillo", 0.35), (w("oido") - 0.15, "v_pop", 0.35), (w("cabeza") - 0.15, "v_whsoft", 0.3), (w("piso") - 0.5, "tic", 0.6),
       (w("torso") - 0.3, "whoosh1", 0.4), (w("cadera") - 0.3, "whoosh2", 0.4), (w("nada") - 0.15, "aterriza", 0.7), (w("primero"), "v_pop", 0.3),
       (w("ysin") - 0.1, "swipe", 0.55), (w("igual"), "whoosh1", 0.35), (w("igual") + 0.75, "aterriza", 0.6), (w("cola") - 0.1, "v_pop", 0.35),
       (w("pero") - 0.1, "v_subdrop", 0.35), (w("ileso") - 0.1, "aterriza", 0.5), (w("nueva") - 0.1, "v_boomtail", 0.35),
       (w("ciento") - 0.2, "contador", 0.45), (w("gatos") + 0.1, "click", 0.7), (w("casi") - 0.15, "v_brillo", 0.35), (w("mayoria") - 0.05, "v_sello", 0.4),
       (w("chale") - 0.1, "chisporroteo", 0.25), (w("puesto") - 0.1, "v_pop", 0.3),
       (w("malla") - 0.2, "lamina2", 0.45), (w("malla") + 0.1, "comal", 0.4), (w("malla") + 0.25, "v_pop", 0.3), (w("tacos"), "ronroneo", 0.18),
       (w("siguiente") - 0.05, "v_pop", 0.35), (w("comenta") - 0.2, "miau1", 0.3), (w("a") - 0.05, "pop1", 0.8), (w("a") - 0.03, "v_pop", 0.4),
       (w("b") - 0.05, "pop2", 0.8), (w("b") - 0.03, "v_pop", 0.4)]
FX = sorted(f for f in FX if 0 <= f[0] < TOTAL - 0.1)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    d = LEN[s]; ln = 6
    while lanes.get(ln, -1) > t: ln += 1
    lanes[ln] = t + d
    if s == "ronroneo": d = min(d, TOTAL - t - 0.1, 4.0)
    d = min(d, TOTAL - t)
    lines.append(f'      <audio id="fx{n:02d}" src="assets/sfx/{s}.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')

idx = f"""<!doctype html>
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
      <div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="subs" data-composition-id="subs" data-composition-src="compositions/subs.html" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>

      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="{min(TOTAL, 41.47):.2f}" data-track-index="3" data-volume="1"></audio>
      <audio id="ambiente" src="assets/sfx/ambiente.wav" data-start="0" data-duration="{TOTAL}" data-track-index="4" data-volume="0.5"></audio>
{chr(10).join(lines)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      const tl = gsap.timeline({{ paused: true }});
      tl.set({{}}, {{}}, {TOTAL});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
(ROOT / "index.html").write_text(idx)
print("ok TOTAL", TOTAL, len(FX), "efectos, carriles hasta", max(lanes), "| claves", len(W))
