# Acomoda la voz de Antonio: mete silencios de suspenso, sube los susurros, saca el tiempo de cada palabra
# y crea assets/tiempos.json, que estira el video para que cada escena caiga con su frase.
import json,os,re,subprocess,wave
import numpy as np
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); sr=48000
exec(open(R+'/build/frases.py').read().split('W=[]')[0]) # F: las frases (subtítulos)
# inicio y fin de cada palabra en la toma original (los da ElevenLabs)
T='.069,.16 .2,.4 .48,.56 .64,1.2 1.44,1.6 1.68,1.72 1.76,1.84 1.96,2.48 2.707,2.76 2.8,2.88 2.96,3.2 3.28,3.36 3.44,3.76 3.8,3.84 3.92,4.36 5.68,6 6.12,6.24 6.32,6.92 7.2,7.44 7.52,7.6 7.64,7.92 8,8.64 8.88,9.64 10.05,10.1 10.12,10.32 10.61,11.28 11.6,11.84 11.92,12 12.04,12.84 13.013,13.04 13.08,13.28 13.36,13.44 13.48,14.08 14.4,14.64 14.68,15.26 15.904,16.56 16.88,17.04 17.08,17.12 17.2,17.387 17.413,17.44 17.52,18.04 18.08,18.16 18.24,18.76 19.04,19.52 19.6,19.68 19.76,20.49 20.95,21.12 21.2,21.48 21.52,21.6 21.68,22.1 22.6,22.88 22.96,23.2 23.28,23.6 23.92,24.08 24.16,24.2 24.24,24.7 25.173,25.2 25.28,25.44 25.5,25.86 26.24,26.32 26.4,26.7 27.107,27.28 27.4,27.8 28.229,28.4 28.44,28.64 28.72,28.8 28.88,29.2 29.5,29.7 29.92,30.16 30.28,30.72 30.773,30.88 30.92,30.96 31.04,31.6 32,32.16 32.28,32.6 33.04,33.8 34.4,34.48 34.56,34.9 35.36,35.6 35.68,36.1 36.48,36.8 36.88,37.35 37.82,37.867 37.893,38.3 38.853,38.88 38.96,39.12 39.2,39.28 39.36,39.7 40.08,40.4 40.45,40.7 41.2,41.28 41.36,41.44 41.52,41.6 41.64,41.96 42,42.16 42.2,42.55 43.03,43.12 43.2,43.9 44.311,44.4 44.48,44.56 44.64,44.72 44.76,45.05 45.6,45.68 45.72,45.76 45.84,46.08 46.16,46.7 47.2,47.28 47.36,47.44 47.52,47.95 48.4,48.56 48.64,48.72 48.8,49.12 49.589,49.653 49.68,49.76 49.84,50.5 51.05,51.25 51.67,51.93 52.43,52.66 53.06,53.5'
T=[tuple(map(float,x.split(','))) for x in T.split()]
INS=[(15.55,.45),(38.48,.25),(39.87,.35),(40.9,.5),(42.75,.75),(44.08,.45),(49.35,.45)] # (segundo de la toma, silencio extra)
mv=lambda t: t+sum(d for a,d in INS if t>a)
NF=[len(f.split()) for _,_,f in F]; pal=' '.join(f for _,_,f in F).split(); assert len(pal)==len(T),(len(pal),len(T))
W=[{'t':p,'s':round(mv(a),3),'e':round(mv(b),3)} for p,(a,b) in zip(pal,T)]
json.dump({'NF':NF,'W':W},open(R+'/assets/words.json','w'),ensure_ascii=False)
# (segundo de la toma, segundo del montaje sin voz); entre punto y punto el video va un poco más lento o rápido
A=[(0,0),(1.4,1.42),(2.62,2.6),(4.42,4.72),(5.4,5.3),(7.2,6.8),(8.88,8.18),(10,9.3),(11.45,10.4),(12.9,12.1),(14.68,14.1),(15.3,14.72),(15.84,15),(18.1,16.7),(18.95,17.45),(20.9,18.9),(22.55,20.65),(25.1,22.9),(26.25,24.1),(28.15,26.05),(29.95,27.75),(31.95,29.4),(34.33,31.4),(35.3,32.63),(36.43,33.83),(37.75,35.25),(38.9,36.75),(39.4,37.2),(40.05,37.75),(40.7,38.2),(41.1,39.05),(41.62,39.8),(42.1,40.2),(43,40.95),(44.28,42.25),(45.55,43.25),(46.75,44.8),(47.95,46.1),(48.4,46.8),(48.95,47.9),(49.55,49.15),(51.05,50.85),(52.43,51.85),(53.6,53.0)]
V=[(round(mv(a),3),b) for a,b in A]; D=round(V[-1][0]+.55,1); V.append((D,53.4))
json.dump({'D':D,'V':V},open(R+'/assets/tiempos.json','w'))
v=[round((b[1]-a[1])/(b[0]-a[0]),2) for a,b in zip(V,V[1:])]; print('dura',D,'| velocidades',v)
raw=subprocess.run(['ffmpeg','-v','error','-i',R+'/build/voz-antonio.mp3','-af','loudnorm=I=-16:TP=-1.5:LRA=14','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout; x=np.frombuffer(raw,np.float32).copy()
t=np.arange(len(x))/sr; db=np.zeros(len(x)); i=0 # los susurros suben para que se oigan en el celular
for n,(_,_,f) in zip(NF,F):
    a,b=T[i][0],T[i+n-1][1]; i+=n; s=x[int(a*sr):int(b*sr)]; r=20*np.log10(np.sqrt((s**2).mean())+1e-9); g=float(np.clip((-17-r)*.85,-1,17)); db[int(max(0,a-.05)*sr):int((b+.15)*sr)]=g; print(f'{f} {r:.0f}dB {g:+.1f}',end=' · ')
k=int(.06*sr); db=np.convolve(db,np.ones(k)/k,'same'); x=x*10**(db/20)
o=[];p=0
for a,d in INS: j=int(a*sr); o+=[x[p:j],np.zeros(int(d*sr),np.float32)]; p=j
y=np.tanh(np.concatenate(o+[x[p:]])*.95)
w=wave.open(R+'/build/voz.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-y','-v','error','-i',R+'/build/voz.wav','-b:a','192k',R+'/assets/voz.mp3'],check=True); os.remove(R+'/build/voz.wav')
