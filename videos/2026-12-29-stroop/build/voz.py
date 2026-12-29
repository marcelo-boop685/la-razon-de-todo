# Stroop: "Di el color. No leas." + PRUEBA (sin voz) + explicación. Escribe assets/voz.mp3, assets/words.json, build/prueba.json
import json, subprocess, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
W = [("Di",0,0.12),("el",0.16,0.22),("color.",0.24,0.64),("No",0.88,1.16),("leas.",1.2,1.68),
("¿Te",2.16,2.24),("trabaste?",2.32,2.84),("Es",3.28,3.44),("normal.",3.52,3.98),("Tu",4.32,4.4),("cerebro",4.44,4.8),("lee",4.92,5.04),("solo,",5.12,5.44),("aunque",5.64,5.92),("no",6,6.08),("se",6.16,6.24),("lo",6.28,6.32),("pidas.",6.4,6.8),
("Para",7.28,7.44),("decir",7.52,7.68),("el",7.72,7.76),("color,",7.84,8.2),("tiene",8.36,8.48),("que",8.56,8.72),("frenar",8.76,9.2),("la",9.24,9.28),("lectura...",9.36,9.86),("y",10.28,10.32),("eso",10.4,10.64),("le",10.68,10.72),("cuesta.",10.8,11.15),
("Lo",11.68,11.76),("descubrió",11.84,12.16),("un",12.2,12.24),("psicólogo",12.28,12.72),("en",12.8,12.88),("1935,",12.96,14.35),("y",14.72,14.8),("hoy",14.84,15.04),("se",15.12,15.2),("usa",15.28,15.36),("para",15.44,15.6),("medir",15.68,15.84),("qué",16,16.16),("tan",16.24,16.32),("concentrado",16.4,16.88),("estás.",16.96,17.36),
("¿Cuántas",17.92,18.16),("fallaste?",18.24,18.65),("Comenta",19.12,19.44),("tu",19.48,19.52),("número...",19.6,19.93),("y",20.44,20.56),("pásaselo",20.6,21.04),("a",21.08,21.12),("alguien",21.2,21.44),("para",21.52,21.6),("que",21.68,21.76),("lo",21.8,21.84),("diga",21.92,22.08),("en",22.12,22.16),("voz",22.2,22.32),("alta.",22.4,22.66),
("¿Otra",23.12,23.36),("vez?",23.52,23.71),("Más",24.16,24.32),("rápido.",24.4,24.68)]
A0, A1 = 0.0, 1.95       # "Di el color. No leas."
B0 = 1.95                 # resto
T1 = 0.08                 # inicio de la voz
# prueba: 8 palabras; la 1.ª (ROJO en azul) ya está desde el cuadro 0
PRUEBA = [("ROJO","azul"),("VERDE","rojo"),("AZUL","amarillo"),("AMARILLO","verde"),("ROJO","amarillo"),("AZUL","rojo"),("VERDE","azul"),("AMARILLO","rojo")]
DUR = [None, 1.15, 1.0, 0.9, 0.8, 0.7, 0.62, 0.55]
P0 = T1 + (A1 - A0) + 0.05   # empieza la prueba rápida
starts = [0.0]; t = P0
for d in DUR[1:]: starts.append(round(t, 3)); t += d
PEND = round(t, 3)           # fin de la prueba
TB = PEND + 0.35             # vuelve la voz
END = round(TB + (24.999 - B0) + 0.15, 2)
f = [f"[0:a]atrim={A0}:{A1},asetpts=PTS-STARTPTS,afade=t=out:st={A1-A0-0.03}:d=0.03,adelay={int(T1*1000)}|{int(T1*1000)}[a]",
     f"[1:a]atrim={B0},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,adelay={int(TB*1000)}|{int(TB*1000)}[b]",
     f"[a][b]amix=inputs=2:normalize=0,apad=whole_dur={END},loudnorm=I=-16:TP=-1.5:LRA=11[o]"]
src = str(R / "build" / "voz-cruda.mp3")
subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",src,"-i",src,"-filter_complex",";".join(f),"-map","[o]","-ar","44100","-ac","2",str(R/"assets"/"voz.mp3")],check=True)
words = []
for txt, s, e in W:
    off = T1 - A0 if s < A1 else TB - B0
    words.append({"who": "chuy", "text": txt, "start": round(s + off, 3), "end": round(e + off, 3), "brk": txt[-1] in ".?!:,"})
json.dump(words, open(R/"assets"/"words.json","w"), ensure_ascii=False, indent=0)
json.dump({"total": END, "p0": P0, "pend": PEND, "tb": TB, "prueba": [{"palabra": p, "color": c, "start": s} for (p, c), s in zip(PRUEBA, starts)]}, open(R/"build"/"prueba.json","w"), ensure_ascii=False, indent=1)
print("END", END, "prueba", P0, "->", PEND, "voz vuelve", TB)
