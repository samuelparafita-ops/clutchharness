#!/bin/bash
# una sola cola: por orden de fecha, cada reel con «ok» (visto bueno del dibujo) pasa por voz, música y exportación. De una en una: a la vez se estorban y tardan el doble
cd "$(dirname "$0")/../reels"; n=0
while [ $n -lt 180 ]; do h=0
 for d in 202*; do [ -f $d/ok ] && [ ! -f $d/fin ] || continue
  if [ ! -f $d/voz/hecho ]; then rm -f /tmp/tts/n/*; (cd $d; /tmp/tts/q/bin/python ../../motor/voz.py relato ${S:-1,2,3} > voz.log 2>&1 && touch voz/hecho); fi
  if [ ! -f $d/voz/mus ]; then (cd $d; /tmp/tts/mvx/bin/python ../../motor/musica.py 11 > mus.log 2>&1 && touch voz/mus); fi
  (cd $d; bash ../../motor/acabar.sh ${d:11} > fin.log 2>&1; echo $? > fin); h=1; break
 done
 [ $h = 0 ] && { sleep 20; n=$((n+1)); } || n=0
done
