#!/usr/bin/env bash
# Se ejecuta al abrir Claude Code. Lo que imprime entra en el contexto de Claude.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" || exit 0
ME="${HARNESS_USER:-$(git config user.name | tr '[:upper:]' '[:lower:]')}"

git pull --rebase --autostash --quiet 2>/dev/null || echo "⚠️ No se pudo hacer git pull (¿sin red o con conflictos?)."

echo "== Harness AIR · usuario: ${ME:-desconocido} =="
echo
echo "== Últimos 5 logs (ambos socios) =="
ls -t logs/*/*.md 2>/dev/null | grep -v '.gitkeep' | head -5 | while read -r f; do
  echo "--- $f"
  sed -n '1,25p' "$f"
done
echo
echo "== Commits recientes =="
git log --since='7 days ago' --pretty='%h %ad %an: %s' --date=short -n 10 2>/dev/null
