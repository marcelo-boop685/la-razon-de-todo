"""Arma '¿Los gatos caen de pie?' (Don Chuy, Lalo y el Michi): s1 (dibujo en canvas), subs, index.html con voz + efectos."""
import json, pathlib, re, unicodedata, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
TOTAL = 42.0
FZ0, LANDT, LOOP0 = 1.35, 2.95, 41.3
SIGN_HOOK = FZ0 + 1.0
(ROOT / "build" / "total.json").write_text(json.dumps(TOTAL)); (ROOT / "build" / "loop0.json").write_text(json.dumps(LOOP0))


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

js = (ROOT / "build" / "dibujo.js").read_text().replace("__TIMES__", json.dumps({"total": TOTAL, "landT": LANDT, "loop0": LOOP0, "w": W, "words": [{"who": x["who"], "start": x["start"], "end": x["end"]} for x in WORDS]}))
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

# ---------- audio: sin música, ambiente de calle muy bajo + foley seco SIEMPRE en capas ----------
LEN = {p.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2)
       for p in (ROOT / "assets" / "sfx").glob("*.wav")}
EV = []  # (tiempo, nombre del momento, [(sfx, volumen, desfase)])
def ev(t, nombre, *capas): EV.append((round(t, 3), nombre, list(capas)))
POP = [("pop1", 0.6, 0), ("v_pop", 0.3, 0.01), ("tic", 0.25, 0)]
def letrero(t, nombre): ev(t, "letrero " + nombre, *POP)
WH = ["v_whsoft", "whoosh1", "v_whsand", "whoosh2"]
for i, (tc, nm) in enumerate([(w("pura") - 0.15, "corte c2"), (w("trae") - 0.15, "corte s3"), (w("primero") - 0.15, "corte m4"), (w("ysin") - 0.1, "corte o5"),
                              (w("pero") - 0.15, "corte n6"), (w("chale") - 0.15, "corte p7a"), (w("siguiente") - 0.1, "corte f8")]):
    ev(tc - 0.05, nm, (WH[i % 4], 0.35, 0), ("v_whsand" if WH[i % 4] != "v_whsand" else "whoosh1", 0.18, 0.02), ("click", 0.25, 0.05))
ev(0.0, "corte seco a la caída", ("lamina", 0.65, 0), ("v_whblade", 0.4, 0), ("v_subdrop", 0.35, 0), ("miau", 0.4, 0.08), ("lamina2", 0.22, 0.3))
ev(FZ0, "congelado", ("v_sello", 0.6, 0), ("congela", 0.3, 0), ("v_boomtail", 0.3, 0))
ev(w("cae") + 0.02, "descongela: giro en cámara lenta", ("v_whcine", 0.4, 0), ("whoosh1", 0.3, 0.05))
letrero(SIGN_HOOK, "¿CAERÁ DE PIE?")
ev(LANDT - 0.01, "aterriza parado (snap)", ("aterriza", 0.8, 0), ("v_golpe", 0.4, 0), ("lamina", 0.25, 0.01), ("boing", 0.12, 0.02))
ev(w("pura"), "puesto vivo", ("cuchillo", 0.35, 0), ("chisporroteo", 0.22, 0), ("cuchillo", 0.3, 2.9))
letrero(w("pura") + 0.1, "SUERTE X")
ev(w("suerte"), "tachado", ("v_whblade", 0.3, 0), ("click", 0.4, 0.05))
letrero(w("rompen") - 0.05, "CASI SIEMPRE")
ev(w("trae") - 0.15, "pop zoom al oído", ("v_pop", 0.4, 0), ("whoosh2", 0.3, 0))
ev(w("giroscopio") - 0.1, "nivel de burbuja", ("pop1", 0.7, 0), ("v_brillo", 0.3, 0), ("v_burbujas", 0.22, 0.1))
letrero(w("oido") - 0.15, "OÍDO = SENSOR")
ev(w("cabeza") - 0.22, "giro con inercia", ("v_whsoft", 0.4, 0), ("whoosh1", 0.3, 0.1), ("v_burbujas", 0.2, 0.15))
ev(w("piso") - 0.5, "flecha PISO", ("tic", 0.6, 0), ("v_pin", 0.3, 0))
letrero(w("primero"), "GIRO EN 2 TIEMPOS")
ev(w("torso") - 0.35, "1. torso", ("tic", 0.4, 0), ("whoosh1", 0.4, 0), ("v_whsand", 0.25, 0.03))
ev(w("cadera") - 0.3, "2. cadera", ("tic", 0.4, 0), ("whoosh2", 0.4, 0), ("v_whsand", 0.25, 0.03))
ev(w("nada") - 0.15, "3. patas: snap", ("aterriza", 0.8, 0), ("v_golpe", 0.4, 0), ("click", 0.5, 0), ("pop2", 0.4, 0.02))
ev(w("ysin") - 0.1, "pantalla dividida", ("swipe", 0.55, 0), ("v_whblade", 0.3, 0))
ev(w("igual") - 0.1, "giran los dos", ("whoosh1", 0.35, 0), ("whoosh2", 0.3, 0.05))
ev(w("igual") + 0.75, "aterrizan los dos", ("aterriza", 0.7, 0), ("aterriza", 0.45, 0.03), ("v_golpe", 0.35, 0), ("v_pin", 0.3, 0.05))
letrero(w("cola") - 0.1, "COLA = EXTRA")
ev(w("pero") - 0.1, "caída en NY", ("v_subdrop", 0.3, 0), ("v_whsoft", 0.3, 0.15))
letrero(w("pero") + 0.2, "CAER PARADO ≠ ILESO")
ev(w("ileso") - 0.1, "golpe + shake", ("aterriza", 0.7, 0), ("v_golpe", 0.45, 0), ("v_boomtail", 0.25, 0))
ev(w("nueva") - 0.1, "boom grave NY", ("v_boomtail", 0.4, 0), ("v_subdrop", 0.3, 0.02))
ev(w("ciento") - 0.25, "contador 132", ("pop1", 0.5, 0), ("contador", 0.45, 0.05))
ev(w("gatos") + 0.1, "clack 132", ("click", 0.7, 0), ("v_sello", 0.4, 0))
ev(w("casi") - 0.15, "golpe 1: viven", ("v_brillo", 0.35, 0), *POP)
ev(w("mayoria") - 0.05, "golpe 2: corte a curitas", ("v_sello", 0.55, 0), ("v_whblade", 0.35, 0), ("click", 0.4, 0))
tb0, tb1 = w("mayoria") + 0.05, w("golpeada") + 0.35
for j in range(0, 24, 3): ev(tb0 + (tb1 - tb0) * j / 23, f"curita {j + 1}", ("pop1" if j % 2 else "pop2", 0.5, 0), ("tic", 0.25, 0))
letrero(w("mayoria") + 0.02, "PARADO ≠ SANO")
ev(w("chale"), "puesto", ("chisporroteo", 0.22, 0), ("cuchillo", 0.25, 0.3))
ev(w("puesto") - 0.1, "gesto", ("v_pop", 0.3, 0), ("tic", 0.3, 0))
ev(w("ponle") - 0.32, "push-in al Michi", ("v_whcine", 0.45, 0), ("v_riser", 0.25, 0))
ev(w("ponle") - 0.1, "match-cut a la ventana", ("swipe", 0.4, 0), ("v_whsoft", 0.3, 0))
ev(w("malla") - 0.2, "baja la malla", ("lamina2", 0.45, 0), ("v_metal", 0.35, 0))
ev(w("malla") + 0.12, "golpe de malla + comal", ("comal", 0.45, 0), ("v_golpe", 0.3, 0))
letrero(w("malla") + 0.25, "MALLA > SUERTE")
ev(w("tacos"), "ronroneo", ("ronroneo", 0.18, 0))
letrero(w("siguiente") - 0.05, "¿SIGUIENTE ANIMAL?")
ev(w("comenta") - 0.25, "peek del Michi", ("miau1", 0.35, 0), ("whoosh2", 0.3, 0))
ev(w("a") - 0.05, "pop A", ("pop1", 0.8, 0), ("v_pop", 0.4, 0.01), ("click", 0.3, 0))
ev(w("b") - 0.05, "pop B", ("pop2", 0.8, 0), ("v_pop", 0.4, 0.01), ("click", 0.3, 0), ("v_pin", 0.25, 0.02))
ev(w("tiburon") + 0.5, "Michi mira a cámara", ("tic", 0.3, 0), ("miau2", 0.2, 0.05))
ev(LOOP0, "corte seco al loop", ("lamina", 0.2, 0), ("whoosh1", 0.25, 0))
FX = sorted((t + dt, s, v) for t, _, capas in EV for s, v, dt in capas if 0 <= t + dt < TOTAL - 0.05)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    d = LEN[s]; ln = 6
    if s == "ronroneo": d = min(d, 4.0)
    d = min(d, TOTAL - t)
    while lanes.get(ln, -1) > t: ln += 1
    lanes[ln] = t + d
    lines.append(f'      <audio id="fx{n:03d}" src="assets/sfx/{s}.wav" data-start="{t:.3f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')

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
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-fps="60" data-width="1080" data-height="1920">
      <div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="subs" data-composition-id="subs" data-composition-src="compositions/subs.html" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>

      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="{min(TOTAL, 41.47):.2f}" data-track-index="3" data-volume="1"></audio>
      <audio id="ambiente" src="assets/sfx/ambiente.wav" data-start="0" data-duration="41.50" data-track-index="4" data-volume="0.5"></audio>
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

# ---------- produccion.json: plan de animación v2 (lo lee una persona, no el render) ----------
r = lambda x: round(x, 2)
SH0 = {"g1": 0, "c2": w("pura") - 0.15, "s3": w("trae") - 0.15, "m4": w("primero") - 0.15, "o5": w("ysin") - 0.1, "n6": w("pero") - 0.15,
       "p7a": w("chale") - 0.15, "p7b": w("ponle") - 0.1, "f8": w("siguiente") - 0.1, "loop": LOOP0}
ids = list(SH0); fin = {k: (SH0[ids[i + 1]] if i + 1 < len(ids) else TOTAL) for i, k in enumerate(ids)}
KF = {
 "g1": [{"t": 0, "que": "corte seco: el Michi ya resbala en la lámina; flash blanco 2 cuadros (70 %)", "easing": "corte"},
        {"t": 0, "a": 0.1, "que": "zoom-in brusco 100 → 134 % + shake 9 px que se apaga", "easing": "power3.out (eo)"},
        {"t": 0.05, "que": "Lalo se cubre la cara (codos al pecho, manos a los cachetes) y tiembla", "easing": "ruido 9 Hz, 9 px"},
        {"t": FZ0, "a": w("cae"), "que": "congelado 32 cuadros @60 (= 16 @30): zoom 118 → 150 %, flash, viñeta, marco blanco", "easing": "power3.out"},
        {"t": w("cae"), "a": LANDT, "que": "descongela: giro en 2 tiempos en cámara lenta; cámara regresa a 104 %", "easing": "power3.inOut + smoothstep"},
        {"t": SIGN_HOOK, "que": "letrero ¿CAERÁ DE PIE? (1 s después del susto)", "easing": "pop 0.8 → 1.05 → 1.0 en 0.17 s"},
        {"t": LANDT, "que": "aterriza: squash & stretch, shake 11 px, punch-in +6 %, polvo, sombra de contacto, flash 35 %", "easing": "resorte amortiguado (e^-t/0.08 · cos 30t)"}],
 "c2": [{"t": SH0["c2"], "a": fin["c2"], "que": "push-in lento 100 → 108 % + deriva lateral 6 px", "easing": "smoothstep"},
        {"t": SH0["c2"], "que": "Chuy pica cada 0.30 s: golpe rápido, sube lento; vapor del comal y de la carne; parpadeo asimétrico (ojo derecho 0.06 s tarde)", "easing": "cuadrática in / smoothstep"},
        {"t": w("pura"), "que": "Lalo se encoge de hombros exagerado", "easing": "power3.out"},
        {"t": w("pura") + 0.1, "que": "SUERTE X; tachado en 'Suerte'; luego CASI SIEMPRE", "easing": "pop"}],
 "s3": [{"t": SH0["s3"], "a": w("trae") + 0.1, "que": "pop zoom a la cabeza 160 → 310 %", "easing": "power3.out"},
        {"t": w("giroscopio") - 0.1, "que": "nivel de burbuja aparece, siempre horizontal", "easing": "pop"},
        {"t": w("cabeza") - 0.22, "que": "la cabeza gira 180° con inercia: se pasa ~27° y regresa; estelas blancas según la velocidad", "easing": "π·(1 − e^(−t/0.2)·cos 8t)"},
        {"t": w("cabeza") - 0.22, "que": "la burbuja se va EN CONTRA del giro (−velocidad angular × 24 px, tope 108 px)", "easing": "física"},
        {"t": w("piso") - 0.5, "que": "flecha PISO ↓", "easing": "pop + rebote 6 Hz"}],
 "m4": [{"t": w("torso") - 0.4, "a": w("torso") + 0.2, "que": "flecha 1 se dibuja (trazo + punta)", "easing": "power3.out"},
        {"t": w("cadera") - 0.35, "a": w("cadera") + 0.2, "que": "flecha 2 se dibuja; la 1 baja a 45 %", "easing": "power3.out"},
        {"t": w("nada") - 0.15, "que": "snap al aterrizar: squash, punch-in +7 %, shake 10 px, flash 30 %, polvo, sombra de contacto", "easing": "resorte amortiguado"}],
 "o5": [{"t": SH0["o5"], "que": "línea blanca de pantalla dividida", "easing": "power3.out 0.22 s"},
        {"t": w("igual") + 0.75, "que": "aterrizan juntos + ✓ verdes", "easing": "resorte + pop"}],
 "n6": [{"t": w("ileso") - 0.1, "que": "el gato cae: shake 13 px, ¡AUCH!, polvo", "easing": "resorte"},
        {"t": w("ciento") - 0.2, "a": w("gatos") + 0.1, "que": "contador 0 → 132 GATOS", "easing": "power3.out"},
        {"t": w("casi") - 0.15, "que": "GOLPE 1: 30 bloques; los que viven se prenden en verde/amarillo; 3 bloques apagados con ojos de X", "easing": "pop escalonado 12 ms"},
        {"t": w("mayoria") - 0.05, "que": "GOLPE 2 (corte): flash, zoom 105 %, se apaga el verde, curitas aparecen una por una y sube la barra de curitas (sin número)", "easing": "pop seco por curita"},
        {"t": SH0["n6"], "a": fin["n6"], "que": "viñeta suave en todo el tramo", "easing": "—"}],
 "p7a": [{"t": SH0["p7a"], "que": "plano cerrado nuevo (145 → 156 %) de Lalo cubriéndose y el Michi viéndolo", "easing": "smoothstep"},
         {"t": w("ponle") - 0.32, "a": w("ponle") - 0.1, "que": "push-in rápido al Michi (340 %) con líneas de velocidad", "easing": "power3.inOut"}],
 "p7b": [{"t": SH0["p7b"], "a": w("ponle") + 0.3, "que": "match-cut: el Michi dormido en el mismo lugar y tamaño; abre de 240 % a 100 %", "easing": "power3.out"},
         {"t": w("malla") - 0.2, "que": "baja la malla + shake 8 px; respiración 3.5 % a 0.4 Hz", "easing": "power3.out"}],
 "f8": [{"t": w("comenta") - 0.25, "a": w("comenta") + 0.2, "que": "peek del Michi desde el borde izquierdo (y 1400) con rebote; mira A, luego B, luego a cámara y guiña", "easing": "back.out(1.9)"},
        {"t": w("a") - 0.05, "que": "tarjeta A: PERRO + orejas que tiemblan", "easing": "pop"},
        {"t": w("b") - 0.05, "que": "tarjeta B: TIBURÓN + orejas que tiemblan", "easing": "pop"}],
 "loop": [{"t": LOOP0, "a": TOTAL, "que": "corte seco al puesto: el Michi camina en la lámina hacia donde resbala en 00:00 (loop)", "easing": "lineal"}],
}
prod = json.loads((ROOT / "produccion.json").read_text())
prod["animacion_v2"] = {
    "formato": {"ancho": 1080, "alto": 1920, "fps": 60, "duracion_s": TOTAL, "audio_voz": "assets/voz.mp3 = dialogo-v2.mp3 (intacto, sin regenerar)", "musica": "ninguna"},
    "tipografia": "Nunito 900 blanco + palabra clave #FFD43B; letreros de 1 línea arriba-centro (y 415–525), pop 0.8 → 1.05 → 1.0 en 0.17 s",
    "zonas_seguras": {"subtitulos": "y 1180–1330 (nunca debajo de 1450 ni sobre caras), 1–2 palabras", "letreros": "y 415–525, libres de los foquitos",
                      "ui_redes": "nada importante en x > 940 entre y 1000–1650 ni debajo de y 1520", "michi_peek": "x 0–330, y 1290–1500, fuera de la franja de subtítulos"},
    "tomas": [{"id": k, "inicio": r(SH0[k]), "fin": r(fin[k]), "keyframes": [{**{kk: (r(vv) if isinstance(vv, float) else vv) for kk, vv in f.items()}} for f in KF[k]]} for k in ids],
    "sfx_capas": [{"t": r(t), "momento": n, "capas": [{"sfx": s, "vol": v, "desfase": dt} for s, v, dt in capas]} for t, n, capas in sorted(EV, key=lambda e: e[0])],
    "ambiente": {"sfx": "ambiente.wav (calle nocturna, 2 tomas con crossfade)", "loudnorm_I": -30, "vol": 0.5, "de": 0, "a": 41.5},
}
(ROOT / "produccion.json").write_text(json.dumps(prod, ensure_ascii=False, indent=2))
print("produccion.json:", len(prod["animacion_v2"]["tomas"]), "tomas,", len(EV), "momentos de sonido")
