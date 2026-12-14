# 04_publicar · cerrar el ciclo y aprender

Un trabajo: dejar constancia de dónde se publicó la pieza y qué enseñó.

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/CONTEXT.md`, `texto.md` y `video.md` si existe
- Referencia (siempre): `../../_shared/memoria/aprendizajes.md`

No cargues: la marca, los listones, otras piezas.

## Proceso
1. Publicar lo hace la persona. Pide el enlace y anótalo en la sección "Publicación" de la ficha, con la fecha.
2. Si ya hay métricas (días después), anótalas en la ficha.
3. Si la pieza enseñó algo (gancho, hora, formato), añádelo a `aprendizajes.md` en su canal, con fecha y autor. Si un prompt funcionó, a `prompts.md`.

## Salida
- Ficha con `estado: publicado`, enlace y métricas
- Una línea nueva en `_shared/memoria/` cuando haya aprendizaje

## Comprobación
El enlace abre la publicación. Regenera el índice: `python3 -I _tools/index.py piezas`.
