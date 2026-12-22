# Estándar de vídeo · lo que todo vídeo de Clutch lleva

El listón fijo de cualquier vídeo, sea del tipo que sea. Si un punto de **No se publica sin** falla, el vídeo no se entrega: se arregla. Nació el 2026-12-18 porque la primera prueba salió sin voz ni texto: los planos de Higgsfield se generan mudos y sin rótulos a propósito, y el montaje, que es lo que los pone, se había dejado a mano.

## No se publica sin
1. **Voz en off en todo el vídeo**, con la voz de marca ([voz.md](voz.md)). Ningún plano mudo.
2. **Subtítulos quemados** de toda la locución, en bloques de 2 a 5 palabras, sincronizados con la voz. No los automáticos de Instagram: no llevan nuestra tipografía y se equivocan con los términos técnicos.
3. **Gancho escrito** en pantalla desde el primer fotograma (rótulo del plano 1). Sin logo, sin «hola», sin intro.
4. **Cierre con la CTA** del vídeo, dicha y escrita, sobre negro `#000000` con el logo CLUTCH y su eslogan ([ctas.md](ctas.md)).
5. **Aviso de IA:** la voz es realista y está generada, así que siempre va el rótulo «Ilustraciones y voz creadas con IA» al inicio y en el cierre, **y** la etiqueta de IA activada al subir el reel en Instagram (ver abajo).
6. **Lo de la app es real:** capturas o grabación de pantalla de Clutch, nunca generadas.
7. **Formato:** 1080 × 1920, 9:16, los fps de los clips (24 en Higgsfield; Instagram admite 23-60), H.264 + AAC, sonoridad -14 LUFS.
8. **Música y efectos**, por debajo de la voz ([higgsfield.md](higgsfield.md)).
9. **Hoja de revisión mirada:** inicio, mitad y final de cada plano, comprobando que nada se deforma, que se leen el rótulo y el subtítulo y que nada queda tapado por la interfaz.

Los puntos 1-4 y 7 y la música los garantiza el script de montaje: [montaje.md](montaje.md). No monta si falta una voz, un subtítulo, el gancho, la CTA o la música, ni con fotos fijas o clips que se congelarían, y comprueba el audio al terminar. **Lo que no puede juzgar es si el vídeo es bueno:** eso son los puntos 6 y 9 y la revisión final.

## Zonas seguras de Reels (1080 × 1920)
| Zona | Qué la tapa | Regla |
|---|---|---|
| Arriba, 270 px (14 %) | usuario, audio, etiquetas | nada importante; el rótulo empieza debajo |
| Abajo, 670 px (35 %) | caption y pista de audio | ningún texto |
| Derecha, ~230 px en el 40 % inferior | me gusta, comentar, enviar, guardar | ningún texto ni cara |
| Lados, 65 px (6 %) | recorte | margen |

En la cuadrícula del perfil el reel se ve recortado a 3:4 (se pierden 240 px arriba y abajo): la portada lleva el titular y la cara en el centro.

## Textos en pantalla
| Capa | Tipografía | Dónde | Cómo |
|---|---|---|---|
| Rótulo (gancho, ideas fuerza) | Inter Display Extra Bold, 92 px | arriba, debajo de los 370 px | blanco, palabra clave en rojo-naranja `#FF6049`, 3-6 palabras |
| Reloj y datos | JetBrains Mono Bold, 115 px | arriba | `04:59`, `Q4 · +5`, cifras |
| Subtítulos | Inter Display Extra Bold, 66 px | centro-abajo, por encima del 40 % inferior | blanco sobre caja gris pista al 80 %, palabra clave en rojo-naranja |
| Aviso de IA | Inter Semibold, 34 px | arriba a la izquierda | blanco al 75 % |

- Una palabra clave resaltada por bloque como mucho. Si todo destaca, nada destaca.
- En pantalla, las cifras en número y en formato español (18 %, 0,8); en la voz, en letra ([voz.md](voz.md)).
- Las fuentes están en [../marca/fuentes/](../marca/fuentes/): el script las usa aunque no estén instaladas.

## Ritmo y estructura
- **Gancho en el primer segundo y medio**: es lo que tarda una persona en decidir si se queda. Imagen que choca + rótulo + primera frase de voz, los tres a la vez y diciendo lo mismo.
- Cambio de plano cada 2-4 s. Ninguna frase de voz de más de 3 s sobre la misma imagen.
- Duración por tipo en [../embudo.md](../embudo.md). Instagram recomienda 15-60 s para la mayoría de formatos.
- El final engancha con el principio o con el siguiente vídeo de la serie: el que lo ve dos veces suma tiempo de visionado.

## Qué premia Instagram (por eso hacemos lo de arriba)
Según Adam Mosseri, las tres señales que más pesan son **tiempo de visionado, «me gusta» por alcance y envíos por alcance**; los envíos pesan algo más con quien no te sigue y los «me gusta» con quien te sigue. Por eso:
- Alcance se escribe para que **lo reenvíen** a un compañero («esto le pasó a tu readaptador»).
- Todo vídeo está hecho para verse entero: gancho, ritmo y nada de relleno.
- **Contenido original:** nada de marcas de agua de otras apps (CapCut, TikTok) y nada de reposts: Instagram reparte menos a quien reutiliza.
- Máximo **5 hashtags**: Instagram limitó el número.
- **Reels de prueba** (trial reels): para probar un gancho o un formato nuevo solo con quien no nos sigue, sin tocar el perfil.

## IA: etiqueta obligatoria
- **Instagram (desde el 3-12-2026):** el contenido realista hecho con IA que no lleve la etiqueta deja de recomendarse a quien no te sigue, y la cuenta que lo repite pierde las recomendaciones en todo el perfil. Al subir el reel, activar la opción de etiqueta de IA. Instagram avisa antes de publicar si detecta señales de IA en el archivo.
- **Ley europea de IA (art. 50, desde el 2-08-2026):** quien publica imagen, audio o vídeo generado que pueda pasar por real tiene que decirlo de forma clara y visible desde el primer momento; la etiqueta de la plataforma por sí sola no basta. De ahí el rótulo en el vídeo. Multas de hasta 15 M€ o el 3 % de la facturación.
- Lo que por sí solo no hace falta etiquetar: ilustración claramente estilizada, retoques menores. Nuestros vídeos son dibujados, pero la voz suena real: el aviso se mantiene.

## Música
- Generada en Higgsfield, de la **Meta Sound Collection** (la biblioteca que ven las cuentas de empresa) o de una biblioteca libre de derechos con licencia para redes. Las canciones de tendencia de la biblioteca general son para uso personal: en una cuenta de empresa se pueden silenciar o reclamar.
- Si el reel también va a TikTok o YouTube, la música tiene que tener licencia para el vídeo, no solo para Instagram.
- Bajo la voz, nunca encima: el script la baja sola cuando habla la voz.

## Revisión final (la hace quien entrega)
Antes de enseñar el vídeo, comprobar y escribir en `video.md`:

- [ ] Visto entero dos veces en un móvil: una con sonido y otra sin él.
- [ ] Se oye la voz de principio a fin, sin cortes ni palabras raras.
- [ ] Subtítulos sin faltas, con los términos bien escritos (ACWR, CMJ, RTP).
- [ ] El gancho se lee en el primer fotograma.
- [ ] Ningún texto en las zonas que tapa la interfaz.
- [ ] Ni texto ni logos inventados por la IA dentro de la imagen; nada deforme (manos, caras).
- [ ] CTA dicha y escrita, y su destino existe ([ctas.md](ctas.md)).
- [ ] Todo dibujado según [estilo.md](estilo.md): ninguna persona ni escena realista.
- [ ] Aviso de IA en el vídeo y recordatorio de activar la etiqueta al subir.
- [ ] Música con licencia para cuenta de empresa.
- [ ] Música y efectos presentes, sin tapar ninguna palabra.
- [ ] Portada (`-portada.jpg`): titular y cara dentro del recorte 3:4.

## Fuentes (consultadas el 18-12-2026)
- Señales de ranking, originalidad, hashtags, reels de prueba: [Buffer, algoritmo de Instagram 2026](https://buffer.com/resources/instagram-algorithms/).
- Duraciones y subtítulos según la guía de Instagram: [Social Media Today, 28-09-2026](https://www.socialmediatoday.com/news/instagram-shares-reels-creation-tips-in-new-guide/831551/).
- Fotogramas por segundo y códec admitidos: [SocialPilot](https://www.socialpilot.co/blog/instagram-video-size) (22-12-2026).
- Zonas seguras: [Hopper HQ](https://www.hopperhq.com/blog/instagram-reel-size/).
- Subtítulos quemados frente a automáticos: [Opus](https://www.opus.pro/blog/instagram-reels-caption-subtitle-best-practices).
- Etiqueta de IA en Instagram: [TechCrunch, 02-12-2026](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/), [PetaPixel, 03-12-2026](https://petapixel.com/2026/12/03/ai-generated-photos-that-look-real-now-require-a-label-on-instagram/).
- Ley europea de IA, art. 50: [Lewis Silkin, 31-07-2026](https://www.lewissilkin.com/insights/2026/07/31/the-new-ai-labelling-rules-for-deployers-in-the-advertising-supply-chain-102nfin).
- Música en cuentas de empresa: [Soundstripe](https://www.soundstripe.com/blogs/instagram-music-library).
- Tiempo de decisión del gancho (cifra orientativa, de análisis propio del autor): [dev.to, Hook Engineering](https://dev.to/bulkdl/hook-engineering-the-science-of-the-first-3-seconds-in-short-form-video-2026-2jp9).
