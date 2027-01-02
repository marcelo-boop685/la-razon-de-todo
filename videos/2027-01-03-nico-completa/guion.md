# La historia completa de Nico (2:31)

Ficción. Junta en un solo video las partes 1, 2 y 3 de la serie de la torre, el capítulo del sótano y un final nuevo. Se entiende sin haber visto nada antes.

- **Voz:** Orus (Gemini, gratis). Una sola toma; los cortes están en `build/pedazos.json`.
- **Dibujo:** el de siempre de la serie (cabezas blancas, borde negro, letreros de pastilla, subtítulos de 1 o 2 palabras).
- **Sonido:** efectos en cada acción y música de cuento propia.

## Guion

1. ¡El elevador se cae! Piso 3, 2, 1… y no se detiene.
2. Bueno… eso le pasó a Nico. Y para entenderlo, hay que empezar en el piso uno.
3. Torre de 10,000 pisos: tu piso depende de cuánta gente te sigue. A Nico le tocó el peor.
4. Agua fría, foco que parpadea y una rata con más seguidores que él. El guardia lo baja de la oreja.
5. Arriba vive Máximo, que se burla: "Saludos desde las nubes, ratita".
6. Lo empiezan a seguir: 10, 100, 400. La rata se vuelve su mánager.
7. La puerta negra, el elevador viejo y la caída al sótano, lleno de gente sin seguidores.
8. La foto vieja: Máximo estuvo ahí. El cable y la caja "No tocar": les robó los seguidores a todos.
9. Dos palancas: subir él solo, o devolverles todo y quedarse abajo. Nico jala la segunda.
10. Los del sótano lo siguen y le cuentan a todos. Nico sube a 10,000 y Máximo cae al sótano.
11. Nico le manda el mismo mensaje… y luego lo sigue, para que empiece de nuevo en el piso uno.
12. ¿Tú qué harías con Máximo? A: lo sigues. B: lo dejas en el sótano.

## Cómo se arma

`build/capitulos.py` (junta el dibujo de los capítulos) → `build/sonido.py` (mezcla) → `build/arma.py` → render de HyperFrames.
`build/3-nuevas.js` tiene las escenas nuevas y `build/4-plan.js` dice qué toma va en cada segundo. No hay que volver a correr `build/voz.py`.
