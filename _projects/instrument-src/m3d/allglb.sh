#!/bin/sh
cd /home/claude/inst/m3d
run(){ nice -n 6 python3 glb.py $1 $2 m $3 2>&1 | grep -E "частей|Error" ; cd ..; nice -n 6 node pack.mjs web/m m3d/glb/$1.glb 2>/dev/null | tail -1; cd m3d; }
run gen .30 130; run mixer .30 220; run welder .30 110; run comp .30 130; run breaker .34 110; run vac .26 130; run heater .26 120; run plate .30 170; run laser .40 45; run ladder .30 200; run scaf .34 380
