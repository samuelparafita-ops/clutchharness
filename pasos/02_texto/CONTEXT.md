# 02_texto · escribir el post o el guion

Un trabajo: escribir el texto de la pieza con nuestra voz y el listón de su canal.

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/CONTEXT.md` (la ficha, con `estado: brief`)
- Referencia (siempre): `../../_shared/marca/voz.md`
- Referencia (siempre): `../../_shared/marca/mensajes.md`
- Referencia (si el pilar es «Menos papeleo» o el texto cita funciones o precios): `../../_shared/marca/producto.md`
- Referencia (según canal): `../../_shared/canales/linkedin.md` o `../../_shared/canales/instagram.md`
- Referencia (si es un vídeo): `../../_shared/embudo.md`, `../../_shared/video/voz.md`, `../../_shared/video/ctas.md`, `../../_shared/video/estandar.md` y `../../_shared/video/estilo.md`
- Referencia (según canal): la sección del canal en `../../_shared/memoria/aprendizajes.md`

No cargues: el otro canal, notas de vídeo, créditos, otras piezas.

## Proceso
1. Si la ficha no está en `estado: brief`, para y dilo.
2. Escribe en `piezas/{pieza}/texto.md` (copia de `_templates/texto.md`) siguiendo el listón del canal.
3. Si la pieza lleva vídeo, añade al final el bloque de prompts que pide el listón.
4. Si es un vídeo: el guion va en tabla con **voz en todas las filas, también la del cierre**, rótulo en la fila 1 y el cierre con la CTA elegida, dicha y escrita como dice `ctas.md`. Puntúa la rúbrica de `embudo.md` y escribe la nota en `texto.md`; por debajo de 16/20, reescribe.
5. Antes de enseñarlo, pásale el test rápido de `../../_shared/marca/identidad.md` (cinco preguntas) y la lista de palabras prohibidas de `voz.md`.

## Salida
- `piezas/{pieza}/texto.md`

## Comprobación
La persona elige versión o edita el fichero. Deja en `texto.md` solo lo elegido y pon `estado: texto` en la ficha.
