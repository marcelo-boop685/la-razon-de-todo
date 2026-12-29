"""Arma 'Di el COLOR, no la palabra' (Stroop): s1 (canvas), index.html con voz + efectos."""
import json, pathlib, re, unicodedata, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
PB = json.loads((ROOT / "build" / "prueba.json").read_text())
TOTAL = PB["total"]
(ROOT / "build" / "total.json").write_text(json.dumps(TOTAL)); (ROOT / "build" / "loop0.json").write_text(json.dumps(TOTAL - 0.22))
def clean(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
KEYS = [("te","te",0),("normal","normal",0),("tu","tu",0),("lee","lee",0),("aunque","aunque",0),("para","para",0),("frenar","frenar",0),("lectura","lectura",0),("cuesta","cuesta",0),
 ("lo","lo",1),("psicologo","psicologo",0),("1935","1935",0),("hoy","hoy",0),("medir","medir",0),("concentrado","concentrado",0),("cuantas","cuantas",0),("comenta","comenta",0),
 ("numero","numero",0),("pasaselo","pasaselo",0),("voz","voz",0),("otra","otra",0),("mas","mas",0)]
W = {}
for name, word, nth in KEYS:
    hit = [x for x in WORDS if clean(x["text"]) == word]
    if len(hit) > nth: W[name] = round(hit[nth]["start"], 3)
    else: print("¡sin palabra!", name)
w = lambda k: W[k]
js = ((ROOT / "build" / "base.js").read_text() + "\n" + (ROOT / "build" / "stroop.js").read_text()).replace("__TIMES__", json.dumps({"total": TOTAL, "w": W, "p0": PB["p0"], "pend": PB["pend"], "tb": PB["tb"], "prueba": PB["prueba"], "words": [{"who": x["who"], "start": x["start"], "end": x["end"]} for x in WORDS]}, ensure_ascii=False))
(ROOT / "build" / "dibujo.js").write_text(js)
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚ ¿? ¡! 0123 ✓→</div>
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
LEN = {p.stem: round(float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(p)],capture_output=True,text=True).stdout), 2) for p in (ROOT/"assets"/"sfx").glob("*.wav")}
EV = []
def ev(t, nombre, *capas): EV.append((round(t, 3), nombre, list(capas)))
POP = [("pop1", 0.55, 0), ("v_pop", 0.3, 0.01), ("tic", 0.25, 0)]
P0, PEND, TB = PB["p0"], PB["pend"], PB["tb"]
ev(0.0, "arranque: ROJO en azul", ("v_subdrop", 0.35, 0), *POP)
ev(P0 - 0.25, "¡RÁPIDO!", ("v_riser", 0.3, 0))
for j, p in enumerate(PB["prueba"][1:], 1):
    ev(p["start"], f"palabra {j}", ("pop1" if j % 2 else "pop2", 0.55, 0), ("tic", 0.5, 0), ("v_whsoft", 0.2, 0))
ev(P0, "reloj", ("reloj", 0.4, 0)); ev(P0 + 3.9, "reloj 2", ("reloj", 0.45, 0))
ev(P0, "latido", ("latido", 0.55, 0)); ev(P0 + 3.6, "latido 2", ("latido2", 0.6, 0))
ev(PEND, "¡ALTO!", ("impacto", 0.5, 0), ("v_sello", 0.45, 0), ("error", 0.3, 0.05))
ev(TB + 0.1, "¿TE TRABASTE?", *POP)
for j in range(1, 8): ev(TB + 0.15 + j * 0.09, f"respuesta {j}", ("pop1" if j % 2 else "pop2", 0.35, 0))
ev(w("normal") - 0.1, "ES NORMAL", ("correcto", 0.45, 0), ("v_pop", 0.3, 0))
ev(w("tu") - 0.14, "corte al cerebro", ("whoosh1", 0.35, 0), ("v_burbujas", 0.2, 0.1))
ev(w("lee") - 0.1, "LEER = AUTOMÁTICO", *POP)
ev(w("frenar") - 0.05, "freno", ("error2", 0.4, 0), ("v_golpe", 0.35, 0), ("v_metal", 0.2, 0.02))
ev(w("cuesta") - 0.1, "¡UF!", ("v_pop", 0.4, 0), ("tic", 0.3, 0))
ev(w("lo") - 0.14, "corte al artículo", ("whoosh2", 0.35, 0), ("v_whsand", 0.2, 0.03))
ev(w("psicologo") - 0.1, "UN PSICÓLOGO", *POP)
ev(w("1935") - 0.05, "1935", ("v_sello", 0.55, 0), ("impacto", 0.35, 0))
ev(w("hoy") - 0.14, "corte al medidor", ("whoosh1", 0.3, 0))
ev(w("medir") - 0.1, "sube la aguja", ("riser", 0.35, 0), *POP)
ev(w("concentrado") + 0.5, "CONCENTRADO", ("correcto", 0.4, 0), ("v_brillo", 0.3, 0))
ev(w("cuantas") - 0.14, "ruleta", ("contador", 0.45, 0), *POP)
ev(w("comenta") - 0.05, "COMENTA TU NÚMERO", ("v_pin", 0.45, 0), ("pop2", 0.6, 0), ("click", 0.3, 0))
ev(w("pasaselo") - 0.14, "pásaselo", ("swipe", 0.45, 0), ("whoosh2", 0.3, 0.05))
ev(w("voz") - 0.2, "EN VOZ ALTA", *POP)
ev(w("otra") - 0.1, "¿OTRA VEZ?", ("riser2", 0.4, 0), *POP)
k = 0; t = w("mas") + 0.1
while t < TOTAL - 0.3: ev(t, f"flash {k}", ("tic", 0.4, 0), ("pop1" if k % 2 else "pop2", 0.3, 0)); t += 0.22; k += 1
ev(TOTAL - 0.22, "loop", ("v_subdrop", 0.25, 0))
FX = sorted((t + dt, s, v) for t, _, capas in EV for s, v, dt in capas if 0 <= t + dt < TOTAL - 0.05)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    d = min(LEN[s], TOTAL - t); ln = 6
    if s in ("reloj", "latido", "latido2"): d = min(d, PEND + 0.05 - t)
    while lanes.get(ln, -1) > t: ln += 1
    lanes[ln] = t + d
    lines.append(f'      <audio id="fx{n:03d}" src="assets/sfx/{s}.wav" data-start="{t:.3f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')
idx = f"""<!doctype html>
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>* {{ margin: 0; padding: 0; box-sizing: border-box; }} html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }}</style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-fps="60" data-width="1080" data-height="1920">
      <div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="subs" data-composition-id="subs" data-composition-src="compositions/subs.html" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>
      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="{TOTAL:.2f}" data-track-index="3" data-volume="1"></audio>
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
