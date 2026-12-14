#!/usr/bin/env bash
# Crea una pieza nueva copiando la plantilla. Uso: bash _tools/nueva-pieza.sh <slug> <canal>
set -euo pipefail
cd "$(dirname "$0")/.."
slug="${1:?Uso: nueva-pieza.sh <slug> <canal>}"; canal="${2:?Falta el canal (linkedin | instagram)}"
fecha="$(date +%F)"; dir="piezas/${fecha}-${slug}"
autor="${HARNESS_USER:-$(git config user.name | tr '[:upper:]' '[:lower:]')}"
[ -e "$dir" ] && { echo "Ya existe $dir" >&2; exit 1; }
cp -r _templates/pieza "$dir"
sed -i.bak -e "s/^canal:.*/canal: ${canal}/" -e "s/^autor:.*/autor: ${autor}/" -e "s/^fecha:.*/fecha: ${fecha}/" "$dir/CONTEXT.md" && rm "$dir/CONTEXT.md.bak"
echo "$dir"
