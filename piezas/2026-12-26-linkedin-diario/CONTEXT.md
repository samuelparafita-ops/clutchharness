---
titulo: Un post de LinkedIn al día hasta el 31-03-2027
description: 96 posts diarios para el perfil de Fabián (26-12 al 31-03), 83 % de fútbol, con imagen y mensaje privado
canal: linkedin
formato: posts de texto con imagen
autor: fabian
fecha: 2026-12-26
estado: borrador
etapa: alcance
serie: linkedin-diario
lleva_video: no
---
# Un post de LinkedIn al día hasta el 31-03-2027

Ficha de la pieza. El estado de arriba nombra el último paso aprobado (ver `CONTEXT.md` de la raíz).

## Brief
- Pedido por Fabián el 26-12-2026: un post al día durante tres meses, sacado de las historias de los reels diarios.
- Quién publica: el perfil personal de Fabián, en primera persona del singular. No es el LinkedIn de Samu, que en `calendario/CONTEXT.md` sigue esperando a la mentoría.
- Público: fisios, readaptadores y preparadores físicos que podrían usar Clutch.
- Al menos el 80 % de fútbol. Si la historia de Instagram de ese día es de otro deporte, casi siempre se cambia por una de fútbol.
- **No se habla de otros fisios** (Fabián, 26-12). La historia va del deportista. Al lector sí se le habla como fisio o preparador.
- CTA: una palabra en el texto y en la imagen, y la herramienta por privado. Los posts de salud delicada van sin palabra ni venta.

## Qué hay
- [calendario.md](calendario.md): qué toca cada día (generado).
- `posts/*.txt`: los textos. **Se editan aquí y solo aquí.**
- `montar.py`: comprueba fechas, claves, fuentes, frases prohibidas y porcentaje de fútbol, y genera lo demás.
- `imagenes/`: plantilla y exportador. `paneles/` son capturas de las herramientas gratis.
- El de hoy, Cazorla, tiene su [propia pieza](../2026-12-26-cazorla-balon-linkedin/CONTEXT.md).
- Entrega (visor, Excel e imágenes): carpeta del proyecto, `linkedin/diario/`.

## Cómo se cambia un post
1. Editar el bloque del día en `posts/`.
2. `python3 montar.py`
3. `node imagenes/exportar.js CARPETA/imagenes 2027-01-04` (la fecha que haya cambiado).
4. `python3 montar.py --entrega CARPETA`

## Formato de cada bloque
- Cabecera: `### fecha | Fútbol, Otro o Marca | tema | título | CLAVE`
- `I:` titular de la imagen, con la parte en color entre asteriscos, número grande y texto pequeño, separados por `|`.
- Cuerpo del post.
- `C:` frase que ofrece la herramienta. La línea «Comenta…» la pone `montar.py`.
- `F:` fuentes, o `IG` para usar la del reel de ese día.
- `N:` avisos para quien revise.

## Publicación
- Fecha y enlace:
- Métricas:
