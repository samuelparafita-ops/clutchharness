---
titulo: Un post de LinkedIn al día hasta el 31-03-2027
description: 96 posts diarios para el perfil de Fabián (26-12 al 31-03), 91 % de fútbol, con imagen y mensaje privado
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
- **Reparto de enero** (aprobado por Fabián el 27-12): cada semana, 3 de opinión con un dato (L, X y V), 2 con herramienta gratis (M y D), 1 de Clutch con un problema y una pantalla (J) y 1 historia (S). El 1 y el 2 de enero van cambiados. Febrero y marzo siguen con el reparto anterior.
- **Redacción variada** (Fabián, 30-12: «son muy parecidos todos los post»): cada post tiene su forma (carta, diálogo, preguntas y respuestas, horas, dos jugadores, antes y después…). Sin plantilla fija de gancho en tres líneas, «La respuesta fácil», flechas, palabras sueltas y «Ahora bien». Frases y párrafos más largos, y la pregunta final solo cuando aporta. `montar.py` avisa si dos posts seguidos repiten muletilla. Aplicado del 30-12 al 31-01; febrero y marzo, pendientes.
- **Estudios recientes** (Fabián, 29 y 30-12: «basalo en algo más reciente»): de 2025 en adelante. Aplicado del 29-12 al 31-01; los textos anteriores están en `reserva.txt`.
- **Opinión:** un dato leído en su fuente y sus límites. Sin Clutch, sin enlace, sin palabra. Imagen: una foto limpia apaisada y libre de derechos (`imagenes/fotos.json`); la foto no está en el repo.
- **Prueba de cierres** (28-12 al 10-01, solo herramienta y app): se alternan enlace con pregunta y «Comenta PALABRA». A las 72 h se apuntan impresiones, comentarios y peticiones en el Excel. El 11-01 se comparan y se pone el ganador en `CIERRE_GANADOR` de `montar.py`; hasta entonces el visor da las dos versiones.
- CTA en febrero y marzo: una palabra en el texto y en la imagen, y la herramienta por privado. Los posts de salud delicada van sin palabra ni venta.

## Qué hay
- [calendario.md](calendario.md): qué toca cada día (generado).
- `posts/*.txt`: los textos. **Se editan aquí y solo aquí.**
- `reserva.txt`: los 36 posts del plan anterior (27-12 al 31-01), sin usar.
- `montar.py`: comprueba fechas, claves, fuentes, frases prohibidas y porcentaje de fútbol, y genera lo demás.
- `imagenes/`: plantilla y exportador. `paneles/` son capturas de las herramientas gratis.
- El de hoy, Cazorla, tiene su [propia pieza](../2026-12-26-cazorla-balon-linkedin/CONTEXT.md).
- Entrega (visor, Excel e imágenes): carpeta del proyecto, `linkedin/diario/`. Hasta el 31-01 hay además una carpeta por día en `dias/AAAA-MM-DD/`, con `post.txt` e imagen.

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
- `X:` cierre en herramienta y app: `comentario` (el enlace va fijado en el primer comentario, escrito en `K:`), `enlace`, `palabra` o `pendiente` (el que gane). `P:` lo que va detrás del enlace (opcional; `\n` salta de línea).
- `M:` mensaje privado propio de ese día (opcional; si falta, sale el de la clave).
- `F:` fuentes, o `IG` para usar la del reel de ese día (`IG:fecha` si es de otro).
- `N:` avisos para quien revise.

## Publicación
- Fecha y enlace:
- Métricas:
