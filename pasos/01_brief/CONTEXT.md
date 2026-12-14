# 01_brief · fijar qué se va a hacer

Un trabajo: convertir la petición en una ficha de pieza que la persona pueda aprobar en 10 segundos.

## Entradas
- Trabajo (esta pieza): la petición del usuario
- Referencia (siempre): `../../_shared/marca/pilares.md`
- Referencia (siempre): `../../_shared/marca/audiencia.md`

No cargues: listones de canal, notas de vídeo, otras piezas.

## Proceso
1. Crea la carpeta: `bash _tools/nueva-pieza.sh {slug} {canal}` (canal: `linkedin` o `instagram`). Copia `_templates/pieza/`.
2. Rellena la ficha: tema, objetivo (alcance, leads, autoridad), pilar, formato, quién publica, CTA y si lleva vídeo. Lo que se deduzca de la petición, dedúcelo; pregunta solo lo demás.
3. Enséñala en 5 líneas.

## Salida
- `piezas/{pieza}/CONTEXT.md` con `estado: borrador`

## Comprobación
La persona dice "ok" (o corrige). Entonces pon `estado: brief`.
