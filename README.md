# Clutch Harness · marketing en redes

Repo compartido para que los dos socios trabajemos con Claude Code con **las mismas herramientas, las mismas skills y la misma memoria**, y para que cada uno vea qué ha hecho el otro y cómo.

## Qué hay aquí

| Carpeta | Para qué |
|---|---|
| `CLAUDE.md` | Reglas que Claude sigue siempre en este repo (las lee al empezar). |
| `.mcp.json` | Conectores compartidos: HeyGen y Higgsfield. |
| `.claude/skills/` | Formas de trabajar comunes: post de LinkedIn, guion de Instagram, vídeo HeyGen, vídeo Higgsfield, empezar y cerrar sesión. |
| `.claude/settings.json` | Hook que al abrir Claude hace `git pull` y te enseña lo último que hizo tu socio. |
| `brand/` | Voz de marca, audiencia y pilares de contenido. **Rellenar entre los dos primero.** |
| `memory/` | Memoria compartida: decisiones, aprendizajes y prompts que funcionan. |
| `logs/<persona>/` | Un log por sesión: qué se hizo, cómo, coste en créditos y resultado. |
| `content/` | Borradores y piezas finales (texto y enlaces a vídeos, no los .mp4). |
| `templates/` | Plantillas de log y de brief. |

## Puesta en marcha (cada socio, una vez)

1. Instala Claude Code: https://docs.claude.com/en/docs/claude-code
2. Clona el repo:
   ```bash
   git clone https://github.com/samuelparafita-ops/clutchharness.git
   cd clutchharness
   ```
3. Ponte tu nombre para los logs (usa `samu` o `socio`, o cambia la carpeta):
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

1. Abre `claude` en el repo. El hook hace `git pull` y te resume los últimos logs.
2. Pide lo que necesites, por ejemplo: *"post de LinkedIn sobre X"*, *"guion de reel de 30s sobre Y"*, *"vídeo con avatar en HeyGen del guion Z"*.
3. Antes de salir, escribe `/cerrar-sesion`. Claude escribe tu log, actualiza la memoria si aprendisteis algo y hace commit + push.

Regla de oro: **nada de credenciales en el repo**. Las sesiones de HeyGen y Higgsfield viven en el Claude de cada uno.
