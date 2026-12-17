# Clutch Harness · mapa de entrada

Repo compartido por Samu y Fabián para crear contenido de redes con IA: posts de LinkedIn, guiones de Instagram y vídeos con HeyGen e Higgsfield. Lo que sale de aquí es una pieza publicada. Responde en español salvo que se pida otro idioma.

Quién soy: `$HARNESS_USER`, o `git config user.name` en minúsculas.

## Dónde vive cada cosa

| Carpeta | Qué guarda |
|---|---|
| [CONTEXT.md](CONTEXT.md) | el proceso de una pieza, en una pantalla |
| `pasos/` | los 4 pasos en orden; cada uno con su contrato |
| `piezas/` | una carpeta por pieza; [índice](piezas/_index.md) generado |
| `_shared/` | fábrica: marca, listones por canal, notas de vídeo, créditos, memoria ([router](_shared/CONTEXT.md)) |
| `logs/` | un log por sesión y socio ([contrato](logs/CONTEXT.md)) |
| `_templates/` | plantillas: toda pieza o log nuevo es una copia |
| `_tools/` | scripts: arranque, nueva pieza, índice, comprobar enlaces |
| `.claude/skills/` | atajos de Claude Code; cada uno apunta a un contrato de aquí |

## Según lo que pase

| Si | Ve a | Para en |
|---|---|---|
| piden una pieza nueva | [01_brief](pasos/01_brief/CONTEXT.md) | el "ok" al brief |
| piden vídeos o una serie para Instagram | [_shared/embudo.md](_shared/embudo.md) y luego [01_brief](pasos/01_brief/CONTEXT.md) | el "ok" a los 3 briefs de la serie |
| el brief está aprobado | [02_texto](pasos/02_texto/CONTEXT.md) | la versión elegida |
| el texto está aprobado y lleva vídeo | [03_video](pasos/03_video/CONTEXT.md) | el "sí" al coste, el "ok" a los fotogramas y el "ok" al vídeo montado |
| la pieza se ha publicado | [04_publicar](pasos/04_publicar/CONTEXT.md) | enlace y métricas guardados |
| preguntan "cómo va todo" o "qué ha hecho mi socio" | [piezas/_index.md](piezas/_index.md) y los últimos `logs/` | informar de lo que hay |
| dicen "cerrar", "terminamos", "me voy" | [logs/CONTEXT.md](logs/CONTEXT.md) | commit y push hechos |
| dudan de algo de marca (plan, precio, tono, eslogan) | [_shared/marca/abierto.md](_shared/marca/abierto.md) | si está ahí, decir que está pendiente y no prometerlo |

## Las reglas que no se saltan

- Nada pasa al paso siguiente hasta que la persona aprueba el anterior.
- HeyGen e Higgsfield cuestan dinero: [_shared/creditos.md](_shared/creditos.md) antes de cualquier generación.
- Ningún .mp4 ni credencial en el repo.
- Si hay algo a medias del otro socio que toca lo que se pide, dilo antes de empezar.
