#!/usr/bin/env bash
# Monta la diapositiva 1: vídeo vertical 9:16 entero a la derecha sobre negro + capa transparente con el texto.
# Uso: bash montar-portada.sh <video_origen> [inicio_seg] [duracion_seg] [salida.mp4]
# El .mp4 no se sube al repo (regla): va a la carpeta del proyecto.
set -euo pipefail
cd "$(dirname "$0")"
src="${1:?Falta el vídeo}"; ini="${2:-0}"; dur="${3:-7}"; out="${4:-clutch-isquios-01.mp4}"
capa="${CAPA:-png/portada-capa.png}"
ffmpeg -y -loglevel error -ss "$ini" -t "$dur" -i "$src" -i "$capa" -filter_complex \
 "[0:v]fps=25,scale=-2:1350,setsar=1,pad=1080:1350:ow-iw:0:black[v];[v][1:v]overlay=0:0,format=yuv420p" \
 -c:v libx264 -preset medium -crf 17 -an -movflags +faststart "$out"
echo "$out"
