"""Música electrónica suave de fondo (estilo divulgativo): pad con bombeo, bajo, arpegio y hi-hat.
Uso: python3 musica_tech.py SEGUNDOS salida.mp3"""
import sys, subprocess, numpy as np
SR = 44100
dur = float(sys.argv[1]); out = sys.argv[2]
rng = np.random.default_rng(7)
bpm = 100; beat = 60 / bpm; n = int((dur + 1) * SR)
t = np.arange(n) / SR
mix = np.zeros((n, 2), np.float32)

def hz(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, a):  # filtro pasa-bajos de un polo
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y

# progresión Am F C G, 2 compases (8 tiempos) cada acorde
prog = [(57, [57, 60, 64, 69]), (53, [53, 57, 60, 65]), (48, [48, 52, 55, 60]), (55, [55, 59, 62, 67])]
bar8 = 8 * beat
pump = 1 - 0.55 * np.exp(-((t % beat) / 0.12))  # bombeo tipo sidechain
pad = np.zeros(n); bass = np.zeros(n); arp = np.zeros(n)
for k in range(int(dur / bar8) + 2):
    root, notes = prog[k % 4]
    a, b = int(k * bar8 * SR), min(n, int((k + 1) * bar8 * SR))
    if a >= n: break
    tt = t[a:b]
    for m in notes:
        for det in (-0.08, 0.08):
            f = hz(m + det)
            pad[a:b] += 0.06 * (2 * ((tt * f) % 1) - 1)
    # bajo: corcheas sobre la raíz
    for j in range(16):
        s = a + int(j * beat / 2 * SR); e = min(n, s + int(beat / 2 * SR))
        if s >= n: break
        u = np.arange(e - s) / SR
        bass[s:e] += 0.32 * np.sin(2 * np.pi * hz(root - 12) * u) * np.exp(-u * 5)
    # arpegio: semicorcheas
    seq = [notes[i] + 12 for i in (0, 1, 2, 3, 2, 1, 2, 3)]
    for j in range(32):
        s = a + int(j * beat / 4 * SR); e = min(n, s + int(0.22 * SR))
        if s >= n: break
        u = np.arange(e - s) / SR; f = hz(seq[j % 8])
        tri = 2 * np.abs(2 * ((u * f) % 1) - 1) - 1
        arp[s:e] += 0.10 * tri * np.exp(-u * 14) * (0.8 if j % 4 else 1.0)
pad = lp(pad.astype(np.float64), 0.035) * pump
# hi-hat en contratiempos y patada suave en 1 y 3
hat = np.zeros(n); kick = np.zeros(n)
for j in range(int(dur / beat) + 1):
    s = int((j + 0.5) * beat * SR); e = min(n, s + int(0.05 * SR))
    if s < n:
        u = np.arange(e - s) / SR
        noise = rng.standard_normal(e - s); noise = noise - lp(noise, 0.5)
        hat[s:e] += 0.05 * noise * np.exp(-u * 60)
    if j % 2 == 0:
        s = int(j * beat * SR); e = min(n, s + int(0.3 * SR))
        if s < n:
            u = np.arange(e - s) / SR
            kick[s:e] += 0.45 * np.sin(2 * np.pi * (45 * u + 60 / 18 * (1 - np.exp(-u * 18)))) * np.exp(-u * 9)
intro = np.clip(t / (2 * bar8 / 4), 0, 1)  # pad, bajo y patada entran en ~2.4 s
body = (pad + bass + kick) * intro * pump + hat * intro
mono = body + arp
# eco estéreo del arpegio
d = int(beat * 0.75 * SR); echo = np.zeros(n); echo[d:] = arp[:-d] * 0.35
mix[:, 0] = mono + echo; mix[:, 1] = mono + np.roll(echo, int(0.012 * SR))
mix = mix[: int(dur * SR)]
fade = int(1.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
mix /= np.abs(mix).max() / 0.7
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-b:a", "160k", out],
               input=mix.astype(np.float32).tobytes(), check=True)
print("ok", out)
