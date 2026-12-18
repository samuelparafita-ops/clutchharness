# 04_publicar · cerrar el ciclo y aprender

Un trabajo: dejar constancia de dónde se publicó la pieza y qué enseñó.

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/CONTEXT.md`, `texto.md` y `video.md` si existe
- Referencia (siempre): `../../_shared/memoria/aprendizajes.md`

No cargues: la marca, los listones, otras piezas.

## Proceso
1. Publicar lo hace la persona. Si es un vídeo, antes recuérdale: activar la **etiqueta de IA** al subirlo, que el destino de la CTA funcione (recurso, respuesta a comentarios, enlace de la bio; ver `_shared/video/ctas.md`), máximo 5 hashtags y portada dentro del recorte 3:4. Pide el enlace y anótalo en la sección "Publicación" de la ficha, con la fecha.
2. Si ya hay métricas (días después), anótalas en la ficha. En vídeo: visualizaciones, tiempo medio de visionado, envíos, guardados, comentarios con la palabra (CTA B) y seguidores nuevos; la que manda depende del tipo (`_shared/embudo.md`).
3. Si la pieza enseñó algo (gancho, hora, formato), añádelo a `aprendizajes.md` en su canal, con fecha y autor. Si un prompt funcionó, a `prompts.md`.

## Salida
- Ficha con `estado: publicado`, enlace y métricas
- Una línea nueva en `_shared/memoria/` cuando haya aprendizaje

## Comprobación
El enlace abre la publicación. Regenera el índice: `python3 -I _tools/index.py piezas`.
