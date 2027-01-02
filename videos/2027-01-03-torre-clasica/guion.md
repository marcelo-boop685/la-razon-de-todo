# La torre: ¿cómo salió Máximo? — dibujo antiguo de la serie

Mismo guion que `../2027-01-03-torre` (versión oscura, descartada para esta serie). El creador pidió el dibujo de las partes 1 a 3:
cabezas blancas, contorno negro, etiquetas, subtítulos al centro con palabras en amarillo. Es ficción y se entiende sin ver lo anterior.
Estado: video sin voz. Falta que el creador lo apruebe, y después la voz.

¡El elevador se cae! Piso 3, 2, 1… y no se detiene.
Se abren las puertas. Todo oscuro. Cientos de personas… con el celular apagado.
Bueno… eso le pasó a Nico. En su torre, cada persona que lo sigue lo sube un piso.
Y en la pared hay una foto: Máximo, el del piso 10,000… aquí abajo. ¿Cómo salió?
Una rata jala un cable. El cable sube, piso por piso… hasta el cuarto de Máximo.
Nico abre la caja… y lee cientos de nombres. Máximo no subió solo: ¡les robó a sus seguidores!
Hay dos palancas. Una sube a Nico hasta arriba. La otra prende todos los celulares… pero él se queda en el sótano.
¿Cuál jalas? A: subes tú. B: los prendes a todos.

## Cómo se arma
`python3 build/frases.py` (tiempos provisionales) → `python3 build/sonido.py` → `python3 build/arma.py` → render con HyperFrames.
`build/1-base.js` son los personajes y escenarios de la serie; `2-tomas.js`, las escenas; `3-final.js`, los subtítulos.
