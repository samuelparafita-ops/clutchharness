# Clutch Harness · marketing en redes

Repo compartido para que los dos socios trabajemos con Claude Code con **las mismas herramientas, las mismas skills y la misma memoria**, y para que cada uno vea qué ha hecho el otro y cómo.

## Qué hay aquí

El repo está organizado con ICM (*Interpretable Context Methodology*): las carpetas son el proceso, y cada carpeta dice en su `CONTEXT.md` qué lee, qué hace, qué escribe y quién lo comprueba. Claude empieza siempre por [`AGENTS.md`](AGENTS.md) (el mapa); `CLAUDE.md` solo apunta ahí.

| Carpeta | Para qué |
|---|---|
| `AGENTS.md` | Mapa de entrada: dónde está cada cosa y a dónde ir para cada tarea. |
| `CONTEXT.md` | El proceso de una pieza: brief → texto → vídeo → publicar. |
| `pasos/` | Un contrato por paso (entradas, proceso, salida, comprobación). |
| `piezas/` | Una carpeta por pieza (`AAAA-MM-DD-slug/`): ficha con estado, `texto.md`, `video.md`. `_index.md` se genera solo. |
| `_shared/` | Lo que no cambia: marca (sacada del manual de marca v1.1; lo pendiente, en `marca/abierto.md`), listón por canal, notas de HeyGen/Higgsfield, reglas de créditos y la memoria compartida. |
| `logs/<persona>/` | Un log por sesión: qué se hizo, cómo, coste en créditos y resultado. |
| `_templates/` | Plantillas de pieza, texto, vídeo y log. |
| `_tools/` | Hook de inicio, `nueva-pieza.sh`, `index.py` (índice de piezas), `links.py` (comprueba que ningún enlace está roto) y `montar.py` (monta los vídeos con voz, subtítulos y CTA; necesita `brew install ffmpeg`). |
| `.claude/` | Skills (atajos que apuntan a los contratos), permisos y hook. `.mcp.json`: conectores HeyGen e Higgsfield. |

## Puesta en marcha (cada socio, una vez)

1. Instala Claude Code: https://docs.claude.com/en/docs/claude-code
2. Clona el repo:
   ```bash
   git clone https://github.com/samuelparafita-ops/clutchharness.git
   cd clutchharness
   ```
3. Ponte tu nombre para los logs (usa `samu` o `fabian`, el nombre de tu carpeta en `logs/`):
   ```bash
   git config user.name "Samu"
   echo 'export HARNESS_USER=samu' >> ~/.zshrc   # o ~/.bashrc
   ```
4. Abre Claude Code en la carpeta: `claude`. Te pedirá aprobar los servidores de `.mcp.json`.
5. Autoriza cada conector con **tu propia cuenta** (OAuth, sin API keys):
   - Dentro de Claude Code escribe `/mcp`, elige `heygen` y luego `higgsfield`, y completa el login.
   - Cada uno gasta los créditos de su propia cuenta. Si preferís una cuenta común, iniciad sesión los dos con ella.
6. (Opcional, para claude.ai / Desktop) añade los mismos conectores en *Settings → Connectors → Add custom connector*:
   - HeyGen: `https://mcp.heygen.com/mcp/v1/`
   - Higgsfield: `https://mcp.higgsfield.ai/mcp`

## Flujo de trabajo diario

1. Abre `claude` en el repo. El hook hace `git pull` y te enseña las piezas abiertas y los últimos logs.
2. Pide lo que necesites, por ejemplo: *"post de LinkedIn sobre X"*, *"guion de reel de 30s sobre Y"*. Para un vídeo, escribe `/nuevo-video`: Claude te hace tres preguntas (tipo, guion, CTA) y lo lleva hasta el vídeo montado. Desde claude.ai, rellena y pega [_templates/video-pedido.md](_templates/video-pedido.md).
3. Cuando publiques algo, díselo (*"publicado, este es el enlace"*): guarda el enlace, las métricas y lo aprendido.
4. Antes de salir, escribe `/cerrar-sesion`. Claude escribe tu log, actualiza la memoria si aprendisteis algo y hace commit + push.

Regla de oro: **nada de credenciales en el repo**. Las sesiones de HeyGen y Higgsfield viven en el Claude de cada uno.
