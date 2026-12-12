---
name: video-heygen
description: Generar vídeos con avatar y voz en HeyGen (MCP heygen). Úsala para vídeos de presentador/avatar, explicativos, traducciones o locuciones.
---
1. Necesitas un guion aprobado (si no hay, usa `guion-instagram` o `post-linkedin` primero).
2. `get_user_me` para ver saldo. Di el coste estimado y espera un "sí".
3. Elige herramienta:
   - `create_video_agent`: por defecto, a partir de un prompt.
   - `create_avatar_video`: si se quiere controlar avatar, voz y guion exactos. Usa el avatar y la voz guardados en `memory/decisiones.md` si existen.
   - `create_video_translate`: para versiones en otros idiomas.
4. Formato: 9:16 para Instagram/TikTok, 1:1 o 16:9 para LinkedIn.
5. Comprueba estado con `get_video` hasta que tenga URL (no hagas bucles rápidos; espera entre consultas).
6. Guarda en `content/video/AAAA-MM-DD-slug.md`: URL, herramienta, avatar, voz, guion, prompt y créditos.
7. Si el resultado es bueno, copia el prompt a `memory/prompts.md`.
