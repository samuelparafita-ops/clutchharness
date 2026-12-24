# Clutch Harness · mapa de entrada

Repo compartido por Samu y Fabián para crear contenido de redes con IA: posts de LinkedIn, guiones de Instagram y vídeos con HeyGen e Higgsfield. Lo que sale de aquí es una pieza publicada. Responde en español salvo que se pida otro idioma.

Quién soy: `$HARNESS_USER`, o `git config user.name` en minúsculas.

## Dónde vive cada cosa

| Carpeta | Qué guarda |
|---|---|
| [CONTEXT.md](CONTEXT.md) | el proceso de una pieza, en una pantalla |
| `pasos/` | los 4 pasos en orden; cada uno con su contrato |
| `piezas/` | una carpeta por pieza; [índice](piezas/_index.md) generado |
| `calendario/` | qué toca cada día: [estructura semanal fija](calendario/CONTEXT.md) y plan del trimestre |
| `_shared/` | fábrica: marca, listones por canal, notas de vídeo, créditos, memoria ([router](_shared/CONTEXT.md)) |
| `logs/` | un log por sesión y socio ([contrato](logs/CONTEXT.md)) |
| `_templates/` | plantillas: toda pieza o log nuevo es una copia |
| `_tools/` | scripts: arranque, nueva pieza, índice, comprobar enlaces, montar vídeo |
| `.claude/skills/` | atajos de Claude Code; cada uno apunta a un contrato de aquí |

## Según lo que pase

| Si | Ve a | Para en |
|---|---|---|
| piden una pieza nueva | [01_brief](pasos/01_brief/CONTEXT.md) | el "ok" al brief |
| piden un vídeo o una serie para Instagram | las 3 preguntas de [_templates/video-pedido.md](_templates/video-pedido.md) (tipo, guion, CTA) y luego [01_brief](pasos/01_brief/CONTEXT.md) | el "ok" al brief (o a los 3 de la serie) |
| preguntan qué toca publicar o piden planificar | [calendario/CONTEXT.md](calendario/CONTEXT.md) | la pieza elegida, y luego 01_brief |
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
- Ningún vídeo sale sin voz, subtítulos, gancho escrito y CTA: se monta con `_tools/montar.py` ([estándar](_shared/video/estandar.md)).
- Si hay algo a medias del otro socio que toca lo que se pide, dilo antes de empezar.
