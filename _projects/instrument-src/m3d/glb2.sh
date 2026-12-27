#!/bin/sh
cd /home/claude/inst/m3d
run(){ nice -n 4 python3 glb.py $1 $2 m $3 $4 2>&1 | grep -E "частей|Error" ; cd ..; nice -n 4 node pack.mjs web/m m3d/glb/$1.glb 2>/dev/null | tail -1; cd m3d; }
run ladder .30 200 2.2; run mixer .28 220 1.8; run vac .22 130 1.7; run scaf .30 380 1.6
