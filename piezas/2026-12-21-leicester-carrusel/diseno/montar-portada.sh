#!/usr/bin/env bash
# Monta la diapositiva 1 del carrusel: vídeo de fondo (recortado a 4:5) + capa transparente con el texto.
# Uso: bash montar-portada.sh <video_origen> [inicio_seg] [duracion_seg] [salida.mp4]
# El .mp4 no se sube al repo (regla): va a la carpeta del proyecto.
set -euo pipefail
cd "$(dirname "$0")"
src="${1:?Falta el vídeo}"; ini="${2:-0}"; dur="${3:-8}"; out="${4:-clutch-leicester-01.mp4}"
capa="${CAPA:-png/portada-capa.png}"
# RECORTE opcional (w:h:x:y) para quitar bandas negras y centrar la acción, p. ej. RECORTE=963:1204:819:2
pre="${RECORTE:+crop=$RECORTE,}"
ffmpeg -y -ss "$ini" -t "$dur" -i "$src" -i "$capa" -filter_complex \
 "[0:v]${pre}scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,setsar=1,fps=30[v];[v][1:v]overlay=0:0,format=yuv420p" \
 -c:v libx264 -preset medium -crf 20 -an -movflags +faststart "$out"
echo "$out"
