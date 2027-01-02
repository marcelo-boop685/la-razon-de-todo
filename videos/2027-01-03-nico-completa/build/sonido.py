# Mezcla completa: voz (si ya existe assets/voz.mp3) + ambiente + efectos. Ruido, viento y notas hechos con numpy; golpes y pasos de la carpeta sfx.
import numpy as np, subprocess, wave, os, json
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); S=R+'/../2026-12-31-mineros/assets/sfx/'
TW=json.load(open(R+'/assets/tiempos.json')); VX,VY=zip(*TW['V']); real=lambda a: float(np.interp(a,VY,VX)) # del montaje al segundo real
sr=48000; D=TW['D']; N=int(sr*D); t=np.arange(N)/sr; rng=np.random.default_rng(4)
def band(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); g=1/(1+(f/hi)**4)*(1-1/(1+(f/max(lo,1))**4)); return np.fft.irfft(X*g,len(x))
def ns(lo,hi): y=band(rng.standard_normal(N),lo,hi); return y/(np.abs(y).max())
def env(*p): return np.interp(t,[a for a,_ in p],[b for _,b in p],left=0,right=0)
C={}
def sf(n):
    if n not in C:
        r=subprocess.run(['ffmpeg','-v','error','-i',S+n+'.wav','-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout; y=np.frombuffer(r,np.float32).reshape(-1,2).T; C[n]=y/max(1e-6,np.abs(y).max())
    return C[n]
out=np.zeros((2,N)); mus=np.zeros((2,N))
def put(n,at,v,dur=None,rate=1.0,pan=0,fi=0,bus=None):
    y=sf(n)
    if rate!=1: i=np.arange(0,y.shape[1]-1,rate); y=np.stack([np.interp(i,np.arange(y.shape[1]),c) for c in y])
    y=y.copy()
    if dur: y=y[:,:int(dur*sr)]; k=min(y.shape[1],int(.15*sr)); y[:,-k:]*=np.linspace(1,0,k)
    if fi: k=min(y.shape[1],int(fi*sr)); y[:,:k]*=np.linspace(0,1,k)
    a=int(at*sr); y=y[:,:N-a]; b=out if bus is None else bus; b[0,a:a+y.shape[1]]+=y[0]*v*(1-max(0,pan)); b[1,a:a+y.shape[1]]+=y[1]*v*(1+min(0,pan))
def nota(f,a,b,v,at=1.2,re=1.5,br=3,pan=0,vib=.003):
    e=np.clip((t-a)/at,0,1)*np.clip((b+re-t)/re,0,1); i=e>0; tt=t[i]; y=sum(np.sin(2*np.pi*f*h*tt*(1+(h%2)*.0006)+vib*f/5*np.sin(2*np.pi*5*tt)+h)/h**(1.3+br*.25) for h in range(1,7)); y*=e[i]**1.4*v; mus[0,i]+=y*(1-max(0,pan)); mus[1,i]+=y*(1+min(0,pan))
# efectos en los segundos de build/4-plan.js
import re
P=put
def ruido(lo,hi,e,v):
    for c in range(2): out[c]+=ns(lo,hi)*e*v
def risa(a,n=3,v=.3):
    for i in range(n): P('risa',a+i*.16,v,dur=.3,rate=1-.07*i)
def serie(n,a,b,k,v,r0=1,dr=.05,**o):
    for i in range(k): P(n,a+(b-a)*i/k,v,rate=r0+dr*i,**o)
cortes=[float(x) for x in re.findall(r"\[(\d+(?:\.\d+)?), (?:C\d|N\.)",open(R+'/build/4-plan.js').read())]
WH=['v_whsoft','v_whcine','v_whsand','v_whblade']
for i,c in enumerate(cortes[1:]): P(WH[i%4],max(0,c-.1),.24,dur=.7)
def caida(a,b,v=1): # elevador que cae
    ruido(60,260,env((a,.6),(a+.3,.9),(b-.05,1.2),(b,0)),.5*v); ruido(900,4500,env((a,.15),(b-.05,.5),(b,0)),.3*v); P('v_metal',a,.45*v)
    ch=np.interp(t,[a,b],[1150,320]); out[:]+=np.sin(2*np.pi*np.cumsum(ch*(1+.02*np.sin(2*np.pi*9*t)))/sr)*env((a,0),(a+.1,.05),(b-.1,.08),(b,0))*v
def pum(a): P('impacto',a,.95); P('boom',a,.8); P('v_subdrop',a+.02,.7); P('vidrio',a+.05,.4); P('v_metal',a+.08,.5,rate=.7)
# 1) inicio
caida(0,4.3); P('v_corte',0,.5); P('chillido',.15,.35)
for i,c in enumerate((1.8,2.25,2.83)): P('v_golpe',c,.7,rate=1-.08*i); P('v_sello',c,.45)
P('chisporroteo',3.3,.3,dur=1.0); P('v_portazo',3.5,.5); P('v_pop',3.85,.4)
P('rebobina',4.35,.55,dur=.4); P('click',4.35,.8); P('v_pop',5.58,.55); P('boing',5.5,.25,dur=.4); P('rebobina',6.05,.45,dur=1.2); P('v_pop',7.95,.5)
# 2) la torre y el piso uno
ruido(300,2500,env((8.8,0),(9.6,.5),(10.4,.1),(10.6,0)),.25); P('ding',10.4,.25); P('v_pop',11.55,.45); P('v_sello',14.42,.5)
ruido(1500,7000,env((15.6,0),(15.7,.6),(17.1,.6),(17.25,0)),.3); P('v_pop',16.0,.4); serie('chisporroteo',17.3,19.1,4,.22,dur=.25); P('v_beep',17.35,.08,dur=.9,rate=.5)
P('chillido',20.35,.3); P('v_pop',21.3,.45); P('ding',21.85,.25); P('error',22.25,.25,dur=.4)
serie('v_pop',22.6,25.0,11,.16,.8,.05,dur=.15); P('v_sello',25.05,.45); P('v_alerta',25.55,.25,dur=.4); P('boing',26.25,.35,dur=.5); P('gemido',26.5,.3,dur=.5,rate=1.4); serie('v_golpe',26.5,27.1,3,.3)
# 3) Maximo
P('magia',27.3,.35,dur=1.0); P('v_brillo',29.3,.45); P('v_pop',29.35,.45); P('v_gota',30.3,.4); P('v_gota',30.6,.3,rate=1.2); ruido(80,900,env((31.1,0),(31.25,.7),(31.9,.7),(32.05,0))*(.6+.4*np.sign(np.sin(2*np.pi*13*t))),.3)
P('ding',33.2,.4); P('v_brillo',33.3,.45); P('v_pin',35.1,.4); P('v_riser',35.8,.25,dur=1.0); risa(37.0,5,.32); P('v_pop',38.1,.45); P('ding',38.15,.3)
for c in (39.1,39.51,39.81,40.03,40.34): P('tic',c,.35)
risa(40.45,4,.22); P('chillido',40.5,.2)
# 4) lo empiezan a seguir y sube
for i,c in enumerate((41.97,42.19,42.45,42.55,42.7,42.87,42.98,43.08,43.16)): P('ding',c,.14,rate=.9*2**(i/12),dur=.3); P('v_pop',c,.25,rate=1+.05*i)
for i,c in enumerate((43.67,44.0,44.28,44.51,44.69,44.85,44.99,45.11,45.22)): P('ding',c,.14,rate=.95*2**(i/12),dur=.3); P('v_pop',c,.25,rate=1+.05*i)
for c,k in ((45.5,.9),(46.22,1.1),(46.88,1.3)): P('v_whcine',c-.35,.35,dur=.5); P('ding',c,.35,rate=k); P('v_sello',c,.45)
P('aplauso',46.95,.3,dur=1.1); P('v_brillo',46.95,.45); P('v_pop',49.1,.5); P('chillido',48.7,.2); P('v_pop',49.65,.4)
ruido(1500,7000,env((50.15,0),(50.25,.5),(50.75,.5),(50.85,0)),.25); P('ding',50.95,.3); P('v_pop',52.3,.4); P('v_brillo',52.5,.4)
# 5) la puerta negra y el elevador viejo
P('v_corazon',53.7,.5,dur=1.6) if os.path.exists(S+'v_corazon.wav') else None; serie('v_golpe',53.8,55.2,4,.28,.6,-.02); P('v_braam',55.4,.5,dur=.9); P('error',56.95,.25,dur=.4); P('v_sello',58.07,.6); P('v_alerta',58.1,.25,dur=.5)
P('v_puerta',59.5,.45); P('gemido',59.7,.25,dur=.9,rate=.7); P('v_boomtail',60.85,.5,rate=.8); P('v_pop',61.4,.35); P('v_pop',62.2,.35); P('v_beep',62.9,.2,dur=.25); P('v_pop',63.15,.4)
P('click',64.28,1.0); P('v_golpe',64.3,.5); caida(64.95,67.88); P('chillido',65.1,.3); P('v_portazo',66.95,.5); P('v_pop',67.3,.4); pum(67.9)
serie('ding',68.3,69.1,5,.08,1.7,.05,dur=.2); P('v_puerta',68.5,.3); P('v_boomtail',69.6,.6,rate=.8); P('v_gota',69.8,.35); P('boing',70.0,.2,dur=.3); P('click',70.4,.8)
P('v_sello',70.85,.5); P('v_murmullo',70.6,.28,dur=2.6,fi=.3); P('v_pop',72.15,.45); P('error',72.62,.3,dur=.6)
# 6) la señora, la foto
P('v_pop',74.5,.35); serie('v_golpe',76.4,78.4,6,.3,1.1,-.08); P('v_subdrop',78.5,.45); P('v_pop',80.75,.35); P('v_pagina',80.8,.45); P('v_braam',81.5,.55,dur=.8); P('fijar',81.9,.3); P('v_golpe',82.45,.6,rate=.8); P('v_sello',83.1,.5); serie('boing',84.05,84.45,3,.22,1,.15,dur=.3)
# 7) cable, cuarto, caja
P('chillido',85.4,.3); 
for c in (85.65,86.5): P('gemido',c,.25,dur=.35,rate=1.5); P('v_metal',c+.05,.18,rate=1.4)
P('v_riser',87.05,.4,dur=1.5); serie('v_pop',87.1,88.5,11,.22,.8,.07,dur=.2); P('v_brillo',88.62,.4); P('v_maquina',88.65,.28,dur=1.1); serie('v_pop',89.85,91.0,10,.22,1.5,-.07,dur=.2); P('v_golpe',91.1,.5); P('v_pop',91.75,.4)
P('v_puerta2',92.95,.5); P('magia',93.5,.35,dur=.9); P('v_pagina',94.45,.45); serie('pop2',94.5,95.7,10,.2,.9,.03); P('v_sello',94.9,.4); serie('v_pop',95.85,96.7,5,.28,.75,.1)
P('v_braam',97.1,.6,dur=1.3); P('impacto',97.1,.5); P('v_sello',97.4,.65); risa(97.7,6,.25); serie('v_pop',97.3,98.9,8,.18,1.3,.04)
# 8) las palancas
P('v_portazo',99.2,.45); P('v_portazo',99.45,.45,rate=1.1); P('v_pop',100.15,.4); P('v_golpe',100.9,.55); P('jet',101.2,.28,dur=1.4); P('aplauso',102.75,.25,dur=.9); P('v_brillo',102.7,.45); P('v_golpe',103.75,.55); serie('v_pop',104.25,105.6,14,.15,1,.03); P('v_risas',105.0,.2,dur=1.1); P('v_subdrop',106.15,.45); P('grillos',106.4,.3,dur=1.5,fi=.1)
for i in range(6): P('v_golpe',108.0+i*.38,.22,rate=.6) # latido
P('v_riser',109.3,.45,dur=1.6); P('gemido',110.4,.3,dur=.5,rate=.8); P('v_portazo',110.95,.9); P('impacto',110.95,.7); P('v_metal',110.97,.5); P('v_brillo',111.35,.6)
serie('v_pop',111.55,112.8,18,.18,1,.03); serie('ding',111.55,112.8,9,.07,1,.08,dur=.25); P('v_risas',111.9,.25,dur=1.1); P('aplauso',112.0,.25,dur=1.0)
for i in range(3): P('v_whcine',112.9+i*.76,.3,dur=.7); P('ding',113.1+i*.76,.3,rate=1+.12*i)
P('v_subdrop',115.1,.4); P('v_portazo',115.15,.35,rate=.8); P('grillos',115.3,.38,dur=2.2,fi=.1)
# 9) el celular de Nico
P('ding',117.95,.75); P('v_vibra',117.95,.4,dur=.5) if os.path.exists(S+'v_vibra.wav') else None; P('ding',119.6,.45,rate=1.0); P('v_pop',119.6,.5); P('ding',120.56,.5,rate=1.12); P('v_pop',120.56,.5)
serie('ding',121.5,122.0,10,.13,1.1,.07,dur=.25); P('correcto',121.9,.3); serie('v_pop',122.05,122.5,6,.35,.9,.08); P('v_sello',122.25,.45); P('v_risas',122.4,.25,dur=1.0); P('v_murmullo',123.2,.3,dur=1.6,fi=.1); serie('v_pop',123.3,124.8,9,.22,.9,.05)
serie('chisporroteo',125.2,125.5,2,.3,dur=.2); P('v_portazo',125.55,.7); P('v_maquina',125.6,.35,dur=.8); P('v_metal',125.55,.4)
P('v_riser',126.2,.5,dur=2.4)
for c,k in ((126.47,.85),(126.93,1.0),(127.85,1.15),(128.6,1.35)): P('ding',c,.38,rate=k); P('v_sello',c,.45); P('v_whcine',c-.35,.35,dur=.5)
P('aplauso',128.7,.45,dur=1.4); P('v_brillo',128.65,.6); P('v_boomtail',128.62,.4)
# 10) Maximo cae y el final
P('jet',129.6,.2,dur=1.2); P('click',130.9,.7); caida(130.95,132.3,.7); P('chillido',131.0,.25,rate=.7); P('v_alerta',132.35,.3,dur=.5); serie('v_pop',132.4,133.4,12,.22,1.6,-.07); P('error',133.3,.35,dur=.4); caida(133.5,134.22,.9); pum(134.25)
serie('ding',134.6,135.0,4,.08,1.7,.05,dur=.2); P('grillos',135.15,.3,dur=1.0,fi=.1); P('ding',136.15,.6)
for c in (136.87,137.25,137.55,137.75,138.05): P('tic',c,.35)
P('v_pop',138.05,.5); P('click',141.58,.9); P('v_pop',141.62,.5); P('ding',142.4,.55); P('correcto',142.42,.35); P('v_brillo',142.45,.5); P('magia',143.45,.3,dur=1.0); P('v_pop',144.87,.5); P('chillido',144.2,.15)
P('v_pop',145.75,.5); P('swipe',145.6,.3); P('v_pop',146.87,.6); P('correcto',146.9,.22); P('v_pop',148.25,.6,rate=.9); P('error',148.3,.18,dur=.3); P('v_brillo',149.9,.3)
# ---------- musica: cuento en lo normal, notas graves en lo tenso
for a0,n0 in ((0,22),(64.95,15)):
    for i in range(n0): nota([65.4,69.3,65.4,77.8][i%4]*2,a0+.02+i*.19,a0+.02+i*.19+.1,.07+.002*i,at=.01,re=.07,br=4,pan=.2*(-1)**i)
for a0,b0,f in ((53.6,59.3,55),(59.4,64.9,58.3),(68.3,75,55),(75,84,51.9),(84,87,55),(91.1,93.2,58.3),(106.2,110.9,49),(134.6,138.7,51.9)): nota(f,a0,b0,.05,at=.5,re=.2,br=5); nota(f*1.498,a0+.4,b0,.022,at=.8,re=.2,br=4); nota(f*2.38,a0+1,b0,.014,at=1.2,re=.2,br=3)
for a0,b0,fs in ((115.2,118,(220,261.6)),(138.9,145.5,(174.6,220,261.6,329.6))): # momento tierno
    for f in fs: nota(f,a0,b0,.018,at=.8,re=.5,br=1)
m=R+'/assets/cuento.mp3'; subprocess.run(['python3',R+'/build/musica.py',str(D+1),m],check=True)
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',m,'-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).T; os.remove(m)
L=min(N,y.shape[1]); out[:,:L]+=y[:,:L]*.34*env((6,0),(6.3,1),(53.3,1),(53.7,.12),(59.3,.12),(64.9,.0),(68.3,0),(75,.15),(84,.2),(85.4,.55),(91,.55),(91.3,.25),(94,.8),(97,.6),(99,.6),(100.8,.9),(106,.9),(106.2,.1),(111.3,0),(111.5,1.15),(115,1.1),(115.2,.1),(118.8,.1),(119.5,.8),(124.8,1),(126.1,1.2),(129.6,1.2),(132.3,.5),(133.5,.2),(134.2,0),(138.8,.1),(140,.6),(145.5,.8),(145.8,1),(151,1))[:L]
fb=np.zeros((2,N)) # eco de sala
for d,g in ((.061,.5),(.097,.42),(.149,.34),(.211,.26),(.307,.18),(.433,.12)):
    k=int(d*sr); fb[0,k:]+=mus[1,:-k]*g; fb[1,k:]+=mus[0,:-k]*g
mus=mus+fb*.7
# ---------- voz, y el resto baja cuando habla
V=np.zeros(N)
if os.path.exists(R+'/assets/voz.mp3'):
    v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'/assets/voz.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32); V[:min(N,len(v))]=v[:N]
w=int(.03*sr); e=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same')); hb=np.convolve(np.clip(e/.05,0,1),np.ones(int(.22*sr))/int(.22*sr),'same'); duck=1-.62*np.clip(hb*1.3,0,1)
fon=(np.tanh(out*.8)*.7+np.tanh(mus*.9)*.7)*duck; mz=V*1.25+fon
q=lambda x: round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1); print('voz | fondo por frase'); G=json.load(open(R+'/assets/words.json')); i=0
for n in G['NF']: a,b=G['W'][i]['s'],G['W'][i+n-1]['e']; print(' '.join(w['t'] for w in G['W'][i:i+n]),q(1.25*V[int(a*sr):int(b*sr)]),q(fon[:,int(a*sr):int(b*sr)]),end=' · '); i+=n
mz[:,-int(.3*sr):]*=np.linspace(1,0,int(.3*sr)); mz=np.tanh(mz*1.05)*.92
w=wave.open(R+'/assets/mezcla.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(mz,-1,1).T*32767).astype('<i2').tobytes()); w.close()
