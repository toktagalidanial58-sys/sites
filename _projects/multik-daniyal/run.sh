cd /home/claude/v/w; mkdir -p ../o
(for r in "0 300" "300 525" "525 900"; do set -- $r; python3 rend.py film $1 $2 ../o/$(printf %04d $1).mp4; done) > ../o/a.log 2>&1 &
(for r in "900 1200" "1200 1500" "1500 1800"; do set -- $r; python3 rend.py film $1 $2 ../o/$(printf %04d $1).mp4; done) > ../o/b.log 2>&1 &
wait; echo ALL
