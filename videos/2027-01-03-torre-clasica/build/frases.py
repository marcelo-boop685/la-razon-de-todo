# Frases de los subtítulos con tiempos provisionales (video sin voz). Cuando haya voz, los tiempos los pone voz.py.
import json,os
F=[(.05,1.1,'¡El elevador se cae!'),(1.25,2.75,'Piso 3, 2, 1…',[1.25,1.65,2.05,2.45]),(2.9,3.75,'y no se detiene.'),
(4.7,5.6,'Se abren las puertas.'),(5.85,6.5,'Todo oscuro.'),(6.95,7.9,'Cientos de personas…'),(8.05,9.2,'con el celular apagado.'),
(9.7,10.05,'Bueno…'),(10.15,11.05,'eso le pasó a Nico.'),(11.35,11.95,'En su torre,'),(12.0,13.15,'cada persona que lo sigue'),(13.2,14.1,'lo sube un piso.'),
(14.55,15.75,'Y en la pared hay una foto:'),(16.0,16.5,'Máximo,'),(16.55,17.6,'el del piso 10,000…'),(17.9,18.65,'aquí abajo.'),(18.95,19.75,'¿Cómo salió?'),
(20.25,21.45,'Una rata jala un cable.'),(21.75,22.5,'El cable sube,'),(22.55,23.4,'piso por piso…'),(23.6,24.85,'hasta el cuarto de Máximo.'),
(25.3,26.25,'Nico abre la caja…'),(26.45,27.7,'y lee cientos de nombres.'),(28.1,29.3,'Máximo no subió solo:'),(29.6,31.1,'¡les robó a sus seguidores!'),
(31.6,32.5,'Hay dos palancas.'),(32.8,33.6,'Una sube a Nico'),(33.65,34.4,'hasta arriba.'),(34.7,35.5,'La otra prende'),(35.55,36.7,'todos los celulares…'),
(37.0,37.7,'pero él se queda'),(37.75,38.5,'en el sótano.'),(38.95,39.65,'¿Cuál jalas?'),(39.95,40.95,'A: subes tú.'),(41.25,42.55,'B: los prendes a todos.')]
D=43.6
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
