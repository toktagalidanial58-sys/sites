cd /home/claude/krov
for k in 1 2 3 4 5; do python3 film.py 540x960 4 $(seq -s, 0 303) /home/claude/krov/fr >> film2.log 2>&1; [ $(ls fr | wc -l) -ge 304 ] && break; done
for l in $(seq 8 0.5 16); do python3 house.py 640x400 5 graphite,brown,wine,green,clay /home/claude/krov/hs still len=$l >> hs.log 2>&1; done
for a in "14 brown a" "9.5 wine b" "13 graphite c" "11 graphite d"; do set -- $a; python3 house.py 720x540 8 $2 /home/claude/krov/sh still len=$1 shot=$3 >> hs.log 2>&1; done
echo ALLDONE >> hs.log
