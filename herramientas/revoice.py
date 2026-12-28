"""Cambia la voz del video sin mover las escenas.

Genera el guion con el servicio elegido, corta cada frase y la coloca en el mismo
segundo donde la decía Antonio (si una frase queda más larga que su hueco, se
acelera un poco). Después rehace assets/voz.mp3, assets/words.json, los
subtítulos y los efectos.

Uso (desde la carpeta sueno-hf):
  python3 build/revoice.py --proveedor gemini    --voz Puck
  python3 build/revoice.py --proveedor speechify --voz <voice_id>
  python3 build/revoice.py --proveedor deepgram  --voz aura-2-javier-es
  python3 build/revoice.py --proveedor inworld   --voz Diego
  python3 build/revoice.py --proveedor archivo   --entrada voz-ttsmaker.mp3   (TTSMaker u otra web)
  python3 build/revoice.py --proveedor speechify --listar      (voces en español)
  ... --probar        sólo las dos primeras frases, a voces/revoz/, sin tocar el proyecto

La clave NUNCA va aquí: el proxy del entorno la añade a la petición (Network secrets).
Por eso el script manda un valor de relleno en la cabecera.
"""
import argparse, base64, json, os, pathlib, re, shutil, subprocess, sys, tempfile

import numpy as np
import requests

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
END = 52.6          # la voz debe terminar antes de esto (el video dura 53 s)
GAP = 0.06          # silencio mínimo entre frases
MAX_TEMPO = 1.30    # más rápido que esto suena atropellado: se avisa

# Mismo texto que build/timing.py, con puntuación que pide emoción y pausas.
# Las palabras son idénticas: los subtítulos siguen saliendo de timing.py.
GUION = [
    "¿Qué le pasa a tu cuerpo si no duermes en tres días?",
    "¡Día uno!",
    "A las veinticuatro horas sin dormir... tu cerebro funciona como si hubieras bebido alcohol.",
    "Tus reflejos se vuelven lentos... y te da más hambre, porque se dispara la hormona del apetito.",
    "Y hay algo peor...",
    "mientras duermes,",
    "¡tu cerebro se limpia!",
    "Sin dormir... la basura se acumula.",
    "¡Día dos!",
    "Llegan los microsueños:",
    "tu cerebro se apaga unos segundos...",
    "¡sin que te des cuenta!",
    "Tus defensas bajan, y la amígdala, tu centro de las emociones, ¡reacciona hasta un sesenta por ciento más!",
    "¡Día tres!",
    "Empiezas a ver cosas... que no están.",
    "Alucinaciones, paranoia... y confusión.",
    "La buena noticia...",
    "después de unas noches de buen sueño, ¡casi todo vuelve a la normalidad!",
    "Envíaselo a quien presume que no necesita dormir.",
]

ESTILO = ("Lee en español de México, como narrador de datos curiosos para TikTok: "
          "intrigante en la pregunta inicial, muy emocionado al anunciar cada día, "
          "con suspenso en los puntos suspensivos y un ritmo ágil, sin sonar a robot.")

# --- datos de timing.py (sin ejecutar la parte que escribe words.json) ---------
_ns = {}
exec((ROOT / "build" / "timing.py").read_text().split("\nwords = []")[0], _ns)
SEGMENTS, KEYWORDS, weight = _ns["SEGMENTS"], _ns["KEYWORDS"], _ns["weight"]
assert len(GUION) == len(SEGMENTS)

CA = "/root/.ccr/ca-bundle.crt"
VERIFY = CA if os.path.exists(CA) else True
RELLENO = "clave-la-pone-el-proxy"


def post(url, **kw):
    r = requests.post(url, timeout=180, verify=VERIFY, **kw)
    if r.status_code >= 400:
        raise RuntimeError(f"{url} -> {r.status_code}: {r.text[:400]}")
    return r


# --- servicios: cada uno devuelve bytes de audio (wav/mp3) o pcm ------------------
GEMINI_TTS = "gemini-3.8-flash-tts"   # siempre el mismo modelo: otro modelo cambia el timbre de la voz


def gemini(texto, voz, estilo=True):
    import time
    cuerpo = {
        # Gemini TTS no acepta systemInstruction: el estilo va antes del texto (el corte tira lo leído antes del guion)
        "contents": [{"parts": [{"text": (ESTILO + "\n\nTexto: " + texto) if estilo else texto}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voz or "Orus"}}},
        },
    }
    cuerpo = {k: v for k, v in cuerpo.items() if v is not None}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_TTS}:generateContent"
    for intento in range(8):
        r = requests.post(url, headers={"x-goog-api-key": RELLENO}, json=cuerpo, timeout=180, verify=VERIFY)
        if r.status_code == 429:
            info = r.json().get("error", {})
            espera = 20
            for d in info.get("details", []):
                if "retryDelay" in d:
                    espera = float(str(d["retryDelay"]).rstrip("s")) + 2
            ids = [v.get("quotaId", "") for d in info.get("details", []) for v in d.get("violations", [])]
            if intento >= 6:
                raise SystemExit(f"Gemini sigue sin cuota ({ids}). Las frases ya hechas quedan guardadas; reintenta más tarde.")
            print(f"    Google pide esperar {espera:.0f} s ({', '.join(ids) or 'límite'})")
            time.sleep(espera)
            continue
        if r.status_code >= 400:
            raise RuntimeError(f"{url} -> {r.status_code}: {r.text[:400]}")
        try:
            parte = r.json()["candidates"][0]["content"]["parts"][0]["inlineData"]
            return ("pcm24k", base64.b64decode(parte["data"]))
        except (KeyError, IndexError):
            print("    respuesta sin audio, repito")
            time.sleep(3)
    raise RuntimeError("Gemini no devolvió audio tras varios intentos")


def speechify(texto, voz):
    ultimo = None
    for extra in ({"model": "simba-3.5", "language": "es-MX"}, {"model": "simba-multilingual", "language": "es-MX"},
                  {"model": "simba-multilingual"}):
        try:
            r = post("https://api.speechify.ai/v1/audio/speech",
                     headers={"Authorization": f"Bearer {RELLENO}"},
                     json={"input": texto, "voice_id": voz, "audio_format": "wav", **extra})
            return ("archivo", base64.b64decode(r.json()["audio_data"]))
        except RuntimeError as e:
            ultimo = e
            if not re.search(r"-> 4(00|22)", str(e)):
                raise
    raise ultimo


def deepgram(texto, voz):
    r = post("https://api.deepgram.com/v1/speak",
             params={"model": voz or "aura-2-javier-es", "encoding": "linear16", "container": "wav"},
             headers={"Authorization": f"Token {RELLENO}"}, json={"text": texto})
    return ("archivo", r.content)


def inworld(texto, voz):
    r = post("https://api.inworld.ai/tts/v1/voice",
             headers={"Authorization": f"Basic {RELLENO}"},
             json={"text": texto, "voiceId": voz or "Diego", "modelId": "inworld-tts-1.5-max",
                   "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 48000}})
    return ("archivo", base64.b64decode(r.json()["audioContent"]))


PROVEEDORES = {"gemini": gemini, "speechify": speechify, "deepgram": deepgram, "inworld": inworld}


def listar(prov):
    if prov == "speechify":
        r = requests.get("https://api.speechify.ai/v1/voices", headers={"Authorization": f"Bearer {RELLENO}"},
                         timeout=60, verify=VERIFY)
        r.raise_for_status()
        for v in r.json():
            langs = " ".join(m.get("language", "") for mo in v.get("models", []) for m in mo.get("languages", []))
            if "es" in langs.lower() or "spanish" in json.dumps(v).lower():
                print(f'{v["id"]:28} {v.get("display_name", "")} | {v.get("gender", "")} | {langs[:60]}')
    elif prov == "gemini":
        print("Puck  Fenrir  Sadachbia  Charon  Orus  Zubenelgenubi  (hombre)   Laomedeia (mujer)  ... 30 voces")
    elif prov == "deepgram":
        print("aura-2-javier-es (MX)  aura-2-aquila-es  aura-2-nestor-es  aura-2-alvaro-es  aura-2-selena-es (mujer)  aura-2-diana-es (mujer)")
    elif prov == "inworld":
        print("Diego  Nacho  (hombre)   Xochitl  (mujer)   - más en el portal de Inworld")


# --- audio -----------------------------------------------------------------------
def a_numpy(tipo, datos):
    """Cualquier audio -> float32 mono a 44.1 kHz."""
    with tempfile.TemporaryDirectory() as d:
        src = pathlib.Path(d) / "in"
        src.write_bytes(datos)
        entrada = ["-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(src)] if tipo == "pcm24k" else ["-i", str(src)]
        raw = subprocess.run(["ffmpeg", "-v", "error", *entrada, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                             check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def recortar(x, umbral_db=-42):
    """Quita el silencio de los extremos."""
    if not len(x):
        return x
    lim = np.abs(x).max() * 10 ** (umbral_db / 20)
    idx = np.nonzero(np.abs(x) > lim)[0]
    if not len(idx):
        return x[:0]
    a, b = max(0, idx[0] - int(0.02 * SR)), min(len(x), idx[-1] + int(0.04 * SR))
    return x[a:b]


def acelerar(x, tempo):
    if tempo <= 1.001:
        return x
    raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                          "-af", f"atempo={tempo:.4f}", "-f", "f32le", "-"],
                         input=x.astype(np.float32).tobytes(), check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def acortar_pausas(x, maximo=0.5, umbral_db=-38):
    """Deja cada silencio en máximo `maximo` segundos (las pausas de suspenso de Gemini duran hasta 1.5 s)."""
    hop = int(0.01 * SR)
    env = np.sqrt(np.convolve(x ** 2, np.ones(hop * 2) / (hop * 2), mode="same"))[::hop]
    quiet = env < env.max() * 10 ** (umbral_db / 20)
    keep = np.ones(len(x), dtype=bool)
    i = 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if (j - i) * 0.01 > maximo:
                mitad = int(maximo / 2 * SR)
                keep[i * hop + mitad:j * hop - mitad] = False
            i = j
        else:
            i += 1
    return x[keep]


def alinear_con_gemini(x, textos):
    """Pide a un modelo de Gemini que escucha audio el segundo donde empieza y acaba cada frase."""
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / "a.mp3"
        subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                        "-b:a", "96k", str(f)], input=x.astype(np.float32).tobytes(), check=True)
        audio = base64.b64encode(f.read_bytes()).decode()
    lista = "\n".join(f"{i + 1}. {t}" for i, t in enumerate(textos))
    pedido = ("Este audio es una narración en español que lee estas frases en orden:\n" + lista +
              "\n\nDevuelve SOLO un JSON: una lista con un objeto por frase, "
              '{"n": número, "inicio": segundos, "fin": segundos}, con dos decimales, '
              "medidos desde el inicio del audio. Sé preciso al décimo de segundo.")
    cuerpo = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/mp3", "data": audio}}, {"text": pedido}]}],
              "generationConfig": {"responseMimeType": "application/json", "temperature": 0}}
    for modelo in ("gemini-flash-latest", "gemini-2.5-flash"):
        try:
            r = post(f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent",
                     headers={"x-goog-api-key": RELLENO}, json=cuerpo)
            txt = r.json()["candidates"][0]["content"]["parts"][-1]["text"]
            datos = sorted(json.loads(txt), key=lambda o: o["n"])
            if len(datos) == len(textos):
                print(f"  alineado con {modelo}")
                return [(float(o["inicio"]), float(o["fin"])) for o in datos]
        except Exception as e:  # sin alineación se usa sólo el método de pausas
            print(f"  {modelo} no pudo alinear: {str(e)[:150]}")
    return None


GUIA_GEMINI = False


_U = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split()
_D = {3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa"}
_C = {1: "ciento", 2: "doscientos", 3: "trescientos", 4: "cuatrocientos", 5: "quinientos", 6: "seiscientos",
      7: "setecientos", 8: "ochocientos", 9: "novecientos"}


def numero_a_palabras(n):
    """Entero a palabras en español (hasta 999 999 999)."""
    if n < 30:
        return _U[n]
    if n < 100:
        return _D[n // 10] + ("" if n % 10 == 0 else " y " + _U[n % 10])
    if n < 1000:
        return "cien" if n == 100 else _C[n // 100] + ("" if n % 100 == 0 else " " + numero_a_palabras(n % 100))
    if n < 1_000_000:
        m, r = divmod(n, 1000)
        return ("mil" if m == 1 else numero_a_palabras(m) + " mil") + ("" if r == 0 else " " + numero_a_palabras(r))
    m, r = divmod(n, 1_000_000)
    return ("un millón" if m == 1 else numero_a_palabras(m) + " millones") + ("" if r == 0 else " " + numero_a_palabras(r))


def palabras_habladas(texto):
    """Pasa cifras y abreviaturas de una transcripción a como se dicen ('42' -> 'cuarenta y dos', 'km' -> 'kilómetros')."""
    def num(m):
        v = int(m.group(0).replace(".", "").replace(",", ""))
        return numero_a_palabras(v) if v < 1_000_000_000 else m.group(0)
    t = re.sub(r"\d{1,3}(?:[.,]\d{3})+|\d+", num, texto)
    t = re.sub(r"\bkm\b", "kilómetros", t)
    t = re.sub(r"%", " por ciento", t)
    return t


def _norm(w):
    return re.sub(r"[^a-záéíóúñü0-9]", "", w.lower())


def cortar_con_transcripcion(x, textos, cands):
    """Corta en TODAS las pausas, pide a Gemini (modelo de texto) que transcriba cada trozo
    y une los trozos según a qué frase del guion pertenecen sus palabras."""
    import difflib
    total = len(x) / SR
    bordes = [0.0] + [c[0] for c in cands] + [total]
    # sólo pausas claras como bordes, y trozos de al menos 0.8 s (los muy cortos confunden la transcripción)
    bordes = [0.0] + [c[0] for c in cands if c[1] >= 0.15] + [total]
    trozos = []
    for a, b in zip(bordes, bordes[1:]):
        if trozos and (trozos[-1][1] - trozos[-1][0] < 0.8 or b - a < 0.5):
            trozos[-1] = (trozos[-1][0], b)
        else:
            trozos.append((a, b))
    partes = []
    for i, (a, b) in enumerate(trozos):
        seg = x[int(a * SR):int(b * SR)]
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "t.mp3"
            subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                            "-b:a", "64k", str(f)], input=seg.astype(np.float32).tobytes(), check=True)
            partes.append({"text": f"Trozo {i + 1}:"})
            partes.append({"inline_data": {"mime_type": "audio/mp3", "data": base64.b64encode(f.read_bytes()).decode()}})
    partes.append({"text": f"Transcribe en español cada uno de los {len(trozos)} trozos de audio, palabra por palabra, "
                           "exactamente lo que se oye (o cadena vacía si no hay voz). Devuelve SOLO un JSON: "
                           "una lista de cadenas, una por trozo, en orden."})
    cuerpo = {"contents": [{"parts": partes}], "generationConfig": {"responseMimeType": "application/json", "temperature": 0}}
    textos_trozo = None
    for modelo in ("gemini-flash-latest", "gemini-3.5-flash", "gemini-3-flash-preview", "gemini-3.8-flash",
                   "gemini-flash-lite-latest", "gemini-flash-latest"):
        try:
            r = post(f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent",
                     headers={"x-goog-api-key": RELLENO}, json=cuerpo)
            out = json.loads(r.json()["candidates"][0]["content"]["parts"][-1]["text"])
            if isinstance(out, list) and len(out) == len(trozos):
                tasas = [len(_norm(palabras_habladas(str(t)))) / max(b - a, 0.1) for t, (a, b) in zip(out, trozos)]
                if max(tasas) > 28:
                    print(f"  {modelo}: transcripción desfasada (tasa {max(tasas):.0f} letras/s), pruebo otro")
                    continue
                textos_trozo = [str(t) for t in out]
                print(f"  transcrito con {modelo}: {len(trozos)} trozos")
                break
        except Exception as e:
            print(f"  {modelo}: {str(e)[:120]}")
    if not textos_trozo:
        return None
    # palabras del guion con su frase
    gw, gf = [], []
    for k, t in enumerate(textos):
        for w in t.split():
            if _norm(w):
                gw.append(_norm(w)); gf.append(k)
    textos_trozo = [palabras_habladas(t) for t in textos_trozo]
    tw, tt = [], []
    for i, t in enumerate(textos_trozo):
        for w in t.split():
            if _norm(w):
                tw.append(_norm(w)); tt.append(i)
    sm = difflib.SequenceMatcher(a=gw, b=tw, autojunk=False)
    trozo_de_palabra = {}
    for blk in sm.get_matching_blocks():
        for j in range(blk.size):
            trozo_de_palabra[blk.a + j] = tt[blk.b + j]
    for k, t in enumerate(textos_trozo):
        print(f"    trozo {k + 1:2d} {trozos[k][0]:6.2f}s  {t}")
    # posición (trozo, palabra dentro del trozo) de cada palabra transcrita
    pos_en_trozo, cuenta = [], {}
    for i in tt:
        pos_en_trozo.append(cuenta.get(i, 0)); cuenta[i] = cuenta.get(i, 0) + 1
    palabra_trans = {}
    for blk in sm.get_matching_blocks():
        for j in range(blk.size):
            palabra_trans[blk.a + j] = blk.b + j
    hop = int(0.01 * SR)
    cortes = []
    for k in range(1, len(textos)):
        ids = [i for i in range(len(gw)) if gf[i] == k and i in palabra_trans]
        if not ids:
            print(f"  no reconocí la frase {k + 1}"); return None
        primera = ids[0]
        # palabras del guion antes de la primera reconocida (si Gemini se comió alguna)
        b = palabra_trans[primera]
        c, p = tt[b], pos_en_trozo[b]
        a0, a1 = trozos[c]
        if p == 0:
            t = a0
        else:
            ws = [weight(w) for w in textos_trozo[c].split() if _norm(w)]
            frac = sum(ws[:p]) / sum(ws)
            t = a0 + frac * (a1 - a0)
            # el punto más silencioso a ±0.25 s
            lo, hi = int(max(a0, t - 0.25) * SR), int(min(a1, t + 0.25) * SR)
            env = np.sqrt(np.convolve(x[lo:hi] ** 2, np.ones(hop * 3) / (hop * 3), mode="same"))
            t = (lo + int(np.argmin(env[hop * 2:-hop * 2]) + hop * 2)) / SR if len(env) > hop * 5 else t
            print(f"  frase {k + 1} empieza dentro del trozo {c + 1}: corto en {t:.2f}s")
        if cortes and t <= cortes[-1] + 0.15:
            print(f"  la frase {k + 1} se encima con la anterior"); return None
        cortes.append(t)
    # lo que haya antes de la primera frase (p. ej. instrucciones leídas en voz alta) se tira
    ids0 = [i for i in range(len(gw)) if gf[i] == 0 and i in palabra_trans]
    ini = trozos[tt[palabra_trans[ids0[0]]]][0] if ids0 else 0.0
    if ini > 0.3:
        print(f"  descarto {ini:.1f} s antes del guion (no es parte del texto)")
    cortes = [ini] + cortes + [total]
    return [recortar(x[int(a * SR):int(b * SR)]) for a, b in zip(cortes, cortes[1:])]


def cortar_por_silencios(x, textos):
    """Parte el audio completo en len(textos) frases, eligiendo entre las pausas
    las que mejor coinciden con la proporción de letras de cada frase."""
    x = acortar_pausas(recortar(x))
    hop = int(0.01 * SR)
    env = np.sqrt(np.convolve(x ** 2, np.ones(hop * 2) / (hop * 2), mode="same"))[::hop]
    n = len(textos) - 1
    for db, minimo in ((-38, 0.09), (-34, 0.06), (-30, 0.05), (-26, 0.04), (-22, 0.03)):
        quiet = env < env.max() * 10 ** (db / 20)
        cands, i = [], 0  # (centro en s, duración en s)
        while i < len(quiet):
            if quiet[i]:
                j = i
                while j < len(quiet) and quiet[j]:
                    j += 1
                if (j - i) * 0.01 >= minimo:
                    cands.append(((i + j) / 2 * 0.01, (j - i) * 0.01))
                i = j
            else:
                i += 1
        if len(cands) >= n + 4:
            break
    if len(textos) > 1:
        hecho = cortar_con_transcripcion(x, textos, cands)
        if hecho:
            return hecho
        print("  sigo con el corte por duraciones")
    guia = alinear_con_gemini(x, textos) if GUIA_GEMINI else None
    if guia:
        total = len(x) / SR
        cortes = []
        for k in range(n):
            meta_k = (guia[k][1] + guia[k + 1][0]) / 2
            cerca = [c for c in cands if abs(c[0] - meta_k) < 0.7 and (not cortes or c[0] > cortes[-1] + 0.2)]
            cortes.append(min(cerca, key=lambda c: abs(c[0] - meta_k) - 0.3 * min(c[1], 0.5))[0] if cerca else meta_k)
        cortes = [0.0] + cortes + [total]
        return [recortar(x[int(a * SR):int(b * SR)]) for a, b in zip(cortes, cortes[1:])]
    if len(cands) < n:
        raise SystemExit(f"Sólo encontré {len(cands)} pausas y hacen falta {n}: usa --por-linea.")
    total = len(x) / SR
    # duración esperada: habla (letras + mínimo por frase) + pausas que se oyen dentro de la frase
    def pausas(t):
        cuerpo = t.rstrip(".,:!?¡¿ ")
        return 0.5 * cuerpo.count("...") + 0.18 * (cuerpo.replace("...", "").count(",") + cuerpo.count(":"))
    habla = np.array([sum(weight(t) for t in s.split()) + 3.4 + (3.0 if s.startswith("¡") and len(s) < 14 else 0)
                      for s in textos])
    pz = np.array([pausas(t) for t in textos])
    largo = pz + habla / habla.sum() * max(total - pz.sum(), total * 0.5)
    meta = np.concatenate([[0.0], np.cumsum(largo)])  # dónde debería acabar cada frase
    pos = np.array([0.0] + [c[0] for c in cands] + [total])
    bono = np.array([0.0] + [min(c[1], 0.5) for c in cands] + [0.0])
    P = len(pos)
    INF = 1e18

    def costo(i, j, k):
        d = pos[j] - pos[i]
        if d <= 0.15:
            return INF
        return (4.0 * np.log(d / largo[k]) ** 2 - 1.5 * bono[j]
                + 0.5 * ((pos[j] - meta[k + 1]) / total * 20) ** 2)

    # dp[k][j]: mejor forma de que la frase k termine en el punto j
    dp = np.full((len(textos), P), INF)
    back = np.zeros((len(textos), P), dtype=int)
    for j in range(1, P - 1):
        dp[0, j] = costo(0, j, 0)
    for k in range(1, len(textos)):
        js = [P - 1] if k == len(textos) - 1 else range(k + 1, P - 1)
        for j in js:
            best, arg = INF, 0
            for i in range(k, j):
                if dp[k - 1, i] < INF:
                    v = dp[k - 1, i] + costo(i, j, k)
                    if v < best:
                        best, arg = v, i
            dp[k, j], back[k, j] = best, arg
    j, cortes = P - 1, []
    for k in range(len(textos) - 1, 0, -1):
        j = back[k, j]
        cortes.append(pos[j])
    cortes = [0.0] + sorted(cortes) + [total]
    return [recortar(x[int(a * SR):int(b * SR)]) for a, b in zip(cortes, cortes[1:])]


def colocar(frases):
    """Pone cada frase en el segundo de Antonio; acelera si no cabe."""
    pista = np.zeros(int((END + 0.4) * SR), dtype=np.float32)
    tramos, fin_prev, avisos = [], 0.0, []
    for k, (x, (ini, _, _)) in enumerate(zip(frases, SEGMENTS)):
        start = max(ini - 0.12, fin_prev + GAP) if k else ini
        sig = SEGMENTS[k + 1][0] if k + 1 < len(SEGMENTS) else END
        hueco = max(0.3, sig - start - GAP)
        dur = len(x) / SR
        tempo = dur / hueco if dur > hueco else 1.0
        if tempo > MAX_TEMPO:
            avisos.append(f"  frase {k + 1} acelerada x{tempo:.2f}: «{SEGMENTS[k][2]}»")
        y = acelerar(x, tempo)
        a = int(start * SR)
        b = min(len(pista), a + len(y))
        pista[a:b] += y[: b - a]
        fin = start + (b - a) / SR
        tramos.append((start, fin, SEGMENTS[k][2], tempo))
        fin_prev = fin
    return pista[: int((fin_prev + 0.15) * SR)], tramos, avisos


def guardar_mp3(x, destino, lufs=-16):
    with tempfile.TemporaryDirectory() as d:
        w = pathlib.Path(d) / "v.f32"
        w.write_bytes(x.astype(np.float32).tobytes())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", str(w),
                        "-af", f"loudnorm=I={lufs}:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(destino)],
                       check=True)


def escribir_palabras(tramos):
    words = []
    for start, end, text, _ in tramos:
        toks = text.split()
        ws = [weight(t) for t in toks]
        t = start
        for tok, wt in zip(toks, ws):
            d = (end - start) * wt / sum(ws)
            core = re.sub(r"[^\wáéíóúñü]", "", tok.lower())
            words.append({"id": f"w{len(words)}", "text": tok, "start": round(t, 3), "end": round(t + d, 3),
                          "key": core in KEYWORDS, "brk": bool(re.search(r"[,.:?]$", tok))})
            t += d
    (ROOT / "assets" / "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--proveedor", required=True, choices=[*PROVEEDORES, "archivo"])
    ap.add_argument("--voz", default="")
    ap.add_argument("--entrada", help="con --proveedor archivo: audio del guion completo")
    ap.add_argument("--por-linea", action="store_true", help="Gemini: una petición por frase (gasta 19 de las ~10-15 diarias gratis)")
    ap.add_argument("--probar", action="store_true", help="sólo 2 frases, sin tocar el proyecto")
    ap.add_argument("--listar", action="store_true")
    ap.add_argument("--guia", action="store_true", help="(experimental) pedir a Gemini los tiempos de cada frase")
    a = ap.parse_args()

    if a.listar:
        return listar(a.proveedor)

    global GUIA_GEMINI
    GUIA_GEMINI = a.guia
    textos = GUION[:2] if a.probar else GUION
    nombre = f"{a.proveedor}-{(a.voz or 'def').replace('/', '_')}"
    if a.proveedor == "archivo":
        frases = cortar_por_silencios(a_numpy("archivo", pathlib.Path(a.entrada).read_bytes()), textos)
    elif a.por_linea or a.proveedor in ("speechify", "deepgram", "inworld"):
        # sin límite diario apretado: una frase por petición = corte exacto
        fn = PROVEEDORES[a.proveedor]
        cache = ROOT.parent / "voces" / "revoz" / "lineas"
        cache.mkdir(parents=True, exist_ok=True)
        frases = []
        for i, t in enumerate(textos):
            import hashlib
            f = cache / f"{nombre}-{hashlib.md5((GEMINI_TTS + ESTILO + t).encode()).hexdigest()[:10]}.f32"
            if f.exists():  # ya pedida antes: no se gasta otra petición
                frases.append(np.frombuffer(f.read_bytes(), dtype=np.float32).copy())
                continue
            print(f"  {i + 1}/{len(textos)} {t}")
            x = recortar(a_numpy(*fn(t, a.voz)))
            f.write_bytes(x.astype(np.float32).tobytes())
            frases.append(x)
    else:
        tipo, datos = PROVEEDORES[a.proveedor](" ".join(textos), a.voz)
        crudo = a_numpy(tipo, datos)
        revoz = ROOT.parent / "voces" / "revoz"
        revoz.mkdir(parents=True, exist_ok=True)
        guardar_mp3(crudo, revoz / f"{nombre}-crudo.mp3")  # el audio tal cual, por si hay que repetir el corte
        frases = cortar_por_silencios(crudo, textos) if len(textos) > 1 else [recortar(crudo)]

    if a.probar:
        destino = ROOT.parent / "voces" / "revoz" / f"prueba-{nombre}.mp3"
        destino.parent.mkdir(parents=True, exist_ok=True)
        guardar_mp3(np.concatenate([np.concatenate([f, np.zeros(int(0.35 * SR), np.float32)]) for f in frases]), destino)
        return print(f"Prueba: {destino}")

    pista, tramos, avisos = colocar(frases)
    respaldo = ROOT / "assets" / "voz-antonio.mp3"
    if not respaldo.exists():
        shutil.copy(ROOT / "assets" / "voz.mp3", respaldo)
    guardar_mp3(pista, ROOT / "assets" / "voz.mp3")
    escribir_palabras(tramos)

    dur = len(pista) / SR
    idx = ROOT / "index.html"
    html = idx.read_text()
    html = re.sub(r'(<audio id="voz"[^>]*data-duration=")[\d.]+(")', rf"\g<1>{dur:.2f}\2", html)
    idx.write_text(html)
    for s in ("captions.py", "sfx.py"):
        subprocess.run([sys.executable, str(ROOT / "build" / s)], check=True, cwd=ROOT, capture_output=True)

    for start, fin, text, tempo in tramos:
        print(f"{start:6.2f}-{fin:6.2f} {'x%.2f' % tempo if tempo > 1 else '     '} {text}")
    print(f"\nVoz nueva: {dur:.2f} s. Respaldo de Antonio: {respaldo.name}")
    if avisos:
        print("Ojo, frases muy aceleradas (mejor otra voz o --por-linea):", *avisos, sep="\n")
    print("Siguiente: npx hyperframes check && npx hyperframes render --fps 60")


if __name__ == "__main__":
    main()
