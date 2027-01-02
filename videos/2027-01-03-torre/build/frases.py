# Frases de los subtítulos con tiempos provisionales (video sin voz). Cuando haya voz, los tiempos los pone voz.py.
import json,os
F=[(.05,1.2,'¡El elevador se cae!'),(1.45,3.1,'Piso 3, 2, 1…',[1.45,1.9,2.35,2.8]),(3.3,4.2,'y no se detiene.'),
(5.35,6.3,'Se abren las puertas.'),(6.7,7.35,'Todo oscuro.'),(8.1,9.1,'Cientos de personas…'),(9.5,10.7,'con el celular apagado.'),
(11.5,11.9,'Bueno…'),(12.05,13.0,'eso le pasó a Nico.'),(13.4,14.0,'En su torre,'),(14.05,15.3,'cada persona que lo sigue'),(15.35,16.3,'lo sube un piso.'),
(16.9,18.1,'Y en la pared hay una foto:'),(18.45,18.95,'Máximo,'),(19.0,20.0,'el del piso 10,000…'),(20.4,21.2,'aquí abajo.'),(21.7,22.5,'¿Cómo salió?'),
(23.1,24.3,'Una rata jala un cable.'),(24.8,25.6,'El cable sube,'),(25.7,26.6,'piso por piso…'),(27.0,28.3,'hasta el cuarto de Máximo.'),
(28.9,29.9,'Nico abre la caja…'),(30.3,31.6,'y lee cientos de nombres.'),(32.1,33.3,'Máximo no subió solo:'),(33.8,35.3,'¡les robó a sus seguidores!'),
(36.0,36.9,'Hay dos palancas.'),(37.4,38.2,'Una sube a Nico'),(38.25,39.0,'hasta arriba.'),(39.5,40.3,'La otra prende'),(40.35,41.5,'todos los celulares…'),
(42.0,42.7,'pero él se queda'),(42.75,43.5,'en el sótano.'),(44.2,44.9,'¿Cuál jalas?'),(45.3,46.3,'A: subes tú.'),(46.7,48.0,'B: los prendes a todos.')]
D=48.9
W=[]; NF=[]
for q in F:
    a,b,f=q[:3]; w=f.split(); NF.append(len(w)); k=[len(x)+1.5 for x in w]; s=a
    for i,(x,z) in enumerate(zip(w,k)):
        d=(b-a)*z/sum(k)
        if len(q)>3: s=q[3][i]; d=(q[3]+[b])[i+1]-s
        W.append({'t':x,'s':round(s,3),'e':round(s+d*.92,3)}); s+=d
if __name__=='__main__':
    R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
    json.dump({'NF':NF,'W':W},open(R+'/assets/words.json','w'),ensure_ascii=False); json.dump({'D':D,'V':[[0,0],[D,D]]},open(R+'/assets/tiempos.json','w')); print(len(W),'palabras',D,'s')
