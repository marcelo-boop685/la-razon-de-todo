"""Arma 'Por qué olvidas a qué ibas al cruzar una puerta': s1 (canvas), index.html con voz, room tone y efectos secos."""
import json, pathlib, re, unicodedata, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
TOTAL = round(WORDS[-1]["end"] + 0.06, 3)  # se corta al final de "puerta…": empalma con el cuadro 0
(ROOT / "build" / "total.json").write_text(json.dumps(TOTAL)); (ROOT / "build" / "loop0.json").write_text(json.dumps(TOTAL))
def clean(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
KEYS = [("olvidaste","olvidaste",0),("no","no",0),("cabeza","cabeza",0),("tu","tu",0),("cerrar","cerrar",0),("pestana","pestana",0),("cada","cada",0),("puerta","puerta",0),
 ("corte","corte",0),("escena","escena",0),("capitulo","capitulo",0),("ymanda","manda",0),("archivo","archivo",0),("enfocarse","enfocarse",0),("nuevo","nuevo",0),
 ("por","por",0),("parado","parado",0),("nada","nada",0),("yno","y",2),("regresar","regresar",0),("arregla","arregla",0),("en","en",1),("experimento","experimento",0),
 ("volver","volver",0),("devolvio","devolvio",0),("recuerdo","recuerdo",0),("lo","lo",2),("recordar","recordar",0),("haciendo","haciendo",0),("justo","justo",0),("cruzar","cruzar",0),
 ("asi","asi",0),("proxima","proxima",0),("cruces","cruces",0)]
W = {}
for name, word, nth in KEYS:
    hit = [x for x in WORDS if clean(x["text"]) == word]
    if len(hit) > nth: W[name] = round(hit[nth]["start"], 3)
    else: print("¡sin palabra!", name)
print({k: W[k] for k in ("yno", "en", "lo", "ymanda")})
w = lambda k: W[k]
js = ((ROOT / "build" / "base.js").read_text() + "\n" + (ROOT / "build" / "puerta.js").read_text()).replace("__TIMES__", json.dumps({"total": TOTAL, "w": W, "words": [{"who": x["who"], "start": x["start"], "end": x["end"]} for x in WORDS]}, ensure_ascii=False))
(ROOT / "build" / "dibujo.js").write_text(js)
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚÑ ¿? ¡! 0123 ✓✕…%</div>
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
POP = [("pop1", 0.5, 0), ("tic", 0.25, 0)]
# cuadro 0: el whoosh ya va (su cola) + pasos
ev(0.0, "whoosh de entrada (cola)", ("wh_cola_b", 0.55, 0))
for k, tt in enumerate((-0.5, -0.25, 0.0, 0.17)):
    if tt >= 0: ev(tt + 0.02, f"paso {k}", ("paso", 0.18, 0))
ev(0.30, "cruza el umbral: flash", ("glitch", 0.55, 0), ("v_whblade", 0.3, 0))
ev(0.34, "se cierra la pestaña", ("pestana", 0.6, 0), ("pop2", 0.35, 0.03))
ev(0.38, "RAM se desploma", ("v_subdrop", 0.35, 0), ("glitch2", 0.35, 0.05))
ev(0.42, "?", ("v_pop", 0.4, 0))
ev(1.62, "corte: parado", ("swipe", 0.35, 0))
ev(w("olvidaste") - 0.1, "burbuja vacía", *POP)
ev(w("no") - 0.12, "push-in", ("whoosh2", 0.3, 0))
ev(w("cabeza") - 0.3, "cabeza sube", ("v_whsoft", 0.35, 0))
ev(w("cabeza"), "cabeza regresa", ("v_golpe", 0.3, 0), ("tic", 0.35, 0))
ev(w("cabeza") + 0.1, "ES NORMAL", ("correcto", 0.4, 0), ("v_pop", 0.3, 0))
ev(w("tu") - 0.12, "corte al navegador", ("whoosh1", 0.3, 0), ("glitch", 0.25, 0.02))
ev(w("cerrar") - 0.05, "x en rojo", ("click", 0.45, 0))
ev(w("pestana"), "pestaña cerrada", ("pestana2", 0.55, 0), ("pop2", 0.3, 0.02))
ev(w("cada") - 0.12, "corte al pasillo", ("v_whcine", 0.3, 0))
ev(w("puerta"), "cruza hacia cámara", ("v_whblade", 0.4, 0), ("glitch", 0.35, 0), ("impacto", 0.2, 0.02))
ev(w("corte") - 0.1, "marco gira", ("swipe", 0.35, 0), ("v_whsoft", 0.25, 0.05))
ev(w("escena") - 0.02, "clack de claqueta", ("v_sello", 0.55, 0), ("click", 0.5, 0), ("v_metal", 0.15, 0))
ev(w("capitulo") - 0.35, "tarjeta capítulo", *POP)
ev(w("capitulo") - 0.1, "página pasa", ("swipe", 0.3, 0))
ev(w("ymanda") - 0.08, "pestaña vuela", ("v_whsoft", 0.35, 0))
ev(w("archivo") + 0.05, "carpeta cierra", ("v_golpe", 0.4, 0), ("v_sello", 0.3, 0.02))
ev(w("enfocarse") - 0.15, "whip-pan", ("v_whblade", 0.45, 0), ("whoosh2", 0.25, 0.05))
ev(w("nuevo") - 0.2, "CUARTO NUEVO", *POP)
ev(w("por") - 0.1, "corte: parado", ("swipe", 0.3, 0))
ev(w("parado") + 0.1, "burbuja", ("pop2", 0.35, 0))
ev(w("nada"), "…", ("tic", 0.35, 0))
ev(w("yno") - 0.1, "rebobina", ("rebobina_c", 0.4, 0), ("glitch2", 0.3, 0))
ev(w("arregla") - 0.05, "REGRESAR ✕", ("error2", 0.4, 0), ("v_sello", 0.35, 0))
ev(w("en") - 0.1, "diagrama", ("whoosh1", 0.3, 0))
for i in range(3): ev(w("en") + i * 0.12, f"cuarto {i}", ("pop1" if i % 2 else "pop2", 0.35, 0))
ev(w("experimento") - 0.1, "ESTUDIO 2011", ("v_pin", 0.4, 0), ("tic", 0.3, 0))
ev(w("volver") - 0.3, "camina", ("v_whsoft", 0.25, 0))
ev(w("devolvio"), "✕", ("error2", 0.35, 0), ("v_golpe", 0.3, 0))
ev(w("lo") - 0.1, "corte: película", ("swipe", 0.35, 0), ("rebobina_c", 0.3, 0.05))
ev(w("recordar") - 0.1, "letrero", *POP)
ev(w("justo"), "frena la cinta", ("click", 0.4, 0))
ev(w("cruzar"), "foco: ding", ("ding", 0.5, 0), ("v_brillo", 0.3, 0.02))
ev(w("asi") - 0.1, "regreso al pasillo", ("whoosh2", 0.3, 0))
ev(TOTAL - 1.75, "aparece la pestaña", ("pop1", 0.4, 0))
ev(TOTAL - 0.95, "gira hacia la puerta", ("v_whsoft", 0.35, 0), ("tic", 0.3, 0))
for k, tt in enumerate((-0.62, -0.44, -0.26, -0.1)):
    ev(TOTAL + tt, f"paso final {k}", ("paso", 0.18, 0))
ev(TOTAL - 0.14, "whoosh de salida (inicio)", ("wh_cola_a", 0.55, 0))
FX = sorted((t + dt, s, v) for t, _, capas in EV for s, v, dt in capas if 0 <= t + dt < TOTAL - 0.01)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    d = min(LEN[s], TOTAL - t); ln = 6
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
      <audio id="tono" src="assets/sfx/tono.wav" data-start="0" data-duration="{TOTAL:.2f}" data-track-index="4" data-volume="0.5"></audio>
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
