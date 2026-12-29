"""Arma '¿La Luna fue falsa?' (Lalo y Don Chuy): s1 (canvas), index.html con voz + efectos de suspenso."""
import json, pathlib, re, unicodedata, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
TOTAL = json.loads((ROOT / "build" / "lineas.json").read_text())["total"]
(ROOT / "build" / "total.json").write_text(json.dumps(TOTAL)); (ROOT / "build" / "loop0.json").write_text(json.dumps(TOTAL))
def clean(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
KEYS = [("mueve","lalo","mueve",0),("luna","lalo","luna",0),("aire","lalo","aire",0),("yq","chuy","y",0),("que","lalo","que",0),("estudio","lalo","estudio",0),
 ("aver","chuy","a",0),("a","chuy","a",1),("falso","chuy","falso",0),("b","chuy","b",0),("real","chuy","real",0),("comenta","chuy","comenta",0),
 ("yfotos","lalo","y",1),("fotos","lalo","fotos",0),("estrella","lalo","estrella",0),("porque","chuy","porque",0),("solazo","chuy","solazo",0),("camara","chuy","camara",0),
 ("luz","chuy","luz",0),("fuerte","chuy","fuerte",0),("estrellas","chuy","estrellas",0),("salir","chuy","salir",0),("tomale","chuy","tomale",0),("foto","chuy","foto",0),
 ("foco","chuy","foco",0),("ves","chuy","ves",0),("no","lalo","no",2),("yla","chuy","y",2),("palo","chuy","palo",0),("colgara","chuy","colgara",0),("movieron","chuy","movieron",0),
 ("clavarla","chuy","clavarla",0),("sin","chuy","sin",0),("frena","chuy","frena",0),("aja","lalo","aja",0),("inventaron","lalo","inventaron",0),("entonces","chuy","entonces",0),
 ("esto","chuy","esto",0),("en","chuy","en",0),("2021","chuy","2021",0),("nave","chuy","nave",0),("india","chuy","india",0),("fotografio","chuy","fotografio",0),
 ("ahi","chuy","ahi",0),("base","chuy","base",0),("apolo","chuy","apolo",0),("justo","chuy","justo",0),("dejaron","chuy","dejaron",0),("pero","lalo","pero",0)]
W = {}
for name, who, word, nth in KEYS:
    hit = [x for x in WORDS if x["who"] == who and clean(x["text"]) == word]
    if len(hit) > nth: W[name] = round(hit[nth]["start"], 3)
    else: print("¡sin palabra!", name)
w = lambda k: W[k]
js = ((ROOT / "build" / "base.js").read_text() + "\n" + (ROOT / "build" / "luna.js").read_text()).replace("__TIMES__", json.dumps({"total": TOTAL, "w": W, "words": [{"who": x["who"], "start": x["start"], "end": x["end"]} for x in WORDS]}))
(ROOT / "build" / "dibujo.js").write_text(js)
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚ ¿? 0123 ✓✕★</div>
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
def letrero(t, n): ev(t, "letrero " + n, *POP)
# gancho: la transmisión ya corre
ev(0.0, "estática de TV", ("estatica", 0.45, 0), ("v_subdrop", 0.3, 0))
ev(0.2, "círculo rojo", ("v_whblade", 0.3, 0), ("tic", 0.4, 0.4))
letrero(0.35, "¿SE MUEVE SIN AIRE?")
ev(w("luna") - 0.12, "revelación: era el celular", ("v_whcine", 0.45, 0), ("revela", 0.35, 0.05))
ev(w("yq") - 0.05, "Chuy deja de picar", ("cuchillo", 0.3, 0), ("tic", 0.3, 0.2))
ev(w("que") - 0.14, "corte al estudio", ("estatica2", 0.45, 0), ("v_whsoft", 0.3, 0))
ev(w("que") + 0.25, "REC", ("escudo", 0.2, 0))
ev(w("que") + 0.05, "foco del set", ("click", 0.5, 0), ("v_metal", 0.2, 0.05))
letrero(w("estudio") - 0.15, "¿UN ESTUDIO?")
ev(w("aver") - 0.14, "corte a Don Chuy", ("whoosh1", 0.35, 0), ("click", 0.25, 0.05))
ev(w("a") - 0.3, "se oscurece", ("v_subdrop", 0.25, 0))
ev(w("a") - 0.05, "tarjeta A FALSO", ("pop1", 0.75, 0), ("v_pop", 0.4, 0.01), ("error2", 0.35, 0.05))
ev(w("b") - 0.05, "tarjeta B REAL", ("pop2", 0.75, 0), ("v_pop", 0.4, 0.01), ("correcto", 0.35, 0.05))
ev(w("comenta") - 0.05, "COMENTA", ("v_pin", 0.4, 0), *POP)
ev(w("yfotos") - 0.12, "corte a la foto", ("whoosh2", 0.35, 0), ("obturador", 0.5, 0.04))
ev(w("fotos") - 0.2, "la lupa busca", ("latido", 0.55, 0))
ev(w("estrella"), "0 estrellas", ("impacto", 0.45, 0), ("v_sello", 0.5, 0), ("error", 0.35, 0.05))
ev(w("porque") - 0.14, "corte al sol", ("v_whsoft", 0.35, 0), ("v_brillo", 0.3, 0.05))
ev(w("solazo") - 0.1, "solazo", ("brillo2", 0.45, 0), ("v_boomtail", 0.25, 0))
ev(w("camara") - 0.1, "cámara", *POP)
for k in range(5): ev(w("luz") - 0.1 + k * 0.16, f"perilla {k+1}", ("click", 0.35, 0))
ev(w("estrellas"), "se apagan", ("v_whsoft", 0.25, 0))
letrero(w("estrellas") - 0.1, "MUCHA LUZ = 0 ESTRELLAS")
ev(w("tomale") - 0.14, "corte al puesto", ("whoosh1", 0.3, 0))
ev(w("foto"), "obturador", ("obturador", 0.8, 0), ("v_brillo", 0.25, 0.02))
ev(w("ves") - 0.1, "★ 0", ("error", 0.35, 0), *POP)
ev(w("no") - 0.2, "silencio incómodo", ("grillos", 0.55, 0))
ev(w("yla") - 0.14, "corte a la bandera", ("estatica2", 0.35, 0), ("whoosh2", 0.3, 0.03))
ev(w("palo") - 0.12, "PALO ARRIBA", ("v_pin", 0.4, 0), ("brillo2", 0.3, 0.02), *POP)
ev(w("movieron"), "la mueven", ("v_whsoft", 0.4, 0), ("v_metal", 0.2, 0.05))
ev(w("sin") - 0.1, "gráficas", ("pop2", 0.5, 0), ("v_pop", 0.3, 0.02))
letrero(w("sin") - 0.05, "SIN AIRE, NO SE FRENA")
ev(w("aja") - 0.14, "Lalo desconfía", ("dron", 0.5, 0), ("latido2", 0.55, 0.3))
ev(w("inventaron"), "gorro de aluminio", ("pop1", 0.7, 0), ("v_metal", 0.4, 0), ("lamina2", 0.25, 0.02))
ev(w("entonces") - 0.14, "corte a Chuy serio", ("v_whcine", 0.35, 0))
ev(w("entonces") + 0.25, "deja el cuchillo", ("cuchillo", 0.45, 0), ("v_golpe", 0.3, 0.02))
ev(w("en") - 2.6, "subida de tensión", ("riser2", 0.35, 0))
ev(w("en") - 0.1, "al espacio", ("v_subdrop", 0.45, 0), ("impacto", 0.3, 0))
ev(w("2021") - 0.05, "2021", *POP)
ev(w("en") + 0.2, "pasa la nave", ("nave", 0.3, 0))
letrero(w("india") - 0.1, "NAVE DE LA INDIA")
ev(w("fotografio"), "foto desde el espacio", ("obturador", 0.8, 0), ("v_brillo", 0.3, 0.02))
ev(w("ahi") - 0.12, "la foto de arriba", ("estatica", 0.3, 0), ("fijar", 0.45, 0.1))
ev(w("apolo") - 0.1, "APOLO 11", ("v_sello", 0.5, 0), *POP)
ev(w("justo") - 0.05, "AHÍ SIGUE", ("impacto", 0.5, 0), ("correcto", 0.4, 0.05), ("v_boomtail", 0.3, 0.05))
ev(w("pero") - 0.25, "regreso al celular", ("v_whcine", 0.4, 0), ("dron2", 0.3, 0))
ev(w("pero") + 0.3, "estática del loop", ("estatica", 0.35, 0))
FX = sorted((t + dt, s, v) for t, _, capas in EV for s, v, dt in capas if 0 <= t + dt < TOTAL - 0.05)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    d = min(LEN[s], TOTAL - t); ln = 6
    while lanes.get(ln, -1) > t: ln += 1
    lanes[ln] = t + d
    lines.append(f'      <audio id="fx{n:03d}" src="assets/sfx/{s}.wav" data-start="{t:.3f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')
# cama: grillos bajitos en el puesto, dron grave en las partes de suspenso
bed = []; t = 0.0; k = 0
while t < TOTAL - 0.2:
    d = min(8.9, TOTAL - t); bed.append(f'      <audio id="grillo{k}" src="assets/sfx/grillos.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="4" data-volume="0.16"></audio>'); t += 8.9; k += 1
for k, t in enumerate([0.0, w("aja") - 0.1, w("aja") + 9.45]):
    d = min(9.5, TOTAL - t); bed.append(f'      <audio id="dron{k}" src="assets/sfx/dron2.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="5" data-volume="0.22"></audio>')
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
{chr(10).join(bed)}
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
