# 03_video · producir el vídeo

Un trabajo: convertir el guion aprobado en un vídeo de calidad excelente, gastando los créditos justos. Tres puertas de aprobación: coste, fotogramas y vídeo montado.

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/texto.md` (con la ficha en `estado: texto`)
- Referencia (siempre): `../../_shared/creditos.md`
- Referencia (siempre): `../../_shared/marca/visual.md`
- Referencia (siempre): `../../_shared/embudo.md` (etapa de la pieza: ritmo, voz y CTA)
- Referencia (siempre): `../../_shared/video/voz.md`
- Referencia (según herramienta): `../../_shared/video/higgsfield.md` (planos, fotogramas, voz) o `../../_shared/video/heygen.md` (avatar a cámara)
- Referencia (siempre): `../../_shared/memoria/prompts.md` y la voz y los personajes de `../../_shared/memoria/decisiones.md`

No cargues: listones de texto, la otra herramienta de vídeo, otras piezas.

## Proceso
1. Si la ficha no está en `estado: texto`, para y dilo.
2. **Presupuesto:** sigue [creditos.md](../../_shared/creditos.md). Suma voz + fotogramas + planos del guion y espera un "sí" al total.
3. **Voz:** genera la locución frase a frase con la voz de marca ([voz.md](../../_shared/video/voz.md)). Anota la duración de cada frase.
4. **Fotogramas clave:** una imagen por plano con los personajes de referencia. Enséñalos juntos. **Espera un "ok"**; rehaz solo los que no pasen.
5. **Planos:** anima cada fotograma aprobado con la duración que marca su frase.
6. **Lo que no se genera:** lista para el montaje las capturas reales de la app, rótulos, datos en pantalla, reloj y logo que pide el guion. Si faltan grabaciones de la app, pídelas.
7. **Montaje:** voz + planos + rótulos y subtítulos (blanco sobre gris pista, palabra clave en rojo-naranja) + capturas de la app + música + logo. Lo hace la persona o el Editing Room de Higgsfield.
8. Rellena `piezas/{pieza}/video.md` (copia de `_templates/video.md`): enlaces, modelos, voz, prompts completos y créditos.
9. Archivos: lo generado queda en la biblioteca de Higgsfield. El vídeo final y los planos buenos van a la [carpeta de Drive de Clutch](https://drive.google.com/drive/folders/1_GoNCpyW8Q0fqanjBdfb9gh_gkJqS3s-), en una subcarpeta por pieza con el mismo nombre que en `piezas/`, enlazada en `video.md`.

## Salida
- `piezas/{pieza}/video.md` (el .mp4 nunca entra en el repo)

## Comprobación
La persona ve el vídeo montado y dice "ok". Entonces pon `estado: video`.
