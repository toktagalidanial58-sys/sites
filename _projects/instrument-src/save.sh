#!/bin/sh
# копия исходников в репозиторий: без тяжёлых промежуточных файлов
D=/home/claude/sites/_projects/instrument-src; mkdir -p $D
cd /home/claude/inst && tar cf - --exclude=node_modules --exclude=__pycache__ src build.mjs pack.mjs pg.mjs act.mjs assets.py sheet.py save.sh package.json $(ls m3d/*.py m3d/*.cpp m3d/*.hpp m3d/*.sh) | (cd $D && tar xf -)
du -sh $D
