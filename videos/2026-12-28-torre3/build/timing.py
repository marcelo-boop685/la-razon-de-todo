"""words.json para los subtítulos. Cada frase (build/frases.json) se reparte en sus trozos
transcritos (build/voz.log, con su segundo en el audio crudo) y dentro de cada trozo cada palabra
recibe tiempo según sus letras. Si los trozos no cuadran con la frase, se reparte la frase entera."""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FRASES = json.loads((ROOT / "build" / "frases.json").read_text())
TROZOS = [(float(m.group(1)), m.group(2).split())
          for m in re.finditer(r"trozo +\d+ +([\d.]+)s +(.+)", (ROOT / "build" / "voz.log").read_text())]


def weight(w):
    core = re.sub(r"[^\wáéíóúñü]", "", w.lower())
    return len(core) + 1.5 + (0.6 if re.search(r"[,.:?!]$", w) else 0.0)


def reparte(toks, a, b, out):
    ws = [weight(t) for t in toks]
    t = a
    for tok, wt in zip(toks, ws):
        d = (b - a) * wt / sum(ws)
        out.append({"id": f"w{len(out)}", "text": tok, "start": round(t, 3), "end": round(t + d, 3),
                    "brk": bool(re.search(r"[,.:?!]$", tok))})
        t += d


def _c(x):
    return re.sub(r"[^\wáéíóúñü]", "", x.lower())


# Gemini a veces lee las instrucciones antes del guion: empieza en el trozo que arranca como la frase 1
k0 = next((i for i, (_, tw) in enumerate(TROZOS) if [_c(x) for x in tw[:2]] == [_c(x) for x in FRASES[0][2].split()[:2]]), 0)
words, k = [], k0
for start, end, text in FRASES:
    toks = text.split()
    # trozos que forman esta frase (por número de palabras)
    grupo, n = [], 0
    while k < len(TROZOS) and n < len(toks):
        grupo.append(TROZOS[k]); n += len(TROZOS[k][1]); k += 1
    if n != len(toks) or len(grupo) < 2:
        reparte(toks, start, end, words)
        continue
    off = start - grupo[0][0]
    i = 0
    for j, (t0, tw) in enumerate(grupo):
        a = t0 + off
        b = grupo[j + 1][0] + off - 0.12 if j + 1 < len(grupo) else end
        reparte(toks[i:i + len(tw)], max(a, start), min(max(b, a + 0.2), end), words)
        i += len(tw)
(ROOT / "assets" / "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1))
print(len(words), "palabras")
for x in words[:14]:
    print(x["start"], x["text"])
