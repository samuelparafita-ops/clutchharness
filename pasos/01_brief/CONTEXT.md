# 01_brief · fijar qué se va a hacer

Un trabajo: convertir la petición en una ficha de pieza que la persona pueda aprobar en 10 segundos.

## Entradas
- Trabajo (esta pieza): la petición del usuario
- Referencia (siempre): `../../_shared/marca/pilares.md`
- Referencia (siempre): `../../_shared/marca/audiencia.md`
- Referencia (si es un vídeo): `../../_shared/embudo.md`
- Referencia (si el pilar es «Menos papeleo» o la pieza cita funciones o precios): `../../_shared/marca/producto.md`

No cargues: listones de canal, notas de vídeo, otras piezas.

## Proceso
1. Crea la carpeta: `bash _tools/nueva-pieza.sh {slug} {canal}` (canal: `linkedin` o `instagram`). Copia `_templates/pieza/`.
2. Rellena la ficha: tema, etapa del embudo y serie si es un vídeo (`embudo.md`), objetivo (alcance, leads, autoridad), pilar (uno de los cinco de `pilares.md`), formato, quién publica, CTA y si lleva vídeo. Lo que se deduzca de la petición, dedúcelo; pregunta solo lo demás.
3. Enséñala en 5 líneas.

## Salida
- `piezas/{pieza}/CONTEXT.md` con `estado: borrador`

## Comprobación
La persona dice "ok" (o corrige). Entonces pon `estado: brief`.
