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
# los tiempos de aqui abajo son los del montaje (2-tomas.js); real() los pasa al segundo real cuando haya voz
put0=put; env00=env; nota0=nota
def P(n,at,*a,**k): put0(n,real(at),*a,**k)
def env(*p): return env00(*[(real(a),b) for a,b in p])
def nota(f,a,b,v,**k): nota0(f,real(a),real(b),v,**k)
def ruido(lo,hi,e,v):
    for c in range(2): out[c]+=ns(lo,hi)*e*v
def risa(a,n=3,v=.3):
    for i in range(n): P('risa',a+i*.16,v,dur=.3,rate=1-.07*i)
# cada cambio de toma lleva su soplo
WH=['v_whsoft','v_whcine','v_whsand','v_whblade']
for i,a in enumerate((1.2,2.8,6.8,7.98,9.55,11.25,11.97,14.42,15.9,16.48,17.72,18.82,20.1,21.62,23.48,25.12,26.35,27.95,29.48,31.42,32.94,33.64,34.86,36.85,38.75)): P(WH[i%4],max(0,a-.1),.36,dur=.8)
# 1) la caida
ruido(60,260,env((0,.7),(2.8,1.0),(4.15,1.3),(4.22,0)),.6); ruido(900,4500,env((0,.18),(2.8,.3),(4.15,.6),(4.2,0)),.35)
ch=np.interp(t,[0,real(1.2),real(4.2)],[1150,980,300]); out+=np.sin(2*np.pi*np.cumsum(ch*(1+.02*np.sin(2*np.pi*9*t)))/sr)*env((0,.0),(.1,.06),(1.2,.05),(2.8,.07),(4.1,.09),(4.2,0))
P('v_metal',0,.5); P('v_corte',0,.6); P('chillido',.15,.45); P('chillido',.7,.35,rate=1.15)
for i in range(6): P('v_beep',.22*i+.02,.14,dur=.12,rate=1.2-.05*i)
for i,a in enumerate((1.6,2.0,2.4)): P('v_golpe',a,.75,rate=1-.08*i); P('v_sello',a,.5); P('v_beep',a,.3,rate=1-.14*i,dur=.25)
P('chisporroteo',2.85,.35,dur=1.35); P('v_riser',2.85,.5,dur=1.35); P('v_portazo',3.02,.6); P('v_pop',3.35,.5); P('chillido',3.5,.35)
P('impacto',4.22,1.0); P('boom',4.22,.9); P('v_subdrop',4.24,.8); P('vidrio',4.27,.45); P('v_metal',4.3,.6,rate=.7)
# 2) puertas, oscuro, gente
for i in range(5): P('ding',4.62+i*.16,.1,rate=1.7+.16*(i%3),dur=.2)
P('v_puerta',4.8,.36); P('gemido',4.95,.16,dur=.7,rate=.7); P('v_boomtail',5.78,.7,rate=.8)
for a in (6.08,6.56): P('pop1',a,.4)
P('v_gota',6.0,.35); P('boing',6.22,.25,dur=.35); P('click',6.72,.9); P('v_brillo',6.8,.3); P('v_sello',7.1,.6); P('v_murmullo',7.0,.3,dur=2.4,fi=.3)
P('v_pop',8.35,.6); P('error',8.75,.35,dur=.6); P('v_alerta',8.78,.3,dur=.5)
# 3) Nico y la regla
P('rebobina',9.5,.28,dur=.45); P('boing',10.5,.3,dur=.5); P('v_pop',10.6,.55); P('v_pin',10.8,.45); P('chillido',10.85,.3)
P('v_brillo',11.6,.4); P('v_pop',12.1,.5)
for i,a in enumerate((12.35,12.7,13.0,13.25,13.45,13.62,13.77,13.9,14.02,14.13)): P('ding',a,.17,rate=.9*2**(i/12),dur=.35); P('v_pop',a,.35,rate=1+.05*i)
# 4) la foto
P('v_gota',14.55,.35); P('v_pop',14.9,.45); P('v_pagina',15.1,.5); P('v_braam',15.92,.5,dur=.6); P('v_sello',15.98,.6); P('fijar',16.1,.35)
P('magia',16.5,.3,dur=.9); P('v_pop',16.75,.45); risa(16.6,6,.26)
P('v_golpe',17.75,.8,rate=.8); P('v_subdrop',17.78,.6); P('v_sello',18.0,.6)
for i in range(3): P('boing',18.95+.13*i,.28,rate=1+.15*i,dur=.35)
# 5) rata, cable y cuarto
P('chillido',20.15,.4)
for a in (20.35,21.13): P('gemido',a,.3,dur=.35,rate=1.5); P('v_metal',a+.05,.2,rate=1.4)
P('v_pop',20.6,.45); P('v_riser',21.7,.5,dur=1.8); ruido(200,2400,env((21.6,0),(21.9,.25),(23.3,.8),(23.5,0)),.35)
for i in range(11): P('v_pop',21.72+1.7*(i/11)**.85,.3,rate=.8+.07*i,dur=.2)
P('v_brillo',23.5,.45); P('v_maquina',23.55,.3,dur=1.5); P('v_pop',23.7,.45)
for i in range(7): P('tic',23.7+i*.17,.35)
# 6) la caja y los nombres
P('v_alerta',25.3,.35,dur=.4); P('v_puerta2',25.6,.6); P('magia',25.95,.4,dur=.9); P('chillido',26.1,.25); P('v_pagina',26.4,.5); P('v_pagina',26.8,.4); P('v_sello',26.9,.5)
for i in range(12): P('pop2',26.45+i*.12,.25,rate=.9+.05*(i%5))
for i in range(5): P('v_pop',28.0+.2*i,.35,rate=.75+.1*i)
P('boing',29.0,.25,dur=.4); P('v_braam',29.48,.65,dur=1.4); P('impacto',29.48,.6); P('v_sello',29.75,.8); risa(29.95,7,.3); P('v_alerta',29.78,.3,dur=.5)
for i in range(9): P('v_pop',29.6+i*.18,.22,rate=1.3+.05*(i%4))
# 7) palancas
P('v_portazo',31.6,.55); P('v_portazo',31.85,.55,rate=1.1); P('v_pop',32.05,.5); P('v_tictac',31.9,.35,dur=.8)
P('v_golpe',32.76,.8); P('v_metal',32.76,.4); P('jet',32.92,.35,dur=.75); P('v_riser',32.9,.35,dur=.75); P('aplauso',33.68,.35,dur=1.0); P('v_brillo',33.68,.6); P('ding',33.72,.35); P('v_sello',33.72,.5)
P('v_golpe',34.66,.8); P('v_metal',34.66,.4,rate=1.2)
for i in range(20): P('v_pop',34.95+1.1*(i/20)**.8,.2,rate=1+.5*((i*7)%11)/11,pan=.6*np.sin(i*2.1)); P('ding',34.95+1.1*(i/20)**.8,.05,rate=1+((i*5)%7)/7,dur=.25)
P('v_sello',35.7,.5); P('v_risas',35.6,.28,dur=1.2); P('aplauso',35.65,.3,dur=1.2)
P('v_subdrop',36.87,.5); P('v_portazo',36.95,.5,rate=.8); P('grillos',37.1,.4,dur=1.55,fi=.1); P('v_gota',38.1,.35)
P('v_pop',38.87,.55); P('swipe',38.8,.3); P('v_pop',39.95,.7); P('correcto',39.97,.25); P('v_portazo',40.0,.4); P('v_pop',41.25,.7,rate=.9); P('correcto',41.27,.25,rate=1.12); P('v_portazo',41.3,.4,rate=1.1); P('v_risas',41.6,.2,dur=1.2); P('v_brillo',42.5,.3)
# ---------- musica: persecucion en la caida, cuento en lo demas
for i in range(22): nota([65.4,69.3,65.4,77.8][i%4]*2,.02+i*.19,.02+i*.19+.1,.085+.002*i,at=.01,re=.07,br=4,pan=.2*(-1)**i)
nota(58.3,4.7,6.6,.06,at=.3,re=.1,br=5); nota(61.7,5.0,6.6,.05,at=.5,re=.05,br=5); nota(55,6.9,9.3,.055,at=.4,re=.15,br=4); nota(82.4,7.2,9.3,.04,at=.5,re=.15)
for a,b in ((20.1,21.6),(25.1,26.3),(28.0,29.4)): nota(55,a,b,.05,at=.3,re=.1,br=5); nota(58.3,a+.3,b,.035,at=.5,re=.05,br=5)
m=R+'/assets/cuento.mp3'; subprocess.run(['python3',R+'/build/musica.py',str(D),m],check=True)
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',m,'-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).T; os.remove(m)
L=int(N-real(9.6)*sr); i0=N-L; L=min(L,y.shape[1]); out[:,i0:i0+L]+=y[:,:L]*.3*env((9.6,1),(20.0,1),(20.2,.5),(21.5,.5),(21.8,1),(27.8,.9),(28.1,.55),(31.3,.6),(31.5,1),(36.7,1),(36.95,.25),(38.6,.35),(38.9,1),(43.6,1))[i0:i0+L]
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
