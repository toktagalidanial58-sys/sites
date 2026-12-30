cd /home/claude/krov
while ! grep -q ALLDONE hs.log 2>/dev/null; do sleep 2; done
for l in $(seq 8.25 0.5 15.75); do python3 house.py 640x400 5 graphite,brown,wine,green,clay /home/claude/krov/hs still len=$l >> hs.log 2>&1; done
python3 house.py 1280x720 7 brown /home/claude/krov/sh2 still len=14 shot=a >> hs.log 2>&1
python3 house.py 1280x800 7 graphite /home/claude/krov/sh2 still len=11 shot=d >> hs.log 2>&1
echo ALL2 >> hs.log
