#!/bin/bash
# Desde la carpeta de un reel con voz/hecho y voz/mus: cuadra tiempos, monta el audio, exporta, revisa y guarda una copia. bash ../../motor/acabar.sh nombre-corto [soloaudio]
exec 9>/tmp/acabar.lock; flock 9 # nunca dos montajes a la vez: se pisan los archivos
set -eo pipefail; M=$(cd "$(dirname "$0")" && pwd); N=clutch-reel-$1; D=$(basename "$PWD")
/tmp/tts/q/bin/python $M/cuadrar.py | grep REVISAR || true
[ -f musica.wav ] || cp musica_11.wav musica.wav
python3 -c "
import soundfile as sf,numpy as np
y,s=sf.read('musica.wav');y=y.mean(1);r=[float(np.sqrt((y[i*s:(i+1)*s]**2).mean())) for i in range(len(y)//s)];print('música por segundo',' '.join('%.2f'%v for v in r))" 2>/dev/null || true
OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 NUMBA_NUM_THREADS=1 /tmp/tts/q/bin/python $M/audio.py | tail -1 | cut -c1-60
bash $M/terminar.sh $N $2
P=/mnt/project-files/reels/$D; mkdir -p $P/fuente-voz $P/fuente-capturas; cp $N.mp4 portada.jpg guion.json escenas.js musica.wav $P/; cp voz/r* $P/fuente-voz/; cp shots/* $P/fuente-capturas/ 2>/dev/null || true
mkdir -p /home/user/drive/up; cp $N-drive.mp4 /home/user/drive/up/$D.mp4; cp portada.jpg /home/user/drive/up/$D.jpg; sha256sum /home/user/drive/up/$D.*
