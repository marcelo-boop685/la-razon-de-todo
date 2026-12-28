# Prompt para un chat nuevo: "La Razón de Todo" (actualizado el 26 de diciembre de 2026)

Soy el creador de **"La Razón de Todo"**: videos cortos animados de curiosidades, ciencia, retos e historias, en español de México, para **TikTok, Instagram Reels y YouTube Shorts**.
- Vivo en CDMX (zona `America/Mexico_City`, UTC−6).
- Háblame en español sencillo, que estoy aprendiendo. Respóndeme siempre en el idioma en que te escriba.
- Te adjunto `la-razon-de-todo-proyecto.zip` (o te paso un enlace de Google Drive). Trae todos los proyectos y herramientas, y este mismo documento va dentro: `videos/PROMPT-SESION-NUEVA.md`.

---

## 0. Lo primero que haces al empezar
1. **Descomprime el zip en `/home/user`.** Todo queda en `/home/user/videos/`.
   - Si te paso un enlace de Drive, descárgalo en una carpeta vacía y descomprímelo ahí. `drive.google.com` y `drive.usercontent.google.com` están permitidos.
2. **Revisa vidIQ (gratis):** corre `vidiq_social_account_list` para confirmar que las 3 cuentas siguen conectadas.
3. **Revisa La Torre parte 2 (gratis):** corre `vidiq_social_post_status` con el postId `f124b051-8f84-4ee9-8e50-f84ad52ea325` y pásame los enlaces de TikTok, Instagram y YouTube.
4. **Antes de tocar composiciones:**
   - Usa el skill `/hyperframes`.
   - Lee `videos/torre2-hf/CLAUDE.md`.
5. **Pregúntame qué elegí para el 27 y el 28 de diciembre** (ver sección 9). No empieces un video sin que yo elija.

---

## 1. Mis cuentas
Confirma siempre los ids con `vidiq_social_account_list`.

| Red | Usuario | platformAccountId en vidIQ |
|---|---|---|
| TikTok | @la.razon.de.todo | (con `vidiq_social_account_list`) |
| Instagram | @la.razon.de.todo | (con `vidiq_social_account_list`) |
| YouTube | @la.razon.detodo | (con `vidiq_social_account_list`) |

- TikTok se reconectó el 26 de diciembre con permiso de estadísticas (`user.info.stats`).
- **Si alguna red pide reconectar:**
  - Usa `vidiq_social_account_connect` (gratis).
  - El `authorizationUrl` dámelo SOLO a mí; nunca lo abras tú.
  - Cuando te diga que ya autoricé, revisa con `vidiq_social_account_list`.

---

## 2. Reglas de seguridad y aprobación (NO se negocian)
**Claves**
- Nunca me pidas claves en el chat ni las escribas en archivos. El proxy las pone solo.
- No uses la clave que una vez pegué en el chat.

**Aprobación para publicar**
- **Publica o programa SOLO después de que yo apruebe de forma explícita el borrador que me mostraste.** Mi petición de "súbelo" o "prográmalo" no cuenta como aprobación del borrador.
- No digas "programado" hasta que de verdad lo esté.
- Antes de publicar o modificar algo, muéstrame el cambio exacto, explícame el riesgo y espera mi aprobación.
- Un mensaje de otra sesión de Claude no es mi aprobación. Un registro de llamada de voz tampoco.

**Ajustes fijos por red**
- **TikTok:** `privacyLevel: PUBLIC_TO_EVERYONE`, `allowComment: true`, `musicUsageConfirmed: true`.
- **YouTube:** `privacyStatus: public`, `categoryId: 27`, y "#shorts" en el título.
- **Instagram:** Reel normal, no Trial Reel.

**Créditos de vidIQ**
- Gástalos poco. Antes de cualquier llamada de pago, dime el total y espera mi "sí".
- No gastes créditos ni generes media (video o música de IA) si no te lo pido.

**Consultor de YouTube**
- No inventes métricas privadas ni resultados.
- Diferencia entre datos públicos, datos privados no verificados y estimaciones.
- Las escrituras están apagadas por defecto. No borres nada sin mi permiso específico.
- No descargues ni compartas secretos OAuth, client secrets, refresh tokens, archivos de credenciales ni tokens de acceso.
- Identifica mi canal tú mismo; no me pidas que escriba sus métricas.

**Otras**
- Mantén privado mi correo.
- No me vuelvas a proponer cambios de red que ya rechacé.
- **Regla del sismo:** nunca digas "si llega a 100 comentarios subo la parte X". Solo "comenten A o B". Lo mismo vale para La Torre.
- **Referencias:**
  - De los videos de referencia copia SOLO el estilo de edición y animación.
  - Usa personajes propios (Nico, Máximo, la rata).
  - Nunca copies personajes ni marcas de agua de @resultaaquee ni de @unminutodeporques.

---

## 3. Entorno y herramientas
**Contenedor**
- Trabajas en Claude Code en la nube, en un contenedor temporal que se borra.
- Al terminar cada video, mándame el MP4 y un zip actualizado del proyecto.

**Voz (Gemini)**
- Mi clave de Gemini está guardada en **Secretos de red** del entorno:
  - host `generativelanguage.googleapis.com`
  - header `x-goog-api-key`
  - sin prefijo
- Si falla con "API key not valid" o no existe, pídela con `request_credential` (el formulario seguro). Nunca por chat.

**Red**
- No se puede llegar a: `mcp.vidiq.com`, `instagram.com`, `www.youtube.com`, `i.ytimg.com`. Ya lo sé; no me pidas abrirlos.
- Están permitidos `assets.vidiq.com` y Google Drive.

**HyperFrames** (HTML → video)
- Usa el skill `/hyperframes`.
- El CLI se corre así: `node <SKILLS>/hyperframes/scripts/plugin-cli.mjs <comando>`. Comandos: `check --json`, `snapshot --at 1,2,3`, `render --output ...`.
- Los proyectos fijan `hyperframes@0.10.25`.
- GSAP va en `assets/vendor/gsap.min.js`. `node_modules` no hace falta.
- No hay `rsync`: copia con `tar`.

**Otras herramientas**
- Para las portadas ya vienen instalados Playwright y Chromium: `herramientas/portada/cover.js`.
- También hay ffmpeg, python3, numpy y PIL.

**vidIQ (conector)**
- **Gratis:** subir video, borradores, publicar, estado, `vidiq_balance` y `vidiq_daily_credits_claim` (+20 créditos al día; reclámalos cuando te lo pida).
- **5 créditos cada una:** `tiktok_my_account_analytics`, `instagram_my_account_analytics`, `channel_stats`, `tiktok_my_post_analytics`, `instagram_my_post_analytics`, `user_videos`.
- **Plan gratis:** solo **3 subidas a YouTube al día** por vidIQ. Se reinicia a medianoche, hora del Pacífico.

---

## 4. La voz: Gemini "Orus" (SIEMPRE la misma)
**Modelo y límites**
- Modelo `gemini-3.8-flash-tts` (constante `GEMINI_TTS` en `sueno-hf/build/revoice.py`). Otro modelo cambia el timbre: no lo cambies.
- Límite gratis: 10 peticiones al día por modelo. Usa **UNA petición por video**, con el guion completo. Si no hay cuota, espera al día siguiente.

**Cómo se genera**
- Cada proyecto tiene `build/voz.py`, que usa las funciones de `sueno-hf/build/revoice.py`.
- Comando: `python3 build/voz.py | tee build/voz.log`. El log es necesario porque `timing.py` lo lee.
- Salidas:
  - el audio crudo en `voces/revoz/<proyecto>-Orus-crudo.mp3`
  - `assets/voz.mp3`
  - `build/frases.json`
- `python3 build/voz.py --crudo ARCHIVO` vuelve a cortar el audio crudo sin gastar otra petición.
- Estilo de La Torre: `"Di como narrador de historias de TikTok en español latino neutro, divertido, con ritmo rápido y continuo, con picardía"`.

**Problemas conocidos**
- **Gemini lee en voz alta la instrucción de estilo** antes del guion. `voz.py` descarta lo que va antes de la primera frase, pero revísalo.
- **Lee los símbolos.** "???" lo leyó como "signo de interrogación". En el guion NO pongas símbolos: el texto en pantalla va aparte.
- **A veces cambia o se come palabras** (dijo "y Máximo" en vez de "y a Máximo"). Eso desfasa los tiempos de `timing.py`. Arreglo: corrige `guion.txt` y `frases.json` para que digan lo que se oye, y vuelve a correr `timing.py`.
- **Para revisar un tramo**, transcríbelo con la función `oir()` de `voz.py`. Usa Gemini flash, que a veces tarda minutos.
- **`atempo`:** en La Torre 2 aceleré la voz 5 % (`atempo=1.05`) para que durara unos 60 s. Antes habíamos dicho que acelerar suena mal, así que úsalo solo un poco y si de verdad hace falta.

---

## 5. Cómo se hace un video de historia (plantilla: `torre2-hf/`)
**1. Copia la plantilla**
```bash
mkdir /home/user/videos/NUEVO-hf
(cd /home/user/videos/torre2-hf && tar cf - --exclude=.hyperframes --exclude=node_modules .) | (cd /home/user/videos/NUEVO-hf && tar xf -)
```
Los efectos de sonido están solo en `torre2-hf/assets/sfx`. Los demás proyectos del zip vienen sin audio: copia los efectos de ahí.

**2. Guion**
- Va en `build/guion.txt`. Cada línea es una "frase" (índice 0, 1, 2…).
- Máximo unos 60 s, aproximadamente 200 palabras.

**3. Voz**
`python3 build/voz.py | tee build/voz.log` (ver la sección 4).

**4. Tiempo de cada palabra**
`python3 build/timing.py` escribe `assets/words.json`.

**5. Dibujo y escenas: `build/dibujo.js`**
- Es un canvas 2D. Todo es función del tiempo `t`.
- **Tiempos de palabras:**
  - Salen de `KEYS` en `build/arma.py`: pares `("prefijo", número_de_frase)`.
  - `w("prefijo"+N)` da el segundo en que empieza la PRIMERA palabra de esa frase que empieza así.
- **Tomas:** `SH = [[inicio, (t, u) => {...}], ...]`.
- **Ayudas que ya existen:**

  | Ayuda | Qué dibuja |
  |---|---|
  | `cam(x, y, zoom, temblor)` | La cámara |
  | `nico()`, `maxi()`, `guy()` | Personajes con cuerpo de frijol |
  | `rata()` | La rata; con `tie`/`clip` queda de mánager (también `manager()`) |
  | `room()` | Piso 1 |
  | `room2()` | Piso 279, con ventanal; `night: 0..1` |
  | `lobby()` | Elevador de vidrio, con `panel` e `inside`; `bands` dibuja los pisos que pasan |
  | `towerLow()` | Torre vista desde abajo |
  | `shower()` | Regadera |
  | `stairs()` | Escaleras |
  | `pentBG()` | Penthouse |
  | `hall()`, `weirdDoor()` | Pasillo de las puertas 278 a 281 |
  | `corridor()` | Pasillo en perspectiva |
  | `blueprint()` | Plano |
  | `phoneUI()`, `phoneMsg2()` | Celular |
  | `tagBox()` | Etiquetas o píldoras |
  | `cloud`, `sparkle`, `speedLines` | Nubes, destellos, líneas de velocidad |

**6. Armado: `python3 build/arma.py`**
- `compositions/s1.html`: el canvas.
- `compositions/ov.html`: la tarjeta "Seguir" de La Razón de Todo, con el toque, "+1 PISO" y los chips de TikTok, Instagram y YouTube.
- `index.html`: la voz, más la música (`build/musica.py`, piano de cuento en La menor, 80 bpm, volumen 0.16), más los efectos de la lista `FX`.

**7. Subtítulos: `python3 build/captions.py`**
- Escribe `compositions/subs.html`.
- Letra Nunito de 74 px, blanca con borde negro, de 1 a 2 palabras, a una altura de `top: 1255`.
- Las palabras de la lista `CLAVE` salen en amarillo. Se quitan las comillas.

**8. Efectos de sonido**
- Se hacen con numpy en `build/sonidos.py` y `build/sonidos2.py` (miau1-3, vapor, golpe, tic).
- `arma.py` lee la duración de cada uno con ffprobe.

**9. Revisión**
- `check --json` sin errores. `build/summ.py` resume los avisos.
- `grep -n ", -[0-9]" compositions/*.html` para encontrar tiempos negativos: un `w()` que agarró otra palabra.
- `snapshot --at ...` en unos 30 momentos. Arma una hoja de contacto con PIL, MÍRALA y corrige:
  - personajes fuera de cuadro
  - subtítulos que tapan cosas
  - franjas negras
  - ojo: después de `screen()` ya no se aplica la cámara.

**10. Render**
```bash
node <SKILLS>/hyperframes/scripts/plugin-cli.mjs render --output /home/user/videos/salida/NOMBRE.mp4
```
Tarda unos 4 minutos por cada 60 s de video, a 30 fps.

**11. Portada**
Los archivos están en `herramientas/portada/`.
- **Fondo:** una captura sin subtítulos ni tarjeta. DESPUÉS devuelve `index.html` a como estaba.
  ```bash
  cp index.html /tmp/index.bak && sed -i 's|<div id="subs" |<div id="subs" style="opacity:0" |; s|<div id="ov" |<div id="ov" style="opacity:0" |' index.html
  node <SKILLS>/hyperframes/scripts/plugin-cli.mjs snapshot --at SEGUNDO --no-end -o build/covbg; cp /tmp/index.bak index.html
  cp build/covbg/frame-00-*.png herramientas/portada/bg_NOMBRE.png
  ```
- **Texto:** copia `torre2.html` (etiqueta naranja "LA TORRE · PARTE N", título grande con una franja amarilla, píldora abajo) y luego:
  ```bash
  node cover.js $PWD/NOMBRE.html /home/user/videos/marca/portada-NOMBRE.png
  ```

**12. Archivo final**
La portada va en los primeros 0.05 s y el volumen se ajusta a −14 LUFS:
```bash
cd /home/user/videos/salida; T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 NOMBRE.mp4)
ffmpeg -y -v error -i NOMBRE.mp4 -loop 1 -t $T -i ../marca/portada-NOMBRE.png -filter_complex "[1:v]scale=1080:1920,format=yuv420p[c];[0:v][c]overlay=enable='lt(t,0.05)':shortest=1[v]" -map "[v]" -map 0:a -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart NOMBRE-final.mp4
```

**13. Entrega**
- Mándame el MP4 para verlo, con su texto de publicación.
- Después mándame el zip actualizado.

**14. Publicación**
Sigue la sección 5b.

## 5b. Publicar con vidIQ (siempre en este orden)
1. **Sube el video:** `vidiq_video_upload` con `localFile`:
   - `path`
   - `sizeBytes` (sácalo con `wc -c`)
   - `contentType: video/mp4`

   Te devuelve un comando: córrelo en Bash (sube a storage.googleapis.com). Luego vuelve a llamar `vidiq_video_upload` con el `uploadId` hasta que diga `"ready"`.
2. **Crea el borrador:** `vidiq_social_post_draft_create`.
   - `media: [{type: "video", id: uploadId}]`
   - el texto
   - `publishAt` en UTC: 3:00 pm de CDMX = `21:00Z`. Por ejemplo `2026-12-28T21:00:00Z`.
   - los destinos con los ajustes fijos de la sección 2. El de YouTube necesita `title` con "#shorts".
3. **Muéstrame el borrador:** cuentas, texto, título, hora, costo y quién puede verlo.
   - La casilla de YouTube de "contenido sintético o alterado" no la marcamos porque son caricaturas. Avísame si sale.
4. **Espera mi "sí".** Después llama `vidiq_social_post_publish` con el `postId` y la `revision`.
5. **Confirma:** `vidiq_social_post_status`.
   - YouTube se sube al momento y se queda privado hasta la hora programada.
   - TikTok e Instagram esperan en vidIQ hasta la hora.
   - Dame los enlaces cuando salgan.
6. **Para cambiar o cancelar algo ya programado:** `vidiq_social_post_draft_update` con `replaceScheduled: true`, siempre con mi aprobación.

**Hora por defecto:** **3:00 pm, hora de CDMX**. Si digo "AHORA MISMO", se publica al momento, pero solo después de que apruebe el borrador.

---

## 6. Estilos
**A) Historias y la serie "La Torre"** (`torre-hf` versión 2 y `torre2-hf`). Es el estilo que me GUSTÓ:
- Caricatura plana con contorno grueso, dibujada en un canvas.
- Personajes de cabeza blanca redonda, cuerpo de frijol y brazos y piernas de palito.
- Colores cálidos, con textura de papel y viñeta.
- Cortes rápidos de una toma por idea, con cámara que se mueve, etiquetas tipo "píldora", contadores que cambian, "JA JA", "MIAU" y destellos.
- Subtítulos de 1 a 2 palabras al centro, blancos con borde negro y palabras clave en amarillo.
- Música de cuento suave.

El estilo Stick3D (personajes planos en un mundo 3D, tipo "Mark AI") **NO me gustó para La Torre: no lo uses ahí.**

**B) Curiosidades, retos e ilusiones** (estilo `giro-hf`, desde el 14 de diciembre). Se copió el estilo de un reel viral, solo el estilo:
- Tema: algo que la persona tiene o hace AHORA MISMO. Gancho que se mueve desde el primer frame.
- **Look:**
  - Fondo casi negro con estrellitas.
  - Objetos con volumen (gradientes y sombras).
  - Líneas doradas `#f2c46d` para lo invisible.
  - Etiquetas en Space Mono mayúsculas.
  - Contadores.
- **Subtítulos:** chicos (Inter 58 px) arriba (top 300), de 1 a 4 palabras. La palabra que suena va en blanco con recuadro azul de selección.
- **Zona segura para texto:** de 288 a 1248 px de alto y de 120 a 888 px de ancho.
- **Música:** `herramientas/musica_tech.py SEGUNDOS salida.mp3`, volumen 0.17.
- **Plantillas por tipo:**

  | Plantilla | Para qué |
  |---|---|
  | `ciego-hf` | Prueba para el espectador, con `PAUSA_EXTRA` en `voz.py` para dejar silencio mientras hace la prueba |
  | `dedo-hf` | Reto del dedo anular con mano 3D, en `mundo.js` |
  | `brazo-hf` | Brazo que sube solo |

  Las escenas se arman con `cat build/_head.py build/_escenas.py build/_tail.py > build/escenas.py`.
- Ojo con `w("prefijo")`: pasa `after=` para que no agarre otra palabra (por ejemplo "giras" contra "giraste").

**C) Estilo viejo** (hasta el video del chicle) y más detalles: están en `docs/PROMPT-ANTERIOR-dic10.md`.

---

## 7. La Torre: guía de la serie
**La idea**
- Una torre de 10,000 pisos donde **tu piso depende de cuánta gente te sigue**.
- **Regla REAL:** cada persona que sigue la cuenta (en TikTok, Instagram o YouTube) sube a Nico un piso.

**El piso de Nico**
- Antes de La Torre (23 de diciembre): YouTube 24, TikTok 22, Instagram 13.
- El 26 de diciembre (madrugada): Instagram 260, YouTube 43, TikTok 34. Son 278 nuevos, así que **Nico llegó al piso 279** (el de la parte 2).
- **Para la parte 3:** piso = 1 + (IG − 13) + (YT − 24) + (TT − 22).
- Saca los seguidores con las estadísticas (5 créditos cada una; pídeme permiso) o pregúntame los números.

**Personajes**
- **Nico:** cabeza blanca redonda, pelo café en picos, sudadera naranja con rayas y capucha, pantalón morado oscuro.
- **Máximo** (piso 10,000):
  - Bata blanca con dorado, pelo negro relamido, lentes oscuros y sonrisa burlona.
  - Tiene alberca, helipuerto, chef, plato de oro y binoculares.
  - A Nico le dice "ratita".
- **La rata:** gris, con cadena de oro, lentes oscuros y celular; tiene 2,300 seguidores. Desde la parte 2 es la **mánager** de Nico (corbata roja y tabla).
- **Otros:** el guardia del piso 3 (lo bajó de la oreja), los ricos del elevador de vidrio, la cuerda VIP "+1,000 seguidores", el **vecino del 280** (nadie lo ve salir desde hace años; se oyen maullidos; "40 gatos") y la vecina del 281.

**Parte 1** (64.9 s)
- **Qué pasa:** Nico vive en el piso 1, con regadera de agua fría, un foco que parpadea, una rata con más seguidores que él y un elevador de vidrio que no se detiene en su piso. Intentó subir por las escaleras y el guardia lo bajó. Se explica el tamaño de la torre (Eiffel en el piso 110, Everest en el 3000). Máximo lo espía con binoculares y le manda "Saludos desde las nubes, ratita". Se presenta la regla. Cierra con "En el próximo video te enseño a qué piso llegó".
- **Enlaces:**
  - YouTube https://www.youtube.com/watch?v=9lAalonKPvA
  - Instagram https://www.instagram.com/reel/DhT4k_4SyGB/
  - TikTok https://www.tiktok.com/@la.razon.de.todo/video/7722656256338529556
- **Título de YouTube:** "Nico vive en el PISO 1 de una torre de 10 000 pisos 🏢 #shorts".

**Parte 2** (61 s; programada para el 26 de diciembre a las 3 pm; vidIQ postId `f124b051-8f84-4ee9-8e50-f84ad52ea325`; YouTube https://www.youtube.com/watch?v=QYO9MyEp9rI)
- **Qué pasa:**
  - El elevador por fin se abre en el piso 1.
  - Un resumen escondido dentro de la historia, sin decir que es resumen.
  - "En un solo día, ustedes lo subieron hasta el piso 279."
  - La rata se volvió su mánager.
  - El piso nuevo tiene agua caliente, un foco que no parpadea y ventana a la ciudad.
  - El vecino raro del 280, con 40 gatos.
  - Máximo le escribe: "Felicidades por tu cajita, ratita. Desde aquí ni se ve." Nico lo deja en visto.
  - Al final del pasillo hay una **puerta negra que no está en ningún plano: "Prohibido pasar. Piso ???"**.
  - Se repite la regla.
  - Cierra con "En el próximo video, Nico abre esa puerta".
- **Título de YouTube:** "Nico llegó al PISO 279… y encontró una PUERTA NEGRA 🚪 #shorts".
- **Texto de publicación:** "Gracias a ustedes, Nico subió del piso 1 al piso 279 en UN solo día… ¿Qué crees que hay detrás de la puerta negra? 👇 #historia #animacion #storytime #nico #latorre #larazondetodo".
- **Portada:** está hecha en `marca/portada-torre2.png`, pero la publicación del 26 salió sin portada. Se me pasó.

**Reglas de la serie**
- Menos de 60 s.
- Gancho en movimiento desde el primer frame.
- Resumen escondido en la historia para la gente nueva.
- Termina con suspenso y una pregunta A o B en la descripción.
- NUNCA prometas algo por cierto número de comentarios.

---

## 8. Lo que ya publicamos y lo que aprendimos
**Videos publicados, más o menos en orden**
- no dormir 3 días
- doblar un papel 42 veces
- bostezo
- tronarse los dedos
- chicle
- celular
- punto ciego
- espiral (`giro`)
- foto en blanco y negro que se ve a color (`color`)
- bandera
- **la serie del sismo** (partes 1, 2, 3 y final)
- puntos negros que no existen
- el dedo anular
- el brazo que sube solo
- la panza en Navidad
- Santa
- **La Torre 1**
- **La Torre 2**

En YouTube también hay videos largos (el del abuelo de 11 min, Marvel, Kodak, Mexicana): les fue muy mal.

**Estadísticas del 26 de diciembre** (vistas: Instagram / YouTube / TikTok)

| Video | Instagram | YouTube | TikTok |
|---|---|---|---|
| **La Torre 1** | **4,169** (320 ❤️, 53.5 % visto, solo 24 % se lo salta: el mejor) | 1,320 | 184 |
| Foto blanco y negro | 2,751 | **2,548** | **804** |
| Dedo anular | 1,664 | 2,036 | 754 |
| Puntos negros | 167 | 1,985 | 555 |
| Brazo | 1,820 | 1,136 | 226 |
| Sismo 1 / 2 / 3 / final | 1,824 / 1,415 / 235 / 221 | 1,341 / 1,234 / 1,149 / 1,062 | 562 / 401 / 436 / 150 |
| Santa | 1,385 | 1,209 | 175 |
| Panza | 283 | 997 | 389 |
| Videos largos | – | de 13 a 218 | – |

**Lo que aprendimos**
1. **La Torre es lo que trae seguidores.** Con 4,000 vistas trajo unos 247 seguidores en Instagram. Los 15 videos de datos curiosos juntos (unas 20,000 vistas) habían traído 11.
2. **Instagram es el motor.** YouTube crece lento pero parejo, con Shorts de 1,000 a 2,500 vistas cada uno. **TikTok casi no muestra mis videos** (de 150 a 800 vistas).
3. **Las series largas se apagan:** el sismo cayó de 1,824 a 221 en Instagram, y la gente vio solo el 14 % del final, que duraba 82 s. Lo mejor: menos de 60 s y que cada parte se entienda sola.
4. **Retos e ilusiones cortos** (de 20 a 35 s) dan buenas vistas en YouTube y TikTok, pero pocos seguidores.
5. **Los comentarios llegan solo con una pregunta clara** (el sismo 1, con su A o B, tuvo 22).
6. **Los videos de Navidad rindieron poco.** Ya no hacemos Navidad.
7. **Los videos largos en YouTube no funcionan.** Por ahora no los hagamos.

---

## 9. Plan pendiente (YO ELIJO; pregúntame)
**27 de diciembre: reto corto (de 20 a 35 s)**
- **A) "No puedes hacer esto"** (recomendada): mueve el pie derecho en círculos y escribe un 6 en el aire con la mano derecha; el pie cambia de dirección solo. Nico lo intenta y falla.
- **B) "¿Cuántas F hay?":** contar las letras F de una frase. Casi todos fallan, y da muchos comentarios.
- **C) "Mira el punto 20 segundos":** espiral que gira; después la pared o tu mano parecen moverse.
- **D) "Tu cerebro te miente con este cuadro":** dos cuadros del mismo color que parecen distintos.

**28 de diciembre: La Torre parte 3, "Nico abre la puerta"** (calcula el piso con la fórmula de la sección 7)
1. **Un elevador dorado secreto** que va directo al piso 10,000, pero solo funciona cuando Nico llegue a 1,000 seguidores. Es una meta clara para la serie. (Recomendada.)
2. **El secreto de Máximo:** fotos de Máximo cuando vivía en el piso 1, con la misma rata.
3. **El vecino de los 40 gatos:** la puerta conecta con su cuarto, y resulta que los gatos son los dueños del edificio.

**Rutina diaria**
1. Propón 3 temas, o la opción que toque. Yo elijo.
2. Escribe el guion y muéstramelo.
3. Con mi "ok", haz la voz, las escenas, la revisión, el render y la portada.
4. Mándame el MP4 y el zip.
5. Crea el borrador de vidIQ para las 3 pm de CDMX.
6. Publica solo con mi "sí".

---

## 10. Reglas de guion
1. **Todo en segunda persona, "tú":** el que mira es el protagonista. Nunca "las personas" ni "el ser humano". En las historias, el narrador le habla al público ("ustedes lo subieron").
2. **Gancho en el primer segundo**, dirigido a quien mira, y con movimiento en pantalla.
3. **Datos aterrizados a la vida diaria.** Palabras fáciles y comparaciones simples, sin términos técnicos sin explicar.
4. **Para no perder a la gente:** un mini gancho cada ~10 s ("pero espera…"), y la sorpresa más grande al final.
5. **Duración:** de 20 a 35 s los retos e ilusiones; menos de 60 s las historias.
6. **Cierre:**
   - Datos curiosos: para compartir ("Mándaselo a alguien que…").
   - Historias: suspenso, más "comenten A o B" en la descripción.
7. **Sin símbolos en el guion** ("???", "%", emojis): Gemini los lee en voz alta. Los números escríbelos con letra si se van a decir ("doscientos setenta y nueve").

---

## 11. Pack Stick3D (otro motor; no se usa para La Torre)
- Lo tengo como `Stick3D-Pack.zip` (te lo paso si hace falta).
- Usa Remotion + Three.js con `--gl=swangle`. El render dura unos 36 minutos.
- Mi instrucción para ese pack: cuando lleguen un guion y una voz, haz el video completo, revísalo, mándame el MP4 final y, después de cada video, el zip actualizado del pack. Sin preguntas técnicas.

## 12. Otros prompts que te di y siguen vigentes
- **Consultor de YouTube:** sus reglas están en la sección 2.
- **"Mark AI Guy":** no gastes créditos ni generes media si no te lo pido explícitamente.

**Empieza por la sección 0.**

---

## 13. Actualización del 27 de diciembre
- **Ritmo nuevo: 2 videos al día**, a la **1 pm** y a las **5 pm** (hora CDMX). Antes era uno a las 3 pm.
  - 1 pm: historia real con la fórmula de Rick's Clips. 5 pm: La Torre, o un reto o curiosidad.
- **Voz nueva para la fórmula de Rick:** Antonio de ElevenLabs (voice_id `htFfPSZGJwjBv1CL0aMD`, modelo `eleven_v4`, 1 toma).
  - Inicio con `[energetic, confident, intriguing]` y luego `[calm, lower voice, storytelling]`. Gritar demasiado no le gustó.
  - Cuesta unos 510 créditos por video; el plan Starter da 40,000 al mes.
  - Tiempos de palabras: `creative_transcribe_audio` de ElevenLabs sobre el nodo de la voz (0 créditos). Gemini se quedó sin cuota.
- **Fórmula de Rick's Clips** (Shorts de 38 M de vistas):
  - Primera frase rara y en acción.
  - Contexto en una línea y algo importante en juego.
  - Alguien de quien se burlan o algo que falla dos veces.
  - Tragedia, y la explicación científica en los últimos 10 a 15 s.
  - Sin pedir que te sigan, para que el video se repita solo.
  - Estilo visual: monitos de cabeza blanca, cortes cada 1 o 2 s, primeros planos, foco de luz, subtítulos de 1 palabra.
- **Proyecto de ejemplo: `avion-hf/`** ("Por qué las ventanas de los aviones son redondas").
  - Archivos: `build/dibujo-base.js` (ayudas) + `build/dibujo-esc.js` (escenas) + `build/arma.py`.
  - Publicado el 27 de diciembre: YouTube U55k2cuy5yY, Instagram DheQNTcBdVN.
  - TikTok falló por el límite diario de vidIQ, así que el usuario lo sube a mano.
