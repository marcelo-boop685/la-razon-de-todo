"""Música navideña de fondo: campanitas (glockenspiel), cascabeles, bajo y colchón. Sin derechos de nadie.
Uso: python3 musica_navidad.py SEGUNDOS salida.mp3 [segundo_tension_inicio segundo_tension_fin]
Entre los segundos de tensión, los cascabeles se apagan y entra un pulso grave (para la parte del fuego)."""
import sys, subprocess, numpy as np
SR = 44100
dur = float(sys.argv[1]); out = sys.argv[2]
ten = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (1e9, 1e9)
rng = np.random.default_rng(12)
bpm = 118; beat = 60 / bpm; n = int((dur + 1) * SR)
t = np.arange(n) / SR
L = np.zeros(n); Rr = np.zeros(n)

def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env(k, a, d): x = np.arange(k) / SR; return np.minimum(x / a, 1) * np.exp(-x / d)
def put(sig, t0, pan=0.0, vol=1.0):
    a = int(t0 * SR)
    if a >= n: return
    b = min(n, a + len(sig)); s = sig[: b - a] * vol
    L[a:b] += s * (1 - pan) * 0.5 * 2 ** 0.5; Rr[a:b] += s * (1 + pan) * 0.5 * 2 ** 0.5

def glock(m, k=1.2):
    x = np.arange(int(k * SR)) / SR; f = hz(m)
    return (np.sin(2 * np.pi * f * x) + 0.35 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x / 0.15) + 0.2 * np.sin(2 * np.pi * f * 5.4 * x) * np.exp(-x / 0.06)) * env(len(x), 0.002, 0.45)

def bell_noise(k=0.12):  # cascabel: ruido agudo con brillo metálico
    m = int(k * SR); x = np.arange(m) / SR
    nz = rng.standard_normal(m); nz = np.diff(np.concatenate([[0], nz]))  # pasa-altos
    met = sum(np.sin(2 * np.pi * f * x + rng.random() * 6) for f in (5200, 6900, 8400, 10100))
    return (0.6 * nz + 0.25 * met) * env(m, 0.001, 0.035)

def bass(m, k):
    x = np.arange(int(k * SR)) / SR; f = hz(m)
    return (np.sin(2 * np.pi * f * x) + 0.25 * np.sin(4 * np.pi * f * x)) * env(len(x), 0.005, 0.35)

def pad(notes, k):
    x = np.arange(int(k * SR)) / SR; s = np.zeros(len(x))
    for m in notes:
        for d in (-0.06, 0.06):
            ph = 2 * np.pi * hz(m + d) * x; s += np.sin(ph) + 0.3 * np.sin(2 * ph)
    e = np.minimum(x / 0.4, 1) * np.minimum((k - x) / 0.4, 1)
    return s * e / len(notes)

# Do mayor: C Am F G, un compás (4 tiempos) por acorde
prog = [(48, [60, 64, 67], [72, 76, 79, 84]), (45, [57, 60, 64], [69, 72, 76, 81]),
        (41, [53, 57, 60], [69, 72, 77, 81]), (43, [55, 59, 62], [67, 71, 74, 79])]
bar = 4 * beat
k = 0
while k * bar < dur + 1:
    root, ch, arp = prog[k % 4]; t0 = k * bar
    tense = ten[0] - 0.2 < t0 < ten[1]
    put(pad(ch, bar + 0.3), t0, 0, 0.10 if not tense else 0.05)
    for b in range(4):
        tb = t0 + b * beat
        put(bass(root if b % 2 == 0 else root + 7, beat), tb, 0, 0.32)
        if not tense:
            for e in range(2):  # cascabeles en corcheas, acento en el tiempo
                put(bell_noise(), tb + e * beat / 2, 0.35, 0.22 if e == 0 else 0.13)
            put(glock(arp[(b * 2) % 4] + 12 * (k % 8 >= 4)), tb, -0.3, 0.16)
            put(glock(arp[(b * 2 + 1) % 4]), tb + beat / 2, 0.3, 0.10)
        else:  # pulso grave y tenso
            x = np.arange(int(0.5 * SR)) / SR
            put(np.sin(2 * np.pi * 50 * x * (1 - 0.4 * x)) * env(len(x), 0.002, 0.18), tb, 0, 0.55)
    k += 1

mix = np.stack([L, Rr], 1)
fade = np.minimum(1, np.minimum(t / 0.5, np.maximum(dur - t, 0) / 1.5))[:, None]
mix = mix * fade; mix = mix[: int(dur * SR)]
mix = mix / (np.abs(mix).max() + 1e-9) * 0.85
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-b:a", "192k", out],
               input=mix.astype(np.float32).tobytes(), check=True)
print("ok", out)
