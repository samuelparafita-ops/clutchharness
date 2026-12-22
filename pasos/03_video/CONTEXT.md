# 03_video · producir el vídeo

Un trabajo: convertir el guion aprobado en un vídeo terminado, con voz, subtítulos, rótulos y CTA, gastando los créditos justos. Tres puertas de aprobación: coste, animatic con los fotogramas y vídeo montado. **Nunca se entregan planos sueltos como si fueran el vídeo.**

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/texto.md` (con la ficha en `estado: texto`)
- Referencia (siempre): `../../_shared/creditos.md`
- Referencia (siempre): `../../_shared/marca/visual.md`
- Referencia (siempre): `../../_shared/embudo.md` (etapa de la pieza: ritmo, voz y CTA)
- Referencia (siempre): `../../_shared/video/voz.md`
- Referencia (siempre): `../../_shared/video/estandar.md` y `../../_shared/video/montaje.md`
- Referencia (siempre que se genere imagen): `../../_shared/video/estilo.md` (dibujado, nunca realista)
- Referencia (según herramienta): `../../_shared/video/higgsfield.md` (planos y fotogramas) o `../../_shared/video/heygen.md` (traducciones)
- Referencia (siempre): `../../_shared/memoria/prompts.md` y la voz y los personajes de `../../_shared/memoria/decisiones.md`

No cargues: listones de texto, la otra herramienta de vídeo, otras piezas.

## Proceso
1. Si la ficha no está en `estado: texto`, para y dilo.
2. **Presupuesto:** sigue [creditos.md](../../_shared/creditos.md). Suma fotogramas + planos (qué va a 1080p y qué a 720p) + música + un 25 % para repetir los que fallen, y espera un "sí" al total.
3. **Voz:** genera la locución con la voz de marca ([voz.md](../../_shared/video/voz.md)): un audio por plano del guion **y uno para el cierre**. Ningún plano se queda sin voz. Se hace con `python3 -I _tools/voz.py locucion piezas/{pieza}/montaje.json` (Google, gratis dentro de la cuota), que deja los audios en `piezas/{pieza}/voz/` y los apunta en el manifiesto.
4. **Fotogramas clave:** una imagen por plano, dibujada según [estilo.md](../../_shared/video/estilo.md), con la lámina de estilo y los personajes de referencia y hueco arriba para el rótulo. Si la lámina de estilo aún no está aprobada, se hace y se aprueba antes.
5. **Animatic:** escribe `piezas/{pieza}/montaje.json` (copia de `_templates/montaje.json`), un plano por fila del guion, con los fotogramas como `clip` y `"animatic": true`, y móntalo. Enséñalo con los fotogramas. **Espera un "ok"**; aquí se corrigen ritmo, textos y fotogramas, que es casi gratis.
6. **Planos:** anima primero el plano 1 y míralo entero; si el gancho funciona, anima el resto. Aplica «Qué se rechaza» de la guía de la herramienta. El "sí" al presupuesto cubre todos los planos del guion y una repetición de los que fallen si estaba sumada; más que eso se vuelve a pedir.
7. **Lo que no se genera, y el sonido:** capturas o grabaciones reales de la app (si faltan, pídelas), música y efectos.
8. **Montaje final:** cambia cada `clip` por su plano animado, añade `musica` y `sfx`, quita `animatic` y pasa `python3 -I _tools/montar.py piezas/{pieza}/montaje.json`. Si dice que falta algo, se arregla; no se monta a mano para saltárselo.
9. **Revisión:** mira la hoja `render/{pieza}-revision.jpg` y repasa la lista de revisión de [estandar.md](../../_shared/video/estandar.md). Rellena `piezas/{pieza}/video.md` (copia de `_templates/video.md`): enlaces, modelos, voz, prompts, créditos y la lista marcada.
10. Archivos: lo generado queda en la biblioteca de Higgsfield. El vídeo final y los planos buenos van a la [carpeta de Drive de Clutch](https://drive.google.com/drive/folders/1_GoNCpyW8Q0fqanjBdfb9gh_gkJqS3s-), en una subcarpeta por pieza con el mismo nombre que en `piezas/`, enlazada en `video.md`.

## Salida
- `piezas/{pieza}/montaje.json` y `piezas/{pieza}/video.md` (el .mp4 y los audios nunca entran en el repo)

## Comprobación
El montaje pasa sin errores, la lista de revisión de `estandar.md` está marcada en `video.md`, y la persona ve el vídeo montado y dice "ok". Entonces pon `estado: video`. Al publicar, recuerda activar la etiqueta de IA en Instagram.
