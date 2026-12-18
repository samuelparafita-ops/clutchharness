# Proceso de una pieza

Brief, texto, vídeo (si lo lleva), publicar y aprender.

| Paso | Qué hace | Escribe en la pieza |
|---|---|---|
| [01_brief](pasos/01_brief/CONTEXT.md) | fija tema, objetivo, canal y CTA | `CONTEXT.md` (la ficha) |
| [02_texto](pasos/02_texto/CONTEXT.md) | escribe el post o el guion | `texto.md` |
| [03_video](pasos/03_video/CONTEXT.md) | genera y monta el vídeo (opcional, gasta créditos) | `montaje.json`, `video.md` |
| [04_publicar](pasos/04_publicar/CONTEXT.md) | guarda enlace y métricas, y lo aprendido | ficha + `_shared/memoria/` |

Cada paso tiene su contrato con entradas, proceso, salida y comprobación.

- Fábrica (estable, se lee en cada pieza): `_shared/`.
- Producto (nuevo en cada pieza): `piezas/AAAA-MM-DD-slug/`.

## Estado

El estado de una pieza es la línea `estado:` de su ficha (`piezas/{pieza}/CONTEXT.md`), y nombra el último paso aprobado:

`borrador` → `brief` → `texto` → `video` → `publicado`

Una pieza sin vídeo salta de `texto` a `publicado`. Tras cambiar un estado, regenera el índice: `python3 -I _tools/index.py piezas`.
