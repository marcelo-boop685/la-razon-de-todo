# Rutina de madrugada: 2 videos al día

La tarea programada corre a las **3 am (CDMX)** y debe terminar hacia las **5 am**.
Hace 2 videos, los deja como **borradores** en vidIQ y le pide al creador que los apruebe.
**Nunca publica ni programa sin su "sí" a cada borrador.**

| Horario de publicación (CDMX) | Equivale a | Tipo |
|---|---|---|
| 1 pm | 19:00 UTC | Historia real con la fórmula de Rick's Clips (`ideas.md`, lista 1 pm) |
| 5 pm | 23:00 UTC | Curiosidad o ciencia con el mismo estilo (`ideas.md`, lista 5 pm) |

La fecha de publicación es **el mismo día en CDMX** en que corre la tarea.

---

## Paso 0. Preparar (todo gratis)
1. Lee `CLAUDE.md` (reglas) y usa el skill `/hyperframes`.
2. `vidiq_social_account_list`: confirma que TikTok, Instagram y YouTube siguen conectadas y toma sus ids.
   Si alguna pide reconectar, avisa al creador al final (no abras el enlace).
3. ElevenLabs `account_get_usage`: si quedan menos de 1,100 créditos, haz solo 1 video o ninguno, y avisa.
4. `mkdir -p /home/user/salida` para los mp4 (no van al repositorio).
5. Si a las 5 am solo hay 1 video listo, entrega ese y explica qué faltó.

## Paso 0c. Créditos y estadísticas de vidIQ (TODOS los días, aunque no hagas videos)
El creador lo pidió así el 2026-12-29: reclamar créditos y revisar estadísticas cada día. Este gasto ya está aprobado,
pero **solo con los créditos que reclames ese día** (unos 20). Nunca dejes el saldo en menos de 5.
1. `vidiq_daily_credits_claim` (gratis; abre a medianoche UTC). Luego `vidiq_balance`.
2. Estadísticas, en este orden, mientras alcance el presupuesto del día (lee el costo de cada herramienta antes de llamarla):
   `vidiq_instagram_my_account_analytics`, `vidiq_tiktok_my_account_analytics`, `vidiq_channel_analytics` (YouTube),
   y después `*_my_post_analytics` de los videos de los últimos 3 días.
3. Saca la lección: qué video jaló más seguidores, vistas, guardados y compartidos, qué gancho y duración tenía,
   y qué cambiar en los videos de hoy (gancho, duración, tema). Aplícalo en los Pasos 1 y 2.
4. Anótalo en `aprendizajes.md` (fecha, seguidores por red, los 3 mejores y los 3 peores videos con vistas y likes,
   y la lección en 2 o 3 líneas). Solo cifras públicas (vistas, likes, seguidores). La retención y el % de salto
   NO van al repositorio, que es público: díselos al creador en el mensaje final.
5. En el mensaje final dile al creador, en 3 o 4 líneas: seguidores de hoy por red (y cuánto subieron), el mejor video
   y la lección que aplicaste.

## Paso 1. Elegir y verificar la idea
0. **Si una idea ya está marcada con la fecha de hoy** (`ideas.md`) o hay un borrador para esa hora, ese horario ya está cubierto: haz solo el otro.
0b. **Si los DOS horarios de hoy ya están cubiertos**, no hagas ningún video ni gastes créditos de voz: haz solo el Paso 0c, avísale al creador (una línea + el resumen de estadísticas) y termina.
1. Toma la primera idea sin marcar de cada lista en `ideas.md`.
2. Verifica los datos con una búsqueda web (fechas, nombres, cifras). Simplifica sin mentir.
3. Crea la carpeta copiando la plantilla:
   `cp -r plantilla-rick videos/AAAA-MM-DD-<nombre-corto>` y cambia `name`/`id` en `package.json` y `meta.json`.

## Paso 2. Guion (fórmula Rick's Clips)
- **Si la idea en `ideas.md` trae instrucciones propias** (duración, primer frame, gancho, letrero A/B, cierre con "comenta"), esas mandan sobre las reglas generales de abajo.
- 40 a 60 segundos, unas 140 a 170 palabras, en presente y en español de México, fácil de entender.
- **Primera frase:** rara o en acción, sin saludo. Ej.: "En 1952, este era el avión más moderno del mundo…"
- Contexto en una línea y algo grande en juego.
- Alguien de quien se burlan o algo que falla dos o tres veces. Luego la tragedia o el giro.
- **La explicación científica solo en los últimos 10 a 15 s**, con una comparación sencilla.
- Final seco que conecte con el inicio (para que se repita). Sin "sígueme" ni "comenta si…".
- **Palabras prohibidas** (pedido del creador) en guion, voz, subtítulos, letreros, título, texto y hashtags: muerte, morir, murió, muerto, matar, asesinar, suicidio, sangre, cadáver, tumba, funeral, víctimas, y cosas así de fuertes. Tampoco "perdió la vida". Dilo suave: "ya no volvió", "no sobrevivió", "desapareció", "todo salió mal", "se lo llevaron al hospital", o cuenta la cifra sin la palabra ("1,500 personas no regresaron"). Si el dato no se entiende sin esa palabra, cambia de idea.
- Guárdalo en `build/guion.txt`. No hace falta que el creador lo apruebe antes (lo verá en el video).

## Paso 3. Voz de Antonio (ElevenLabs, ~500 créditos)
- `creative_generate_speech`: voz `htFfPSZGJwjBv1CL0aMD`, modelo `eleven_v4`, `generations_count: 1`.
- Etiquetas dentro del texto:
  - Al inicio: `[energetic, confident, intriguing]` (con energía, pero sin gritar).
  - Desde la segunda frase: `[calm, lower voice, storytelling]`.
  - Si quieres, en la tragedia: `[serious]`; en la explicación final: `[curious, clear]`.
- **Una sola llamada. Nunca la repitas para reintentar**: cobra de nuevo.
- Espera con `creative_get_flow_run_status` y descarga el mp3 (`fallback_download_url`) con curl a `build/voz-antonio.mp3`.
- Volumen: `ffmpeg -y -i build/voz-antonio.mp3 -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 44100 assets/voz.mp3`

Para descargar la voz: el host `elevenlabsusercontent.com` está bloqueado en este entorno. Usa el enlace de
`storage.googleapis.com` que trae `creative_get_flow_run_status` (gratis, puedes volver a consultarlo; nunca vuelvas a generar).

## Paso 4. Tiempos de cada palabra (gratis)
1. `creative_add_flow_asset_node` con el `generation_id` de la voz (mismo `flow_id`).
2. `creative_transcribe_audio` con `eleven_scribe_v1` y `connect_from` ese nodo.
3. Escribe `build/words_src.txt`: una línea por palabra, `palabra inicio fin`.
   - Las etiquetas `[…]` se quitan solas.
   - Junta a mano los números dichos con letra en una sola línea (`1952,` con el inicio de la primera y el fin de la última).
4. `python3 ../../herramientas/palabras.py` (desde la carpeta del video) → `assets/words.json`.

Atajo (2026-12-30): `creative_get_flow_run_status` a veces ya trae los tiempos por palabra (`words`); si vienen, no hace falta transcribir.
En vez del `ffmpeg` del Paso 3 y de `palabras.py`, corre `python3 ../../herramientas/apretar.py`: recorta los silencios largos
y mueve los tiempos (gratis). Hace `assets/voz.mp3` y `assets/words.json`.

## Paso 5. Animación (estilo monitos, cortes cada 1 a 2 s)
- `build/dibujo-base.js`: no lo cambies salvo para agregar algo general. Trae `cam()`, `guy()` (monito de cabeza
  blanca con contorno negro), `face()`, peinados, `tagBox()` (carteles), `cloud()`, `speedLines()`, polvo y grano.
- `build/dibujo-esc.js`: **reescríbelo para cada video.** El del avión es el ejemplo:
  - Arriba: dibujos propios del tema (como `plane()`, `cabin()`, `tank()`).
  - `const X = at("palabra")` para cada momento clave; `at("como", 13)` busca la palabra después del segundo 13.
  - `SH = [[segundo, (t, u) => { ... }], ...]`: una toma por entrada, unas 28 a 34 tomas.
    Mezcla planos generales, primeros planos, vista de arriba, sobre el hombro, foco de luz y carteles.
- `build/arma.py`: cambia `CLAVE` (palabras en amarillo), `CUTS` (palabras donde hay corte, con whoosh)
  y `FX` (efectos de `assets/sfx/` en sus palabras). Los nombres en `at()` deben existir en el guion.
- Arma: `python3 build/arma.py`. Revisa: `check --json` (0 errores).
- Mira una hoja de contacto con `snapshot --at` cada 2 s. Corrige lo que se vea mal:
  personajes cortados o debajo del subtítulo (la franja de 1290 a 1430 px), cosas fuera de cuadro, textos encimados.

## Paso 6. Render, portada y archivo final
1. `render --output /home/user/salida/<nombre>.mp4` (unos 7 minutos).
2. Fondo de portada: quita un momento el `<div id="subs" ...>` de `index.html`, toma `snapshot --at <segundo fuerte>`,
   y vuelve a correr `python3 build/arma.py` para restaurarlo.
3. Copia `herramientas/portada/avion.html` a `herramientas/portada/<nombre>.html`: cambia el fondo (`bg_<nombre>.png`),
   la etiqueta, el título de 3 o 4 líneas con la última en `<b>` y la píldora.
   `node herramientas/portada/cover.js /ruta/portada.html /home/user/salida/portada-<nombre>.png`
4. `sh herramientas/final.sh render.mp4 portada.png /home/user/salida/<nombre>-final.mp4`
5. Mira 6 a 12 cuadros del archivo final antes de seguir.

## Paso 7. Borradores en vidIQ (gratis; NO publicar)
1. `vidiq_video_upload` con `localFile` → corre el comando que da → vuelve a llamar con el `uploadId` hasta `ready`.
2. `vidiq_social_post_draft_create`, un borrador por video, con `publishAt` de su hora
   (1 pm → `AAAA-MM-DDT19:00:00Z`, 5 pm → `AAAA-MM-DDT23:00:00Z`) y los ajustes fijos de `CLAUDE.md`.
   - Texto: pregunta del título + 1 frase gancho + 4 o 5 hashtags (#ciencia #historia #curiosidades #shorts ...).
   - YouTube: título "<Título> #shorts".

## Paso 8. Pedir aprobación
1. Manda con `SendUserFile` los 2 videos finales y sus portadas.
2. Escribe, en español sencillo, por cada video: título, texto, hora, redes y ajustes, costo (0) y que
   YouTube pregunta por contenido sintético (sin responder).
3. Termina con una sola pregunta: "¿Apruebas publicar el video de la 1 pm y el de las 5 pm así?"
4. Marca las ideas usadas en `ideas.md` con la fecha, agrega el video a `videos/` y haz commit y push a `main`
   (sin mp4).

## Paso 9. Cuando el creador responda
- "Sí" a uno o a los dos: `vidiq_social_post_publish` con el `postId` y la `revision` del borrador aprobado.
  Luego `vidiq_social_post_status` y dile qué quedó programado y en qué red.
- Si pide cambios: corrige, vuelve a renderizar, actualiza el borrador con `vidiq_social_post_draft_update`
  y pide aprobación otra vez.
- Si TikTok falla con `limitReached`: dile que vidIQ llegó a su límite diario de TikTok y que lo suba a mano,
  o que puedes reintentarlo más tarde.
- Si ya pasó la hora sin respuesta: no publiques; pregúntale si lo publica ahora o en otra hora.
- Anota lo publicado en `publicados.md` y haz push.
