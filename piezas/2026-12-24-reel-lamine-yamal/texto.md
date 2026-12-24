# Texto · Así se rompió Lamine Yamal

- **Fecha:** 2026-12-24 · **Canal:** Instagram (sirve igual en TikTok) · **Estado:** borrador → para revisión de Samu
- **Vídeo:** carpeta del proyecto `reels/2026-12-24-lamine-yamal/`. No va en el repo.
- **Herramienta y créditos:** Three.js + ffmpeg, voz Qwen3-TTS (Apache 2.0) y música hecha con código. 0 créditos.
- **Cuándo publicarlo:** antes del 2-3 de enero, el fin de semana en que se espera que Lamine vuelva (Espanyol-Barça).

## Guion (53 s)
| Tiempo | Voz | Qué se ve |
|---|---|---|
| 0-5,6 s | Así se rompió Lamine Yamal. Y esa noche, su entrenador dijo que no era una lesión. | Futbolista 3D a la carrera; al decir «rompió» se enciende el bíceps femoral y la cámara entra al muslo |
| 5,6-14,6 s | Era dos de diciembre. Camp Nou. El Barça llevaba cuatro partidos en diez días. Lamine marcó… y poco después se llevó la mano al muslo, y se sentó en el césped. | Estadio, frena, mano al muslo, se sienta |
| 14,6-21,4 s | Minuto sesenta y dos. Pidió el cambio. Y al acabar, su entrenador dijo: está cansado, no es una lesión. | 62:00 y la cita |
| 21,4-26,6 s | Al día siguiente llegaron las pruebas. Bíceps femoral. Fuera hasta enero. | Muslo transparente con el músculo marcado |
| 26,6-37,3 s | Ahora piensa en tu paciente. Es jueves, y entrena solo. Nota un pinchazo… y se dice lo mismo: estoy cansado. No te avisa. Y tú te enteras el lunes, cuando ya no puede ni correr. | Corre solo, escribe «Me ha dado un pinchazo», lo borra; pasan los días hasta el lunes |
| 37,3-45,1 s | Por eso hemos creado Clutch. Después de cada sesión, tu paciente marca su dolor desde un enlace. Y si pasa de cuatro, te salta un aviso. | Capturas reales: escala de dolor, ficha y aviso «Dolor por encima de 4» |
| 45,1-48,9 s | No es magia. Pero te enteras el jueves… y no el lunes. | JUEVES / LUNES tachado |
| 48,9-53 s | Escribe ACCESO, y te damos treinta días de prueba gratis. | Logo y CTA |

## Caption

«Está cansado, no es una lesión.»

Eso dijo Flick la noche en que Lamine Yamal se sentó en el césped. Al día siguiente, el Barça confirmó una pequeña lesión en el bíceps femoral derecho.

Tu paciente se dice lo mismo. Pero él entrena solo, y tú te enteras el lunes.

Hemos creado Clutch para que marque su dolor después de cada sesión y a ti te salte un aviso.

Envíaselo a ese compañero que siempre se entera el último.

Escribe ACCESO y te damos 30 días de prueba gratis.

Clutch no tiene relación con Lamine Yamal ni con el FC Barcelona. Anatomía 3D: BodyParts3D, © DBCLS, CC BY 4.0, modificada.

## Fuentes
- Sustitución en el minuto 62, mano al muslo, se sienta y cita de Flick: [Goal, 3-12-2026](https://www.goal.com/en/news/bitter-blow-after-bizarre-flick-statement-barcelona-s-lamine-yamal-out-for-the-year/blt74ba3443d6ae502c) y [VAVEL, 3-12-2026](https://www.vavel.com/es/futbol/2026/12/03/1282019-lamine-se-pierde-lo-que-queda-de-ano.html).
- Pidió el cambio después de marcar, y «cuatro partidos en diez días» (dicho por Flick del equipo): [LiveScore](https://www.livescore.com/en/news/football/more/the-secret-behind-the-change-against-atletico-flick-reveals-the-truth-about-lamine-yamals-injury-goal/).
- Parte médico y plazo: [Primicias, 3-12-2026](https://www.primicias.ec/deportes/futbol/lamine-yamal-lesion-biceps-femoral-muslo-derecho-baja-fc-barcelona-138578/) y [La Jornada, 3-12-2026](https://www.jornada.com.mx/noticia/2026/12/03/deportes/lamine-yamal-baja-hasta-despues-de-navidad-por-lesion-muscular). La Jornada recoge otra frase de Flick, más prudente: «Sintió algo, espero que no sea gran cosa».

## Para Samu
- La oferta es de 30 días por decisión de Fabián (24-12-2026): vale para esta pieza y las nuevas; las anteriores se quedan con 15.
- El futbolista es un modelo anatómico genérico, sin parecido ni escudo. «Se rompió» es la forma coloquial; el club habla de «pequeña lesión», y así va en el caption.
- El guion no dice que Clutch evite lesiones ni que el Barça lo use.
- Al subirlo, activar la etiqueta de IA de Instagram. La línea de BodyParts3D del caption es obligatoria por la licencia.
- La voz no es Charon, la voz de marca. Es la «cercana» que eligió Fabián, en castellano y con tono narrativo.

## Rehacer
En `diseno/`: copiar `lib/` y `voz/` desde `fuente-3d/` y `fuente-voz/` de la carpeta del proyecto, y las capturas de `carruseles/2026-12-22-app-por-dentro/fuente/capturas/` como `shots/`. Después `python audio.py` (sonido y tiempos), `node exportar.js video 3` (imagen) y unir `mudo.mp4` y `audio.wav` con ffmpeg.
