#!/usr/bin/env bash
# Copia de un reel por debajo de 7 MB, el tope del conector de Drive. Uso: drive_mp4.sh entrada.mp4 salida.mp4
set -euo pipefail
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); t=$(mktemp -d)
v=$(python3 -c "print(int(6.5e6*8/$d/1000-110))")
o="-c:v libx264 -preset slow -b:v ${v}k -pix_fmt yuv420p -passlogfile $t/p"
ffmpeg -y -loglevel error -i "$1" $o -pass 1 -an -f null /dev/null
ffmpeg -y -loglevel error -i "$1" $o -pass 2 -c:a aac -b:a 96k -movflags +faststart "$2"
ls -l "$2"
