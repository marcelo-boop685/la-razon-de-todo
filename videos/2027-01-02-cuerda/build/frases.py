# Las frases de los subtítulos. Los tiempos son los del montaje sin voz; con voz los pone voz.py (no correr este archivo después).
import json,os
F=[(.05,1.25,'¡Se suelta la cuerda!'),(1.45,2.4,'Caes de la montaña…'),(2.75,3.35,'y te traga'),(3.4,4.5,'una grieta de hielo.'),
(5.6,6.5,'Abres los ojos.'),(6.85,8.0,'Traes la pierna rota.'),(8.2,8.75,'Gritas…'),(9.3,10.15,'y nadie contesta.'),
(10.7,11.6,'Jalas la cuerda…'),(12.3,13.2,'y mira la punta:'),(13.6,14.1,'está'),(14.1,14.6,'cortada.'),
(15.3,15.65,'Bueno…'),(15.75,16.65,'eso le pasó a Joe,'),(16.7,17.25,'en Perú.'),(17.6,18.7,'Subir es imposible.'),
(19.0,19.75,'¿Quién cortó'),(19.75,20.4,'la cuerda?'),(20.8,21.5,'Joe baja más,'),(21.7,22.6,'hacia lo oscuro.'),
(23.1,23.8,'Y allá abajo…'),(24.1,24.6,'ve luz.'),(24.85,25.7,'¡Una salida!'),(26.2,27.1,'Pero falta lo peor:'),
(27.4,28.3,'unos 8 kilómetros'),(28.35,29.2,'hasta el campamento.'),(29.5,30.1,'Sin comida.'),(30.3,31.2,'Arrastrándose.'),
(31.55,32.2,'Un día.'),(32.75,33.4,'Dos días.'),(33.95,34.8,'Tres días…'),(35.6,36.2,'¡Y llega!'),
(36.6,37.5,'Se prende una luz…'),(37.95,38.7,'Alguien sale.'),(39.4,39.9,'Es el que'),(39.9,40.65,'cortó la cuerda:'),(41.0,41.9,'¡su compañero!'),
(42.35,43.2,'¿Por qué lo hizo?'),(43.5,44.5,'Ya no podía sostenerlo.'),(44.95,45.75,'Si no cortaba,'),(46.4,47.3,'caía él también.'),
(49.35,50.55,'¿Tú lo perdonarías?'),(50.85,51.55,'A: sí.'),(51.85,52.75,'B: nunca.')]
W=[]; NF=[]
for a,b,f in F:
    w=f.split(); NF.append(len(w)); k=[len(x)+1.5 for x in w]; s=a
    for x,q in zip(w,k): d=(b-a)*q/sum(k); W.append({'t':x,'s':round(s,3),'e':round(s+d*.92,3)}); s+=d
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
json.dump({'NF':NF,'W':W},open(R+'/assets/words.json','w'),ensure_ascii=False); print(len(W),'palabras')
