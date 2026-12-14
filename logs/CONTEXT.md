# logs · una entrada por sesión y socio

Un trabajo: dejar escrito qué se hizo en la sesión, cómo y cuánto costó, para que el otro socio lo vea al abrir el repo.

## Entradas
- Trabajo (esta sesión): lo hecho en la conversación y `git status`
- Referencia (siempre): `../_templates/log.md`

No cargues: logs antiguos, la marca, los listones.

## Proceso
1. Autor: `$HARNESS_USER` o `git config user.name` en minúsculas.
2. Crea `logs/{autor}/AAAA-MM-DD-HHMM-{slug}.md` copiando la plantilla: objetivo, qué se hizo y **cómo** (skills, herramientas, modelos, prompts clave), piezas tocadas, créditos por herramienta, resultado y pendientes para el otro socio.
3. Si hubo una decisión, un aprendizaje o un prompt que funcionó y aún no está en `_shared/memoria/`, añádelo (fecha + autor, sin duplicar).
4. Regenera el índice: `python3 -I _tools/index.py piezas`.
5. Enseña el log en 5 líneas y espera confirmación.
6. `git add logs/ piezas/ _shared/memoria/ && git commit -m "log({autor}): {slug}" && git pull --rebase --autostash && git push`. Si quedan otros cambios sin commitear, dilo y pregunta. Si hay conflicto en `_shared/memoria/`, combina conservando las entradas de los dos.

## Salida
- `logs/{autor}/AAAA-MM-DD-HHMM-{slug}.md`, commit y push

## Comprobación
La persona confirma el log y `git push` termina sin error.
