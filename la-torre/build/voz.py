"""Voz Gemini Orus para un video nuevo: UNA petición, corte exacto por frase
(transcribiendo los trozos con Gemini) y colocación natural, una frase tras otra.

Salida: assets/voz.mp3 y build/frases.json con [inicio, fin, texto] de cada frase.
Uso: python3 build/voz.py            (pide la voz; gasta 1 de las 10 diarias)
     python3 build/voz.py --crudo F  (vuelve a cortar un audio ya pedido, sin gastar)
"""
import argparse, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT.parent.parent / "herramientas"))
import revoice as rv  # funciones de voz compartidas (Gemini, cortes, mp3)
import numpy as np

rv.ESTILO = "Di como narrador de historias de TikTok en español latino neutro, divertido, con ritmo rápido y continuo, con picardía"
GUION = [l.strip() for l in (ROOT / "build" / "guion.txt").read_text().splitlines() if l.strip()]

COLA = "¡Nos vemos en el siguiente!"
PAUSA_EXTRA = {i: 0.18 for i in range(12)}


def oir(seg):
    """Transcribe un pedacito de audio con un modelo de texto de Gemini ('' si falla)."""
    import base64, subprocess, tempfile
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / "t.mp3"
        subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rv.SR), "-ac", "1", "-i", "-", "-b:a", "64k", str(f)],
                       input=seg.astype(np.float32).tobytes(), check=True)
        cuerpo = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/mp3", "data": base64.b64encode(f.read_bytes()).decode()}},
                                          {"text": "Transcribe en español exactamente lo que se oye. Devuelve solo el texto."}]}],
                  "generationConfig": {"temperature": 0}}
    for modelo in ("gemini-flash-latest", "gemini-3.5-flash", "gemini-3-flash-preview"):
        try:
            r = rv.post(f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent",
                        headers={"x-goog-api-key": rv.RELLENO}, json=cuerpo)
            return r.json()["candidates"][0]["content"]["parts"][-1]["text"].strip()
        except Exception as e:
            print("  oir:", modelo, str(e)[:80])
    return ""


def pausa_despues(t):
    t = t.rstrip()
    if t.endswith("...") or t.endswith("?"):
        return 0.42
    if t.endswith("!"):
        return 0.34
    if t.endswith("."):
        return 0.28
    return 0.16


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--crudo")
    ap.add_argument("--voz", default="Orus")
    a = ap.parse_args()
    revoz = ROOT.parent / "voces" / "revoz"
    revoz.mkdir(parents=True, exist_ok=True)
    crudo_mp3 = revoz / f"{ROOT.name}-{a.voz}-crudo.mp3"
    if a.crudo:
        x = rv.a_numpy("archivo", pathlib.Path(a.crudo).read_bytes())
    else:
        try:
            tipo, datos = rv.gemini(rv.ESTILO + ": " + " ".join(GUION + [COLA]), a.voz, estilo=False)
        except RuntimeError as e:
            if "-> 400" not in str(e):
                raise
            print("  sin systemInstruction:", str(e)[:160])
            tipo, datos = rv.gemini(rv.ESTILO + "\n\nTexto: " + " ".join(GUION + [COLA]), a.voz, estilo=False)
        x = rv.a_numpy(tipo, datos)
        rv.guardar_mp3(x, crudo_mp3)
        print("crudo:", crudo_mp3)
    # la frase COLA protege el final: Gemini a veces corta el audio en la última palabra
    frases = rv.cortar_por_silencios(x, GUION + [COLA])[:len(GUION)]
    # Gemini a veces lee "Texto:" de las instrucciones y queda pegado al inicio de la frase 1:
    # si hay un silencio de más de 0.35 s en su primer segundo y medio, se quita lo que va antes.
    f0, hop = frases[0], int(0.01 * rv.SR)
    env = np.sqrt(np.convolve(f0 ** 2, np.ones(hop * 2) / (hop * 2), mode="same"))[::hop]
    quiet, run = env < env.max() * 10 ** (-38 / 20), 0
    for i in range(min(len(quiet), 150)):
        run = run + 1 if quiet[i] else 0
        if run >= 35 and i - run > 5:
            oido = oir(f0[:(i - run + 3) * hop])
            if "texto" not in rv._norm(oido.replace(" ", "")) and any(
                    rv._norm(p) in {rv._norm(q) for q in oido.split()} for p in GUION[0].split()[:3]):
                print(f"  la voz antes del silencio es parte del guion ({oido!r}): no se quita")
                break
            print(f"  quito {(i - run) * 0.01 + 0.01:.2f} s de voz suelta antes de la frase 1 (¿'Texto:'?)")
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            frases[0] = rv.recortar(f0[max(0, j - 3) * hop:])
            break
    t, partes, tramos = 0.15, [], []
    pista = np.zeros(int(0.15 * rv.SR), np.float32)
    for k, (f, txt) in enumerate(zip(frases, GUION)):
        tramos.append([round(t, 3), round(t + len(f) / rv.SR, 3), txt])
        gap = np.zeros(int((PAUSA_EXTRA.get(k) or pausa_despues(txt)) * rv.SR), np.float32)
        pista = np.concatenate([pista, f, gap])
        t = len(pista) / rv.SR
    rv.guardar_mp3(pista, ROOT / "assets" / "voz.mp3")
    (ROOT / "build" / "frases.json").write_text(json.dumps(tramos, ensure_ascii=False, indent=1))
    for s, e, txt in tramos:
        print(f"{s:6.2f}-{e:6.2f} {txt}")
    print(f"total {len(pista) / rv.SR:.2f} s")


if __name__ == "__main__":
    main()
