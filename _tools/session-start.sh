#!/usr/bin/env bash
# Hook SessionStart de Claude Code. Lo que imprime entra en el contexto de Claude.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" || exit 0
ME="${HARNESS_USER:-$(git config user.name | tr '[:upper:]' '[:lower:]')}"

git pull --rebase --autostash --quiet 2>/dev/null || echo "⚠️ No se pudo hacer git pull (¿sin red o con conflictos?)."

echo "== Harness Clutch · usuario: ${ME:-desconocido} =="
echo
echo "== Piezas abiertas (estado distinto de publicado) =="
grep -l '^estado:' piezas/*/CONTEXT.md 2>/dev/null | while read -r f; do
  st="$(sed -n 's/^estado: *//p' "$f" | head -1)"; au="$(sed -n 's/^autor: *//p' "$f" | head -1)"
  [ "$st" != "publicado" ] && echo "- $(dirname "$f") · $st · $au"
done
echo
echo "== Últimos 5 logs (ambos socios) =="
ls -t logs/*/*.md 2>/dev/null | head -5 | while read -r f; do
  echo "--- $f"
  sed -n '1,25p' "$f"
done
echo
echo "== Commits recientes =="
git log --since='7 days ago' --pretty='%h %ad %an: %s' --date=short -n 10 2>/dev/null
