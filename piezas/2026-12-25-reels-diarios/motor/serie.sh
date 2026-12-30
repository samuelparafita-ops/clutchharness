#!/bin/bash
# una sola cola, de una en una (a la vez se estorban). Por orden de fecha, con las carpetas que tengan «ok» (visto bueno del dibujo):
# 1) monta las que tengan «voz/rev» (visto bueno de la voz: alguien ha leído voz.log); 2) si no hay, graba voz y música de la siguiente. Se para sola tras una hora sin nada que hacer
cd "$(dirname "$0")/../reels"; n=0; exec 8>/tmp/serie.lock; flock -n 8 || exit 0
while [ $n -lt 180 ]; do h=0
 for d in 202*; do [ -f $d/ok ] && [ -f $d/voz/rev ] && [ -f $d/voz/mus ] && [ ! -f $d/fin ] || continue
  (cd $d; bash ../../motor/acabar.sh ${d:11} > fin.log 2>&1 8>&-; echo $? > fin); h=1; break
 done
 [ $h = 1 ] || for d in 202*; do [ -f $d/ok ] && [ ! -f $d/fin ] && { [ ! -f $d/voz/hecho ] || [ ! -f $d/voz/mus ]; } || continue
  mkdir -p $d/voz
  if [ ! -f $d/voz/hecho ]; then rm -f /tmp/tts/n/*; (cd $d; /tmp/tts/q/bin/python ../../motor/voz.py relato ${S:-1,2,3} > voz.log 2>&1 8>&- && touch voz/hecho || { mv ok ok.fallo; }); h=1; break; fi
  (cd $d; /tmp/tts/mvx/bin/python ../../motor/musica.py 11 > mus.log 2>&1 8>&- && touch voz/mus || mv ok ok.fallo); h=1; break
 done
 [ $h = 0 ] && { sleep 20; n=$((n+1)); } || n=0
done
