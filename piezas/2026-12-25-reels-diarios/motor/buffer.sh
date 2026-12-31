#!/bin/bash
# Desde la carpeta de un reel terminado: bash ../../motor/buffer.sh nombre · copia para Buffer con la portada como última décima, y su texto
set -eo pipefail; D=$(basename "$PWD"); F=${D:0:10}; B=/mnt/project-files/buffer/dolores; mkdir -p $B
ffmpeg -y -loglevel error -i clutch-reel-$1.mp4 -loop 1 -framerate 30 -t 0.1 -i portada.jpg -f lavfi -t 0.1 -i anullsrc=r=48000:cl=stereo -filter_complex "[0:v]setsar=1,fps=30,format=yuv420p[a];[1:v]scale=1080:1920,setsar=1,format=yuv420p[b];[0:a]aformat=channel_layouts=stereo[x];[a][x][b][2:a]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 20 -c:a aac -b:a 192k -movflags +faststart _buffer.mp4
cp _buffer.mp4 $B/$F-reel.mp4; cp pie-de-foto.txt $B/$F-reel.txt; cp pie-de-foto.txt /mnt/project-files/reels/$D/
S=$(ffprobe -v error -show_entries format=duration -of csv=p=0 _buffer.mp4); python3 -c "print('duración',$S,'miniatura ms',int($S*1000)-50)"; stat -c %s _buffer.mp4
ffmpeg -y -loglevel error -sseof -0.06 -i _buffer.mp4 -frames:v 1 -vf scale=360:-1 _ultimo.jpg
