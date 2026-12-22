# HeyGen · vídeo con avatar y voz

Para presentador o avatar, explicativos, traducciones y locuciones. MCP `heygen`.

**No se usa para vídeos de Clutch con avatar realista** (Samu, 2026-12-22: nada de personas realistas; ver [estilo.md](estilo.md)). Queda para traducir vídeos ya hechos, o si un día se crea un avatar dibujado.

Herramientas:
- `create_video_agent`: por defecto, a partir de un prompt.
- `create_avatar_video`: si se quiere controlar avatar, voz y guion exactos. Usa el avatar y la voz guardados en `../memoria/decisiones.md` si existen.
- `create_video_translate`: versiones en otros idiomas.

Estado: `get_video` hasta que tenga URL, consultando cada 30-60 s, no en bucle rápido.

Formato: 9:16 para Instagram y TikTok; 1:1 o 16:9 para LinkedIn.

Si se usa: fondo oscuro (gris pista `#222222`) y subtítulos según `../marca/visual.md`. La presentación en 30 s de `../marca/mensajes.md` sirve de guion base.
