# Reglas del harness de marketing (AIR)

Este repo lo usan dos socios para crear contenido de redes sociales con Claude: posts de LinkedIn, guiones de Instagram y vídeos con HeyGen e Higgsfield. Responde en español salvo que se pida otro idioma.

## Al empezar cada sesión
- Ejecuta mentalmente la skill `empezar-sesion`: lee `memory/MEMORY.md`, los ficheros de `brand/` y los 5 logs más recientes de `logs/` (de ambos socios).
- Si hay algo a medias del otro socio relacionado con lo que se pide, menciónalo antes de empezar.
- Quién soy: variable de entorno `HARNESS_USER` (si no existe, usa `git config user.name` en minúsculas).

## Mientras trabajas
- Todo texto sigue `brand/voz.md`, `brand/audiencia.md` y `brand/pilares.md`. Si están vacíos, pide rellenarlos antes de producir en serio.
- Usa la skill que encaje: `post-linkedin`, `guion-instagram`, `video-heygen`, `video-higgsfield`.
- Guarda borradores y piezas en `content/<canal>/AAAA-MM-DD-slug.md`, con frontmatter `autor`, `estado` (borrador | aprobado | publicado), `canal`.
- Vídeos: no subas .mp4 al repo. Guarda en el `.md` el enlace al vídeo, la herramienta, el modelo, el prompt completo y los créditos gastados.

## Créditos (HeyGen e Higgsfield cuestan dinero)
- Antes de cada generación de vídeo o imagen di qué herramienta, modelo y coste aproximado vas a usar y **espera un "sí"** explícito.
- Límite por sesión salvo que el usuario diga otro: 1 vídeo largo o 3 clips cortos. Comprueba el saldo antes (`get_user_me` en HeyGen; consulta de créditos en Higgsfield).
- Nunca borres vídeos (`delete_video`) sin pedirlo expresamente.

## Al terminar
- Ejecuta la skill `cerrar-sesion` cuando el usuario diga "cerrar", "terminamos", "/cerrar-sesion" o similar.
- Si el usuario se va sin cerrar y hubo trabajo real, recuérdale cerrar la sesión.

## Memoria compartida
- `memory/MEMORY.md` es el índice. Una línea por fichero.
- `memory/decisiones.md`: decisiones tomadas (fecha, quién, qué, por qué).
- `memory/aprendizajes.md`: qué funciona y qué no (formatos, horas, ganchos, métricas).
- `memory/prompts.md`: prompts de vídeo/imagen y texto que han dado buen resultado, con el enlace al resultado.
- No dupliques: actualiza la entrada existente. Firma cada entrada con fecha y autor.
