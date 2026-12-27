#!/bin/sh
cd /home/claude/inst/m3d
for t in perf gen mixer grinder breaker welder vac heater comp plate laser ladder scaf; do
  [ -f cat/$t.png ] || nice -n 12 python3 cat.py $t f 2>&1 | grep -E "Error|error|готово"
  [ -f cat/${t}_c.png ] || nice -n 12 python3 cat.py $t af 2>&1 | grep -E "Error|error|готово"
  [ -f cat/${t}_e.png ] || nice -n 12 python3 cat.py $t ef 2>&1 | grep -E "Error|error|готово"
done
echo ВСЁ
