# voz y música, por orden de fecha, de toda carpeta con guion.json; espera a la tanda anterior y sigue mirando si aparecen nuevas
cd /home/user/clutchharness/piezas/2026-12-25-reels-diarios/reels
while pgrep -f voces.sh >/dev/null; do sleep 5; done
n=0
while [ $n -lt 60 ]; do hecho=0
 for d in 202*; do [ -f $d/voz/mus ] || [ $d = 2026-12-26-cazorla ] && continue
  if [ ! -f $d/voz/hecho ]; then rm -f /tmp/tts/n/*; (cd $d; /tmp/tts/q/bin/python ../../motor/voz.py todas ${S:-1,2} > voz.log 2>&1 && touch voz/hecho; mkdir -p /mnt/project-files/reels/$d/fuente-voz; cp voz/* guion.json /mnt/project-files/reels/$d/fuente-voz/); hecho=1; fi
  if [ ! -f $d/voz/mus ]; then (cd $d; /tmp/tts/mvx/bin/python ../../motor/musica.py 11 > mus.log 2>&1; touch voz/mus; cp musica_11.wav /mnt/project-files/reels/$d/musica.wav); hecho=1; fi
  break
 done
 [ $hecho = 0 ] && { sleep 20; n=$((n+1)); } || n=0
done
