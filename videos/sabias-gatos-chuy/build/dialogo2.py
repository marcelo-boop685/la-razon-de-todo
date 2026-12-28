# Plática v2 (~42 s): intercala Lalo (Adam) y Don Chuy (Antonio) con los tiempos de ElevenLabs.
import json, subprocess
SEG = [  # (quien, inicio, fin en su audio crudo, pausa después)
 ("lalo",0.00,1.68,0.08),   # ¡Se cae, se cae!
 ("chuy",0.00,0.76,0.70),   # Cae parado.   (pausa: el gato aterriza)
 ("lalo",1.70,2.92,0.08),   # Pura suerte.
 ("chuy",0.76,13.10,0.10),  # Suerte es creer... / giroscopio / torso-cadera
 ("lalo",2.95,4.02,0.08),   # ¿Y sin cola?
 ("chuy",13.10,26.12,0.10), # Igual... / Nueva York
 ("lalo",4.02,6.03,0.08),   # Chale... ¿y el puesto?
 ("chuy",26.12,33.80,0.0),  # Ponle malla / cierre A-B
]
t=0.12; ins=[]; f=[]; plan=[]
for k,(w,a,b,g) in enumerate(SEG):
    ins += ["-i",f"build/{w}2-crudo.mp3"]
    d=b-a
    f.append(f"[{k}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={d-0.03}:d=0.03,adelay={int(t*1000)}|{int(t*1000)}[s{k}]")
    plan.append({"who":w,"src":[a,b],"start":round(t,3),"end":round(t+d,3)}); t+=d+g
total=round(t+0.35,2)
f.append("".join(f"[s{k}]" for k in range(len(SEG)))+f"amix=inputs={len(SEG)}:normalize=0,apad=whole_dur={total},loudnorm=I=-16:TP=-1.5:LRA=11[o]")
subprocess.run(["ffmpeg","-nostdin","-v","error","-y",*ins,"-filter_complex",";".join(f),"-map","[o]","-ar","44100","-ac","2","assets/voz.mp3"],check=True)
json.dump({"total":total,"segs":plan},open("build/lineas2.json","w"),indent=1)
print("total",total)
