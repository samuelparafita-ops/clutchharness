---
name: cerrar-sesion
description: Cerrar una sesión de trabajo. Escribe el log, actualiza la memoria compartida y hace commit y push. Úsala cuando digan cerrar, terminamos, me voy o /cerrar-sesion.
---
1. Averigua el autor: `$HARNESS_USER` o `git config user.name` en minúsculas.
2. Crea `logs/<autor>/AAAA-MM-DD-HHMM-<slug>.md` con la plantilla `templates/log.md`. Rellena:
   - Objetivo de la sesión, qué se hizo, y **cómo** (skills usadas, herramientas, modelos, prompts clave).
   - Archivos creados o cambiados en `content/`.
   - Créditos gastados por herramienta.
   - Resultado y pendientes para el otro socio.
3. Si hubo una decisión, un aprendizaje o un prompt que funcionó, añádelo a `memory/decisiones.md`, `memory/aprendizajes.md` o `memory/prompts.md` (fecha + autor). No dupliques.
4. Enseña el log al usuario en 5 líneas y pide confirmación.
5. `git add -A && git commit -m "log(<autor>): <slug>" && git pull --rebase --autostash && git push`.
   Si hay conflicto en `memory/`, combina ambas versiones conservando las entradas de los dos.
