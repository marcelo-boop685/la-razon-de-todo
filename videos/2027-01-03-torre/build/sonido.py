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
# los tiempos de aqui abajo son los del montaje (PL2 en 4-final.js); real() los pasa al segundo real cuando haya voz
put0=put; env00=env; nota0=nota
def P(n,at,*a,**k): put0(n,real(at),*a,**k)
def env(*p): return env00(*[(real(a),b) for a,b in p])
def nota(f,a,b,v,**k): nota0(f,real(a),real(b),v,**k)
def ruido(lo,hi,e,v):
    for c in range(2): out[c]+=ns(lo,hi)*e*v
# ---------- 1) la caida del elevador
ruido(40,170,env((0,.8),(2.8,1.1),(4.5,1.5),(4.6,0)),.8); ruido(900,5200,env((0,.25),(2.8,.4),(4.5,.85),(4.58,0)),.42)
ch=np.interp(t,[0,real(2.8),real(4.6)],[610,760,1420]); out+=np.sin(2*np.pi*np.cumsum(ch*(1+.03*np.sin(2*np.pi*11*t)))/sr)*env((0,.02),(2.8,.04),(4.5,.09),(4.58,0))
P('v_corte',0,.6); P('v_metal',.02,.6); P('chisporroteo',.1,.35,dur=4.3); P('gemido',.5,.22,dur=1.6,rate=.7)
for a in (.1,.55,1.0,1.45,1.9,2.35,2.8): P('v_whsoft',max(0,a-.1),.35,dur=.35,rate=1.1); P('v_golpe',a,.2,rate=1.2)
for i,a in enumerate((1.9,2.35,2.8)): P('v_beep',a,.3,dur=.2,rate=1-.1*i)
P('alarma',3.25,.16,dur=1.25); P('v_riser',3.0,.45,dur=1.55); P('v_metal',3.5,.5,rate=.7)
P('impacto',4.58,1.0); P('boom',4.58,.95); P('v_subdrop',4.6,.85); P('vidrio',4.62,.4); P('v_metal',4.64,.7,rate=.6)
k=int(.004*sr); out+=np.sin(2*np.pi*3150*t)*env((4.65,0),(4.8,.03),(6.0,.016),(7.0,0))
# ---------- 2) sotano
hue=env((4.9,0),(5.5,.42),(13.1,.4),(13.3,.06),(16.6,.06),(16.8,.4),(18.3,.4),(18.4,.05),(20.2,.05),(20.3,.42),(24.6,.4),(24.7,.1),(26.9,.05),(35.8,.08),(36,.4),(37.2,.4),(37.35,0),(39.3,0),(39.5,.35),(43.9,.45),(44.1,.1),(48.9,.05)); ruido(42,180,hue,.5); ruido(300,800,hue,.07)
P('estatica',5.1,.14,dur=.5); P('v_puerta',5.25,.5); P('gemido',5.9,.3,dur=1.2,rate=.55); P('v_metal',5.85,.35,rate=.6); P('v_whcine',6.6,.35)
for a,p in [(6.9,.5),(9.2,-.5),(11.3,.4),(17.5,-.4),(21.3,.5),(23.6,-.3),(42.2,.5),(43.3,-.4)]: P('v_gota',a,.34,pan=p); P('v_gota',a+.22,.12,pan=-p)
def resp(a,v,d=.95):
    u=(t-real(a))/d; i=(u>0)&(u<1); y=band(rng.standard_normal(N),700,2600); out[:,i]+=y[i]/2.2*np.sin(np.pi*u[i])**1.5*v
for a,v in [(5.6,.34),(6.9,.32),(8.6,.3),(11.3,.3),(12.5,.28),(17.0,.24),(21.0,.26),(36.2,.3),(42.3,.28)]: resp(a,v)
P('click',7.62,.5); P('click',7.9,.35); P('v_murmullo',8.0,.16,dur=3.1,fi=.6)
for a,v in [(8.0,.5),(8.7,.55),(9.3,.65),(9.85,.8),(10.4,.8),(10.9,.8)]: P('v_corazon',a,v,dur=.45,rate=.9)
P('v_whblade',9.35,.45); P('v_boomtail',9.42,.6,rate=.75); P('v_braam',9.42,.28,dur=1.2)
# ---------- 3) Nico y la regla
P('v_whcine',11.1,.4); P('chillido',12.3,.14,dur=.4); P('v_whcine',13.0,.4); ruido(150,700,env((13.2,0),(13.5,.2),(16.5,.2),(16.7,0)),.5)
for i,a in enumerate((14.25,14.7,15.1,15.42,15.68,15.9,16.08,16.23,16.36,16.47,16.56)): P('v_pop',a,.4,rate=1+.05*i,pan=.3*(-1)**i); P('ding',a+.03,.1,rate=1+.06*i,dur=.4)
# ---------- 4) la foto
for i,a in enumerate((17.1,17.35,17.6,17.85,18.05)): P('v_whsand',a,.34,dur=.3,rate=.9+.08*(i%2))
P('v_brillo',18.3,.4); P('v_whcine',18.2,.3); P('copa' if os.path.exists(S+'copa.wav') else 'ding',19.2,.16,rate=1.4)
P('v_golpe',20.25,.5,rate=.8); P('v_boomtail',20.3,.4); P('estatica',21.8,.18,dur=.1); P('estatica',22.03,.18,dur=.15); P('v_riser',21.3,.3,dur=1.45); P('v_boomtail',21.72,.4,rate=.7)
# ---------- 5) la rata y el cable
P('chillido',22.95,.3,dur=.5); P('chillido',23.7,.18,dur=.35,rate=1.15)
for a in (23.05,23.9,24.35): P('papel',a,.22,dur=.35,rate=.8)
P('v_whblade',24.15,.4); ruido(200,1600,env((24.6,0),(24.9,.3),(26.6,1.1),(26.95,0)),.5); P('v_riser',25.35,.5,dur=1.6); P('zumbido',24.7,.14,dur=2.2)
for i in range(11): P('v_tictac' if i%2 else 'tic',24.75+2.15*(1-(1-i/11)**.6) if i else 24.75,.3,dur=.12,rate=1+.05*i)
P('v_brillo',26.95,.4); P('v_subdrop',26.97,.5); P('zumbido',27.1,.12,dur=1.5)
for a,v in [(27.4,.5),(28.0,.6),(28.6,.6)]: P('v_corazon',a,v,dur=.45,rate=.95)
P('v_puerta2',29.15,.5); P('gemido',29.3,.14,dur=.7,rate=.9); P('fijar',29.55,.45); P('zumbido',29.6,.16,dur=2.3)
for i in range(12): P('pop1',29.75+i*.15,.12,rate=.9+.05*(i%6),pan=.5*(-1)**i)
P('v_riser',32.25,.5,dur=1.5); P('latido',32.1,.5); P('latido',32.8,.6); P('v_whcine',31.85,.4)
P('v_braam',33.7,.6,dur=1.6); P('impacto',33.7,.6); P('v_subdrop',33.72,.7); P('risa',34.35,.13,dur=1.3,rate=.85)
# ---------- 6) las palancas
P('v_golpe',35.85,.45,rate=.8); P('v_metal',36.1,.25,rate=.8); P('zumbido',35.9,.12,dur=1.4)
P('v_portazo',37.22,.5); P('jet',37.3,.3,dur=.9); P('v_whcine',37.3,.5); P('v_brillo',38.15,.5); P('magia',38.2,.2,dur=1.1); ruido(150,700,env((38.1,0),(38.3,.3),(39.3,.3),(39.4,0)),.6)
P('v_portazo',39.32,.55,rate=.85); P('v_subdrop',39.35,.4)
for i in range(26): P('v_pop' if i%3 else 'ding',40.0+1.25*(i/26)**.8,.11,rate=1+.5*((i*7)%11)/11,pan=.7*np.sin(i*2.1),dur=.3)
P('v_brillo',40.5,.35); P('v_murmullo',40.4,.14,dur=1.4,fi=.3)
P('v_puerta',42.5,.4,rate=.85); P('v_golpe',43.4,.5,rate=.7); P('v_boomtail',43.42,.35,rate=.7); P('chillido',43.55,.07,dur=.3)
P('swipe',43.95,.4); P('v_pop',45.3,.55); P('correcto',45.32,.15); P('v_portazo',45.4,.3); P('v_pop',46.7,.55,rate=.85); P('v_portazo',46.8,.3,rate=.9); P('v_brillo',46.9,.25)
# ---------- musica: graves y notas que chocan abajo; acordes abiertos solo arriba
def ac(a,b,v,*fs,**k):
    for i,f in enumerate(fs): nota(f,a,b,v,pan=(0,-.35,.35,.1)[i%4],**k)
ac(.05,4.5,.07,58.3,61.7,at=.4,re=.05,br=5); ac(5.2,9.2,.075,55,58.3,at=1.4,re=.2,br=5); ac(8.0,9.35,.02,880,932.3,at=1.1,re=.05); ac(9.45,11.0,.09,46.2,49,at=.05,re=.4,br=5)
ac(11.4,13.0,.06,55,82.4,130.8,at=.6,re=.4,br=4); ac(13.3,15.3,.05,87.3,130.8,174.6,220,at=.3,re=.4); ac(15.4,16.6,.055,98,146.8,196,246.9,at=.1,re=.2)
ac(16.8,18.2,.065,55,110,116.5,at=.7,re=.1,br=5); ac(18.4,20.1,.055,65.4,130.8,164.8,246.9,at=.2,re=.1); ac(20.3,22.7,.085,49,51.9,at=.3,re=.1,br=5); ac(21.6,22.7,.024,415.3,440,at=.8,re=.05)
ac(23.0,24.6,.055,55,82.4,110,at=.5,re=.2,br=4); ac(24.7,26.9,.06,61.7,123.5,185,at=.8,re=.05); ac(27.0,28.7,.065,55,110,164.8,207.7,at=.3,re=.1)
ac(29.5,31.8,.055,73.4,146.8,155.6,at=.6,re=.1); ac(32.0,33.65,.085,41.2,43.7,at=.6,re=.02,br=5); ac(33.7,35.7,.065,55,110,130.8,164.8,at=.05,re=.2)
ac(35.9,37.2,.07,55,58.3,at=.4,re=.05,br=5); ac(37.35,39.3,.06,87.3,130.8,174.6,261.6,at=.15,re=.1); ac(39.45,41.8,.055,65.4,130.8,196,329.6,at=.9,re=.3); ac(41.95,43.9,.06,55,82.4,130.8,at=.5,re=.2)
ac(44.05,45.2,.05,87.3,174.6,261.6,at=.3,re=.3); ac(45.3,46.6,.05,98,146.8,196,392,at=.15,re=.3); ac(46.7,48.6,.055,65.4,130.8,196,329.6,at=.15,re=.3)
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
