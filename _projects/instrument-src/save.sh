#!/bin/sh
# копия исходников в репозиторий: без тяжёлых промежуточных файлов
D=/home/claude/sites/_projects/instrument-src; mkdir -p $D
cd /home/claude/inst && tar cf - --exclude=node_modules --exclude=__pycache__ src letter build.mjs pack.mjs pg.mjs act.mjs act2.mjs act3.mjs vw.mjs pre.mjs letter.mjs mapt.mjs snap.mjs snap.py assets.py sheet.py save.sh package.json $(ls m3d/*.py m3d/*.cpp m3d/*.hpp m3d/*.sh) | (cd $D && tar xf -)
du -sh $D
