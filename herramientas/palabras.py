"""words.json para los subtítulos, desde la transcripción de ElevenLabs (scribe).
Entrada: build/words_src.txt con una palabra por línea: "palabra inicio fin" (segundos).
  - Las etiquetas de voz ([energetic, ...]) se quitan solas.
  - Los números que la voz dice con letra ("mil novecientos cincuenta y dos,") júntalos tú
    a mano en UNA línea ("1952,") con el inicio de la primera palabra y el fin de la última.
Salida: assets/words.json  [{id, text, start, end, brk}]
Uso (desde la carpeta del video): python3 ../../herramientas/palabras.py"""
import json, pathlib, sys
root = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path.cwd()
out, inside = [], False
for line in (root / "build" / "words_src.txt").read_text().splitlines():
    parts = line.split()
    if len(parts) < 3: continue
    w, s, e = " ".join(parts[:-2]), float(parts[-2]), float(parts[-1])
    if w.startswith("["): inside = True
    if inside:
        if "]" in w: inside = False
        continue
    t = w.lstrip(".…\"'«“")
    if not t.endswith(("!", "?")): t = t.lstrip("¡¿")  # "¡crac!" se queda; "¡En" queda "En"
    if not t: continue
    out.append({"id": f"w{len(out)}", "text": t, "start": s, "end": e, "brk": t[-1] in ".,;:?!…»”"})
(root / "assets" / "words.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
print(len(out), "palabras; última termina en", out[-1]["end"])
