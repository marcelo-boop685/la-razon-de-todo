"""Música de cuento, suave (como la referencia): piano cálido + colchón de cuerdas + campanita, Am F C G, 80 bpm, con reverb.
Uso: python3 musica.py SEG salida.mp3"""
import sys, subprocess, numpy as np
SR = 44100; dur = float(sys.argv[1]); out = sys.argv[2]
rng = np.random.default_rng(7); bpm = 100; b = 60 / bpm; n = int((dur + 3) * SR); L = np.zeros(n); Rr = np.zeros(n)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def add(buf, a, s):
    if a >= n: return
    s = s[:n - a]; buf[a:a + len(s)] += s
def piano(t0, m, amp, pan=0.0, d=2.6):
    a = int(t0 * SR); tt = np.arange(int(d * SR)) / SR; f = hz(m)
    s = sum(h ** -1.6 * np.sin(2 * np.pi * f * h * tt * (1 + 0.0004 * h)) * np.exp(-tt * (1.6 + 0.9 * h)) for h in range(1, 7))
    s *= np.minimum(tt / 0.006, 1) * amp; add(L, a, s * (1 - pan) ); add(Rr, a, s * (1 + pan))
def pad(t0, ms, d, amp):
    a = int(t0 * SR); tt = np.arange(int(d * SR)) / SR; env = np.minimum(tt / 1.2, 1) * np.minimum((d - tt) / 1.0, 1).clip(0)
    for i, m in enumerate(ms):
        f = hz(m); s = sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * tt + np.sin(2 * np.pi * 4.8 * tt) * 0.02) for k in range(4))
        s2 = sum((0.5 ** k) * np.sin(2 * np.pi * f * 1.003 * (k + 1) * tt) for k in range(4))
        add(L, a, s * env * amp); add(Rr, a, s2 * env * amp)
def bell(t0, m, amp):
    a = int(t0 * SR); tt = np.arange(int(2.0 * SR)) / SR; f = hz(m)
    s = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 4)) * np.exp(-tt * 2.2) * amp; add(L, a, s * 0.8); add(Rr, a, s * 1.2)
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
arp = [0, 1, 2, 1, 2, 1, 0, 2]
mel = [76, None, 74, 72, None, 72, 71, None, 72, None, 69, None, 67, None, 71, None]
bar = 4 * b; k = 0; t0 = 0.0
while t0 < dur:
    ch = prog[k % 4]
    piano(t0, ch[0] - 12, 0.30, -0.1, 3.5); pad(t0, [ch[0], ch[1], ch[2]], bar + 0.6, 0.022)
    for i, j in enumerate(arp): piano(t0 + i * b / 2, ch[j] + 12, 0.13 if i else 0.16, 0.25 * (1 if i % 2 else -1))
    if k >= 2:
        for i in range(4):
            m = mel[(k * 4 + i) % 16]
            if m: bell(t0 + i * b, m + 12, 0.035)
    k += 1; t0 += bar
# reverb simple (retardos con realimentación)
def rev(x):
    y = x.copy()
    for d, g in [(0.0297, 0.5), (0.0371, 0.46), (0.0411, 0.44), (0.0437, 0.42)]:
        D = int(d * SR); z = x.copy()
        for i in range(1, 12): z[D * i:] += x[:-D * i] * (g ** i) if D * i < len(x) else 0
        y += z * 0.18
    return y
L, Rr = rev(L), rev(Rr)
m = int(dur * SR); L, Rr = L[:m], Rr[:m]; fade = np.minimum(1, (m - np.arange(m)) / (2.0 * SR)) * np.minimum(1, np.arange(m) / (0.4 * SR))
st = np.stack([L * fade, Rr * fade], 1); st = st / np.abs(st).max() * 0.8
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-b:a", "160k", out], input=st.astype(np.float32).tobytes(), check=True)
