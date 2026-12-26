#!/bin/bash
# remata cada carpeta con voz, música y mi visto bueno (fichero ok)
cd /home/user/clutchharness/piezas/2026-12-25-reels-diarios/reels
n=0
while [ $n -lt 120 ]; do h=0
 for d in 202*; do if [ -f $d/ok ] && [ -f $d/voz/mus ] && [ -f $d/voz/hecho ] && [ ! -f $d/fin ]; then (cd $d; bash ../../motor/acabar.sh ${d:11} > fin.log 2>&1; echo $? > fin); h=1; break; fi; done
 [ $h = 0 ] && { sleep 15; n=$((n+1)); } || n=0
done
