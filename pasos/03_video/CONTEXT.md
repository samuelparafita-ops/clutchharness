# 03_video · generar el vídeo

Un trabajo: convertir el texto aprobado en un vídeo, gastando los mínimos créditos.

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/texto.md` (con la ficha en `estado: texto`)
- Referencia (siempre): `../../_shared/creditos.md`
- Referencia (siempre): `../../_shared/marca/visual.md`
- Referencia (siempre): `../../_shared/video/referencias.md` (estilos de referencia y prompts base)
- Referencia (según herramienta): `../../_shared/video/heygen.md` (avatar, presentador, traducción) o `../../_shared/video/higgsfield.md` (b-roll, cinematográfico, producto)
- Referencia (siempre): `../../_shared/memoria/prompts.md` y los avatares, voces y personajes de `../../_shared/memoria/decisiones.md`

No cargues: listones de texto, la otra herramienta de vídeo, otras piezas.

## Proceso
1. Si la ficha no está en `estado: texto`, para y dilo.
2. Sigue [creditos.md](../../_shared/creditos.md): saldo, coste estimado, espera un "sí".
3. Genera según la nota de la herramienta, con la estética de `visual.md` (tonos oscuros, acento rojo-naranja escaso, subtítulos blancos con palabra clave en rojo-naranja). En Higgsfield, primero 1 plano de prueba.
4. Rellena `piezas/{pieza}/video.md` (copia de `_templates/video.md`): enlace, herramienta, modelo, prompt completo y créditos.
5. Dónde viven los archivos: todo lo generado queda en la biblioteca de Higgsfield o HeyGen. El vídeo final editado y los planos buenos van a la [carpeta de Drive de Clutch](https://drive.google.com/drive/folders/1_GoNCpyW8Q0fqanjBdfb9gh_gkJqS3s-), compartida con Fabián, en una subcarpeta por pieza con el mismo nombre que en `piezas/`. En `video.md` va el enlace a esa subcarpeta.

## Salida
- `piezas/{pieza}/video.md` (el .mp4 nunca entra en el repo)

## Comprobación
La persona ve el vídeo (o el plano de prueba) y dice "ok". Entonces pon `estado: video`.
