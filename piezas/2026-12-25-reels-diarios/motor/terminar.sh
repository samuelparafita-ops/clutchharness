#!/bin/bash
# desde la carpeta del reel: bash ../../motor/terminar.sh nombre · imagen, unión con el sonido, copia de menos de 7 MB para Drive, portada, hoja de control y transcripción
set -e; M=$(cd "$(dirname "$0")" && pwd); N=$1
[ "$2" = soloaudio ] || node $M/exportar.js video 4 # «soloaudio» aprovecha la imagen ya exportada
ffmpeg -y -loglevel error -i mudo.mp4 -i audio.wav -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k -movflags +faststart -shortest $N.mp4
node $M/exportar.js portada & bash $M/drive_mp4.sh $N.mp4 $N-drive.mp4 & wait
ffmpeg -y -loglevel error -i $N.mp4 -vf "fps=2.5,scale=200:-1,tile=12x9" -frames:v 1 hoja.jpg
ffmpeg -y -loglevel error -i $N.mp4 -ar 16000 -ac 1 /tmp/fin.wav
/tmp/tts/q/bin/python -c "
import soundfile as sf
from faster_whisper import WhisperModel
print(' '.join(s.text for s in WhisperModel('/tmp/tts/fw',device='cpu',compute_type='int8').transcribe(sf.read('/tmp/fin.wav',dtype='float32')[0],language='es')[0]))"
ls -la $N*.mp4 portada.jpg; ffprobe -v error -show_entries format=duration -of csv=p=0 $N.mp4
