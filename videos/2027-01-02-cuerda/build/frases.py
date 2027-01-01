# Tiempos provisionales de cada palabra, hasta que exista la voz. (inicio, fin, frase); cada frase es un subtítulo.
import json,os
F=[(.05,1.25,'¡Se suelta la cuerda!'),(1.45,2.4,'Caes de la montaña…'),(2.75,3.35,'y te traga'),(3.4,4.5,'una grieta de hielo.'),
(5.6,6.5,'Abres los ojos.'),(6.85,8.0,'Traes la pierna rota.'),(8.2,8.75,'Gritas…'),(9.3,10.15,'y nadie contesta.'),
(10.6,11.0,'Bueno…'),(11.2,12.1,'eso le pasó a Joe,'),(12.15,12.65,'en Perú.'),(13.0,14.1,'Subir es imposible.'),
(14.4,15.05,'Entonces hace'),(15.1,15.9,'algo de locos:'),(16.2,16.9,'baja más,'),(17.1,18.0,'hacia lo oscuro.'),
(18.5,19.2,'Y allá abajo…'),(19.5,20.0,'ve luz.'),(20.25,21.1,'¡Una salida!'),(21.6,22.6,'Pero falta lo peor:'),
(22.85,23.9,'unos 8 kilómetros'),(23.95,24.9,'hasta el campamento.'),(25.3,26.0,'Sin comida.'),(26.3,27.3,'Arrastrándose.'),
(27.8,28.5,'Un día.'),(29.0,29.7,'Dos días.'),(30.2,31.1,'Tres días…'),(31.9,32.5,'¡Y llega!'),
(32.8,34.0,'A sus amigos les faltaban'),(34.05,35.2,'pocas horas para irse.'),(35.9,36.7,'¿Y la cuerda?'),(37.0,37.8,'No se rompió.'),
(38.3,38.85,'La cortó'),(38.95,39.8,'su compañero…'),(40.3,41.3,'porque ya no podía'),(41.35,42.0,'sostenerlo.'),
(42.7,43.9,'¿Tú lo perdonarías?'),(44.2,44.9,'A: sí.'),(45.2,46.1,'B: nunca.')]
W=[]; NF=[]
for a,b,f in F:
    w=f.split(); NF.append(len(w)); k=[len(x)+1.5 for x in w]; s=a
    for x,q in zip(w,k): d=(b-a)*q/sum(k); W.append({'t':x,'s':round(s,3),'e':round(s+d*.92,3)}); s+=d
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
json.dump({'NF':NF,'W':W},open(R+'/assets/words.json','w'),ensure_ascii=False); print(len(W),'palabras')
