# 02_texto · escribir el post o el guion

Un trabajo: escribir el texto de la pieza con nuestra voz y el listón de su canal.

## Entradas
- Trabajo (esta pieza): `piezas/{pieza}/CONTEXT.md` (la ficha, con `estado: brief`)
- Referencia (siempre): `../../_shared/marca/voz.md`
- Referencia (según canal): `../../_shared/canales/linkedin.md` o `../../_shared/canales/instagram.md`
- Referencia (según canal): la sección del canal en `../../_shared/memoria/aprendizajes.md`

No cargues: el otro canal, notas de vídeo, créditos, otras piezas.

## Proceso
1. Si la ficha no está en `estado: brief`, para y dilo.
2. Escribe en `piezas/{pieza}/texto.md` (copia de `_templates/texto.md`) siguiendo el listón del canal.
3. Si la pieza lleva vídeo, añade al final el bloque de prompts que pide el listón.

## Salida
- `piezas/{pieza}/texto.md`

## Comprobación
La persona elige versión o edita el fichero. Deja en `texto.md` solo lo elegido y pon `estado: texto` en la ficha.
