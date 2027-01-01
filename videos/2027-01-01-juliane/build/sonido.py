# Mezcla completa: voz + ambiente + efectos. Ruido, viento, lluvia y notas hechos con numpy; golpes y pasos de la carpeta sfx.
import numpy as np, subprocess, wave, os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); S=R+'/../2026-12-31-mineros/assets/sfx/'
sr=48000; D=59.4; N=int(sr*D); t=np.arange(N)/sr; rng=np.random.default_rng(4)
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
B=7.08; CA=8.3; Z=11.55
# ---------- avion
out+=(ns(40,260)*.5+.18*np.sin(2*np.pi*87*t)+.1*np.sin(2*np.pi*131*t+np.sin(t)))*env((0,0),(.2,.5),(B-.02,.62),(B+.05,0))
out+=.5*ns(900,4200)*(np.maximum(0,np.sin(2*np.pi*23*t))**6)*env((0,0),(3.4,0),(3.5,.5),(4.1,.12),(4.65,.3),(B-.02,.9),(B+.02,0))
for c in range(2):
    g=.75+.25*np.sin(2*np.pi*(.9+.2*c)*t+c)*np.sin(2*np.pi*.37*t); w=ns(150,900)*.8+ns(900,3800)*.45*env((0,0),(B,0),(CA,.6),(9.6,.7),(Z,1.3)); out[c]+=w*g*env((B-.01,0),(B+.1,.75),(CA-.4,.6),(CA,.85),(Z-.01,1.15),(Z,0))
f0=np.interp(t,[0,CA,Z],[300,300,920]); out+=np.sin(2*np.pi*np.cumsum(f0*(1+.012*np.sin(2*np.pi*3.1*t)))/sr)*env((CA,0),(9.6,.03),(Z-.01,.1),(Z,0))
put('thunder',.6,.45); put('thunder',2.42,.85); put('impacto',3.43,.5,rate=.8); put('v_metal',3.5,.25,dur=.5,rate=.7); put('v_murmullo',3.55,.3,dur=1.6); put('thunder',4.7,.4,rate=1.2,pan=-.4)
put('ding',5.5,.2); put('v_murmullo',5.3,.45,dur=1.9,fi=.4,rate=1.12); put('v_metal',6.3,.35,dur=.8,rate=.65)
put('impacto',B,1.0); put('boom',B,.9); put('lamina',B+.03,.7,rate=.75); put('v_metal',B+.1,.55,rate=.6); put('vidrio',B+.08,.35)
put('thunder',7.7,.5,pan=.4); put('v_subdrop',CA-.08,.9); put('boom',CA-.05,.6); put('thunder',9.05,.5,pan=-.5); put('thunder',10.1,.35)
for i,a in enumerate([9.7,10.2,10.65,11.0,11.3]): put('v_corazon',a,.7+.06*i,dur=.28)
k=int(.004*sr); z=int(Z*sr); out[:,z:]=0; out[:,z-k:z]*=np.linspace(1,0,k)
# ---------- negro: corazon y zumbido de oidos
for i,a in enumerate([12.0,12.8,13.55,14.3]): put('v_corazon',a,.75-.12*i,dur=.45,rate=.9)
out+=np.sin(2*np.pi*3150*t)*env((11.62,0),(12.2,.03),(14,.022),(15,0))
# ---------- lluvia y selva
lluv=env((12.6,0),(14.2,.55),(18,.6),(20,.4),(26.9,.4),(27.1,.55),(29.4,.5),(29.7,0),(38.6,0),(38.9,.5),(39.6,.3),(40.1,0),(53.9,0),(54.1,.16),(59.4,.14))
for c in range(2): out[c]+=(ns(1400,9000)*.42+ns(300,1200)*.18)*lluv
seg=env((13.2,0),(14.4,.4),(29.4,.4),(29.7,.12),(32,.12),(33.6,.35),(36.3,.3),(36.5,0),(37.3,0),(37.45,.3),(37.7,0),(46.4,0),(47.2,.4),(48.6,.4),(49,.3),(53.9,.3),(54,.25),(59.4,.2))
def ave(at,f,v,p,n=3):
    for j in range(n):
        a=at+j*.17; u=np.clip((t-a)/.13,0,1); i=(u>0)&(u<1); ph=2*np.pi*np.cumsum(f*(1+.25*np.sin(np.pi*u[i])*(1 if j%2 else -1)))/sr; y=np.sin(ph)*np.sin(np.pi*u[i])*v*seg[i]*1.2; out[0,i]+=y*(1-max(0,p)); out[1,i]+=y*(1+min(0,p))
for a,f,p,n in [(14.5,2300,.5,3),(16.9,1800,-.6,4),(18.0,2600,.3,2),(21.9,1700,.6,3),(24.9,2400,-.5,3),(28.1,1900,.5,4),(34.0,2500,-.4,4),(35.4,2100,.5,3),(37.45,2400,.2,3),(46.9,2300,-.5,4),(47.9,1900,.5,3),(49.4,2600,.3,4),(51.6,2100,-.5,3),(54.4,2300,-.6,3),(56.3,2500,-.5,4)]: ave(a,f,.075,p,n)
gr=env((36.5,0),(36.75,.3),(37.05,.3),(37.25,0),(37.8,0),(37.9,.25),(38.0,0),(38.4,0),(38.5,.25),(38.6,0),(39.9,0),(40.4,.4),(41.1,.4),(42.5,.25),(44,.28),(45.6,.4),(46.4,.2),(46.8,0)); y=sf('grillos'); y=np.tile(y,(1,int(N/y.shape[1])+1))[:,:N]; out+=y*gr
ag=env((32.9,0),(33.5,.5),(36,.42),(38.5,.5),(40.5,.42),(41.2,.2),(43,.12),(43.2,0),(48.8,0),(49.3,.25),(51.5,.45),(53.6,.35),(54,.2),(56,.28),(57,.08),(59.4,.06)); y=sf('agua'); m=y.shape[1]; x=int(.3*sr); L=y[:,:m-x].copy(); L[:,:x]=L[:,:x]*np.linspace(0,1,x)+y[:,m-x:]*np.linspace(1,0,x); out+=np.tile(L,(1,int(N/L.shape[1])+1))[:,:N]*ag*.8
# ---------- efectos puntuales
put('v_whsoft',16.0,.25); put('v_golpe',23.04,.5,rate=.8); put('v_subdrop',23.04,.4)
for a in [23.35,24.95,26.92,32.1]: put('v_whsand',a,.4,dur=.7)
for i,a in enumerate([23.7,23.94,24.18,24.42,24.66,24.9]): put('paso',a,.34,rate=.85 if i%2 else 1.05,pan=.3*(-1)**i)
for i,a in enumerate([25.45,25.62,25.8]): put('papel',a,.28,dur=.25,rate=1.3+.1*i)
for a in [27.15,28.1,29.05]: put('v_whcine',a-.1,.42,dur=.9,pan=.5 if a<28 else -.5)
put('magia',29.55,.25,dur=2.2); put('v_gota',33.3,.9); put('drop1',33.32,.5)
for i in range(18):
    a=35.1+i*.27
    if a<39.7: put('v_pasos' if False else 'paso',a,.2,rate=1.25 if i%2 else 1.1,pan=.25*(-1)**i); put('v_gota',a+.02,.14,rate=.7+.07*(i%4))
for a in [36.2,37.5,38.72]: put('v_boomtail' if a>38 else 'v_golpe',a-.02,.45,dur=1.2)
put('v_puerta',43.0,.4,rate=.85,dur=1.1); put('v_pasos',47.1,.5,dur=1.5)
put('v_whcine',48.7,.5); put('v_brillo',50.4,.25,dur=1.5); put('v_brillo',52.9,.5); put('correcto',55.38,.2); put('v_pop',55.36,.55); put('v_pop',56.96,.55,rate=.85); put('swipe',53.95,.4)
# ---------- musica: notas largas, tension -> calma -> tension -> esperanza
for f in (55,82.4): nota(f,16.3,28.6,.16,at=2,re=1.0,br=5)
for f,p in ((220,-.4),(233.1,.4)): nota(f,22.2,24.6,.022,at=.8,pan=p)
nota(110,26.9,28.9,.05,at=.5,re=.4); nota(155.6,26.9,28.9,.04,at=1.4,re=.4)
for f,p in ((130.8,0),(196,-.3),(261.6,.3),(329.6,.2)): nota(f,29.7,35.0,.05,at=.9,re=1.5,pan=p)
for f in (110,164.8,220): nota(f,35.3,38.4,.045,at=.8,re=.6)
for f in (87.3,130.8,207.6): nota(f,38.5,41.0,.05,at=.8,re=.6)
nota(73.4,41.4,46.0,.12,at=1.2); nota(146.8,41.6,43.1,.035,at=.5,re=.3); nota(220,45.2,46.4,.02)
for f,p in ((130.8,0),(196,-.3),(329.6,.3)): nota(f,46.4,48.8,.045,at=1.0,pan=p)
for f,p in ((87.3,0),(174.6,-.3),(261.6,.3),(349.2,.1)): nota(f,48.9,51.2,.05,at=.6,re=.8,pan=p)
for f,p in ((98,0),(196,-.3),(293.7,.3),(392,.1)): nota(f,51.2,52.8,.052,at=.5,re=.8,pan=p)
for f,p in ((65.4,0),(130.8,0),(196,-.3),(329.6,.3),(523.3,.1)): nota(f,52.9,56.6,.052,at=.4,re=1.5,pan=p)
for f in (110,164.8,261.6): nota(f,56.8,59.0,.05,at=.3,re=.4)
fb=np.zeros((2,N)) # eco de sala
for d,g in ((.061,.5),(.097,.42),(.149,.34),(.211,.26),(.307,.18),(.433,.12)):
    k=int(d*sr); fb[0,k:]+=mus[1,:-k]*g; fb[1,k:]+=mus[0,:-k]*g
mus=mus+fb*.7
# ---------- voz, y el resto baja cuando habla
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'/assets/voz.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32); V=np.zeros(N); V[:min(N,len(v))]=v[:N]
w=int(.03*sr); e=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same')); hb=np.clip(e/.05,0,1)
hb=np.convolve(hb,np.ones(int(.22*sr))/int(.22*sr),'same'); duck=1-.62*np.clip(hb*1.3,0,1)
eco=np.zeros((2,N)); ee=env((7.5,0),(7.6,1),(11.3,1),(11.5,0),(13,0),(13.1,.8),(16.0,.8),(16.1,.3),(18.4,.3),(18.5,0)) # la voz con un poco de eco al caer y al despertar
for d,g in ((.09,.25),(.17,.2),(.29,.14),(.41,.09)):
    k=int(d*sr); eco[int(d*100)%2,k:]+=(V*ee)[:-k]*g*1.3
fon=(np.tanh(out*.8)*.62+np.tanh(mus*.9)*.62)*duck; mz=V*1.25+fon+eco
print('dB por tramo  voz | fondo')
for a,b in [(0,2),(2,3.4),(3.6,4.7),(5.5,7),(7.1,8.1),(8.2,11.5),(11.6,13),(13.1,16),(16.2,18.6),(18.7,22),(22.2,25),(25.1,27),(27.1,29.4),(29.8,32.2),(32.3,35.5),(35.8,39.4),(39.6,41.3),(41.5,44.4),(44.6,46),(46.1,48.8),(49,54),(54,59)]:
    q=lambda x:round(20*np.log10(np.sqrt((x[...,int(a*sr):int(b*sr)]**2).mean())+1e-9),1); print(f'{a}-{b}: {q(V*1.25)} | {q(fon)}',end='   ')
mz[:,-int(.35*sr):]*=np.linspace(1,0,int(.35*sr)); mz=np.tanh(mz*1.05)*.92
w=wave.open(R+'/assets/mezcla.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(mz,-1,1).T*32767).astype('<i2').tobytes()); w.close()
